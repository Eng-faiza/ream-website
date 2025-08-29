import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function PostsPage() {
  // Placeholder posts data
  const posts = [
    {
      id: 1,
      title: "Success Story: Maria's Tailoring Business",
      excerpt:
        "How Maria transformed her sewing skills into a thriving business that now employs five other women in the camp.",
      date: "2024-01-15",
      category: "Success Stories",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "New Microfinance Program Launched",
      excerpt:
        "REAM announces a new partnership to provide small loans to refugee entrepreneurs starting their businesses.",
      date: "2024-01-10",
      category: "Announcements",
      readTime: "3 min read",
    },
    {
      id: 3,
      title: "Digital Skills Training Program",
      excerpt: "Learn essential digital skills to expand your business reach and connect with customers online.",
      date: "2024-01-05",
      category: "Training",
      readTime: "4 min read",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Latest Posts</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay updated with success stories, announcements, and insights from the REAM community
            </p>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">{post.category}</Badge>
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                  </div>
                  <CardTitle className="text-xl hover:text-emerald-600 transition-colors">{post.title}</CardTitle>
                  <CardDescription className="text-gray-600">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                    <span className="text-emerald-600 hover:text-emerald-700 cursor-pointer">Read more →</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Coming Soon Message */}
          <div className="text-center mt-16 p-8 bg-gray-50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">More Posts Coming Soon</h3>
            <p className="text-gray-600">
              We're working on bringing you more inspiring stories and updates from our community.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
