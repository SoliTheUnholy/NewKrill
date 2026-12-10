"use client"

import Image from "next/image"
import { CurtainLink as Link } from "@/components/custom/page-curtain"

export default function Logo() {
	return (
		<Link
			href="/"
			aria-label="Home"
			className="flex items-center max-w-full justify-start gap-2 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
		>
			<Image
				className="invert size-8 shrink-0 bg-white dark:invert-0 rounded-sm"
				src="/logo/filled.svg"
				alt=""
				width={32}
				height={32}
				loading="eager"
			/>
			<span className="grid h-8 shrink-0 whitespace-nowrap motion-safe:transition-opacity motion-safe:duration-150 group-data-[collapsible=icon]:opacity-0">
				<span className="text-xl font-black h-5 leading-tight">Krill</span>
				<span className="text-muted-foreground pl-[1] text-xs scale-70 h-3 origin-top-left">
					 build your dreams.
				</span>
			</span>
		</Link>
	)
}
