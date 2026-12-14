import { Resend } from 'resend'

// Init paresseuse : évite de planter le build quand RESEND_API_KEY est absent
let _resend: Resend | null = null
function resendClient(): Resend {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY)
  return _resend
}

// Sans domaine vérifié chez Resend, seule l'adresse de test onboarding@resend.dev peut envoyer,
// et seulement vers le courriel du compte Resend (suffisant pour les notifications à Médéric).
// Une fois medericsouccar.com vérifié dans Resend, définir RESEND_FROM="Médéric Souccar <mederic@medericsouccar.com>".
const FALLBACK_FROM = 'Site medericsouccar.com <onboarding@resend.dev>'
const FROM = process.env.RESEND_FROM || FALLBACK_FROM
const BROKER_EMAIL = process.env.BROKER_EMAIL ?? 'mederic@medericsouccar.com'
/** Les courriels aux clients exigent un domaine vérifié (RESEND_FROM défini). */
export const canEmailLeads = () => Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM)
export const canEmailBroker = () => Boolean(process.env.RESEND_API_KEY)

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://medericsouccar.com'

// ── Notification interne à Médéric quand un lead arrive ──────
export async function sendNewLeadNotification(lead: {
  first_name: string; last_name: string; email: string; phone?: string | null; message: string
}) {
  const name = `${esc(lead.first_name)} ${esc(lead.last_name)}`
  const tel = lead.phone ? String(lead.phone).replace(/[^\d+]/g, '') : ''
  const row = (k: string, v: string) =>
    `<tr><td style="padding:10px 0;color:#7a8091;width:110px;font-size:13px;">${k}</td><td style="padding:10px 0;font-size:15px;">${v}</td></tr>`
  const send = (from: string) => resendClient().emails.send({
    from,
    to: BROKER_EMAIL,
    ...(lead.email ? { reply_to: lead.email } : {}),
    subject: `Nouveau message du site : ${lead.first_name} ${lead.last_name}`,
    html: `
      <div style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#0b0d12;">
        <div style="background:#0b1a33;color:#fff;padding:22px 24px;border-radius:14px 14px 0 0;">
          <div style="font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#9fb3d9;">medericsouccar.com</div>
          <div style="font-size:22px;margin-top:6px;">Nouveau message de ${name}</div>
        </div>
        <div style="border:1px solid #e3e6ee;border-top:0;padding:8px 24px 24px;border-radius:0 0 14px 14px;">
          <table style="width:100%;border-collapse:collapse;margin:12px 0;">
            ${row('Nom', name)}
            ${row('Téléphone', lead.phone ? `<a href="tel:${esc(tel)}" style="color:#0b1a33;font-weight:600;">${esc(lead.phone)}</a>` : '—')}
            ${row('Courriel', lead.email ? `<a href="mailto:${esc(lead.email)}" style="color:#0b1a33;">${esc(lead.email)}</a>` : 'Non fourni')}
          </table>
          <div style="background:#f4f6fa;border-left:3px solid #b3121f;padding:14px 16px;border-radius:6px;line-height:1.6;white-space:pre-wrap;font-size:15px;">${esc(lead.message)}</div>
          <div style="margin-top:22px;">
            ${tel ? `<a href="tel:${esc(tel)}" style="display:inline-block;background:#b3121f;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-size:14px;margin:0 8px 8px 0;">Appeler</a>` : ''}
            ${lead.email ? `<a href="mailto:${esc(lead.email)}" style="display:inline-block;background:#0b1a33;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-size:14px;margin:0 8px 8px 0;">Répondre par courriel</a>` : ''}
            <a href="${SITE_URL}/crm/leads" style="display:inline-block;color:#0b1a33;padding:12px 4px;font-size:14px;">Voir dans le CRM →</a>
          </div>
        </div>
      </div>
    `,
  })
  let { error } = await send(FROM)
  // Si l'adresse d'envoi (RESEND_FROM) n'est pas encore vérifiée chez Resend,
  // on se rabat sur l'adresse de test de Resend, qui peut toujours écrire au titulaire du compte.
  if (error && FROM !== FALLBACK_FROM) {
    console.error('[email] envoi avec RESEND_FROM refusé, repli sur resend.dev :', error.message)
    ;({ error } = await send(FALLBACK_FROM))
  }
  if (error) throw new Error(`Resend: ${error.message}`)
}

