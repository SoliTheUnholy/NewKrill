"use client"

import { useRef } from "react"
import { ArrowUp } from "lucide-react"
import { motion, useScroll, useTransform } from "motion/react"
import { ProjectLink } from "./project-link"
import styles from "./reveal-footer.module.css"

export function RevealFooter() {
  const footer = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: footer, offset: ["start end", "end end"] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1])
  return (
    <footer ref={footer} className={styles.footer}>
      <motion.div style={{ opacity }} className={styles.panel}>
        <h2>What are we<br /><em>building?</em></h2>
        <ProjectLink />
        <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-4 text-sm">
          <span>Krill Studio</span>
          <a href="#top" className="inline-flex items-center gap-2">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </motion.div>
    </footer>
  )
}
