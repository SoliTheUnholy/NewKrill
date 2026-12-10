import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full resize-none rounded-md bg-input-background px-2 py-2 text-sm inset-shadow-sm transition-colors outline-hidden placeholder:text-muted-foreground not-data-[slot=input-group-control]:control-outline disabled:cursor-not-allowed disabled:text-muted-foreground md:text-xs/relaxed",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
