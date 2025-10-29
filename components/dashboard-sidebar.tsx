import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Package, ShoppingCart, BarChart3, Settings, Users, FileText } from "lucide-react"

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard, current: true },
  { name: "Products", href: "/dashboard/products", icon: Package, current: false },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingCart, current: false },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3, current: false },
  { name: "Customers", href: "/dashboard/customers", icon: Users, current: false },
  { name: "Reports", href: "/dashboard/reports", icon: FileText, current: false },
  { name: "Settings", href: "/dashboard/settings", icon: Settings, current: false },
]

export function DashboardSidebar() {
  return (
    <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:pt-16">
      <div className="flex flex-col flex-grow bg-card border-r border-border overflow-y-auto">
        <div className="flex flex-col flex-grow pt-5 pb-4">
          <nav className="flex-1 px-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.name}
                  variant={item.current ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  asChild
                >
                  <Link href={item.href}>
                    <Icon className="mr-3 h-4 w-4" />
                    {item.name}
                  </Link>
                </Button>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}
