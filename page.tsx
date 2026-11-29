import { notFound } from 'next/navigation'
import { HotelSite } from '@/components/hotel-site'

const pages = ['chambres', 'spa', 'restaurants', 'experiences', 'contact', 'reservation'] as const

export function generateStaticParams() {
  return pages.map((slug) => ({ slug }))
}

export default async function HotelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!pages.includes(slug as (typeof pages)[number])) notFound()
  return <HotelSite page={slug as (typeof pages)[number]} />
}
