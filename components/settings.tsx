"use client"

import { useState } from "react"
import { Save, Plus, Trash2, Globe, Store, Ruler, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function Settings() {
  const [measurements, setMeasurements] = useState([
    { id: 1, name: "Chest", nameArabic: "الصدر", unit: "inches" },
    { id: 2, name: "Waist", nameArabic: "الخصر", unit: "inches" },
    { id: 3, name: "Shoulder", nameArabic: "الكتف", unit: "inches" },
    { id: 4, name: "Length", nameArabic: "الطول", unit: "inches" },
    { id: 5, name: "Sleeve", nameArabic: "الكم", unit: "inches" },
    { id: 6, name: "Neck", nameArabic: "الرقبة", unit: "inches" },
  ])

  const addMeasurement = () => {
    const newId = Math.max(...measurements.map((m) => m.id)) + 1
    setMeasurements([
      ...measurements,
      {
        id: newId,
        name: "",
        nameArabic: "",
        unit: "inches",
      },
    ])
  }

  const removeMeasurement = (id: number) => {
    setMeasurements(measurements.filter((m) => m.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-gray-600">Configure your shop settings and preferences</p>
      </div>

      <Tabs defaultValue="shop" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="shop">Shop Info</TabsTrigger>
          <TabsTrigger value="measurements">Measurements</TabsTrigger>
          <TabsTrigger value="language">Language</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        {/* Shop Information */}
        <TabsContent value="shop" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Store className="w-5 h-5 mr-2" />
                Shop Information
              </CardTitle>
              <CardDescription>Update your shop details for receipts and branding</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="shopName">Shop Name (English)</Label>
                  <Input id="shopName" defaultValue="Al-Rashid Tailoring" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shopNameArabic">Shop Name (Arabic)</Label>
                  <Input id="shopNameArabic" defaultValue="خياطة الراشد" dir="rtl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue="+965 2222 3333" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" defaultValue="info@alrashidtailoring.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input id="website" defaultValue="www.alrashidtailoring.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <Input id="instagram" defaultValue="@alrashidtailoring" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address (English)</Label>
                <Textarea id="address" defaultValue="Salmiya, Block 2, Street 15, Kuwait" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="addressArabic">Address (Arabic)</Label>
                <Textarea id="addressArabic" defaultValue="السالمية، قطعة 2، شارع 15، الكويت" dir="rtl" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="policies">Shop Policies</Label>
                <Textarea id="policies" defaultValue="All alterations must be collected within 30 days" />
              </div>

              <Button>
                <Save className="w-4 h-4 mr-2" />
                Save Shop Information
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Measurements */}
        <TabsContent value="measurements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Ruler className="w-5 h-5 mr-2" />
                Custom Measurements
              </CardTitle>
              <CardDescription>Configure measurement parameters for your services</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {measurements.map((measurement) => (
                <div key={measurement.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <div className="flex-1">
                    <Input placeholder="Measurement name (English)" defaultValue={measurement.name} />
                  </div>
                  <div className="flex-1">
                    <Input placeholder="اسم القياس (عربي)" defaultValue={measurement.nameArabic} dir="rtl" />
                  </div>
                  <div className="w-32">
                    <Select defaultValue={measurement.unit}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inches">Inches</SelectItem>
                        <SelectItem value="cm">Centimeters</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => removeMeasurement(measurement.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}

              <div className="flex space-x-2">
                <Button variant="outline" onClick={addMeasurement}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Measurement
                </Button>
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Save Measurements
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language Settings */}
        <TabsContent value="language" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Language Settings
              </CardTitle>
              <CardDescription>Configure language preferences for the system</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">English</Label>
                    <p className="text-sm text-gray-500">Primary language for the system</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Arabic (العربية)</Label>
                    <p className="text-sm text-gray-500">Arabic language support</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Urdu (اردو)</Label>
                    <p className="text-sm text-gray-500">Urdu language support</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Bengali (বাংলা)</Label>
                    <p className="text-sm text-gray-500">Bengali language support</p>
                  </div>
                  <Switch />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="defaultLanguage">Default Language</Label>
                <Select defaultValue="english">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="arabic">Arabic</SelectItem>
                    <SelectItem value="urdu">Urdu</SelectItem>
                    <SelectItem value="bengali">Bengali</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button>
                <Save className="w-4 h-4 mr-2" />
                Save Language Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="w-5 h-5 mr-2" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure alerts and reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Delivery Reminders</Label>
                    <p className="text-sm text-gray-500">Get notified about upcoming deliveries</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Payment Reminders</Label>
                    <p className="text-sm text-gray-500">Alerts for pending payments</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">New Order Alerts</Label>
                    <p className="text-sm text-gray-500">Notification when new orders are created</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Daily Summary</Label>
                    <p className="text-sm text-gray-500">Daily report of activities</p>
                  </div>
                  <Switch />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reminderTime">Daily Reminder Time</Label>
                <Input id="reminderTime" type="time" defaultValue="09:00" />
              </div>

              <Button>
                <Save className="w-4 h-4 mr-2" />
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
