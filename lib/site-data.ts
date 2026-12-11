/**
 * ─────────────────────────────────────────────────────────────────
 *  DONNÉES DU SITE PUBLIC — à remplir avec les VRAIS chiffres.
 * ─────────────────────────────────────────────────────────────────
 *  Tout ce qui est `null` ou une liste vide est un trou à combler.
 *  • En local (npm run dev) : chaque trou s'affiche en pointillés « À compléter ».
 *  • En production : les trous sont simplement masqués (rien d'inventé ne s'affiche).
 *
 *  Les totaux (volume vendu, nombre de transactions, délai moyen…) sont
 *  calculés automatiquement à partir de la liste SALES ci-dessous, sauf si
 *  une valeur est forcée dans STATS.
 *
 *  OACIQ : n'affichez une adresse précise ou un prix que si vous avez le
 *  consentement du client ; sinon mettez seulement le quartier (address: null).
 */

export type SaleSide = 'vendeur' | 'acheteur'

export interface Sale {
  /** Quartier ou secteur, ex. « Plateau », « Aylmer », « Ferme Limbour » */
  area: string
  city: string
  /** Adresse complète — seulement avec le consentement du client, sinon null */
  address: string | null
  /** Ex. « Maison à étages », « Condo », « Plex » */
  type: string
  /** Prix de vente final */
  price: number
  /** Prix demandé (sert à calculer « vendu au-dessus du prix demandé ») */
  listPrice: number | null
  /** Nombre de jours sur le marché */
  daysOnMarket: number | null
  /** Date de la vente (AAAA-MM-JJ) */
  date: string
  /** Médéric représentait le vendeur ou l'acheteur */
  side: SaleSide
  /** Chemin d'une photo dans /public/photos/ventes/, ou null */
  photo: string | null
}

export interface Review {
  name: string
  text: string
  /** Ex. « Vendeur à Aylmer », « Premier achat » */
  context: string | null
  rating: 1 | 2 | 3 | 4 | 5
}

/** Chiffres globaux. Laisser null pour calculer à partir de SALES (ou masquer). */
export const STATS = {
  /** Volume vendu (en $). null → somme de SALES */
  // « 7 M$+ en ventes réalisées en 2026 » : chiffre confirmé par Médéric le 11 déc. 2026
  // (inclut des transactions absentes de SALES, qui n'est donc qu'un échantillon).
  volume: 7_000_000 as number | null,
  /** Année de référence affichée sous le volume, ou null pour « au total » */
  volumeYear: 2026 as number | null,
  /** Nombre de transactions. null → nombre d'éléments dans SALES */
  transactions: null as number | null,
  /** Délai moyen de vente en jours. null → moyenne de SALES */
  avgDays: null as number | null,
  /** Vues sur les réseaux sociaux */
  socialViews: 500_000 as number | null, // Source : Offre de service vendeur « 500 000+ vues en 90 jours »
  /** Période des vues, ex. « en 90 jours » */
  socialViewsPeriod: 'en 90 jours' as string | null,
  /** Nombre d'AEC (formation) */
  aec: 2 as number | null,
  /** Note Google, ex. 4.7 */
  googleRating: null as number | null,
  /** Nombre d'avis Google */
  googleCount: null as number | null,
  /** Lien vers la fiche Google (avis) */
  googleUrl: null as string | null,
}

