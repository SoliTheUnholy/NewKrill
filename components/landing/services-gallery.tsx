"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { easeInOut, motion, useScroll, useTransform } from "motion/react"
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
    <section id="work" ref={section} aria-labelledby="services-title" className="relative bg-card text-foreground motion-reduce:h-auto! [@media(max-height:510px)]:h-auto!" style={{ height: `calc(100svh + ${travel}px)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-[clamp(1.2rem,4vh,3rem)] overflow-clip pt-20 pb-4 motion-reduce:relative motion-reduce:h-auto motion-reduce:pb-20 [@media(max-height:510px)]:relative [@media(max-height:510px)]:h-auto [@media(max-height:510px)]:pb-20">
        <h2 id="services-title" className="mx-[7vw] text-[clamp(2.6rem,6.6vw,7.5rem)] leading-none font-medium tracking-[-.075em]">What we build<span className="text-primary">.</span></h2>
        <div ref={frame} className="w-full overflow-clip">
          <motion.div ref={track} style={{ x }} className="flex w-max gap-[2.5vw] px-[7vw] max-[600px]:gap-[4vw] motion-reduce:grid motion-reduce:w-full motion-reduce:transform-none! motion-reduce:gap-12 [@media(max-height:510px)]:grid [@media(max-height:510px)]:w-full [@media(max-height:510px)]:transform-none! [@media(max-height:510px)]:gap-12">
            {services.map(({ title, description, kind }) => (
              <article key={title} className="w-[min(67vw,58rem)] max-[600px]:w-[80vw] motion-reduce:w-full [@media(max-height:510px)]:w-full">
                <ServicePreview kind={kind} />
                <h3 className="mt-4 text-[clamp(1.6rem,3vw,3.2rem)] leading-none tracking-[-.045em]">{title}</h3>
                <p className="mt-[.6rem] max-w-[48ch] text-[clamp(.95rem,1.3vw,1.2rem)] leading-[1.45] text-muted-foreground">{description}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
