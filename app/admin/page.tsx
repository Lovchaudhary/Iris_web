"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"

export default function AdminPage() {
  const [trafficRange, setTrafficRange] = useState([50, 200])
  const [alertThreshold, setAlertThreshold] = useState([80])
  const [autoMode, setAutoMode] = useState(true)
  const [settings, setSettings] = useState({
    maxVehicles: 250,
    minVehicles: 10,
    updateInterval: 5,
    alertEmail: "admin@iris.com",
  })

  const handleSaveSettings = () => {
    // Save settings logic here
    alert("Settings saved successfully!")
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Control Panel</h1>
        <p className="text-gray-600">Configure traffic monitoring parameters and system settings</p>
      </div>

      {/* Traffic Count Range Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Live Traffic Count Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-base font-medium">Traffic Count Range</Label>
            <p className="text-sm text-gray-600 mb-4">Set the expected range for vehicle count per hour</p>
            <Slider
              value={trafficRange}
              onValueChange={setTrafficRange}
              max={500}
              min={0}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>Min: {trafficRange[0]} vehicles/hour</span>
              <span>Max: {trafficRange[1]} vehicles/hour</span>
            </div>
          </div>

          <div>
            <Label className="text-base font-medium">Alert Threshold</Label>
            <p className="text-sm text-gray-600 mb-4">Trigger alerts when traffic exceeds this percentage</p>
            <Slider
              value={alertThreshold}
              onValueChange={setAlertThreshold}
              max={100}
              min={0}
              step={5}
              className="w-full"
            />
            <div className="text-sm text-gray-500 mt-2">Alert at: {alertThreshold[0]}% of maximum capacity</div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="auto-mode" checked={autoMode} onCheckedChange={setAutoMode} />
            <Label htmlFor="auto-mode">Enable Automatic Traffic Management</Label>
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle>System Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="max-vehicles">Maximum Vehicles Threshold</Label>
              <Input
                id="max-vehicles"
                type="number"
                value={settings.maxVehicles}
                onChange={(e) => setSettings({ ...settings, maxVehicles: Number.parseInt(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="min-vehicles">Minimum Vehicles Threshold</Label>
              <Input
                id="min-vehicles"
                type="number"
                value={settings.minVehicles}
                onChange={(e) => setSettings({ ...settings, minVehicles: Number.parseInt(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="update-interval">Update Interval (seconds)</Label>
              <Input
                id="update-interval"
                type="number"
                value={settings.updateInterval}
                onChange={(e) => setSettings({ ...settings, updateInterval: Number.parseInt(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="alert-email">Alert Email</Label>
              <Input
                id="alert-email"
                type="email"
                value={settings.alertEmail}
                onChange={(e) => setSettings({ ...settings, alertEmail: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <Badge className="bg-emerald-500 hover:bg-emerald-600 mb-2">Online</Badge>
              <p className="text-sm text-gray-600">System Status</p>
            </div>
            <div className="text-center p-4 bg-cyan-50 rounded-lg">
              <Badge className="bg-cyan-500 hover:bg-cyan-600 mb-2">24 Active</Badge>
              <p className="text-sm text-gray-600">Monitoring Points</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Badge className="bg-purple-500 hover:bg-purple-600 mb-2">Real-time</Badge>
              <p className="text-sm text-gray-600">Data Updates</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSaveSettings}
          className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700"
        >
          Save Configuration
        </Button>
      </div>
    </div>
  )
}
