import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Zap } from "lucide-react"

export default function NumberplateRecognitionPage() {
  const speedingViolations = [
    { plate: "ABC123", speed: "85 km/h", limit: "60 km/h", time: "10:30 AM", location: "Main Street" },
    { plate: "XYZ789", speed: "72 km/h", limit: "50 km/h", time: "10:25 AM", location: "School Zone" },
    { plate: "DEF456", speed: "95 km/h", limit: "70 km/h", time: "10:20 AM", location: "Highway" },
    { plate: "GHI321", speed: "68 km/h", limit: "50 km/h", time: "10:15 AM", location: "City Center" },
  ]

  const trafficJumpViolations = [
    { plate: "JKL654", violation: "Red Light Jump", time: "10:35 AM", location: "Central Junction" },
    { plate: "MNO987", violation: "Lane Violation", time: "10:28 AM", location: "Bridge Road" },
    { plate: "PQR147", violation: "Red Light Jump", time: "10:22 AM", location: "Market Square" },
    { plate: "STU258", violation: "Wrong Turn", time: "10:18 AM", location: "Park Avenue" },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Numberplate Recognition</h1>
        <p className="text-gray-600">Traffic violations detected through AI-powered numberplate recognition</p>
      </div>

      {/* Speeding Violations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-rose-500" />
            Speeding Violations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {speedingViolations.map((violation, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-rose-50 rounded-lg border border-rose-200"
              >
                <div className="flex items-center gap-4">
                  <Badge variant="destructive" className="font-mono text-sm">
                    {violation.plate}
                  </Badge>
                  <div>
                    <p className="font-semibold text-rose-700">
                      Speed: {violation.speed} (Limit: {violation.limit})
                    </p>
                    <p className="text-sm text-gray-600">{violation.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{violation.time}</p>
                  <Badge variant="destructive">Speeding</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Traffic Jump Violations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Traffic Jump & Other Violations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {trafficJumpViolations.map((violation, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-amber-50 rounded-lg border border-amber-200"
              >
                <div className="flex items-center gap-4">
                  <Badge variant="secondary" className="font-mono text-sm bg-amber-100 text-amber-800">
                    {violation.plate}
                  </Badge>
                  <div>
                    <p className="font-semibold text-amber-700">{violation.violation}</p>
                    <p className="text-sm text-gray-600">{violation.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{violation.time}</p>
                  <Badge className="bg-amber-500 hover:bg-amber-600">Traffic Violation</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
