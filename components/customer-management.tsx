"use client"

import { useState } from "react"
import { Search, Plus, Phone, Calendar, Package, Edit, Eye } from "lucide-react"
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

// Sample customer data
const customers = [
  {
    id: "CUST-001",
    accountNumber: "ACC-2024-001",
    name: "Ahmed Al-Rashid",
    nameArabic: "أحمد الراشد",
    phone: "+965 9999 8888",
    email: "ahmed@email.com",
    lastVisit: "2025-01-23",
    totalOrders: 5,
    totalAmount: 650,
    status: "Active",
    address: "Salmiya, Block 2, Street 15",
    notes: "Prefers slim fit suits",
  },
  {
    id: "CUST-002",
    accountNumber: "ACC-2024-002",
    name: "Mohammad Hassan",
    nameArabic: "محمد حسن",
    phone: "+965 7777 6666",
    email: "mohammad@email.com",
    lastVisit: "2025-01-20",
    totalOrders: 3,
    totalAmount: 420,
    status: "Active",
    address: "Hawally, Block 5, Street 8",
    notes: "Regular customer, wedding specialist",
  },
  {
    id: "CUST-003",
    accountNumber: "ACC-2024-003",
    name: "Fatima Al-Zahra",
    nameArabic: "فاطمة الزهراء",
    phone: "+965 5555 4444",
    email: "fatima@email.com",
    lastVisit: "2025-01-18",
    totalOrders: 2,
    totalAmount: 280,
    status: "Active",
    address: "Jabriya, Block 1, Street 22",
    notes: "Formal wear specialist",
  },
]

export function CustomerManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [isAddingCustomer, setIsAddingCustomer] = useState(false)

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.accountNumber.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Customer Management</h2>
          <p className="text-gray-600">Manage your customer database and history</p>
        </div>
        <Dialog open={isAddingCustomer} onOpenChange={setIsAddingCustomer}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
              <DialogDescription>Enter customer details to create a new account</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Customer Name (English)</Label>
                <Input id="name" placeholder="Enter full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameArabic">Customer Name (Arabic)</Label>
                <Input id="nameArabic" placeholder="أدخل الاسم الكامل" dir="rtl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+965 XXXX XXXX" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="customer@email.com" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea id="address" placeholder="Enter full address" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Any special notes or preferences" />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsAddingCustomer(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsAddingCustomer(false)}>Add Customer</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, phone, or account number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Advanced Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Customer List */}
      <div className="grid gap-4">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">
                      {customer.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{customer.name}</h3>
                      <span className="text-gray-500 text-sm">({customer.nameArabic})</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Phone className="w-3 h-3 mr-1" />
                        {customer.phone}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        Last visit: {customer.lastVisit}
                      </span>
                      <span className="flex items-center">
                        <Package className="w-3 h-3 mr-1" />
                        {customer.totalOrders} orders
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold">${customer.totalAmount}</p>
                    <p className="text-sm text-gray-500">Total spent</p>
                  </div>
                  <Badge variant="default">{customer.status}</Badge>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
