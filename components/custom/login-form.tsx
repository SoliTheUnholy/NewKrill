"use client"

import { useCallback, useEffect, useRef, useState, type FormEvent, type Ref } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { AnimatePresence, motion, MotionConfig, resize, useIsPresent } from "motion/react"
import { usePageCurtain } from "@/components/custom/page-curtain"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"
import { setDemoEmail } from "@/lib/demo-session"

const emailSchema = z.object({
	email: z.string().trim().pipe(z.email("Enter a valid email address.")),
	password: z.string(),
})

const accountSchema = emailSchema.extend({
	password: z.string().min(1, "Enter a password."),
})

const emailResolver = zodResolver(emailSchema)
const accountResolver = zodResolver(accountSchema)
const codeLength = 6
const resendDelay = 30

const signInVariants = {
	default: { "--sign-in-card-strength": "100%", scale: 1, y: 0 },
	verifying: { "--sign-in-card-strength": "60%", scale: 0.95, y: -10 },
}

const verifyVariants = {
	default: { opacity: 0, y: 100 },
	verifying: { opacity: 1, y: 0 },
}

const titleVariants = {
	initial: { opacity: 0, filter: "blur(10px)", y: -10 },
	animate: { opacity: 1, filter: "blur(0px)", y: 0 },
	exit: { opacity: 0, filter: "blur(10px)", y: 10 },
}

function simulateRequest() {
	return new Promise<void>((resolve) => setTimeout(resolve, 650))
}

function SignIn({
	autoFocus,
	isVerifying,
	onVerify,
}: {
	autoFocus: boolean
	isVerifying: boolean
	onVerify: (email: string) => void
}) {
	const [showPassword, setShowPassword] = useState(false)
	const [passwordHeight, setPasswordHeight] = useState(0)
	const {
		register,
		handleSubmit,
		resetField,
		setFocus,
		formState: { errors, isSubmitting },
	} = useForm<z.input<typeof emailSchema>>({
		resolver: showPassword ? accountResolver : emailResolver,
		defaultValues: { email: "", password: "" },
	})

	useEffect(() => {
		if (showPassword) setFocus("password")
	}, [showPassword, setFocus])

	const submit = handleSubmit(async ({ email }) => {
		await simulateRequest()
		if (showPassword) {
			onVerify(email)
		} else {
			setShowPassword(true)
		}
	})

	const measurePassword = useCallback((element: HTMLDivElement | null) => {
		if (element) return resize(element, (_, { height }) => setPasswordHeight(height))
	}, [])

	return (
		<motion.div
			className="col-start-1 row-start-1 origin-top self-start"
			initial={false}
			variants={signInVariants}
			animate={isVerifying ? "verifying" : "default"}
			inert={isVerifying}
		>
			<Card className="gap-5 rounded-2xl bg-[color:color-mix(in_oklab,var(--card)_var(--sign-in-card-strength,100%),var(--background))] py-6">
				<CardHeader className="relative px-6 text-center">
					<AnimatePresence initial={false} mode="popLayout">
						<motion.div
							key={showPassword ? "account-title" : "sign-in-title"}
							variants={titleVariants}
							initial="initial"
							animate="animate"
							exit="exit"
						>
							<CardTitle role="heading" aria-level={1} className="text-lg font-semibold">
								{showPassword ? "Enter your password" : "Log in or sign up"}
							</CardTitle>
						</motion.div>
					</AnimatePresence>
					<CardDescription>Use a sample email and password to try the demo.</CardDescription>
				</CardHeader>
				<CardContent className="px-6">
					<form
						method="post"
						noValidate
						aria-busy={isSubmitting}
						onSubmit={submit}
						onKeyDown={(event) => {
							if (event.key !== "Escape" || !showPassword || isSubmitting) return
							event.preventDefault()
							resetField("password")
							setShowPassword(false)
							setFocus("email")
						}}
					>
						<FieldGroup className="gap-0">
							<Field data-invalid={!!errors.email}>
								<FieldLabel htmlFor="sign-in-email">Email address</FieldLabel>
								<Input
									{...register("email")}
									id="sign-in-email"
									type="email"
									autoComplete="email"
									autoFocus={autoFocus}
									placeholder="Enter your email address"
									className="h-9"
									aria-invalid={!!errors.email}
									aria-describedby={errors.email ? "sign-in-email-error" : undefined}
									readOnly={isSubmitting}
									required
								/>
								{errors.email && <FieldError id="sign-in-email-error" errors={[errors.email]} />}
							</Field>
							<motion.div
								className="-mx-1 overflow-clip px-1 will-change-[height]"
								initial={false}
								animate={{ height: showPassword ? passwordHeight : 0 }}
								inert={!showPassword}
							>
								<div ref={measurePassword} className="relative">
									<AnimatePresence initial={false} mode="popLayout">
										{showPassword && (
											<motion.div
												key="password"
												className="pt-4 pb-0.5"
												initial={{ opacity: 0, y: -8 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: 0 }}
											>
												<Field data-invalid={!!errors.password}>
													<FieldLabel htmlFor="sign-in-password">Password</FieldLabel>
													<Input
														{...register("password")}
														id="sign-in-password"
														type="password"
														autoComplete="new-password"
														placeholder="Enter a demo password"
														className="h-9"
														aria-invalid={!!errors.password}
														aria-describedby={errors.password ? "sign-in-password-error" : undefined}
														readOnly={isSubmitting}
														required
													/>
													{errors.password && <FieldError id="sign-in-password-error" errors={[errors.password]} />}
												</Field>
											</motion.div>
										)}
									</AnimatePresence>
								</div>
							</motion.div>
							<Button type="submit" size="lg" className="mt-4 w-full" aria-label="Continue" disabled={isSubmitting}>
								{isSubmitting ? <Spinner variant="bars" className="size-3" /> : "Continue"}
							</Button>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
		</motion.div>
	)
}

