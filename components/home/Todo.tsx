import { DRAFT } from '@/lib/site-data'

/**
 * Marque un trou à combler dans lib/site-data.ts.
 * Visible en développement seulement ; rien n'est rendu en production.
 */
export default function Todo({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  if (!DRAFT) return null
  return <span className={`todo ${className}`}>À compléter · {children}</span>
}
