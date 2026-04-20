import { cn } from "@/lib/utils"

export function Card({ className, ...props }) {
  return <div className={cn("bg-white rounded-2xl border shadow-sm", className)} {...props} />
}
export function CardHeader({ className, ...props }) {
  return <div className={cn("p-6", className)} {...props} />
}
export function CardTitle({ className, ...props }) {
  return <h2 className={cn("text-2xl font-semibold leading-tight text-stone-800", className)} {...props} />
}
export function CardDescription({ className, ...props }) {
  return <p className={cn("text-sm text-stone-500 mt-1", className)} {...props} />
}
export function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props} />
}
