"use client"

import { useEffect, useId, useRef, useState } from "react"
import type { MenuRoot } from "@base-ui/react/menu"
import { ChevronsUpDown, LayoutDashboardIcon, LogOutIcon, UserRoundIcon } from "lucide-react"
import {
	addScaleCorrector,
	animate,
	AnimatePresence,
	circOut,
	LayoutGroup,
	mix,
	motion,
	MotionConfig,
	type MotionStyle,
	progress,
	transform,
	useIsPresent,
	useMotionValue,
	useReducedMotion,
	useTransform,
} from "motion/react"
import { CurtainLink as Link } from "@/components/custom/page-curtain"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button, buttonVariants } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardTitle,
} from "@/components/ui/card"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { setDemoEmail, useDemoEmail } from "@/lib/demo-session"

const menuSpring = {
	type: "spring",
	bounce: 0.15,
	visualDuration: 0.25,
} as const

const shellFadeIn = transform([0, 0.5], [0, 1], { ease: circOut })
const shellFadeOut = transform([0.5, 0.95], [1, 0])

// Let projection scale the radius units while the corner spring drives the value.
addScaleCorrector({
	"--account-menu-corners": {
		correct(value, { target }) {
			if (!target) return value
			const width = target.x.max - target.x.min
			const height = target.y.max - target.y.min
			if (width <= 0 || height <= 0) return value
			return `calc(var(--account-menu-radius) * ${100 / width}%) / calc(var(--account-menu-radius) * ${100 / height}%)`
		},
	},
})

const contentAnimation = {
	initial: { opacity: 0, filter: "blur(8px)" },
	animate: { opacity: 1, filter: "blur(0px)", transition: { delay: 0.15 } },
	exit: { opacity: 0, filter: "blur(8px)" },
}

const MotionLink = motion.create(Link)

function AccountAvatar({ initials }: { initials: string }) {
	return (
		<Avatar
			aria-hidden="true"
			className={"rounded-md"}
		>
			<AvatarFallback className="bg-primary rounded-md text-primary-foreground">
				{initials}
			</AvatarFallback>
		</Avatar>
	)
}

function MenuAvatar({ initials }: { initials: string }) {
	return (
		<motion.span
			layoutId="account-avatar"
			className="relative flex shrink-0"
			transition={menuSpring}
		>
			<AccountAvatar initials={initials} />
		</motion.span>
	)
}

function AccountActions({ onManage, onSignOut }: { onManage: () => void; onSignOut: () => void }) {
	return (
		<>
			<DropdownMenuItem render={<Link href="/dashboard" />}>
				<LayoutDashboardIcon />
				Go to dashboard
			</DropdownMenuItem>
			<DropdownMenuItem onClick={onManage}>
				<UserRoundIcon />
				Manage account
			</DropdownMenuItem>
			<DropdownMenuSeparator className="mx-0" />
			<DropdownMenuItem
				variant="destructive"
				onClick={onSignOut}
			>
				<LogOutIcon />
				Sign out
			</DropdownMenuItem>
		</>
	)
}

function AccountMenuContent({
	email,
	initials,
	shellStyle,
	onManage,
	onSignOut,
}: {
	email: string
	initials: string
	shellStyle: MotionStyle
	onManage: () => void
	onSignOut: () => void
}) {
	const isPresent = useIsPresent()

	return (
		<DropdownMenuContent
			align="end"
			side="bottom"
			sideOffset={({ anchor }) => -anchor.height}
			defaultAnimation={false}
			keepMounted
			inert={!isPresent}
			className="w-54 max-w-[calc(100vw-1rem)] rounded-(--account-menu-corners) opacity-(--account-menu-opacity)!"
			render={
				<motion.div
					layoutId="account-menu"
					style={shellStyle}
					transition={menuSpring}
				/>
			}
		>
			<DropdownMenuGroup>
				<DropdownMenuLabel className="flex flex-col items-center gap-3 px-3 py-4 text-center">
					<MenuAvatar initials={initials} />
					<motion.span
						{...contentAnimation}
						className="grid max-w-full gap-0.5"
					>
						<span className="truncate font-medium text-popover-foreground">
							Your account
						</span>
						<span className="truncate">{email}</span>
					</motion.span>
				</DropdownMenuLabel>
				<motion.div
					{...contentAnimation}
					className="rounded-xl bg-card p-1 shadow-sm"
				>
					<AccountActions onManage={onManage} onSignOut={onSignOut} />
				</motion.div>
			</DropdownMenuGroup>
		</DropdownMenuContent>
	)
}

