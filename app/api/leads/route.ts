import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { sendNewLeadNotification, sendLeadWelcomeEmail, canEmailBroker, canEmailLeads } from '@/lib/email'
import { sendLeadWelcomeSms, sendBrokerLeadAlert, canSms } from '@/lib/sms'
import { sendPushToAll } from '@/lib/push'
import { z } from 'zod'

const leadSchema = z.object({
  first_name: z.string().trim().min(1).max(80),
  last_name:  z.string().trim().min(1).max(80),
  // Courriel optionnel, téléphone obligatoire (au moins 10 chiffres)
  email:      z.union([z.literal(''), z.string().trim().email().max(160)]).optional().nullable(),
  phone:      z.string().trim().max(40).refine((v) => v.replace(/\D/g, '').length >= 10, 'Téléphone invalide'),
  message:    z.string().trim().min(1).max(4000),
  listing_id: z.string().uuid().optional().nullable(),
  // Champ piège invisible : rempli seulement par les robots
  website:    z.string().optional().nullable(),
})

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Données invalides' }, { status: 400 })
  }
  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Données invalides' }, { status: 400 })
  }
  const { website, ...data } = parsed.data
  if (website) return NextResponse.json({ ok: true }, { status: 201 }) // robot : on ignore poliment
  const phone = data.phone
  // La colonne email est NOT NULL dans la base : chaîne vide quand le client n'en donne pas
  const email = data.email?.trim() || ''

  // 1. Enregistrer le lead (sans bloquer les notifications si la base est en panne)
  let leadId: string | null = null
  try {
    const supabase = createServiceClient()
    const { data: lead, error } = await supabase
      .from('leads')
      .insert({ ...data, email, phone, stage: 'nouveau' })
      .select('id')
      .single()
    if (error) throw error
    leadId = lead.id
  } catch (e) {
    console.error('[leads] enregistrement échoué', e)
  }

  // 2. Avertir Médéric : courriel, texto et notification push, en parallèle
  const lead = { ...(data as { first_name: string; last_name: string; message: string }), email, phone }
  const tasks: Record<string, Promise<unknown>> = {
    push: sendPushToAll({
      title: `Nouveau message : ${data.first_name} ${data.last_name}`,
      body: data.message.slice(0, 120),
      url: '/crm/leads',
    }),
  }
  if (canEmailBroker()) tasks.courriel = sendNewLeadNotification(lead)
  if (canSms()) tasks.texto = sendBrokerLeadAlert(lead)
  if (canEmailLeads() && email) tasks.bienvenue = sendLeadWelcomeEmail(lead)
  if (canSms()) tasks.texto_client = sendLeadWelcomeSms({ first_name: data.first_name, phone })

  const names = Object.keys(tasks)
  const results = await Promise.allSettled(Object.values(tasks))
  const report = Object.fromEntries(
    names.map((n, i) => [
      n,
      results[i].status === 'fulfilled' ? 'ok' : String((results[i] as PromiseRejectedResult).reason),
    ])
  )
  console.log('[leads] notifications', JSON.stringify({ leadId, ...report }))

  if (leadId) {
    const updates: Record<string, boolean> = {}
    if (report.bienvenue === 'ok') updates.auto_email_sent = true
    if (report.texto_client === 'ok') updates.auto_sms_sent = true
    if (Object.keys(updates).length) {
      await createServiceClient().from('leads').update(updates).eq('id', leadId)
    }
  }

  const notified = report.courriel === 'ok' || report.texto === 'ok'
  // Échec seulement si rien n'a été ni enregistré ni envoyé
  if (!leadId && !notified) {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
  return NextResponse.json({ ok: true }, { status: 201 })
}
