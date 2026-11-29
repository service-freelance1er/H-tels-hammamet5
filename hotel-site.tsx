'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowDown, ArrowRight, CalendarDays, ChevronDown, Compass, Camera, MapPin, Menu, Minus, Plus, Sparkles, Star, Waves, X } from 'lucide-react'

type SitePage = 'home' | 'chambres' | 'spa' | 'restaurants' | 'experiences' | 'contact' | 'reservation'
const nav = [
  { key: 'home', href: '/', fr: 'Accueil', en: 'Home' },
  { key: 'chambres', href: '/chambres', fr: 'Hébergement', en: 'Rooms & Suites' },
  { key: 'spa', href: '/spa', fr: 'Spa & Bien-être', en: 'Spa & Wellness' },
  { key: 'restaurants', href: '/restaurants', fr: 'Restaurants', en: 'Dining' },
  { key: 'experiences', href: '/experiences', fr: 'Expériences', en: 'Experiences' },
  { key: 'contact', href: '/contact', fr: 'Contact', en: 'Contact' },
]
const content: Record<Exclude<SitePage, 'home'>, { eyebrow: string; title: string; intro: string; image: string; detail: string; cta: string }> = {
  chambres: { eyebrow: 'L’art de recevoir', title: 'Des nuits au bord de la Méditerranée', intro: 'Des chambres lumineuses, des matières naturelles et le bleu infini pour horizon. Chaque détail invite à ralentir.', image: 'photo-1611892440504-42a792e24d32', detail: 'Chambres élégantes · Suites avec terrasse · Vue mer', cta: 'Découvrir nos chambres' },
  spa: { eyebrow: 'Le temps suspend son cours', title: 'Un voyage sensoriel au spa', intro: 'Rituels inspirés de la Méditerranée, hammam traditionnel et soins sur mesure : offrez-vous une parenthèse profondément régénérante.', image: 'photo-1540555700478-4be289fbecef', detail: 'Hammam · Massages · Piscine intérieure · Rituels beauté', cta: 'Réserver un soin' },
  restaurants: { eyebrow: 'Saveurs & soleil', title: 'La Méditerranée à votre table', intro: 'Une cuisine généreuse, les produits de saison et la mer en toile de fond. Du petit-déjeuner en terrasse au dîner sous les étoiles.', image: 'photo-1414235077428-338989a2e8c0', detail: 'Cuisine tunisienne · Méditerranée · Bar & lounge', cta: 'Voir nos restaurants' },
  experiences: { eyebrow: 'Hammamet, autrement', title: 'Des souvenirs qui restent', intro: 'Laissez-vous porter par la douceur du Cap Bon : plage privée, médina lumineuse, escapades en mer et jardins parfumés.', image: 'photo-1500375592092-40eb2168fd21', detail: 'Plage privée · Médina · Sorties en mer · Cap Bon', cta: 'Explorer les expériences' },
  contact: { eyebrow: 'Nous sommes à votre écoute', title: 'Votre escapade commence ici', intro: 'Notre équipe se tient à votre disposition pour préparer un séjour parfaitement à votre image.', image: 'photo-1517248135467-4c7edcad34c4', detail: 'Hammamet, Nabeul · Tunisie · +216 58 200 763', cta: 'Nous écrire' },
  reservation: { eyebrow: 'Votre séjour, en quelques instants', title: 'Réservez votre parenthèse au soleil', intro: 'Choisissez vos dates et le nombre de voyageurs. Notre équipe confirmera votre demande personnellement.', image: 'photo-1571896349842-33c89424de2d', detail: 'Meilleur accueil · Réponse personnalisée · Vue mer', cta: 'Vérifier les disponibilités' },
}

function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Palm Beach Hôtel & Spa, accueil"><span className="brand-mark">PB</span><span className="brand-copy"><strong>PALM BEACH</strong><small>HÔTEL & SPA · HAMMAMET</small></span></Link>
}

