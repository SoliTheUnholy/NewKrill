"use client"

import { useRef } from "react"
import {
	motion,
	useScroll,
	useTransform,
} from "motion/react"
import { ArrowDown } from "lucide-react"
import { HomeBackground } from "@/app/home-background"
import { ProjectLink } from "./project-link"

export function ScrollZoomHero() {
	const section = useRef<HTMLElement>(null)
	const { scrollYProgress } = useScroll({
		target: section,
		offset: ["start start", "end end"],
	})

	const transform = useTransform(
		scrollYProgress,
		[0, 1],
		["scale(1)", "scale(1.5)"],
	)
	const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0])
	const filter = useTransform(
		scrollYProgress,
		[0, 1],
		["blur(0px)", "blur(10px)"],
	)
	const y = useTransform(scrollYProgress, [0, 0.5], ["0%", "-30%"])
	const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])

	return (
		<section
			ref={section}
			aria-labelledby="hero-title"
			className="relative motion-safe:min-h-[200svh]"
		>
			<div className="relative isolate grid min-h-svh grid-rows-[1fr_auto] items-end overflow-clip bg-background text-foreground motion-safe:sticky motion-safe:top-0 md:grid-rows-1">
				<motion.div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 z-0  motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:filter-none!"
					style={{ transform, filter, opacity }}
				>
					<HomeBackground />
				</motion.div>
				<motion.div
					style={{ y, opacity: textOpacity }}
					className="relative z-10 mx-auto w-full max-w-[100rem] min-w-0 px-[6vw] pt-28 pb-8 focus-within:opacity-100! motion-reduce:transform-none! motion-reduce:opacity-100! md:px-[7vw] md:pt-32 md:pb-[clamp(6.5rem,15vh,12rem)]"
				>
					<p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[.2em]">
						<span
							aria-hidden="true"
							className="h-[2] w-9 bg-foreground"
						/>{" "}
						Independent web design studio
					</p>
					<h1
						id="hero-title"
						className="text-[clamp(2.75rem,12vw,5rem)] leading-[.98] font-medium tracking-[-.075em] md:text-[clamp(4.1rem,8.5vw,9.5rem)] md:leading-[.91]"
					>
						A sharper
						<br />
						<em className="font-[Georgia,serif] font-normal">web presence.</em>
					</h1>
					<p className="my-7 max-w-[36ch] text-lg leading-snug text-foreground sm:text-xl">
						Krill designs brand sites, online stores and web apps. Tell us about
						your project in three quick questions.
					</p>
					<ProjectLink />
				</motion.div>
				<a
					href="#studio-services"
					className="relative z-10 mx-[6vw] flex items-center gap-[.6rem] border-t border-white/45 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-[.82rem] md:absolute md:inset-x-[7vw] md:bottom-6 md:mx-0 md:pt-[.9rem] md:pb-0"
				>
					<ArrowDown
						size={16}
						aria-hidden="true"
					/>{" "}
					Explore the studio
				</a>
			</div>
		</section>
	)
}
