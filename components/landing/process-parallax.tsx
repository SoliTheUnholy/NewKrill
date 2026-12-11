"use client"

import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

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
    <section id="process" ref={section} aria-labelledby="process-title" className="relative grid scroll-mt-16 items-start gap-[5vw] bg-background px-[7vw] py-[clamp(4rem,7vw,8rem)] min-[800px]:grid-cols-2">
      <div className="relative min-h-84 overflow-clip rounded-[.6rem] bg-blue-950 text-white perspective-[900px] min-[800px]:h-[65svh] min-[800px]:motion-safe:[@media(height>510px)]:sticky min-[800px]:motion-safe:[@media(height>510px)]:top-24">
        <motion.div className="absolute inset-0 transform-3d motion-reduce:transform-none!" style={{ rotateY, rotateX }}>
          <motion.div className="absolute -inset-[18%] transform-3d bg-blue-700 motion-reduce:transform-none!" style={{ y: backgroundY, z: -60 }}>
            <Image src="/studio/gallery.webp" alt="" fill sizes="(min-width: 800px) 46vw, 100vw" className="object-cover opacity-80 mix-blend-luminosity" />
          </motion.div>
          <motion.div className="absolute top-[13%] right-[12%] h-[49%] w-[52%] border-[.45rem] border-white bg-white shadow-[0_1.5rem_2rem_#0004] motion-reduce:transform-none!" style={{ y: printY, z: 45, rotate: -5 }}>
            <Image src="/studio/figure.webp" alt="" fill sizes="(min-width: 800px) 23vw, 48vw" className="object-cover" />
          </motion.div>
          <motion.h2 id="process-title" style={{ y: titleY, z: 70 }} className="absolute bottom-[10%] left-[10%] text-[clamp(3.8rem,6.4vw,7rem)] leading-[.9] tracking-[-.075em] text-blue-950 motion-reduce:transform-none!">How it<br /><em className="font-[Georgia,serif] font-normal">works.</em></motion.h2>
        </motion.div>
      </div>
      <ol className="grid gap-8 min-[800px]:gap-[10svh]">
        {steps.map(([title, detail], index) => (
          <li key={title} className="relative grid min-h-60 content-center border-t-2 border-blue-300 bg-blue-50 p-[clamp(1.6rem,4vw,4rem)] text-blue-950 even:bg-blue-100 last:bg-blue-200 min-[800px]:min-h-[50svh] motion-safe:[@media(height>510px)]:sticky motion-safe:[@media(height>510px)]:top-24 motion-safe:[@media(height>510px)]:even:top-28 motion-safe:[@media(height>510px)]:last:top-32">
            <span className="font-mono text-sm">Step 0{index + 1}</span>
            <h3 className="mt-6 mb-[.8rem] text-[clamp(1.9rem,3.8vw,4rem)] leading-none tracking-[-.06em]">{title}</h3>
            <p className="max-w-[38ch] leading-normal">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
