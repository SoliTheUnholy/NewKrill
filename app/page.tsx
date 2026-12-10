import type { Metadata } from "next"
import { ScrollZoomHero } from "@/components/landing/scroll-zoom-hero"
import { WordReveal } from "@/components/landing/word-reveal"
import { ServicesGallery } from "@/components/landing/services-gallery"
import { ScrollTextLines } from "@/components/landing/scroll-text-lines"
import { ProcessParallax } from "@/components/landing/process-parallax"
import { RevealFooter } from "@/components/landing/reveal-footer"

export const metadata: Metadata = {
  title: "Krill — Web design studio",
  description: "Independent web design and development for brand websites, online stores and web apps. Start with a short project brief.",
}

export default function HomePage() {
  return (
    <div id="top" className="isolate -mt-[4.75rem] sm:-mt-20">
      <main>
        <ScrollZoomHero />
        <div className="relative z-10 bg-background md:motion-safe:-mt-[100svh]">
          <ScrollTextLines />
          <WordReveal />
          <ServicesGallery />
          <ProcessParallax />
        </div>
      </main>
      <RevealFooter />
    </div>
  )
}
