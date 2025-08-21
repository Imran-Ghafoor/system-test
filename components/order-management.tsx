"use client"

import { useState } from "react"
import { Plus, Search, Filter, Calendar, DollarSign, Edit, Eye, PrinterIcon as Print } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample order data
const orders = [
  {
    id: "ORD-001",
    invoiceNumber: "INV-2025-001",
    customer: "Ahmed Al-Rashid",
    customerArabic: "أحمد الراشد",
    phone: "+965 9999 8888",
    service: "Business Suit",
    serviceArabic: "بدلة عمل",
    arrivalDate: "2025-01-25",
    deliveryDate: "2025-01-30",
    amount: 120,
    paymentStatus: "Paid",
    paymentMethod: "KNET",
    status: "In Progress",
    colors: ["Navy Blue", "Charcoal"],
    measurements: {
      chest: "42",
      waist: "36",
      shoulder: "18",
      length: "30",
    },
    notes: "Customer prefers slim fit",
  },
  {
    id: "ORD-002",
    invoiceNumber: "INV-2025-002",
    customer: "Mohammad Hassan",
    customerArabic: "محمد حسن",
    phone: "+965 7777 6666",
    service: "Wedding Suit",
    serviceArabic: "بدلة زفاف",
    arrivalDate: "2025-01-22",
    deliveryDate: "2025-01-31",
    amount: 200,
    paymentStatus: "Unpaid",
    paymentMethod: "Cash",
    status: "Ready",
    colors: ["Black", "White"],
    measurements: {
      chest: "44",
      waist: "38",
      shoulder: "19",
      length: "32",
    },
    notes: "Wedding on Feb 2nd",
  },
]

export function OrderManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [isAddingOrder, setIsAddingOrder] = useState(false)

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.phone.includes(searchTerm) ||
      order.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || order.status.toLowerCase() === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Order Management</h2>
          <p className="text-gray-600">Track and manage all customer orders</p>
        </div>
        <Dialog open={isAddingOrder} onOpenChange={setIsAddingOrder}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Order
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Order</DialogTitle>
              <DialogDescription>Enter order details for the customer</DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="measurements">Measurements</TabsTrigger>
                <TabsTrigger value="payment">Payment</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customer">Customer Phone</Label>
                    <Input id="customer" placeholder="+965 XXXX XXXX" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="business-suit">Business Suit</SelectItem>
                        <SelectItem value="wedding-suit">Wedding Suit</SelectItem>
                        <SelectItem value="formal-dress">Formal Dress</SelectItem>
                        <SelectItem value="casual-wear">Casual Wear</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="arrivalDate">Arrival Date</Label>
                    <Input id="arrivalDate" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deliveryDate">Delivery Date</Label>
                    <Input id="deliveryDate" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="colors">Colors</Label>
                    <Input id="colors" placeholder="Navy Blue, Charcoal" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (KD)</Label>
                    <Input id="amount" type="number" placeholder="120" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea id="notes" placeholder="Special instructions or preferences" />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="measurements" className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="chest">Chest</Label>
                    <Input id="chest" placeholder="42" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="waist">Waist</Label>
                    <Input id="waist" placeholder="36" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="shoulder">Shoulder</Label>
                    <Input id="shoulder" placeholder="18" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="length">Length</Label>
                    <Input id="length" placeholder="30" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sleeve">Sleeve</Label>
                    <Input id="sleeve" placeholder="25" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="neck">Neck</Label>
                    <Input id="neck" placeholder="16" />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="payment" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="paymentStatus">Payment Status</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="unpaid">Unpaid</SelectItem>
                        <SelectItem value="partial">Partial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">Payment Method</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="knet">KNET</SelectItem>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="card">Credit Card</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsAddingOrder(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsAddingOrder(false)}>Create Order</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="measuring">Measuring</SelectItem>
                <SelectItem value="in progress">In Progress</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="grid gap-4">
        {filteredOrders.map((order) => (
          <Card key={order.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h3 className="font-semibold">{order.invoiceNumber}</h3>
                    <Badge variant={order.status === "Ready" ? "default" : "secondary"}>{order.status}</Badge>
                    <Badge variant={order.paymentStatus === "Paid" ? "default" : "destructive"}>
                      {order.paymentStatus}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-gray-500">{order.customerArabic}</p>
                      <p className="text-gray-500">{order.phone}</p>
                    </div>
                    <div>
                      <p className="font-medium">{order.service}</p>
                      <p className="text-gray-500">{order.serviceArabic}</p>
                      <p className="text-gray-500">Colors: {order.colors.join(", ")}</p>
                    </div>
                    <div>
                      <p className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        Arrival: {order.arrivalDate}
                      </p>
                      <p className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        Delivery: {order.deliveryDate}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center font-medium">
                        <DollarSign className="w-3 h-3 mr-1" />
                        {order.amount} KD
                      </p>
                      <p className="text-gray-500">{order.paymentMethod}</p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Print className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
