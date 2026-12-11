import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ServicePage from "@/component/services/ServicePage"
import { servicesData } from "@/lib/services"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return servicesData.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = servicesData.find((item) => item.slug === slug)
  if (!service) notFound()

  const title = service.metaTitle
  const description = service.metaDescription
  const url = `https://www.r1power.com${service.href}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "R-One Power",
      locale: "en_IN",
      url,
      title,
      description,
      images: [new URL(service.image, "https://www.r1power.com").href],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL(service.image, "https://www.r1power.com").href],
    },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const service = servicesData.find((item) => item.slug === slug)
  if (!service) notFound()
  return <ServicePage serviceId={service.id} />
}
