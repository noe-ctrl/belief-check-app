import { cn } from "@/lib/utils"

export function Button({ className, variant = "default", size = "default", ...props }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-colors rounded-xl",
        variant === "default" && "bg-stone-800 text-white hover:bg-stone-700",
        variant === "outline" && "border border-stone-300 bg-white hover:bg-stone-50 text-stone-800",
        size === "default" && "px-4 py-2 text-sm",
        size === "lg" && "px-6 py-3 text-base",
        className
      )}
      {...props}
    />
  )
}
