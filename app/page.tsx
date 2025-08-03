import { MetricCard } from "@/components/metric-card"
import { TerminalCard } from "@/components/terminal-card"
import { Car, MapPin, Leaf } from "lucide-react"

export default function HomePage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Traffic Management Dashboard</h1>
        <p className="text-gray-600">Monitor and control traffic flow across the city</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="No. of traffic terminals"
          value="24"
          icon={MapPin}
          color="purple"
          change="+2 from last month"
        />
        <MetricCard title="Vehicles detected" value="1,247" icon={Car} color="blue" change="+15% from yesterday" />
        <MetricCard title="CO2 Emission reduced" value="18.5%" icon={Leaf} color="green" change="This month" />
      </div>

      {/* Terminal Status Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Terminal Status</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <TerminalCard terminalName="Main Street Junction" phases={4} currentTimer="45s" status="active" />
          <TerminalCard terminalName="City Center Plaza" phases={3} currentTimer="32s" status="active" />
          <TerminalCard terminalName="Highway Intersection" phases={6} currentTimer="28s" status="warning" />
          <TerminalCard terminalName="School Zone Crossing" phases={2} currentTimer="15s" status="active" />
        </div>
      </div>
    </div>
  )
}
