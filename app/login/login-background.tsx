"use client"

import { useTheme } from "next-themes"

import Prism from "@/components/backgrounds/prism"

export function LoginBackground() {
	const { resolvedTheme } = useTheme()

	return (
		<div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-70 dark:opacity-80">
			<Prism lightMode={resolvedTheme !== "dark"} dpr={1} />
		</div>
	)
}
