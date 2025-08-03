import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  color?: "blue" | "green" | "orange" | "purple"
  change?: string
}

export function MetricCard({ title, value, icon: Icon, color = "blue", change }: MetricCardProps) {
  const colorClasses = {
    blue: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
    green: "bg-gradient-to-r from-emerald-500 to-teal-500 text-white",
    orange: "bg-gradient-to-r from-purple-500 to-violet-500 text-white",
    purple: "bg-gradient-to-r from-indigo-500 to-purple-500 text-white",
  }

  return (
    <Card className={`${colorClasses[color]} border-0 shadow-lg`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-white mt-1">{value}</p>
            {change && <p className="text-white/80 text-xs mt-1">{change}</p>}
          </div>
          <Icon className="h-8 w-8 text-white/80" />
        </div>
      </CardContent>
    </Card>
  )
}
