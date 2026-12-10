"use client"

import Image from "next/image"
import { CurtainLink as Link } from "@/components/custom/page-curtain"
import { ArrowUpRight, LayoutDashboard, LogIn, Plus, Shapes } from "lucide-react"

import Logo from "@/components/custom/logo"
import ThemeToggle from "@/components/custom/theme-toggle"
import { SidebarAccount } from "@/components/custom/user"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
	Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel,
	SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
	SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar,
} from "@/components/ui/sidebar"
import { useDemoEmail } from "@/lib/demo-session"

const projects = [
	{ name: "Forma Studio", type: "Brand website", phase: "Design", image: "/studio/facade.webp" },
	{ name: "Edition Objects", type: "Online store", phase: "Development", image: "/studio/gallery.webp" },
	{ name: "Field Notes", type: "Web app", phase: "Discovery", image: "/studio/landscape.jpg" },
]

function WorkspaceSidebar({ email }: { email: string | null }) {
	const { setOpenMobile } = useSidebar()

	return (
		<Sidebar variant="inset" collapsible="icon" className="[&_[data-slot=sidebar-inner]]:shadow-none">
			<SidebarHeader className="items-start">
				<Logo />
			</SidebarHeader>
			<SidebarSeparator />
			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Workspace</SidebarGroupLabel>
					<nav aria-label="Workspace">
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton render={<Link href="/dashboard" />} tooltip="Overview" onClick={() => setOpenMobile(false)} isActive aria-current="page">
									<LayoutDashboard /><span>Overview</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<SidebarMenuButton render={<Link href="/brief" />} tooltip="Start a project">
									<Plus /><span>Start a project</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<SidebarMenuButton render={<Link href="/#work" />} tooltip="Explore the studio">
									<Shapes /><span>Explore the studio</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</nav>
				</SidebarGroup>
			</SidebarContent>
			<SidebarFooter>
				{email ? <SidebarAccount email={email} /> : (
					<SidebarMenu>
						<SidebarMenuItem>
							<SidebarMenuButton render={<Link href="/login" />} tooltip="Log in / Sign up">
								<LogIn /><span>Log in / Sign up</span>
							</SidebarMenuButton>
						</SidebarMenuItem>
					</SidebarMenu>
				)}
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	)
}

export default function DashboardPage() {
	const email = useDemoEmail()

	return (
		<SidebarProvider className="bg-sidebar">
			<WorkspaceSidebar email={email} />
			<SidebarInset className="m-2 min-w-0 rounded-xl bg-input-background inset-shadow-sm md:peer-data-[variant=inset]:shadow-none">
				<header className="flex items-center gap-3 border-b border-border py-2 mx-4">
					<SidebarTrigger aria-label="Toggle workspace navigation" />
					<span className="text-sm text-muted-foreground">Workspace</span>
					<span aria-hidden="true" className="text-muted-foreground">/</span>
					<span className="text-sm">Overview</span>
					<div className="ml-auto"><ThemeToggle /></div>
				</header>
				{email ? (
					<div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-5 sm:p-8 lg:p-12">
						<div className="flex flex-wrap items-end justify-between gap-4">
							<div className="min-w-0">
								<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Studio overview</h1>
								<p className="mt-2 wrap-anywhere text-sm text-muted-foreground">Signed in as {email}</p>
							</div>
							<Link href="/brief" className={buttonVariants()}>Start a project <ArrowUpRight data-icon="inline-end" /></Link>
						</div>
						<section aria-labelledby="projects-heading">
							<h2 id="projects-heading" className="mb-4 text-lg font-medium">Demo projects</h2>
							<ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
								{projects.map(project => (
									<li key={project.name}>
										<Card>
											<Image src={project.image} alt="" width={560} height={315} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 95vw" className="aspect-video w-full object-cover" />
											<CardHeader>
												<CardDescription>{project.type}</CardDescription>
												<CardTitle>{project.name}</CardTitle>
												<Badge variant="secondary" className="mt-2">{project.phase}</Badge>
											</CardHeader>
										</Card>
									</li>
								))}
							</ul>
						</section>
					</div>
				) : (
					<div className="mx-auto w-full max-w-6xl p-5 sm:p-8 lg:p-12">
						<h1 className="text-3xl font-semibold tracking-tight">Your dashboard</h1>
						<p className="mt-2 text-muted-foreground">Log in to open your demo dashboard.</p>
						<Link href="/login" className={buttonVariants({ className: "mt-5" })}>Log in / Sign up</Link>
					</div>
				)}
			</SidebarInset>
		</SidebarProvider>
	)
}
