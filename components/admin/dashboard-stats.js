import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, Calendar, TrendingUp } from "lucide-react"

export function DashboardStats() {
  const stats = [
    {
      title: "Total Posts",
      value: "24",
      description: "Published articles",
      icon: FileText,
      trend: "+2 this week",
    },
    {
      title: "Upcoming Events",
      value: "8",
      description: "Scheduled events",
      icon: Calendar,
      trend: "+3 this month",
    },
    {
      title: "Active Members",
      value: "156",
      description: "Community members",
      icon: Users,
      trend: "+12 this month",
    },
    {
      title: "Engagement",
      value: "89%",
      description: "Average engagement rate",
      icon: TrendingUp,
      trend: "+5% this week",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <p className="text-xs text-gray-600 mt-1">{stat.description}</p>
              <p className="text-xs text-emerald-600 mt-2 font-medium">{stat.trend}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
