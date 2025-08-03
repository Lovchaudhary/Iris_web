"use client"

import { useState, useEffect } from "react"
import { MetricCard } from "@/components/metric-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Truck, Bike, Bus } from "lucide-react"

export default function LiveCountPage() {
  const [liveCount, setLiveCount] = useState({
    cars: 156,
    trucks: 23,
    bikes: 89,
    buses: 12,
  })

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount((prev) => ({
        cars: prev.cars + Math.floor(Math.random() * 5) - 2,
        trucks: prev.trucks + Math.floor(Math.random() * 3) - 1,
        bikes: prev.bikes + Math.floor(Math.random() * 4) - 2,
        buses: prev.buses + Math.floor(Math.random() * 2) - 1,
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const totalVehicles = liveCount.cars + liveCount.trucks + liveCount.bikes + liveCount.buses

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Vehicle Count</h1>
        <p className="text-gray-600">Real-time monitoring of vehicles passing through checkpoints</p>
      </div>

      {/* Live Count Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Cars" value={liveCount.cars} icon={Car} color="purple" change="Live count" />
        <MetricCard title="Trucks" value={liveCount.trucks} icon={Truck} color="green" change="Live count" />
        <MetricCard title="Bikes" value={liveCount.bikes} icon={Bike} color="blue" change="Live count" />
        <MetricCard title="Buses" value={liveCount.buses} icon={Bus} color="orange" change="Live count" />
      </div>

      {/* Total Count */}
      <Card>
        <CardHeader>
          <CardTitle>Total Vehicles Currently Detected</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-purple-600">{totalVehicles}</div>
          <p className="text-gray-600 mt-2">Vehicles in the monitoring area</p>
        </CardContent>
      </Card>

      {/* Live Feed Simulation */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Vehicle Detections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span>Car - ABC123</span>
              <span className="text-sm text-gray-500">2 seconds ago</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span>Truck - XYZ789</span>
              <span className="text-sm text-gray-500">5 seconds ago</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span>Bike - DEF456</span>
              <span className="text-sm text-gray-500">8 seconds ago</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
