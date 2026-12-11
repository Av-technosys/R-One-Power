import type { Metadata } from 'next'
import ServicePage from '@/component/services/ServicePage'

export const metadata: Metadata = {
  title: 'Solar installation Services Across India | R-One Power',
  description:
    "Browse R-One Power's solar installation services across India, including residential, commercial & industrial, battery storage, AMC and net metering.",
  alternates: {
    canonical: 'https://www.r1power.com/services',
  },
  openGraph: {
    type: 'website',
    siteName: 'R-One Power',
    url: 'https://www.r1power.com/services',
    title: 'Solar installation Services Across India | R-One Power',
    description:
      "Browse R-One Power's solar installation services across India, including residential, commercial & industrial, battery storage, AMC and net metering.",
    images: [
      'https://www.r1power.com/_next/static/media/service-bg.181nka5a7anhe.jpg',
    ],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solar installation Services Across India | R-One Power',
    description:
      "Browse R-One Power's solar installation services across India, including residential, commercial & industrial, battery storage, AMC and net metering.",
    images: [
      'https://www.r1power.com/_next/static/media/service-bg.181nka5a7anhe.jpg',
    ],
  },
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>
}) {
  const { tab } = await searchParams
  return <ServicePage serviceId={typeof tab === 'string' ? tab : undefined} />
}
