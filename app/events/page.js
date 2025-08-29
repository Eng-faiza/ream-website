import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin } from "lucide-react"

export default function EventsPage() {
  // Placeholder events data
  const events = [
    {
      id: 1,
      title: "Business Skills Workshop",
      description: "Learn essential business planning, financial management, and marketing strategies.",
      date: "2024-02-15",
      time: "09:00 AM",
      location: "Community Center",
      type: "Workshop",
      status: "upcoming",
    },
    {
      id: 2,
      title: "Networking Meetup",
      description: "Connect with fellow entrepreneurs, share experiences, and build valuable partnerships.",
      date: "2024-02-20",
      time: "02:00 PM",
      location: "REAM Office",
      type: "Networking",
      status: "upcoming",
    },
    {
      id: 3,
      title: "Digital Marketing Training",
      description: "Master social media marketing and online presence for your business.",
      date: "2024-02-25",
      time: "10:00 AM",
      location: "Training Hall",
      type: "Training",
      status: "upcoming",
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      case "ongoing":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Upcoming Events</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join our training sessions, workshops, and community gatherings designed to support your entrepreneurial
              journey
            </p>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">{event.type}</Badge>
                    <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                  </div>
                  <CardTitle className="text-xl text-gray-900">{event.title}</CardTitle>
                  <CardDescription className="text-gray-600">{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-emerald-600" />
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2 text-emerald-600" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-emerald-600" />
                      {event.location}
                    </div>
                  </div>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Register for Event</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Coming Soon Message */}
          <div className="text-center mt-16 p-8 bg-gray-50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">More Events Coming Soon</h3>
            <p className="text-gray-600">We're planning more workshops and community events. Stay tuned for updates!</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