function Verify({
	onReset,
	onVerified,
	ref,
}: {
	onReset: () => void
	onVerified: () => void
	ref?: Ref<HTMLDivElement>
}) {
	const isPresent = useIsPresent()
	const [code, setCode] = useState("")
	const [verifying, setVerifying] = useState(false)
	const [countdown, setCountdown] = useState(resendDelay)
	const codeInput = useRef<HTMLInputElement>(null)

	useEffect(() => {
		if (!countdown) return
		const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
		return () => clearTimeout(timer)
	}, [countdown])

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		if (code.length !== codeLength || verifying) return
		setVerifying(true)
		await simulateRequest()
		onVerified()
	}

	return (
		<motion.div
			ref={ref}
			className="z-10 col-start-1 row-start-1 self-start"
			inert={!isPresent}
			variants={verifyVariants}
			initial="default"
			animate="verifying"
			exit="default"
		>
			<Card className="gap-5 rounded-2xl bg-popover py-6 text-popover-foreground">
				<CardHeader className="px-6 text-center">
					<CardTitle role="heading" aria-level={1} className="text-lg font-semibold">
						Verify your account
					</CardTitle>
					<CardDescription id="verification-description">
						Enter any six-digit code to continue in this demo.
					</CardDescription>
				</CardHeader>
				<CardContent className="px-6">
					<form method="post" onSubmit={submit} aria-busy={verifying}>
						<FieldGroup className="gap-3">
							<Field>
								<FieldLabel htmlFor="verification-code" className="sr-only">
									Verification code
								</FieldLabel>
								<InputOTP
									ref={codeInput}
									id="verification-code"
									name="code"
									aria-describedby="verification-description"
									maxLength={codeLength}
									pattern={REGEXP_ONLY_DIGITS}
									pasteTransformer={(value) => value.replace(/\D/g, "")}
									inputMode="numeric"
									autoComplete="one-time-code"
									autoFocus
									disabled={verifying}
									value={code}
									onChange={setCode}
									containerClassName="justify-center"
								>
									<InputOTPGroup>
										{Array.from({ length: codeLength }, (_, index) => (
											<InputOTPSlot key={index} index={index} className="size-8 sm:size-9" />
										))}
									</InputOTPGroup>
								</InputOTP>
							</Field>
							<Button
								type="button"
								variant="link"
								className="self-center disabled:bg-transparent"
								disabled={countdown > 0 || verifying}
								onClick={() => {
									setCode("")
									setCountdown(resendDelay)
									codeInput.current?.focus()
								}}
							>
								Didn&apos;t receive a code? Resend{countdown > 0 && " (" + countdown + ")"}
							</Button>
							<Button type="submit" size="lg" className="w-full" aria-label="Verify" disabled={code.length !== codeLength || verifying}>
								{verifying ? <Spinner variant="bars" className="size-3" /> : "Verify"}
							</Button>
							<Button type="button" variant="outline" className="w-full" onClick={onReset} disabled={verifying}>
								Start over
							</Button>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
		</motion.div>
	)
}

export default function LoginForm() {
	const router = useRouter()
	const navigate = usePageCurtain()
	const [email, setEmail] = useState<string | null>(null)
	const [resetKey, setResetKey] = useState(0)

	function reset() {
		setEmail(null)
		setResetKey((current) => current + 1)
	}

	return (
		<MotionConfig reducedMotion="user" transition={{ type: "spring", bounce: 0.3, visualDuration: 0.4 }}>
			<div className="relative grid w-full max-w-sm">
				<SignIn key={resetKey} autoFocus={resetKey > 0} isVerifying={email !== null} onVerify={setEmail} />
				<AnimatePresence mode="popLayout">
					{email !== null && (
						<Verify
							key="verification"
							onReset={reset}
							onVerified={() => {
								setDemoEmail(email)
								navigate(() => router.replace("/dashboard"))
							}}
						/>
					)}
				</AnimatePresence>
			</div>
		</MotionConfig>
	)
}
