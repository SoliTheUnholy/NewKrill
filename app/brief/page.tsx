import type { Metadata } from "next"
import { CurtainLink as Link } from "@/components/custom/page-curtain"
import { ArrowLeft } from "lucide-react"
import { ProjectQuestionnaire } from "./project-questionnaire"

export const metadata: Metadata = { title: "Start a project — Krill Studio" }

export default function BriefPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-16">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} aria-hidden="true" /> Back to the studio</Link>
      <h1 className="mt-10 text-5xl font-medium tracking-[-.06em] sm:text-7xl">Your project brief.</h1>
      <p className="my-5 max-w-md text-muted-foreground">Try the sample questionnaire. Your answers stay on this page and create a preview of your brief.</p>
      <div className="rounded-2xl bg-card p-5 shadow-sm sm:p-8"><ProjectQuestionnaire /></div>
    </main>
  )
}
