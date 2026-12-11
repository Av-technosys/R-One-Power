"use client"

import Link from "next/link"
import { IconBrandWhatsapp, IconPhone, IconChevronDown } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import MobileMenu from "./MobileMenu"
import { servicesData } from "@/lib/services"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null
  }

  const isLightHeader = pathname?.startsWith("/blog")

  const headerSurfaceClass = scrolled
    ? "bg-white/80 backdrop-blur-md"
    : isLightHeader
    ? "bg-white/70 backdrop-blur-md"
    : "bg-transparent"

  const headerBgClass = scrolled
    ? `${headerSurfaceClass} text-[#1E88E5] shadow-sm`
    : isLightHeader
    ? `${headerSurfaceClass} text-gray-800 shadow-xs border-b border-gray-100/70`
    : `${headerSurfaceClass} text-white`

  const navTextClass = `${scrolled ? "text-gray-700" : isLightHeader ? "text-gray-800" : "text-white hover:text-[#FDEA00] focus-visible:text-[#FDEA00]"} transition-colors duration-200`

  return (
    <header className={`fixed mx-auto top-0 left-0 right-0 font-inter z-50 flex items-center justify-between px-4 md:px-10 py-1 2xl:py-2 transition-all duration-300 ${headerBgClass}`}>
      
      {/* Logo Section - Alignment Fixed */}
      <div className="flex items-center shrink-0">
        <Link href="/">
          <img 
            src="https://dg2suxnbcr839.cloudfront.net/public/rone001/website_media/main-logo.png"
            alt="R-One Power" 
            className="h-10 md:h-14 w-auto object-contain transition-transform hover:scale-105"
          />
        </Link>
      </div>

      {/* Desktop Navigation - Pure Centered Alignment */}
      <nav className="hidden md:flex items-center gap-6 lg:gap-10 text-sm font-semibold mt-2">
        {["Home", "About", "Services", "Gallery", "Blog", "Contact"].map((item) => item === "Services" ? (
          <details
            key={item}
            className="relative"
            onMouseEnter={(event) => { event.currentTarget.open = true }}
            onMouseLeave={(event) => { event.currentTarget.open = false }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false
                event.currentTarget.querySelector("summary")?.focus()
              }
            }}
          >
            <summary className={`${navTextClass} relative group flex cursor-pointer list-none items-center gap-1 py-2 [&::-webkit-details-marker]:hidden`}>
              Services <IconChevronDown size={16} />
            </summary>
            <div className="absolute left-0 top-full w-60 rounded-xl border border-gray-100 bg-white py-2 text-gray-700 shadow-xl">
              {servicesData.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  aria-current={pathname === service.href ? "page" : undefined}
                  onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                  className="group block px-5 py-3"
                >
                  <span className="relative inline-block pb-1">
                    {service.tabLabel}
                    <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#FDEA00] transition-all group-hover:w-full group-focus-visible:w-full" />
                  </span>
                </Link>
              ))}
            </div>
          </details>
        ) : (
          <Link 
            key={item}
            href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`} 
            className={`${navTextClass} transition-all relative group py-2`}
          >
            {item}
            <span aria-hidden="true" className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FDEA00] transition-all group-hover:w-full group-focus-visible:w-full"></span>
          </Link>
        ))}
      </nav>

      {/* Action Buttons & Mobile Menu */}
      <div className="flex items-center gap-3 lg:gap-5 mt-2">
        {/* WhatsApp - Only visible on Large Screens */}
        <Link
          href="https://wa.me/919660077814?text=Hello%20R-One%20Power,%20I%20want%20to%20know%20more%20about%20your%20solar%20services."
          target="_blank"
          className={`hidden xl:flex items-center gap-2 text-sm font-medium hover:text-green-600 transition-colors ${
            scrolled || isLightHeader ? "text-gray-700" : "text-white"
          }`}
        >
          <IconBrandWhatsapp size={22} className="text-green-500" />
          <span>Chat on WhatsApp</span>
        </Link>

        {/* Call Button - Hidden on very small screens, visible from sm up */}
      <a href="tel:+919660077814">
  <Button className="hidden sm:flex bg-[#1E88E5] bg-linear-to-r from-[#1E88E5] to-[#157DC0] rounded-md gap-2 items-center px-5 py-4 shadow-md shadow-blue-500/20 transition-all active:scale-95">
    <IconPhone size={18} />
    <span className="md:block hidden font-bold">
      +91 96600 77814
    </span>
  </Button>
</a>

        {/* The Mobile Drawer Trigger */}
        <MobileMenu />
      </div>
    </header>
  )
}
