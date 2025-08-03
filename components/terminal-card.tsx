import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface TerminalCardProps {
  terminalName: string
  phases: number
  currentTimer: string
  status?: "active" | "inactive" | "warning"
}

export function TerminalCard({ terminalName, phases, currentTimer, status = "active" }: TerminalCardProps) {
  const statusColors = {
    active: "bg-emerald-500",
    inactive: "bg-slate-500",
    warning: "bg-amber-500",
  }

  return (
    <Card className="bg-gradient-to-r from-purple-600 to-violet-600 text-white border-0 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{terminalName}</h3>
          <Badge className={`${statusColors[status]} text-white border-0`}>{status}</Badge>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-white/80 text-sm">Terminal Name</p>
            <p className="font-semibold">{terminalName}</p>
          </div>
          <div>
            <p className="text-white/80 text-sm">No. of phases</p>
            <p className="font-semibold">{phases}</p>
          </div>
          <div>
            <p className="text-white/80 text-sm">Current Timer</p>
            <p className="font-semibold">{currentTimer}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