/** Transactions réelles, de la plus récente à la plus ancienne. */
// Sources : rapports de distribution RE/MAX (Drive › ALL INCOME), rapports de transaction
// et promesses d'achat acceptées (Drive › Clients vendeur / Clients acheteur).
// Date = date d'acceptation. Adresses masquées par défaut (OACIQ) : seule la rue est affichée.
export const SALES: Sale[] = [
  { area: 'Rue Jeannine-Grégoire-Ross', city: 'Gatineau', address: null, type: 'Maison', price: 427000, listPrice: null, daysOnMarket: null, date: '2026-10-09', side: 'acheteur', photo: null },
  { area: 'Rue du Coteau', city: 'Gatineau', address: null, type: 'Condo', price: 206500, listPrice: null, daysOnMarket: null, date: '2026-09-07', side: 'vendeur', photo: null },
  { area: 'Rue des Boulonnais', city: 'Gatineau', address: null, type: 'Maison', price: 449900, listPrice: null, daysOnMarket: null, date: '2026-08-17', side: 'vendeur', photo: null },
  { area: 'Rue R.-H.-Lalonde', city: 'Gatineau', address: null, type: 'Maison', price: 420000, listPrice: null, daysOnMarket: null, date: '2026-07-09', side: 'acheteur', photo: null },
  { area: "Chemin de l'Émeraude", city: 'Val-des-Monts', address: null, type: 'Maison', price: 670000, listPrice: null, daysOnMarket: null, date: '2026-06-15', side: 'vendeur', photo: null },
  { area: 'Rue Martin', city: 'Gatineau', address: null, type: 'Maison', price: 536500, listPrice: null, daysOnMarket: null, date: '2026-04-23', side: 'acheteur', photo: null },
  { area: 'Rue de Chalifoux', city: 'Gatineau', address: null, type: 'Maison', price: 468000, listPrice: null, daysOnMarket: null, date: '2026-03-06', side: 'vendeur', photo: null },
  { area: 'Rue Pearson', city: 'Aylmer', address: null, type: 'Condo', price: 206000, listPrice: null, daysOnMarket: null, date: '2026-02-27', side: 'vendeur', photo: null },
  { area: 'Rue de Laterrière', city: 'Gatineau', address: null, type: 'Condo', price: 192000, listPrice: null, daysOnMarket: null, date: '2026-01-17', side: 'acheteur', photo: null },
  { area: 'Rue Jules-Verne', city: 'Gatineau', address: null, type: 'Résidentiel', price: 435000, listPrice: null, daysOnMarket: null, date: '2025-12-19', side: 'acheteur', photo: null },
  { area: 'Rue de Fénelon', city: 'Gatineau', address: null, type: 'Résidentiel', price: 310000, listPrice: null, daysOnMarket: null, date: '2025-11-23', side: 'acheteur', photo: null },
  { area: 'Rue Jeannine-Grégoire-Ross', city: 'Gatineau', address: null, type: 'Résidentiel', price: 495000, listPrice: null, daysOnMarket: null, date: '2025-07-04', side: 'acheteur', photo: null },
  { area: 'Rue Traversy', city: 'Gatineau', address: null, type: 'Résidentiel', price: 355000, listPrice: null, daysOnMarket: null, date: '2025-06-27', side: 'acheteur', photo: null },
  { area: 'Rue de Fronsac', city: 'Aylmer', address: null, type: 'Résidentiel', price: 744900, listPrice: null, daysOnMarket: null, date: '2025-05-21', side: 'acheteur', photo: null },
]

/** Vrais avis de clients (copiés de Google, avec leur accord). */
export const REVIEWS: Review[] = []

/** Portrait professionnel, ex. '/photos/mederic.jpg' (fichier dans /public). */
export const PORTRAIT: string | null = '/photos/mederic.jpg'

/** Réseaux sociaux (null = masqué). */
export const SOCIALS = {
  instagram: null as string | null,
  facebook: null as string | null,
  tiktok: null as string | null,
}

/** Secteurs desservis (bandeau défilant). */
export const AREAS = [
  'Gatineau',
  'Aylmer',
  'Hull',
  'Plateau',
  'Gatineau-Est',
  'Buckingham',
  'Masson-Angers',
  'Chelsea',
  'Cantley',
  'Val-des-Monts',
]

// ── Calculs ──────────────────────────────────────────────────────

/** Vrai en développement local : les trous s'affichent en pointillés. */
export const DRAFT = process.env.NODE_ENV !== 'production'

export function computeStats(sales: Sale[] = SALES) {
  const sum = sales.reduce((s, x) => s + x.price, 0)
  const withDays = sales.filter((s) => s.daysOnMarket != null)
  const withList = sales.filter((s) => s.listPrice != null)
  const overAsking = withList.filter((s) => s.price >= (s.listPrice as number))

  return {
    volume: STATS.volume ?? (sales.length ? sum : null),
    // Si le volume est fixé à la main, la liste SALES est partielle : on n'en déduit pas le nombre.
    transactions: STATS.transactions ?? (STATS.volume == null && sales.length ? sales.length : null),
    avgDays:
      STATS.avgDays ??
      (withDays.length
        ? Math.round(withDays.reduce((s, x) => s + (x.daysOnMarket as number), 0) / withDays.length)
        : null),
    /** % des ventes à ou au-dessus du prix demandé (côté vendeur) */
    overAskingPct: withList.length ? Math.round((overAsking.length / withList.length) * 100) : null,
    /** Ratio moyen prix vendu / prix demandé, ex. 101.4 */
    saleToListPct: withList.length
      ? Math.round(
          (withList.reduce((s, x) => s + x.price / (x.listPrice as number), 0) / withList.length) * 1000
        ) / 10
      : null,
  }
}
