import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("rounded-md bg-muted inset-shadow-2xs motion-safe:animate-skeleton-pulse", className)}
      {...props}
    />
  )
}

export { Skeleton }
