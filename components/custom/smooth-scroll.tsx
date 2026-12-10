"use client"

import LocomotiveScroll from "locomotive-scroll"
import { useEffect } from "react"

export function SmoothScroll() {
	useEffect(() => {
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
		let scroll: LocomotiveScroll | undefined
		// Let React's development effect replay cancel setup before listeners are attached.
		const setup = requestAnimationFrame(() => {
			scroll = new LocomotiveScroll({
				lenisOptions: {
					anchors: true,
					allowNestedScroll: true,
					stopInertiaOnNavigate: true,
					virtualScroll: () => !reducedMotion.matches,
				},
			})
		})

		return () => {
			cancelAnimationFrame(setup)
			scroll?.destroy()
		}
	}, [])

	return null
}