// ── Email de bienvenue automatique au lead ───────────────────
export async function sendLeadWelcomeEmail(lead: {
  first_name: string; last_name: string; email: string
}) {
  return resendClient().emails.send({
    from: FROM,
    to: lead.email,
    subject: `Bonjour ${lead.first_name} — votre demande a bien été reçue`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto;color:#111;">
        <h2 style="font-family:Georgia,serif;font-weight:400;font-size:28px;">
          Bonjour ${esc(lead.first_name)},
        </h2>
        <p style="color:#3a3a3a;line-height:1.8;margin:20px 0;">
          Merci pour votre message. Je l'ai bien reçu et je vous répondrai dans les prochaines heures.
        </p>
        <p style="color:#3a3a3a;line-height:1.8;margin:20px 0;">
          En attendant, n'hésitez pas à consulter mes propriétés disponibles ou à me rejoindre directement :
        </p>
        <div style="border:1px solid #e4e4e0;padding:20px;border-radius:2px;margin:24px 0;">
          <p style="margin:0 0 8px;font-size:13px;color:#888;">📞 819-743-9192</p>
          <p style="margin:0;font-size:13px;color:#888;">📍 225 boul. de la Gappe, unité 102, Gatineau</p>
        </div>
        <a href="${SITE_URL}/listings"
           style="display:inline-block;background:#111;color:#fff;padding:12px 24px;text-decoration:none;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;">
          Voir les propriétés
        </a>
        <p style="margin-top:40px;font-size:12px;color:#888;border-top:1px solid #e4e4e0;padding-top:16px;">
          Médéric Souccar · Courtier immobilier agréé · RE/MAX Vision
        </p>
      </div>
    `,
  })
}

// ── Email de follow-up de rappel à Médéric ──────────────────
export async function sendFollowUpReminder(items: Array<{
  type: 'lead' | 'client'; name: string; date: string; id: string
}>) {
  const rows = items.map((i) => `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #e4e4e0;">${i.type === 'lead' ? 'Lead' : 'Client'}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e4e4e0;font-weight:500;">${i.name}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e4e4e0;">
        <a href="${SITE_URL}/crm/${i.type === 'lead' ? 'leads' : 'clients'}/${i.id}" style="color:#111;">Voir →</a>
      </td>
    </tr>
  `).join('')

  return resendClient().emails.send({
    from: FROM,
    to: BROKER_EMAIL,
    subject: `📅 ${items.length} follow-up(s) à faire aujourd'hui`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto;color:#111;">
        <h2 style="font-weight:400;border-bottom:1px solid #e4e4e0;padding-bottom:12px;">
          Follow-ups du jour
        </h2>
        <table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:14px;">
          <thead>
            <tr style="background:#f9f9f7;">
              <th style="text-align:left;padding:8px 12px;font-weight:400;color:#888;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">Type</th>
              <th style="text-align:left;padding:8px 12px;font-weight:400;color:#888;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">Nom</th>
              <th style="text-align:left;padding:8px 12px;font-weight:400;color:#888;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">Lien</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <a href="${SITE_URL}/crm"
           style="display:inline-block;background:#111;color:#fff;padding:12px 24px;text-decoration:none;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;">
          Ouvrir le CRM
        </a>
      </div>
    `,
  })
}

// ── Email manuel à un lead ───────────────────────────────────
export async function sendManualEmail(to: string, subject: string, body: string) {
  return resendClient().emails.send({
    from: FROM,
    to,
    subject,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto;color:#111;line-height:1.7;">
        ${body.replace(/\n/g, '<br>')}
        <p style="margin-top:40px;font-size:12px;color:#888;border-top:1px solid #e4e4e0;padding-top:16px;">
          Médéric Souccar · Courtier immobilier agréé · RE/MAX Vision<br>
          819-743-9192 · 225 boul. de la Gappe, unité 102, Gatineau
        </p>
      </div>
    `,
  })
}
