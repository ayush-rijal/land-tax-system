import { Search, Building2, MapPin, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Digital Malpot</h1>
              <p className="text-xs text-muted-foreground">Land Tax Information System</p>
            </div>
          </div>
          <Button asChild variant="outline">
            <Link href="/admin">Admin Login</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 lg:text-5xl">
            मालपोत कार्यालय
          </h2>
          <p className="mt-4 text-balance text-lg text-muted-foreground">
            Land Revenue Office - Digital Tax Information System
          </p>
          <p className="mt-2 text-pretty text-muted-foreground">
            Search and view your land tax information instantly by Kitta number
          </p>

          {/* Search Form */}
          <Card className="mt-10 p-6 shadow-lg">
            <form action="/search" method="get" className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <Input
                  type="text"
                  name="kitta"
                  placeholder="Enter Kitta Number (e.g., 123)"
                  className="h-12 text-lg"
                  required
                />
              </div>
              <Button type="submit" size="lg" className="h-12 bg-blue-600 hover:bg-blue-700">
                <Search className="mr-2 h-5 w-5" />
                Search Tax Info
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
              <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900 dark:text-gray-100">Quick Search</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Search by Kitta number to instantly access your land tax records
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
              <FileText className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900 dark:text-gray-100">Tax Status</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              View current tax status, amount due, and payment history
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900">
              <MapPin className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900 dark:text-gray-100">Land Details</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Access comprehensive information about your land parcel
            </p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>Government of Nepal - Ministry of Land Management</p>
          <p className="mt-1">Digital Land Tax Information System</p>
        </div>
      </footer>
    </div>
  )
}
