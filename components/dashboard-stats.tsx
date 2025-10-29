import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, ShoppingBag, Package, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Total Revenue",
    value: "$12,345",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    title: "New Orders",
    value: "23",
    change: "+4.2%",
    changeType: "positive" as const,
    icon: ShoppingBag,
  },
  {
    title: "Total Products",
    value: "156",
    change: "+2.1%",
    changeType: "positive" as const,
    icon: Package,
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "-0.5%",
    changeType: "negative" as const,
    icon: TrendingUp,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className={`text-xs ${stat.changeType === "positive" ? "text-green-600" : "text-red-600"}`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
