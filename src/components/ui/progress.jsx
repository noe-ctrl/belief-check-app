import { cn } from "@/lib/utils"

export function Progress({ value = 0, className }) {
  return (
    <div className={cn("relative h-2 w-full overflow-hidden rounded-full bg-stone-100", className)}>
      <div
        className="h-full bg-stone-400 transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
