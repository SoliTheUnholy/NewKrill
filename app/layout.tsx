import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "locomotive-scroll/locomotive-scroll.css"
import "./globals.css"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/provider/theme-provider"
import { PageCurtain } from "@/components/custom/page-curtain"
import Navbar from "@/components/custom/navigation"
import { SmoothScroll } from "@/components/custom/smooth-scroll"
import type { Viewport } from "next"

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
}

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
	title: "Platforms Starter Kit",
	description: "Next.js template for building a multi-tenant SaaS.",
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="en"
			className={cn("font-sans motion-safe:[&:not(.lenis)]:scroll-smooth", outfit.variable)}
			data-scroll-behavior="smooth"
			suppressHydrationWarning
		>
			<body
				className={`${outfit.variable} min-h-lvh flex flex-col antialiased`}
			>
				<ThemeProvider
					attribute="class"
					enableSystem={false}
				>
					<PageCurtain>
						<Navbar />
						{children}
					</PageCurtain>
				</ThemeProvider>
				<SmoothScroll />
				<SpeedInsights />
			</body>
		</html>
	)
}
