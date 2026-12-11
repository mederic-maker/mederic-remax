import webpush from 'web-push'
import { createServiceClient } from '@/lib/supabase/server'

let configured = false
function configure() {
  if (configured) return true
  const { VAPID_EMAIL, NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY } = process.env
  if (!VAPID_EMAIL || !NEXT_PUBLIC_VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) return false
  webpush.setVapidDetails(VAPID_EMAIL, NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY)
  configured = true
  return true
}

/** Envoie une notification push à tous les appareils abonnés (CRM). */
export async function sendPushToAll(payload: { title: string; body: string; url?: string }) {
  if (!configure()) return { sent: 0 }
  const supabase = createServiceClient()
  const { data: subs } = await supabase.from('push_subscriptions').select('*')
  if (!subs?.length) return { sent: 0 }

  const results = await Promise.allSettled(
    subs.map((sub) =>
      webpush.sendNotification(
        { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
        JSON.stringify({ ...payload, icon: '/icons/icon-192.png', badge: '/icons/badge-72.png' })
      )
    )
  )
  const expired = results
    .map((r, i) =>
      r.status === 'rejected' && [404, 410].includes((r.reason as { statusCode?: number }).statusCode ?? 0)
        ? subs[i].endpoint
        : null
    )
    .filter(Boolean)
  if (expired.length) await supabase.from('push_subscriptions').delete().in('endpoint', expired)
  return { sent: results.filter((r) => r.status === 'fulfilled').length }
}
