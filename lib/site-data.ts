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
  /** Visuel « Vendu / Acheté » publié sur les réseaux (dans /public/ventes/), ou null */
  photo: string | null
}

export interface Listing {
  address: string
  city: string
  type: string
  /** Prix demandé, ou loyer mensuel si `rent` */
  price: number
  rent: boolean
  beds: number
  baths: number
  photo: string
  /** Fiche de l'inscription sur remax-quebec.com */
  url: string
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
  /** Note Google (fiche Google Maps, 11 déc. 2026) */
  googleRating: 4.6 as number | null,
  /** Nombre d'avis Google */
  googleCount: 30 as number | null,
  /** Lien vers la fiche Google (avis) */
  googleUrl: 'https://maps.google.com/?cid=7974790384616846918' as string | null,
}

/** Transactions réelles, de la plus récente à la plus ancienne. */
// Sources : rapports de distribution RE/MAX (Drive › ALL INCOME), rapports de transaction
// et promesses d'achat acceptées (Drive › Clients vendeur / Clients acheteur).
// Date = date d'acceptation. Adresses masquées par défaut (OACIQ) : seule la rue est affichée.
export const SALES: Sale[] = [
  { area: 'Rue Jeannine-Grégoire-Ross', city: 'Gatineau', address: null, type: 'Maison', price: 427000, listPrice: null, daysOnMarket: null, date: '2026-10-09', side: 'acheteur', photo: '/ventes/639-jgr.jpg' },
  { area: 'Rue du Coteau', city: 'Gatineau', address: null, type: 'Condo', price: 206500, listPrice: null, daysOnMarket: null, date: '2026-09-07', side: 'vendeur', photo: '/ventes/3-67-coteau.jpg' },
  { area: 'Rue des Boulonnais', city: 'Gatineau', address: null, type: 'Maison', price: 449900, listPrice: null, daysOnMarket: null, date: '2026-08-17', side: 'vendeur', photo: '/ventes/19-boulonnais.jpg' },
  { area: 'Rue R.-H.-Lalonde', city: 'Gatineau', address: null, type: 'Maison', price: 420000, listPrice: null, daysOnMarket: null, date: '2026-07-09', side: 'acheteur', photo: '/ventes/660-rh-lalonde.jpg' },
  { area: "Chemin de l'Émeraude", city: 'Val-des-Monts', address: null, type: 'Maison', price: 670000, listPrice: null, daysOnMarket: null, date: '2026-06-15', side: 'vendeur', photo: '/ventes/65-emeraude.jpg' },
  { area: 'Rue Martin', city: 'Gatineau', address: null, type: 'Maison', price: 536500, listPrice: null, daysOnMarket: null, date: '2026-04-23', side: 'acheteur', photo: '/ventes/416-martin.jpg' },
  { area: 'Rue de Chalifoux', city: 'Gatineau', address: null, type: 'Maison', price: 468000, listPrice: null, daysOnMarket: null, date: '2026-03-06', side: 'vendeur', photo: '/ventes/240-chalifoux.jpg' },
  { area: 'Rue Pearson', city: 'Aylmer', address: null, type: 'Condo', price: 206000, listPrice: null, daysOnMarket: null, date: '2026-02-27', side: 'vendeur', photo: '/ventes/301-75-pearson.jpg' },
  { area: 'Rue de Laterrière', city: 'Gatineau', address: null, type: 'Condo', price: 192000, listPrice: null, daysOnMarket: null, date: '2026-01-17', side: 'acheteur', photo: '/ventes/3-16-laterriere.jpg' },
  { area: 'Rue Jules-Verne', city: 'Gatineau', address: null, type: 'Résidentiel', price: 435000, listPrice: null, daysOnMarket: null, date: '2025-12-19', side: 'acheteur', photo: '/ventes/143-jules-verne.jpg' },
  { area: 'Rue de Fénelon', city: 'Gatineau', address: null, type: 'Résidentiel', price: 310000, listPrice: null, daysOnMarket: null, date: '2025-11-23', side: 'acheteur', photo: '/ventes/23-fenelon.jpg' },
  { area: 'Rue Jeannine-Grégoire-Ross', city: 'Gatineau', address: null, type: 'Résidentiel', price: 495000, listPrice: null, daysOnMarket: null, date: '2025-07-04', side: 'acheteur', photo: null },
  { area: 'Rue Traversy', city: 'Gatineau', address: null, type: 'Résidentiel', price: 355000, listPrice: null, daysOnMarket: null, date: '2025-06-27', side: 'acheteur', photo: null },
  { area: 'Rue de Fronsac', city: 'Aylmer', address: null, type: 'Résidentiel', price: 744900, listPrice: null, daysOnMarket: null, date: '2025-05-21', side: 'acheteur', photo: null },
]

