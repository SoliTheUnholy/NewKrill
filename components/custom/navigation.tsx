"use client"

import {
	motion,
	MotionConfig,
	useMotionValueEvent,
	useScroll,
} from "motion/react"
import { useSelectedLayoutSegment } from "next/navigation"
import { useId, useRef, useState } from "react"

import Logo from "@/components/custom/logo"
import ThemeToggle from "@/components/custom/theme-toggle"
import User from "@/components/custom/user"
import { cn } from "@/lib/utils"

const landingLinks = [
	{ href: "#work", label: "What we build" },
	{ href: "#process", label: "How it works" },
	{ href: "#why-krill", label: "The difference" },
]

export default function Navbar() {
	const segment = useSelectedLayoutSegment()
	if (segment === "dashboard") return null
	return <SiteNavbar segment={segment} />
}

function SiteNavbar({ segment }: { segment: string | null }) {
	const { scrollY } = useScroll()
	const lastScroll = useRef(0)
	const highlightId = useId()
	const [compact, setCompact] = useState(false)
	const [mobileHidden, setMobileHidden] = useState(false)
	const [hoveredHref, setHoveredHref] = useState<string | null>(null)
	const [focusedHref, setFocusedHref] = useState<string | null>(null)
	const highlightedHref = focusedHref ?? hoveredHref

	useMotionValueEvent(scrollY, "change", (latest) => {
		const current = Math.max(latest, 0)
		setCompact(current > 100)

		// Accumulate small scroll movements so slight reversals don't flicker.
		if (current <= 64 || Math.abs(current - lastScroll.current) >= 12) {
			setMobileHidden(current > 64 && current > lastScroll.current)
			lastScroll.current = current
		}
	})

	return (
		<header className="pointer-events-none sticky top-0 z-40 h-[4.75rem] shrink-0 px-3 pt-3 sm:h-20 sm:px-5 sm:pt-4">
			<div
				className={cn(
					"pointer-events-auto mx-auto grid h-14 w-full grid-cols-[1fr_auto] items-center rounded-xl  text-card-foreground backdrop-blur-xl px-3",
					"transition-[max-width,translate,opacity,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.2,0.75,0.25,1)] motion-reduce:transition-none",
					segment === null && "lg:grid-cols-[1fr_auto_1fr]",
					compact
						? "max-w-[38.75rem] translate-y-1 bg-card/90 shadow-lg lg:max-w-[67.5rem]"
						: "max-w-[47.5rem] bg-card/65 shadow-md lg:max-w-7xl",
					mobileHidden && [
						"motion-safe:max-lg:[&:not(:has(:focus-visible,[aria-expanded=true]))]:pointer-events-none",
						"motion-safe:max-lg:[&:not(:has(:focus-visible,[aria-expanded=true]))]:-translate-y-24",
						"motion-safe:max-lg:[&:not(:has(:focus-visible,[aria-expanded=true]))]:opacity-0",
					],
				)}
			>
				<div className="justify-self-start">
					<Logo />
				</div>

				{segment === null && (
					<MotionConfig reducedMotion="user">
						<nav
							aria-label="Landing page sections"
							onPointerLeave={() => setHoveredHref(null)}
							className="hidden items-center gap-1 lg:flex"
						>
							{landingLinks.map(({ href, label }) => (
								<a
									key={href}
									href={href}
									onPointerEnter={(event) => {
										if (event.pointerType === "mouse") setHoveredHref(href)
									}}
									onFocus={(event) => {
										if (event.currentTarget.matches(":focus-visible")) setFocusedHref(href)
									}}
									onBlur={() => setFocusedHref(null)}
									className={cn(
										" control-outline relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground ",
										href === highlightedHref && "text-foreground",
									)}
								>
									{href === highlightedHref && (
										<motion.span
											aria-hidden="true"
											layoutId={highlightId}
											className="pointer-events-none absolute inset-0 rounded-full bg-muted/50"
											transition={{ type: "spring", stiffness: 360, damping: 32 }}
										/>
									)}
									<span className="relative">{label}</span>
								</a>
							))}
						</nav>
					</MotionConfig>
				)}

				<div className="flex items-center justify-self-end gap-2">
					<ThemeToggle />
					<User />
				</div>
			</div>
		</header>
	)
}
