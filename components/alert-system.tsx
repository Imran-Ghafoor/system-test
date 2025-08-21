"use client"

import { useState } from "react"
import { Bell, Calendar, DollarSign, Clock, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// Sample alerts
const alerts = [
  {
    id: 1,
    type: "delivery",
    title: "Delivery Tomorrow",
    message: "5 orders are scheduled for delivery tomorrow",
    time: "2 hours ago",
    priority: "high",
    orders: ["INV-2025-001", "INV-2025-002", "INV-2025-003", "INV-2025-004", "INV-2025-005"],
  },
  {
    id: 2,
    type: "payment",
    title: "Pending Payment",
    message: "Mohammad Hassan has an unpaid invoice of 200 KD",
    time: "4 hours ago",
    priority: "medium",
    customer: "Mohammad Hassan",
    amount: 200,
  },
  {
    id: 3,
    type: "overdue",
    title: "Overdue Delivery",
    message: "1 order is overdue for delivery",
    time: "1 day ago",
    priority: "high",
    orders: ["INV-2025-010"],
  },
  {
    id: 4,
    type: "measurement",
    title: "Measurement Appointment",
    message: "Fatima Al-Zahra has a measurement appointment at 2 PM",
    time: "30 minutes ago",
    priority: "low",
    customer: "Fatima Al-Zahra",
  },
]

export function AlertSystem() {
  const [notifications, setNotifications] = useState(alerts)
  const [isOpen, setIsOpen] = useState(false)

  const dismissAlert = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "delivery":
        return <Calendar className="w-4 h-4" />
      case "payment":
        return <DollarSign className="w-4 h-4" />
      case "overdue":
        return <Clock className="w-4 h-4" />
      default:
        return <Bell className="w-4 h-4" />
    }
  }

  const getAlertColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const unreadCount = notifications.length

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="relative bg-transparent">
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <Card className="border-0 shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Notifications</CardTitle>
            <CardDescription>
              {unreadCount > 0 ? `${unreadCount} new notifications` : "No new notifications"}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {notifications.length > 0 ? (
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((alert) => (
                  <div key={alert.id} className="p-4 border-t hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="mt-1">{getAlertIcon(alert.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="font-medium text-sm">{alert.title}</p>
                            <Badge variant={getAlertColor(alert.priority)} className="text-xs">
                              {alert.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                          <p className="text-xs text-gray-400">{alert.time}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => dismissAlert(alert.id)} className="h-6 w-6 p-0">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No notifications</p>
              </div>
            )}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
