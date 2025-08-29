import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: "post",
      title: "New Success Story Published",
      description: "Featured entrepreneur Maria's journey",
      time: "2 hours ago",
      status: "published",
    },
    {
      id: 2,
      type: "event",
      title: "Business Training Workshop",
      description: "Scheduled for next week",
      time: "1 day ago",
      status: "scheduled",
    },
    {
      id: 3,
      type: "post",
      title: "Monthly Newsletter Draft",
      description: "Ready for review",
      time: "2 days ago",
      status: "draft",
    },
    {
      id: 4,
      type: "event",
      title: "Community Meeting",
      description: "Completed successfully",
      time: "3 days ago",
      status: "completed",
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800"
      case "scheduled":
        return "bg-blue-100 text-blue-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates and changes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start justify-between p-3 rounded-lg border border-gray-100">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{activity.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
              </div>
              <Badge className={`ml-4 ${getStatusColor(activity.status)}`}>{activity.status}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
