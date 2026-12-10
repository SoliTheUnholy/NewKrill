"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

const lines = ["Brand websites   /   Online stores   /   Web apps", "Strategy   /   Design   /   Development"]

export function ScrollTextLines() {
  const section = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] })
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"])
  const right = useTransform(scrollYProgress, [0, 1], ["-24%", "-2%"])
  return (
    <div id="studio-services" ref={section} className="scroll-mt-20 overflow-clip border-y border-border bg-card py-6 text-[clamp(2rem,4.4vw,5rem)] leading-[1.07] tracking-[-.05em] sm:py-10">
      <p className="sr-only">Strategy, design and development for brand websites, online stores and web apps.</p>
      {lines.map((line, index) => (
        <motion.p key={line} aria-hidden="true" style={{ x: index ? right : left }} className={`w-max whitespace-pre motion-reduce:transform-none! ${index ? "font-serif italic text-primary" : "font-medium"}`}>
          {Array.from({ length: 4 }, (_, i) => <span key={i}>{line}   /   </span>)}
        </motion.p>
      ))}
    </div>
  )
}