function AccountDialog({ email, open, onOpenChange, trigger }: {
	email: string | null
	open: boolean
	onOpenChange: (open: boolean) => void
	trigger: React.RefObject<HTMLButtonElement | null>
}) {
	return (
		<Dialog
			open={open}
			onOpenChange={onOpenChange}
		>
			<DialogContent finalFocus={trigger} className="transition-[opacity,scale] duration-150 ease-out data-open:animate-none data-closed:animate-none data-starting-style:scale-[0.985] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none">
				<DialogHeader>
					<DialogTitle>Manage account</DialogTitle>
					<DialogDescription>Demo account details</DialogDescription>
				</DialogHeader>
				<Card>
					<CardContent className="flex items-center gap-3">
						<AccountAvatar initials={email?.slice(0, 2).toUpperCase() ?? ""} />
						<div className="min-w-0 wrap-break-word">
							<CardTitle>Your account</CardTitle>
							<CardDescription>{email}</CardDescription>
						</div>
					</CardContent>
				</Card>
			</DialogContent>
		</Dialog>
	)
}

export function SidebarAccount({ email }: { email: string }) {
	const trigger = useRef<HTMLButtonElement>(null)
	const manageAfterClose = useRef(false)
	const [accountOpen, setAccountOpen] = useState(false)

	return (
		<>
			<DropdownMenu onOpenChangeComplete={(open) => {
				if (!open && manageAfterClose.current) {
					manageAfterClose.current = false
					setAccountOpen(true)
				}
			}}>
				<DropdownMenuTrigger
					ref={trigger}
					aria-label="Open account menu"
					className="control-outline flex h-8 w-full px-1 items-center gap-2 overflow-hidden rounded-md bg-transparent p-0 text-start shadow-none hover:bg-sidebar-accent active:scale-100 active:shadow-none"
				>
					<AccountAvatar initials={email.slice(0, 2).toUpperCase()} />
					<span className="flex min-w-0 flex-1 items-center gap-2 whitespace-nowrap motion-safe:transition-opacity motion-safe:duration-150 group-data-[collapsible=icon]:opacity-0">
						<span className="grid min-w-0 text-xs">
							<span>My account</span>
							<span className="truncate text-muted-foreground">{email}</span>
						</span>
						<ChevronsUpDown className="ml-auto size-4 shrink-0" />
					</span>
				</DropdownMenuTrigger>
				<DropdownMenuContent side="top" align="start" sideOffset={6} defaultAnimation={false}
					className="w-56 max-w-[calc(100vw-1rem)] origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none">
					<DropdownMenuGroup>
						<DropdownMenuLabel className="grid">
							<span>Your account</span><span className="truncate">{email}</span>
						</DropdownMenuLabel>
						<AccountActions onManage={() => { manageAfterClose.current = true }} onSignOut={() => setDemoEmail(null)} />
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
			<AccountDialog email={email} open={accountOpen} onOpenChange={setAccountOpen} trigger={trigger} />
		</>
	)
}

