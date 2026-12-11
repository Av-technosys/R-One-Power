"use client"

import React, { useLayoutEffect, useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import gallery01 from "@/public/optimized/gallery/IMG-20261029-WA0019.webp"
import gallery02 from "@/public/optimized/gallery/IMG-20261029-WA0022.webp"
import gallery03 from "@/public/optimized/gallery/IMG-20261029-WA0024.webp"
import gallery04 from "@/public/optimized/gallery/IMG-20261029-WA0026.webp"
import gallery05 from "@/public/optimized/gallery/IMG-20261029-WA0028.webp"
import gallery06 from "@/public/optimized/gallery/IMG-20261211-WA0020.webp"
import gallery07 from "@/public/optimized/gallery/IMG-20261211-WA0021.webp"
import gallery08 from "@/public/optimized/gallery/IMG-20261211-WA0022.webp"
import gallery09 from "@/public/optimized/gallery/IMG-20261211-WA0024.webp"
import gallery10 from "@/public/optimized/gallery/IMG-20261211-WA0026.webp"
import gallery11 from "@/public/optimized/gallery/IMG-20261211-WA0027.webp"
import gallery12 from "@/public/optimized/gallery/IMG-20261211-WA0031.webp"
import gallery13 from "@/public/optimized/gallery/IMG-20261211-WA0032.webp"

const projectsData = [
  { id: 10, image: gallery10, badge: "Rooftop Solar", title: "Solar Panel Array" },
  { id: 1, image: gallery01, badge: "Structure", title: "Rooftop Solar Mounting Structure" },
  { id: 8, image: gallery08, badge: "Equipment", title: "Solar Inverter Installation" },
  { id: 5, image: gallery05, badge: "Structure", title: "Elevated Solar Structure Detail" },
  { id: 6, image: gallery06, badge: "Rooftop Solar", title: "Rooftop Solar Panel Installation" },
  { id: 3, image: gallery03, badge: "Structure", title: "Elevated Rooftop Framework" },
  { id: 13, image: gallery13, badge: "Equipment", title: "Solar Inverter & Metering Setup" },
  { id: 4, image: gallery04, badge: "Structure", title: "Rooftop Mounting Layout" },
  { id: 12, image: gallery12, badge: "Rooftop Solar", title: "Beneath the Solar Canopy" },
  { id: 9, image: gallery09, badge: "Equipment", title: "Inverter & Electrical Setup" },
  { id: 2, image: gallery02, badge: "Structure", title: "Solar Structure Installation" },
  { id: 7, image: gallery07, badge: "Rooftop Solar", title: "Solar Array Overview" },
  { id: 11, image: gallery11, badge: "Rooftop Solar", title: "Rooftop Solar Project View" },
]

export default function ProjectGrid() {
  const reduceMotion = useReducedMotion()
  const gridRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    // Measure the full card so each photo retains its natural proportions.
    const cards = grid.querySelectorAll<HTMLElement>("[data-masonry-card]")
    const fitCard = (card: HTMLElement) => {
      const figure = card.parentElement
      if (figure) figure.style.gridRowEnd = `span ${Math.ceil(card.getBoundingClientRect().height)}`
    }
    const observer = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => fitCard(target as HTMLElement))
    })
    cards.forEach((card) => {
      fitCard(card)
      observer.observe(card)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-white py-12 font-inter sm:py-16 lg:py-20" aria-label="Solar project gallery">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div ref={gridRef} className="grid grid-flow-dense auto-rows-[1px] grid-cols-1 items-start gap-x-5 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
          {projectsData.map((project) => (
            <motion.figure
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="min-w-0"
            >
              <div data-masonry-card className="pb-5 sm:pb-6">
                <div className="group overflow-hidden rounded-[24px] border border-slate-200/70 bg-white p-2 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-200/60">
              <div className="relative overflow-hidden rounded-[18px] bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="block h-auto w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
                <Badge className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-800 shadow-sm backdrop-blur-md">
                  {project.badge}
                </Badge>
              </div>

              <div className="flex items-center gap-3 px-3 py-5 sm:px-4">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#1E88E5]" />
                <h3 className="font-poppins text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
                  {project.title}
                </h3>
              </div>
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
