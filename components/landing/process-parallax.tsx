"use client"

import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import styles from "./process-parallax.module.css"

const steps = [
  ["Tell us what you need", "Start with a short questionnaire about your site, your audience and when you want to launch."],
  ["Shape the design", "Review the structure, words and visual direction with us while there’s still room to explore."],
  ["Try it before launch", "Walk through the working site on your own devices. We refine the details together and hand you the controls."],
]

export function ProcessParallax() {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"])
  const printY = useTransform(scrollYProgress, [0, 1], ["19%", "-19%"])
  const titleY = useTransform(scrollYProgress, [0, 1], [22, -22])
  const rotateY = useTransform(scrollYProgress, [0, 1], [-7, 7])
  const rotateX = useTransform(scrollYProgress, [0, 1], [5, -5])
  return (
    <section id="process" ref={section} aria-labelledby="process-title" className={styles.process}>
      <div className={styles.image}>
        <motion.div className={styles.scene} style={{ rotateY, rotateX }}>
          <motion.div className={styles.back} style={{ y: backgroundY, z: -60 }}>
            <Image src="/studio/gallery.webp" alt="" fill sizes="(min-width: 800px) 46vw, 100vw" />
          </motion.div>
          <motion.div className={styles.detail} style={{ y: printY, z: 45, rotate: -5 }}>
            <Image src="/studio/figure.webp" alt="" fill sizes="(min-width: 800px) 23vw, 48vw" />
          </motion.div>
          <motion.h2 id="process-title" style={{ y: titleY, z: 70 }}>How it<br /><em>works.</em></motion.h2>
        </motion.div>
      </div>
      <ol className={styles.steps}>
        {steps.map(([title, detail], index) => (
          <li key={title}>
            <span className="font-mono text-sm">Step 0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
