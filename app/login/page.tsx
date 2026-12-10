import LoginForm from "@/components/custom/login-form"
import { LoginBackground } from "./login-background"

export default function Login() {
	return (
		<main className="isolate grid flex-1 items-start justify-items-center bg-background px-4 pt-12 pb-8 sm:pt-24">
			<LoginBackground />
			<LoginForm />
		</main>
	)
}
