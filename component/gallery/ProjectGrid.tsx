"use client"

import React from "react"
import { motion, useReducedMotion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

const projectsData = [
  { id: 1, type: "featured", image: "https://dg2suxnbcr839.cloudfront.net/public/rone001/website_media/gallery-1.png", badge: "Home", title: "Residential Rooftop" },
  { id: 2, type: "small", image: "https://dg2suxnbcr839.cloudfront.net/public/rone001/website_media/gallery-2.png", badge: "Team", title: "Installation in Progress" },
  { id: 3, type: "small", image: "https://dg2suxnbcr839.cloudfront.net/public/rone001/website_media/gallery-3.png", badge: "Tech", title: "Tier-1 Solar Panels" },
  { id: 4, type: "wide", image: "https://dg2suxnbcr839.cloudfront.net/public/rone001/website_media/gallery-4.png", badge: "Industrial", title: "Industrial Rooftop Plant" },
  { id: 5, type: "small", image: "https://dg2suxnbcr839.cloudfront.net/public/rone001/website_media/gallery-5.png", badge: "Service", title: "O&M & Cleaning Services" },
  { id: 6, type: "small", image: "https://dg2suxnbcr839.cloudfront.net/public/rone001/website_media/gallery-6.png", badge: "Utility", title: "Solar Farm, Rajasthan" }
]

const cardAspectRatios = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[4/3]",
]

export default function ProjectGrid() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="bg-white py-12 font-inter sm:py-16 lg:py-20" aria-label="Solar project gallery">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3">
          {projectsData.map((project, index) => (
            <motion.figure
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group mb-5 inline-block w-full break-inside-avoid overflow-hidden rounded-[24px] border border-slate-200/70 bg-white p-2 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-200/60 sm:mb-6"
            >
              <div className={`relative overflow-hidden rounded-[18px] bg-slate-100 ${cardAspectRatios[index]}`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
                <Badge className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-800 shadow-sm backdrop-blur-md">
                  {project.badge}
                </Badge>
                <span aria-hidden="true" className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/20 text-[11px] font-semibold text-white backdrop-blur-md">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <figcaption className="flex items-center gap-3 px-3 py-5 sm:px-4">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#1E88E5]" />
                <h3 className="font-poppins text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
                  {project.title}
                </h3>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
