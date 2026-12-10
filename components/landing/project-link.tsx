import { CurtainLink as Link } from "@/components/custom/page-curtain"
import { ArrowUpRight } from "lucide-react"

export function ProjectLink() {
  return (
    <Link href="/brief" className="inline-flex min-h-12 w-fit items-center gap-8 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4">
      Start a project <ArrowUpRight size={19} aria-hidden="true" />
    </Link>
  )
}
