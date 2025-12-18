import { Search, ArrowLeft, CheckCircle, XCircle, Clock, MapPin, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { redirect } from "next/navigation"

// Mock data - replace with database later
const mockData: Record<string, any> = {
  "123": {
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
  "456": {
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
  "789": {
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
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ kitta?: string }>
}) {
  const params = await searchParams
  const kittaNumber = params.kitta

  if (!kittaNumber) {
    redirect("/")
  }

  const landData = mockData[kittaNumber]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
        <div className="container mx-auto px-4 py-4">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Again */}
        <Card className="mb-8 p-6">
          <form action="/search" method="get" className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <Input
                type="text"
                name="kitta"
                placeholder="Enter Kitta Number"
                defaultValue={kittaNumber}
                className="h-11"
                required
              />
            </div>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </form>
        </Card>

        {/* Results */}
        {!landData ? (
          <Card className="p-12 text-center">
            <XCircle className="mx-auto h-16 w-16 text-red-500" />
            <h2 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-gray-100">No Record Found</h2>
            <p className="mt-2 text-muted-foreground">
              Kitta number <span className="font-semibold">{kittaNumber}</span> not found in our system.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Please verify the number and try again.</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Status Card */}
            <Card className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Kitta #{landData.kittaNumber}</h2>
                  <p className="mt-1 text-muted-foreground">Tax Information</p>
                </div>
                <div>
                  {landData.taxStatus === "paid" && (
                    <Badge className="gap-1 bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900 dark:text-green-300">
                      <CheckCircle className="h-4 w-4" />
                      Paid
                    </Badge>
                  )}
                  {landData.taxStatus === "pending" && (
                    <Badge className="gap-1 bg-yellow-100 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300">
                      <Clock className="h-4 w-4" />
                      Pending
                    </Badge>
                  )}
                  {landData.taxStatus === "overdue" && (
                    <Badge className="gap-1 bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900 dark:text-red-300">
                      <XCircle className="h-4 w-4" />
                      Overdue
                    </Badge>
                  )}
                </div>
              </div>
            </Card>

            {/* Owner Information */}
            <Card className="p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
                <User className="h-5 w-5" />
                Owner Information
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Owner Name</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">{landData.ownerName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Kitta Number</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">{landData.kittaNumber}</p>
                </div>
              </div>
            </Card>

            {/* Land Details */}
            <Card className="p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
                <MapPin className="h-5 w-5" />
                Land Details
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">District</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">{landData.district}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Municipality</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">{landData.municipality}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ward Number</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">{landData.ward}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Area (Ropani-Aana-Paisa-Dam)</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">{landData.area}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Land Type</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">{landData.landType}</p>
                </div>
              </div>
            </Card>

            {/* Tax Information */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Tax Information</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Tax Amount</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Rs. {landData.taxAmount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">
                    {new Date(landData.dueDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Payment Date</p>
                  <p className="mt-1 font-medium text-gray-900 dark:text-gray-100">
                    {new Date(landData.lastPaidDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="mt-1 font-medium capitalize text-gray-900 dark:text-gray-100">{landData.taxStatus}</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
