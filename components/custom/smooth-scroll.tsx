"use client"

import type LocomotiveScroll from "locomotive-scroll"
import { useEffect } from "react"

export function SmoothScroll() {
	useEffect(() => {
		const smoothWheel = window.matchMedia(
			"(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
		)
		let scroll: LocomotiveScroll | undefined
		let disposed = false

		async function sync() {
			if (!smoothWheel.matches) {
				scroll?.destroy()
				scroll = undefined
				return
			}

			const { default: LocomotiveScroll } = await import("locomotive-scroll")
			if (disposed || !smoothWheel.matches || scroll) return

			scroll = new LocomotiveScroll({
				lenisOptions: {
					anchors: true,
					allowNestedScroll: true,
					stopInertiaOnNavigate: true,
					virtualScroll: ({ event }) => event.type === "wheel",
				},
			})
		}

		void sync()
		smoothWheel.addEventListener("change", sync)

		return () => {
			disposed = true
			smoothWheel.removeEventListener("change", sync)
			scroll?.destroy()
		}
	}, [])

	return null
}
