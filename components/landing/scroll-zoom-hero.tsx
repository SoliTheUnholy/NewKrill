"use client"

import { useRef, useState } from "react"
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react"
import { ArrowDown } from "lucide-react"
import { HomeBackground } from "@/app/home-background"
import { ProjectLink } from "./project-link"
import styles from "./hero.module.css"

export function ScrollZoomHero() {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  const [backgroundPaused, setBackgroundPaused] = useState(false)
  useMotionValueEvent(scrollYProgress, "change", progress => {
    const previous = scrollYProgress.getPrevious() ?? 0
    if ((progress > 0.02) !== (previous > 0.02)) setBackgroundPaused(progress > 0.02)
  })
  const transform = useTransform(scrollYProgress, [0, 1], ["scale(1)", "scale(1.5)"])
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0])
  const filter = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(10px)"])
  const y = useTransform(scrollYProgress, [0, 0.5], ["0%", "-30%"])
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])

  return (
    <section ref={section} aria-labelledby="hero-title" className="relative motion-safe:min-h-[200svh]">
      <div className={styles.stage}>
        <motion.div aria-hidden="true" className={styles.visual} style={{ transform, filter, opacity }}>
          <HomeBackground paused={backgroundPaused} />
        </motion.div>
        <motion.div style={{ y, opacity: textOpacity }} className={styles.copy}>
          <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[.2em]"><span aria-hidden="true" className="h-px w-9 bg-blue-200" /> Independent web design studio</p>
          <h1 id="hero-title" className={styles.title}>A sharper<br /><em>web presence.</em></h1>
          <p className="my-7 max-w-[36ch] text-lg leading-snug text-white sm:text-xl">Krill designs brand sites, online stores and web apps. Tell us about your project in three quick questions.</p>
          <ProjectLink />
        </motion.div>
        <a href="#studio-services" className={styles.scroll}><ArrowDown size={16} aria-hidden="true" /> Explore the studio</a>
      </div>
    </section>
  )
}
