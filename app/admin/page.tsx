"use client"

import { useState } from "react"
import { Building2, Plus, Search, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Initial mock data
const initialData = [
  {
    kittaNumber: "123",
    ownerName: "Ram Bahadur Sharma",
    district: "Kathmandu",
    municipality: "Kathmandu Metropolitan City",
    ward: "5",
    area: "0-2-0-0",
    landType: "Residential",
    taxAmount: 15000,
    taxStatus: "paid",
    lastPaidDate: "2024-01-15",
    dueDate: "2025-01-15",
  },
  {
    kittaNumber: "456",
    ownerName: "Sita Devi Thapa",
    district: "Lalitpur",
    municipality: "Lalitpur Sub-Metropolitan City",
    ward: "12",
    area: "0-5-2-0",
    landType: "Agricultural",
    taxAmount: 8500,
    taxStatus: "pending",
    lastPaidDate: "2023-01-20",
    dueDate: "2024-01-20",
  },
  {
    kittaNumber: "789",
    ownerName: "Hari Prasad Poudel",
    district: "Bhaktapur",
    municipality: "Bhaktapur Municipality",
    ward: "8",
    area: "0-3-1-0",
    landType: "Commercial",
    taxAmount: 25000,
    taxStatus: "overdue",
    lastPaidDate: "2022-12-10",
    dueDate: "2023-12-10",
  },
]

export default function AdminPage() {
  const [records, setRecords] = useState(initialData)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState<any>(null)

  const [formData, setFormData] = useState({
    kittaNumber: "",
    ownerName: "",
    district: "",
    municipality: "",
    ward: "",
    area: "",
    landType: "Residential",
    taxAmount: "",
    taxStatus: "pending",
    lastPaidDate: "",
    dueDate: "",
  })

  const filteredRecords = records.filter(
    (record) =>
      record.kittaNumber.includes(searchTerm) || record.ownerName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAdd = () => {
    if (!formData.kittaNumber || !formData.ownerName) return

    setRecords([
      ...records,
      {
        ...formData,
        taxAmount: Number(formData.taxAmount),
      },
    ])
    setIsAddOpen(false)
    resetForm()
  }

  const handleEdit = () => {
    if (!formData.kittaNumber || !formData.ownerName) return

    setRecords(
      records.map((record) =>
        record.kittaNumber === editingRecord.kittaNumber
          ? { ...formData, taxAmount: Number(formData.taxAmount) }
          : record,
      ),
    )
    setEditingRecord(null)
    resetForm()
  }

  const handleDelete = (kittaNumber: string) => {
    if (confirm("Are you sure you want to delete this record?")) {
      setRecords(records.filter((record) => record.kittaNumber !== kittaNumber))
    }
  }

  const openEditDialog = (record: any) => {
    setEditingRecord(record)
    setFormData({
      ...record,
      taxAmount: record.taxAmount.toString(),
    })
  }

  const resetForm = () => {
    setFormData({
      kittaNumber: "",
      ownerName: "",
      district: "",
      municipality: "",
      ward: "",
      area: "",
      landType: "Residential",
      taxAmount: "",
      taxStatus: "pending",
      lastPaidDate: "",
      dueDate: "",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground">Manage Land Tax Records</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Actions Bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 sm:max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by Kitta or Owner name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="mr-2 h-4 w-4" />
                Add New Record
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Land Record</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="kittaNumber">Kitta Number</Label>
                  <Input
                    id="kittaNumber"
                    value={formData.kittaNumber}
                    onChange={(e) => setFormData({ ...formData, kittaNumber: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="ownerName">Owner Name</Label>
                  <Input
                    id="ownerName"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="district">District</Label>
                    <Input
                      id="district"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="ward">Ward</Label>
                    <Input
                      id="ward"
                      value={formData.ward}
                      onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="municipality">Municipality</Label>
                  <Input
                    id="municipality"
                    value={formData.municipality}
                    onChange={(e) => setFormData({ ...formData, municipality: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="area">Area (R-A-P-D)</Label>
                    <Input
                      id="area"
                      placeholder="0-2-0-0"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="landType">Land Type</Label>
                    <Select
                      value={formData.landType}
                      onValueChange={(value) => setFormData({ ...formData, landType: value })}
                    >
                      <SelectTrigger id="landType">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Residential">Residential</SelectItem>
                        <SelectItem value="Agricultural">Agricultural</SelectItem>
                        <SelectItem value="Commercial">Commercial</SelectItem>
                        <SelectItem value="Industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="taxAmount">Tax Amount (Rs.)</Label>
                  <Input
                    id="taxAmount"
                    type="number"
                    value={formData.taxAmount}
                    onChange={(e) => setFormData({ ...formData, taxAmount: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="taxStatus">Tax Status</Label>
                  <Select
                    value={formData.taxStatus}
                    onValueChange={(value) => setFormData({ ...formData, taxStatus: value })}
                  >
                    <SelectTrigger id="taxStatus">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="lastPaidDate">Last Paid Date</Label>
                    <Input
                      id="lastPaidDate"
                      type="date"
                      value={formData.lastPaidDate}
                      onChange={(e) => setFormData({ ...formData, lastPaidDate: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
                  Add Record
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Records Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Kitta No.</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Owner</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Tax Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredRecords.map((record) => (
                  <tr key={record.kittaNumber} className="hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{record.kittaNumber}</td>
                    <td className="px-4 py-3">{record.ownerName}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {record.district}, Ward {record.ward}
                    </td>
                    <td className="px-4 py-3 font-medium">Rs. {record.taxAmount.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      {record.taxStatus === "paid" && (
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900 dark:text-green-300">
                          Paid
                        </Badge>
                      )}
                      {record.taxStatus === "pending" && (
                        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300">
                          Pending
                        </Badge>
                      )}
                      {record.taxStatus === "overdue" && (
                        <Badge className="bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900 dark:text-red-300">
                          Overdue
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Dialog
                          open={editingRecord?.kittaNumber === record.kittaNumber}
                          onOpenChange={(open) => {
                            if (!open) {
                              setEditingRecord(null)
                              resetForm()
                            }
                          }}
                        >
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => openEditDialog(record)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
                            <DialogHeader>
                              <DialogTitle>Edit Land Record</DialogTitle>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <Label htmlFor="edit-kittaNumber">Kitta Number</Label>
                                <Input
                                  id="edit-kittaNumber"
                                  value={formData.kittaNumber}
                                  onChange={(e) => setFormData({ ...formData, kittaNumber: e.target.value })}
                                  disabled
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-ownerName">Owner Name</Label>
                                <Input
                                  id="edit-ownerName"
                                  value={formData.ownerName}
                                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-district">District</Label>
                                  <Input
                                    id="edit-district"
                                    value={formData.district}
                                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                                  />
                                </div>
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-ward">Ward</Label>
                                  <Input
                                    id="edit-ward"
                                    value={formData.ward}
                                    onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                                  />
                                </div>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-municipality">Municipality</Label>
                                <Input
                                  id="edit-municipality"
                                  value={formData.municipality}
                                  onChange={(e) => setFormData({ ...formData, municipality: e.target.value })}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-area">Area (R-A-P-D)</Label>
                                  <Input
                                    id="edit-area"
                                    value={formData.area}
                                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                  />
                                </div>
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-landType">Land Type</Label>
                                  <Select
                                    value={formData.landType}
                                    onValueChange={(value) => setFormData({ ...formData, landType: value })}
                                  >
                                    <SelectTrigger id="edit-landType">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Residential">Residential</SelectItem>
                                      <SelectItem value="Agricultural">Agricultural</SelectItem>
                                      <SelectItem value="Commercial">Commercial</SelectItem>
                                      <SelectItem value="Industrial">Industrial</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-taxAmount">Tax Amount (Rs.)</Label>
                                <Input
                                  id="edit-taxAmount"
                                  type="number"
                                  value={formData.taxAmount}
                                  onChange={(e) => setFormData({ ...formData, taxAmount: e.target.value })}
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-taxStatus">Tax Status</Label>
                                <Select
                                  value={formData.taxStatus}
                                  onValueChange={(value) => setFormData({ ...formData, taxStatus: value })}
                                >
                                  <SelectTrigger id="edit-taxStatus">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="paid">Paid</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="overdue">Overdue</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-lastPaidDate">Last Paid Date</Label>
                                  <Input
                                    id="edit-lastPaidDate"
                                    type="date"
                                    value={formData.lastPaidDate}
                                    onChange={(e) => setFormData({ ...formData, lastPaidDate: e.target.value })}
                                  />
                                </div>
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-dueDate">Due Date</Label>
                                  <Input
                                    id="edit-dueDate"
                                    type="date"
                                    value={formData.dueDate}
                                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                  />
                                </div>
                              </div>
                            </div>
                            <DialogFooter>
                              <Button
                                variant="outline"
                                onClick={() => {
                                  setEditingRecord(null)
                                  resetForm()
                                }}
                              >
                                Cancel
                              </Button>
                              <Button onClick={handleEdit} className="bg-blue-600 hover:bg-blue-700">
                                Save Changes
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(record.kittaNumber)}>
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {filteredRecords.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No records found matching your search.</div>
        )}
      </div>
    </div>
  )
}
