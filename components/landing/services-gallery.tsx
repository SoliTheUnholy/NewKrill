"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { easeInOut, motion, useScroll, useTransform } from "motion/react"
import styles from "./services-gallery.module.css"
import { ServicePreview, type ServiceKind } from "./service-preview"

const services: { title: string; description: string; kind: ServiceKind }[] = [
  { title: "Brand websites", description: "Give prospective clients a clear picture of your work and a direct way to enquire.", kind: "brand" },
  { title: "Online stores", description: "Bring product photography, sizing and checkout into one considered buying experience.", kind: "store" },
  { title: "Web apps", description: "Turn a spreadsheet or a repeatable workflow into a tool built around your team.", kind: "app" },
]

export function ServicesGallery() {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)
  useLayoutEffect(() => {
    const viewport = frame.current!
    const rail = track.current!
    const measure = () => setTravel(Math.max(0, rail.scrollWidth - viewport.clientWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    observer.observe(rail)
    measure()
    return () => observer.disconnect()
  }, [])
  // Blend the sideways movement with vertical travel on either side of the pin.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 18%", "end 82%"] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel], { ease: easeInOut })

  return (
    <section id="work" ref={section} aria-labelledby="services-title" className={styles.gallery} style={{ height: `calc(100svh + ${travel}px)` }}>
      <div className={styles.sticky}>
        <h2 id="services-title" className={styles.heading}>What we build<span>.</span></h2>
        <div ref={frame} className={styles.frame}>
          <motion.div ref={track} style={{ x }} className={styles.track}>
            {services.map(({ title, description, kind }) => (
              <article key={title} className={styles.card}>
                <ServicePreview kind={kind} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
