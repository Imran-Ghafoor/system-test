"use client"

import { useState } from "react"
import { PrinterIcon as Print, Download, Eye, FileText, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// Sample shop info
const shopInfo = {
  name: "Al-Rashid Tailoring",
  nameArabic: "خياطة الراشد",
  address: "Salmiya, Block 2, Street 15, Kuwait",
  addressArabic: "السالمية، قطعة 2، شارع 15، الكويت",
  phone: "+965 2222 3333",
  email: "info@alrashidtailoring.com",
  website: "www.alrashidtailoring.com",
  instagram: "@alrashidtailoring",
  policies: "All alterations must be collected within 30 days",
}

// Sample order for receipt
const sampleOrder = {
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
  colors: ["Navy Blue", "Charcoal"],
  measurements: {
    chest: "42",
    waist: "36",
    shoulder: "18",
    length: "30",
  },
}

export function ReceiptGenerator() {
  const [selectedOrder, setSelectedOrder] = useState("INV-2025-001")
  const [receiptType, setReceiptType] = useState("customer")

  const CustomerReceipt = () => (
    <div className="bg-white p-8 max-w-md mx-auto border-2 border-dashed border-gray-300">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold">{shopInfo.name}</h1>
        <h2 className="text-lg font-semibold" dir="rtl">
          {shopInfo.nameArabic}
        </h2>
        <p className="text-sm text-gray-600">{shopInfo.address}</p>
        <p className="text-sm text-gray-600" dir="rtl">
          {shopInfo.addressArabic}
        </p>
        <p className="text-sm">
          {shopInfo.phone} | {shopInfo.email}
        </p>
        <p className="text-sm">
          {shopInfo.website} | {shopInfo.instagram}
        </p>
      </div>

      <Separator className="my-4" />

      {/* Receipt Details */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="font-medium">Invoice #:</span>
          <span>{sampleOrder.invoiceNumber}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Customer:</span>
          <span>{sampleOrder.customer}</span>
        </div>

        <div className="flex justify-between" dir="rtl">
          <span className="font-medium">العميل:</span>
          <span>{sampleOrder.customerArabic}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Phone:</span>
          <span>{sampleOrder.phone}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Service:</span>
          <span>{sampleOrder.service}</span>
        </div>

        <div className="flex justify-between" dir="rtl">
          <span className="font-medium">الخدمة:</span>
          <span>{sampleOrder.serviceArabic}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Colors:</span>
          <span>{sampleOrder.colors.join(", ")}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Arrival Date:</span>
          <span>{sampleOrder.arrivalDate}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Delivery Date:</span>
          <span>{sampleOrder.deliveryDate}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Amount:</span>
          <span className="font-bold">{sampleOrder.amount} KD</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Payment:</span>
          <Badge variant={sampleOrder.paymentStatus === "Paid" ? "default" : "destructive"}>
            {sampleOrder.paymentStatus}
          </Badge>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Footer */}
      <div className="text-center text-xs text-gray-600">
        <p>{shopInfo.policies}</p>
        <p className="mt-2">Thank you for choosing {shopInfo.name}</p>
        <p dir="rtl">شكراً لاختياركم {shopInfo.nameArabic}</p>
      </div>
    </div>
  )

  const TagReceipt = () => (
    <div className="bg-white p-4 max-w-xs mx-auto border-2 border-dashed border-gray-300">
      {/* Tag Header */}
      <div className="text-center mb-3">
        <h1 className="text-sm font-bold">{shopInfo.name}</h1>
        <p className="text-xs">{shopInfo.phone}</p>
      </div>

      <Separator className="my-2" />

      {/* Tag Details */}
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="font-medium">Invoice:</span>
          <span>{sampleOrder.invoiceNumber}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Customer:</span>
          <span className="truncate ml-2">{sampleOrder.customer}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Service:</span>
          <span className="truncate ml-2">{sampleOrder.service}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Delivery:</span>
          <span>{sampleOrder.deliveryDate}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Amount:</span>
          <span className="font-bold">{sampleOrder.amount} KD</span>
        </div>
      </div>

      <Separator className="my-2" />

      {/* Measurements */}
      <div className="text-xs">
        <p className="font-medium mb-1">Measurements:</p>
        <div className="grid grid-cols-2 gap-1">
          <span>Chest: {sampleOrder.measurements.chest}</span>
          <span>Waist: {sampleOrder.measurements.waist}</span>
          <span>Shoulder: {sampleOrder.measurements.shoulder}</span>
          <span>Length: {sampleOrder.measurements.length}</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Receipt Generator</h2>
        <p className="text-gray-600">Generate customer receipts and garment tags</p>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Receipt Options</CardTitle>
          <CardDescription>Select order and receipt type to generate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <Select value={selectedOrder} onValueChange={setSelectedOrder}>
                <SelectTrigger>
                  <SelectValue placeholder="Select order" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INV-2025-001">INV-2025-001 - Ahmed Al-Rashid</SelectItem>
                  <SelectItem value="INV-2025-002">INV-2025-002 - Mohammad Hassan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <Select value={receiptType} onValueChange={setReceiptType}>
                <SelectTrigger>
                  <SelectValue placeholder="Receipt type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer">Customer Receipt</SelectItem>
                  <SelectItem value="tag">Garment Tag</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex space-x-2">
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button>
                <Print className="w-4 h-4 mr-2" />
                Print
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Receipt Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            {receiptType === "customer" ? (
              <>
                <FileText className="w-5 h-5 mr-2" />
                Customer Receipt Preview
              </>
            ) : (
              <>
                <Tag className="w-5 h-5 mr-2" />
                Garment Tag Preview
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">{receiptType === "customer" ? <CustomerReceipt /> : <TagReceipt />}</div>
        </CardContent>
      </Card>
    </div>
  )
}
