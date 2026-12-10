import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-7 w-full min-w-0 rounded-md bg-input-background px-2 py-0.5 text-sm inset-shadow-sm transition-colors outline-hidden file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs/relaxed file:font-medium file:text-foreground placeholder:text-muted-foreground not-data-[slot=input-group-control]:control-outline disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-muted-foreground md:text-xs/relaxed",
        className
      )}
      {...props}
    />
  )
}

export { Input }
