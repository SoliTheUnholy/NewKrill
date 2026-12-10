"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"

const statement = "A good website makes the next step obvious. We bring the words, design and development together so people can find your work, choose a product or get in touch."
const words = statement.split(" ")

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const start = index / words.length * 0.82
  const opacity = useTransform(progress, [start, start + 0.18], [0.3, 1])
  return <motion.span style={{ opacity }} className="motion-reduce:opacity-100!">{word} </motion.span>
}

export function WordReveal() {
  const paragraph = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: paragraph, offset: ["start 85%", "end 55%"] })
  return (
    <section id="why-krill" className="mx-auto grid max-w-[96rem] scroll-mt-20 items-baseline gap-5 lg:grid-cols-[1fr_3fr] px-[7vw] py-[clamp(5rem,11vw,12rem)]">
      <h2 className="mb-7 text-sm font-medium uppercase tracking-[.16em]">The difference</h2>
      <p ref={paragraph} className="max-w-[26ch] text-[clamp(2.25rem,3.8vw,4.5rem)] leading-[1.07] font-medium tracking-[-.055em]">
        <span className="sr-only">{statement}</span>
        <span aria-hidden="true">{words.map((word, index) => <Word key={index} word={word} index={index} progress={scrollYProgress} />)}</span>
      </p>
    </section>
  )
}