export default function User() {
	const layoutId = useId()
	const email = useDemoEmail()
	const initials = email?.slice(0, 2).toUpperCase() ?? ""
	const [menuOpen, setMenuOpen] = useState(false)
	const [accountOpen, setAccountOpen] = useState(false)
	const reduceMotion = useReducedMotion()
	const menuProgress = useMotionValue(0)
	const radius = useTransform(menuProgress, [0, 1], [20, 16])
	const menuOpacity = useMotionValue(0)
	const buttonOpacity = useMotionValue(1)
	const cornerStyle: MotionStyle & { [key: `--${string}`]: unknown } = {
		"--account-menu-radius": radius,
		"--account-menu-corners": "calc(var(--account-menu-radius) * 1px)",
	}
	const menuStyle = { ...cornerStyle, "--account-menu-opacity": menuOpacity }
	const buttonStyle = {
		...cornerStyle,
		"--account-menu-opacity": buttonOpacity,
	}
	const accountTrigger = useRef<HTMLButtonElement>(null)
	const menuActions = useRef<MenuRoot.Actions>(null)
	const openAccountAfterClose = useRef(false)

	useEffect(() => {
		const target = menuOpen ? 1 : 0
		const entering = menuOpen ? menuOpacity : buttonOpacity
		const exiting = menuOpen ? buttonOpacity : menuOpacity
		if (reduceMotion) {
			menuProgress.jump(target)
			entering.jump(1)
			exiting.jump(0)
			return
		}

		// Anchor positioning can restart projection, so the shell fade uses its own progress.
		const start = menuProgress.get()
		const enteringOpacity = entering.get()
		const exitingOpacity = exiting.get()
		const animation = animate(menuProgress, target, {
			...menuSpring,
			onUpdate(value) {
				const amount = progress(start, target, value)
				entering.set(mix(enteringOpacity, 1, shellFadeIn(amount)))
				exiting.set(exitingOpacity * shellFadeOut(amount))
			},
		})
		return () => animation.stop()
	}, [menuOpen, menuProgress, menuOpacity, buttonOpacity, reduceMotion])

	function finishMenuClose() {
		if (menuOpen) return
		menuActions.current?.unmount()
		if (openAccountAfterClose.current) {
			openAccountAfterClose.current = false
			setAccountOpen(true)
		}
	}

	return (
		<>
			<MotionConfig reducedMotion="user">
				<LayoutGroup id={layoutId}>
					<AnimatePresence
						initial={false}
						mode="popLayout"
					>
						{email ? (
							<motion.div
								key="account"
								className="relative flex"
							>
								<DropdownMenu
									open={menuOpen}
									actionsRef={menuActions}
									onOpenChange={(open, details) => {
										if (open) openAccountAfterClose.current = false
										else details.preventUnmountOnClose()
										setMenuOpen(open)
									}}
								>
									<DropdownMenuTrigger
										ref={accountTrigger}
										aria-label="Open account menu"
										render={
											<Button
												variant="ghost"
												size="icon-lg"
												className="relative bg-card p-0 hover:bg-card aria-expanded:bg-transparent aria-expanded:shadow-none"
											/>
										}
									>
										<AnimatePresence initial={false}>
											{!menuOpen && (
												<motion.span
													layoutId="account-menu"
													className="pointer-events-none absolute right-0 inset-0 flex items-center justify-center rounded-(--account-menu-corners) opacity-(--account-menu-opacity)!"
													style={buttonStyle}
													transition={menuSpring}
												>
													<MenuAvatar initials={initials} />
												</motion.span>
											)}
										</AnimatePresence>
									</DropdownMenuTrigger>
									<AnimatePresence onExitComplete={finishMenuClose}>
										{menuOpen && (
											<AccountMenuContent
												key="menu"
												email={email}
												initials={initials}
												shellStyle={menuStyle}

												onManage={() => {
													openAccountAfterClose.current = true
												}}
												onSignOut={() => {
													setMenuOpen(false)
													setDemoEmail(null)
												}}
											/>
										)}
									</AnimatePresence>
								</DropdownMenu>
							</motion.div>
						) : (
							<MotionLink
								key="sign-in"
								href="/login"
								className={buttonVariants({ variant: "default", size: "lg" })}
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.9 }}
								transition={{
									type: "spring",
									bounce: 0.3,
									visualDuration: 0.2,
								}}
							>
								Log in / Sign up
							</MotionLink>
						)}
					</AnimatePresence>
				</LayoutGroup>
			</MotionConfig>

			<AccountDialog email={email} open={accountOpen && Boolean(email)} onOpenChange={setAccountOpen} trigger={accountTrigger} />
		</>
	)
}