/** Vrais avis Google, mot pour mot (fiche Google Maps, 11 déc. 2026). Prénom + initiale seulement. */
export const REVIEWS: Review[] = [
  {
    name: 'Noémie B.',
    context: 'Achat d’une maison',
    rating: 5,
    text: 'Merci énormément à Médéric pour son travail. Une personne a l’écoute de nos besoins, très avenant et il répond très rapidement. Merci énormément Médéric sans toi nous aurions jamais eu cette belle maison. Je recommande Médéric à tous le monde.',
  },
  {
    name: 'Nick R.',
    context: 'Vente',
    rating: 5,
    text: "Un service exceptionnel ! Mederic a été à l'écoute, professionnel et d'une efficacité remarquable du début à la fin. Vente rapide et sans stress. Je recommande 👍🏽",
  },
  {
    name: 'Firas H.',
    context: 'Financement hypothécaire',
    rating: 5,
    text: 'J’ai eu le plaisir de collaborer avec Médéric sur plusieurs transactions dans le cadre de mon travail en financement hypothécaire. C’est toujours super facile de travailler avec lui : il est disponible, rapide dans ses suivis et on voit qu’il est vraiment impliqué dans les dossiers de ses clients. Il fait toujours le nécessaire pour que la transaction avance bien et que tout le monde soit sur la même longueur d’onde. Toujours un plaisir de travailler avec lui, je le recommande sans hésiter! À la prochaine transaction!',
  },
  {
    name: 'Nasser K.',
    context: null,
    rating: 5,
    text: "Médéric est un super courtier immobilier. C'est un agent immobilier adorable, très disponible et d'une grande efficacité. Merci pour votre accompagnement !!!",
  },
  {
    name: 'Maher G.',
    context: null,
    rating: 5,
    text: 'The best there is! I recommend him to everyone',
  },
]

/** Inscriptions en cours (source : remaxvision.ca, page de Médéric, 11 déc. 2026). */
export const LISTINGS: Listing[] = [
  { address: '68, rue de Bourdon', city: 'Gatineau', type: 'Maison à étages', price: 897777, rent: false, beds: 7, baths: 3, photo: '/inscriptions/68-bourdon.jpg',
    url: 'https://www.remax-quebec.com/fr/proprietes/maison-a-vendre-outaouais/68-rue-de-bourdon-gatineau-gatineau-ferme-limbour-limbour-19830929' },
  { address: '253, rue Laval', city: 'Papineauville', type: 'Maison de plain-pied', price: 179000, rent: false, beds: 3, baths: 1, photo: '/inscriptions/253-laval.jpg',
    url: 'https://www.remax-quebec.com/fr/proprietes/maison-a-vendre-outaouais/253-rue-laval-papineauville-15220580' },
  { address: '303-88, rue Front', city: 'Aylmer', type: 'Condo', price: 169900, rent: false, beds: 2, baths: 1, photo: '/inscriptions/303-88-front.jpg',
    url: 'https://www.remax-quebec.com/fr/proprietes/condo-a-vendre/88-rue-front-gatineau-aylmer-mcleod-18343952' },
  { address: '126, rue Laflamme', city: 'Gatineau', type: 'Appartement', price: 1875, rent: true, beds: 3, baths: 1, photo: '/inscriptions/126-laflamme.jpg',
    url: 'https://www.remax-quebec.com/fr/proprietes/condo-a-louer-outaouais/126-rue-laflamme-gatineau-gatineau-hopital-val-boisee-16829108' },
  { address: '203-81, rue Pearson', city: 'Aylmer', type: 'Appartement', price: 1800, rent: true, beds: 2, baths: 1, photo: '/inscriptions/203-81-pearson.jpg',
    url: 'https://www.remax-quebec.com/fr/proprietes/condo-a-louer-outaouais/81-rue-pearson-gatineau-aylmer-mcleod-17765858' },
  { address: '1-11, rue Charlevoix', city: 'Hull', type: 'Appartement', price: 1625, rent: true, beds: 3, baths: 1, photo: '/inscriptions/1-11-charlevoix.jpg',
    url: 'https://www.remax-quebec.com/fr/proprietes/condo-a-louer-outaouais/11-rue-charlevoix-gatineau-hull-ile-de-hull-16774182' },
]

/** Photos qui défilent en fond du haut de page (propriétés mises en marché par Médéric). */
/**
 * Images d'ambiance générées (Higgsfield, 12 et 14 déc. 2026 ; maison de prestige générée, pas une vraie propriété ni une vraie prise de vue). Décor seulement :
 * ce ne sont pas des propriétés à vendre ni des ventes de Médéric.
 */
export const AMBIANCE = {
  hero: '/ambiance/maison-classique.jpg',
  heroMobile: '/ambiance/maison-classique-v.jpg',
  heroVideo: '/ambiance/maison-classique.mp4' as string | null,
  interior: '/ambiance/salon-classique.jpg',
  interiorVideo: '/ambiance/salon-classique.mp4' as string | null,
  aerial: '/ambiance/ete-aerien.jpg',
  aerialVideo: '/ambiance/contact-drone.mp4' as string | null,
}

/** Photo détourée de Médéric, mise en vedette dans le haut de page. */
export const HERO_PERSON: string | null = '/photos/mederic-vedette-4.png'

export const HERO_IMAGES = ['/hero/bourdon.jpg', '/hero/boulonnais.jpg', '/hero/emeraude.jpg', '/hero/coteau.jpg']

/** Réseaux sociaux (vérifiés le 12 déc. 2026) */
export const SOCIALS = {
  instagram: { handle: '@mederic.souccar', url: 'https://www.instagram.com/mederic.souccar/' },
  facebook: { handle: 'Mederic Souccar', url: 'https://www.facebook.com/mederic.souccar' },
  tiktok: { handle: '@mederic.souccar', url: 'https://www.tiktok.com/@mederic.souccar' },
  remax: { handle: 'Fiche RE/MAX Québec', url: 'https://www.remax-quebec.com/fr/courtiers-immobiliers/mederic.souccar' },
}

/** Portrait professionnel, ex. '/photos/mederic.jpg' (fichier dans /public). */
export const PORTRAIT: string | null = '/photos/mederic.jpg'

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
