import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

function Spinner({
  className,
  variant = "circle",
  ...props
}: React.ComponentProps<"svg"> & { variant?: "circle" | "bars" }) {
  if (variant === "bars") {
    return (
      <svg data-slot="spinner" role="status" aria-label="Loading" viewBox="0 0 20 20" className={cn("size-4 fill-current", className)} {...props}>
        {Array.from({ length: 12 }, (_, index) => (
          <rect
            key={index}
            x="15"
            y="9.2"
            width="4.8"
            height="1.6"
            rx="0.8"
            transform={`rotate(${index * 30} 10 10)`}
            className="motion-safe:animate-spinner-bar"
            style={{ animationDelay: `${-1200 + index * 100}ms` }}
          />
        ))}
      </svg>
    )
  }

  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label="Loading" className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
