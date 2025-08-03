"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

export default function AdaptiveTimerPage() {
  const trafficData = [
    { name: "Main St", efficiency: 85, avgWait: 45, vehicles: 120 },
    { name: "City Center", efficiency: 92, avgWait: 32, vehicles: 95 },
    { name: "Highway", efficiency: 78, avgWait: 58, vehicles: 180 },
    { name: "School Zone", efficiency: 88, avgWait: 28, vehicles: 65 },
    { name: "Market Sq", efficiency: 82, avgWait: 42, vehicles: 110 },
  ]

  const timeData = [
    { time: "6:00", flow: 45 },
    { time: "7:00", flow: 120 },
    { time: "8:00", flow: 180 },
    { time: "9:00", flow: 95 },
    { time: "10:00", flow: 85 },
    { time: "11:00", flow: 75 },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Adaptive Timer Control</h1>
        <p className="text-gray-600">Monitor and optimize traffic signal timing based on real-time data</p>
      </div>

      {/* Traffic Circle Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Traffic Efficiency by Location</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="efficiency" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Traffic Flow Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="flow" stroke="#06b6d4" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Signal Status */}
      <Card>
        <CardHeader>
          <CardTitle>Traffic Signal Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trafficData.map((location, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold">{location.name}</h3>
                  <Badge
                    className={
                      location.efficiency > 85
                        ? "bg-emerald-500 hover:bg-emerald-600"
                        : location.efficiency > 75
                          ? "bg-amber-500 hover:bg-amber-600"
                          : "bg-rose-500 hover:bg-rose-600"
                    }
                  >
                    {location.efficiency}% Efficient
                  </Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Wait Time:</span>
                    <span className="font-medium">{location.avgWait}s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vehicles/Hour:</span>
                    <span className="font-medium">{location.vehicles}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