function BookingForm({ compact = false }: { compact?: boolean }) {
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [message, setMessage] = useState('')
  const today = new Date().toISOString().slice(0, 10)
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  function submit(form: FormData) {
    const arrival = String(form.get('arrival') || today)
    const departure = String(form.get('departure') || tomorrow)
    if (departure <= arrival) { setMessage('La date de départ doit être après la date d’arrivée.'); return }
    const text = `Bonjour, je souhaite vérifier les disponibilités au Palm Beach Hôtel & Spa. Arrivée : ${arrival}, départ : ${departure}, ${adults} adulte(s), ${children} enfant(s).`
    window.open(`https://wa.me/21658200763?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    setMessage('Votre demande WhatsApp est prête. Notre équipe vous répondra avec plaisir.')
  }
  return <form className={`booking-form ${compact ? 'booking-compact' : ''}`} action={submit}>
    <label className="booking-field"><span>{compact ? 'Arrivée' : 'Date d’arrivée'}</span><span className="input-wrap"><CalendarDays size={16}/><input aria-label="Date d’arrivée" type="date" name="arrival" min={today} defaultValue={today} required /></span></label>
    <label className="booking-field"><span>{compact ? 'Départ' : 'Date de départ'}</span><span className="input-wrap"><CalendarDays size={16}/><input aria-label="Date de départ" type="date" name="departure" min={tomorrow} defaultValue={tomorrow} required /></span></label>
    <div className="booking-field guest-field"><span>Voyageurs</span><div className="guest-controls"><span><b>{adults}</b> adultes</span><button type="button" aria-label="Ajouter un adulte" onClick={() => setAdults(Math.min(8, adults + 1))}><Plus size={15}/></button><button type="button" aria-label="Retirer un adulte" onClick={() => setAdults(Math.max(1, adults - 1))}><Minus size={15}/></button><span className="child-count"><b>{children}</b> enfants</span><button type="button" aria-label="Ajouter un enfant" onClick={() => setChildren(Math.min(6, children + 1))}><Plus size={15}/></button><button type="button" aria-label="Retirer un enfant" onClick={() => setChildren(Math.max(0, children - 1))}><Minus size={15}/></button></div></div>
    <button className="button button-gold booking-submit" type="submit">{compact ? 'Vérifier' : 'Vérifier disponibilité'} <ArrowRight size={17}/></button>
    {message && <p className="booking-message" role="status">{message}</p>}
  </form>
}

function Header({ page }: { page: SitePage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [english, setEnglish] = useState(false)
  return <>
    <div className="topline"><span><MapPin size={13}/> Hammamet, Nabeul · Tunisie</span><span className="topline-right"><a href="tel:+21658200763">+216 58 200 763</a><span className="top-separator">·</span><a href="mailto:reservation@palmbeachhotel.tn">reservation@palmbeachhotel.tn</a><button className="language-toggle" onClick={() => setEnglish(!english)} aria-label="Change language">{english ? 'FR' : 'EN'} <ChevronDown size={12}/></button></span></div>
    <header className="site-header"><Brand/><button className="mobile-menu" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button><nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Navigation principale">{nav.map(item => <Link key={item.key} href={item.href} onClick={() => setMenuOpen(false)} className={page === item.key ? 'nav-active' : ''}>{english ? item.en : item.fr}</Link>)}<Link className="button button-navy nav-book" href="/reservation">{english ? 'Book your stay' : 'Réserver'} <ArrowRight size={15}/></Link></nav></header>
  </>
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div><Brand light/><p className="footer-note">L’élégance méditerranéenne,<br/>les pieds dans le sable.</p></div><div><h3>Explorer</h3>{nav.slice(1, 5).map(n => <Link key={n.key} href={n.href}>{n.fr}</Link>)}</div><div><h3>Nous trouver</h3><p>Hammamet, Nabeul<br/>Tunisie</p><a href="tel:+21658200763">+216 58 200 763</a><a href="mailto:reservation@palmbeachhotel.tn">reservation@palmbeachhotel.tn</a></div><div><h3>Restons en contact</h3><p>Une question ou une envie d’évasion ?</p><a className="footer-whatsapp" href="https://wa.me/21658200763" target="_blank" rel="noreferrer">Écrivez-nous sur WhatsApp <ArrowRight size={15}/></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Camera size={15}/> Instagram</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Palm Beach Hôtel & Spa</span><span>Hammamet · Tunisie</span><a href="https://www.palmbeachhotel.tn">www.palmbeachhotel.tn</a></div></footer>
}

function HomePage() {
  return <><section className="hero"><Image src="/palm-beach-hero.png" alt="Plage privée de l’hôtel, mer turquoise et palmiers à Hammamet" fill priority sizes="100vw" className="hero-image"/><div className="hero-shade"/><div className="hero-content"><p className="eyebrow eyebrow-light"><span/> HAMMAMET · TUNISIE</p><h1>Votre séjour<br/>de rêve à <em>Hammamet</em></h1><p className="hero-subtitle">Là où le bleu de la Méditerranée rencontre l’art de vivre tunisien.</p><Link href="/chambres" className="hero-link">Découvrir l’hôtel <ArrowRight size={17}/></Link></div><a href="#sejour" className="hero-scroll" aria-label="Découvrir la suite"><span>FAITES DÉFILER</span><ArrowDown size={15}/></a><div className="hero-rating"><div className="rating-stars" aria-label="5 étoiles"><Star/><Star/><Star/><Star/><Star/></div><span>UNE ADRESSE D’EXCEPTION</span></div></section>
  <section className="booking-section" id="sejour"><BookingForm/></section>
  <section className="intro-section section-wrap"><div className="intro-copy"><p className="eyebrow">L’INVITATION AU VOYAGE</p><h2>Le bonheur a<br/>un <em>goût de mer.</em></h2></div><div className="intro-detail"><p>Sur les rivages lumineux d’Hammamet, PALM BEACH HÔTEL & SPA vous ouvre les portes d’une échappée rare. Une plage privée, des instants suspendus et l’hospitalité tunisienne dans ce qu’elle a de plus chaleureux.</p><Link href="/experiences" className="text-link">L’esprit Palm Beach <ArrowRight size={16}/></Link></div></section>
  <section className="feature-band"><div className="feature-photo"><Image src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85" alt="Piscine et architecture d’un resort en bord de mer" fill sizes="(max-width: 700px) 100vw, 55vw"/></div><div className="feature-copy"><p className="eyebrow eyebrow-light">LE PRIVILÈGE DU BORD DE MER</p><h2>La mer pour<br/>seule <em>horizon.</em></h2><p>Le matin, le soleil s’invite sur votre terrasse. L’après-midi s’étire sur le sable chaud. Le soir, la Méditerranée se pare d’or.</p><Link href="/chambres" className="button button-outline-light">Nos chambres & suites <ArrowRight size={16}/></Link><div className="feature-seal"><Waves size={21}/><span>PLAGE<br/>PRIVÉE</span></div></div></section>
  <section className="experience-grid-section section-wrap"><div className="section-heading"><div><p className="eyebrow">VOTRE ART DE VIVRE</p><h2>Des journées à <em>votre rythme.</em></h2></div><Link href="/experiences" className="text-link">Toutes les expériences <ArrowRight size={16}/></Link></div><div className="experience-grid"><ExperienceCard image="photo-1540555700478-4be289fbecef" title="Spa & bien-être" sub="Le luxe de prendre son temps" href="/spa"/><ExperienceCard image="photo-1414235077428-338989a2e8c0" title="À table" sub="La Méditerranée en partage" href="/restaurants"/><ExperienceCard image="photo-1500375592092-40eb2168fd21" title="Hammamet & alentours" sub="Un ailleurs tout proche" href="/experiences"/></div></section>
  <section className="quote-section"><Sparkles size={19}/><p>« Il y a des lieux qui vous ressemblent<br/>avant même que vous les connaissiez. »</p><span>PALM BEACH HÔTEL & SPA · HAMMAMET</span></section></>
}

function ExperienceCard({ image, title, sub, href }: { image: string; title: string; sub: string; href: string }) {
  return <Link href={href} className="experience-card"><div className="card-image"><Image src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=80`} alt="" fill sizes="(max-width: 700px) 90vw, 33vw"/></div><div className="card-copy"><div><h3>{title}</h3><p>{sub}</p></div><span className="round-arrow"><ArrowRight size={17}/></span></div></Link>
}

function InnerPage({ page }: { page: Exclude<SitePage, 'home'> }) {
  const item = content[page]
  return <><section className="inner-hero"><Image src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=2200&q=85`} alt="" fill priority sizes="100vw"/><div className="inner-shade"/><div className="inner-title"><p className="eyebrow eyebrow-light"><span/>{item.eyebrow}</p><h1>{item.title}</h1><p>{item.intro}</p></div></section><section className="inner-body section-wrap"><div className="inner-feature"><div className="inner-icon"><Compass size={23}/></div><div><p className="eyebrow">PALM BEACH HÔTEL & SPA · HAMMAMET</p><h2>Tout commence<br/>par <em>une attention.</em></h2><p className="inner-detail">{item.detail}</p></div></div><div className="inner-aside"><p>Profitez d’un accueil attentionné et d’un cadre privilégié, entre jardin méditerranéen et mer turquoise. Notre équipe est à votre écoute pour imaginer avec vous une expérience inoubliable.</p>{page === 'reservation' ? <BookingForm compact/> : <Link href={page === 'contact' ? 'https://wa.me/21658200763' : '/reservation'} className="button button-navy" target={page === 'contact' ? '_blank' : undefined} rel={page === 'contact' ? 'noreferrer' : undefined}>{item.cta} <ArrowRight size={16}/></Link>}</div></section><section className="inner-perks"><div><Waves/><span>Plage privée<br/><small>Les pieds dans le sable</small></span></div><div><Sparkles/><span>Art de vivre<br/><small>Le sens du détail</small></span></div><div><Star/><span>Accueil tunisien<br/><small>Une hospitalité sincère</small></span></div></section></>
}

export function HotelSite({ page = 'home' }: { page?: SitePage }) {
  return <><Header page={page}/><main>{page === 'home' ? <HomePage/> : <InnerPage page={page}/>}<section className="cta-strip"><div><p className="eyebrow eyebrow-light">VOTRE PROCHAINE ÉCHAPPÉE</p><h2>Hammamet vous <em>attend.</em></h2></div><Link href="/reservation" className="button button-gold">Réserver votre séjour <ArrowRight size={16}/></Link></section></main><Footer/><a className="floating-whatsapp" href="https://wa.me/21658200763" target="_blank" rel="noreferrer" aria-label="Contacter les réservations sur WhatsApp"><span>Réservations</span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.84 11.84 0 0 0 12.08 0C5.48 0 .11 5.37.11 11.97c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.96 11.96 0 0 0 5.88 1.5h.01c6.6 0 11.97-5.37 11.98-11.97a11.9 11.9 0 0 0-3.55-8.42ZM12.09 21.84a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.68.97.98-3.59-.23-.37a9.83 9.83 0 0 1-1.51-5.28c0-5.46 4.45-9.9 9.91-9.9a9.84 9.84 0 0 1 7.01 2.91 9.84 9.84 0 0 1 2.9 7.02c0 5.46-4.45 9.9-9.97 9.9Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.48.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.08-.13-.27-.2-.57-.35Z"/></svg></a></>
}
