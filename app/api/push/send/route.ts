import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendPushToAll } from '@/lib/push'

// Réservé au CRM : il faut être connecté (avant, n'importe qui pouvait envoyer des notifications).
export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  const { title, body, url } = await req.json()
  const result = await sendPushToAll({ title: String(title ?? ''), body: String(body ?? ''), url })
  return NextResponse.json(result)
}
