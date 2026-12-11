"use client"

import { useRef } from "react"
import { ArrowUp } from "lucide-react"
import { motion, useScroll, useTransform } from "motion/react"
import { ProjectLink } from "./project-link"

export function RevealFooter() {
  const footer = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: footer, offset: ["start end", "end end"] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1])
  return (
    <footer ref={footer} className="relative bg-blue-950 text-white [clip-path:inset(0)] motion-safe:[@media(height>510px)]:h-[max(28rem,72svh)]">
      <motion.div style={{ opacity }} className="inset-x-0 bottom-0 flex flex-col justify-center px-[7vw] pt-16 pb-8 motion-safe:[@media(height>510px)]:fixed motion-safe:[@media(height>510px)]:h-[max(28rem,72svh)] motion-safe:[@media(height>510px)]:pt-8 motion-reduce:opacity-100! [@media(max-height:510px)]:opacity-100!">
        <h2 className="mb-[1.65rem] text-[clamp(4rem,9vw,10rem)] leading-[.91] font-medium tracking-[-.075em]">What are we<br /><em className="font-[Georgia,serif] font-normal text-blue-200">building?</em></h2>
        <ProjectLink />
        <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-4 text-sm">
          <span>Krill Studio</span>
          <a href="#top" className="inline-flex items-center gap-2">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </motion.div>
    </footer>
  )
}
