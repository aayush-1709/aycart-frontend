import { Header } from "@/components/header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardStats } from "@/components/dashboard-stats"
import { ProductTable } from "@/components/product-table"
import { AIAssistant } from "@/components/ai-assistant"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6 lg:p-8">
          <div className="space-y-8">
            <div>
              <h1 className="font-heading text-3xl font-bold text-foreground">Seller Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage your products and track your sales performance</p>
            </div>

            <DashboardStats />
            <ProductTable />
          </div>
        </main>
      </div>

      <AIAssistant />
    </div>
  )
}
