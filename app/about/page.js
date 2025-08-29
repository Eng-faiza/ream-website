import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Target, Heart, Award } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Users,
      title: "Community First",
      description: "We believe in the power of community support and collective growth.",
    },
    {
      icon: Target,
      title: "Empowerment",
      description: "Providing tools and resources for refugees to become self-reliant entrepreneurs.",
    },
    {
      icon: Heart,
      title: "Compassion",
      description: "Understanding the unique challenges faced by refugee communities.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Striving for the highest quality in all our programs and services.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About REAM</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
              The Refugee Entrepreneurs Association Melkadida (REAM) is dedicated to empowering refugee entrepreneurs in
              Melkadida camp through comprehensive support, training, and community building initiatives.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="border-emerald-100">
              <CardHeader>
                <CardTitle className="text-2xl text-emerald-700">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  To empower refugee entrepreneurs in Melkadida camp by providing access to training, resources, and
                  support networks that enable them to build sustainable businesses and achieve economic independence.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-100">
              <CardHeader>
                <CardTitle className="text-2xl text-emerald-700">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  A thriving community where every refugee entrepreneur has the opportunity to succeed, contribute to
                  their community, and build a better future for themselves and their families.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Our Values */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <Card key={value.title} className="text-center border-emerald-100 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-6 w-6 text-emerald-600" />
                      </div>
                      <CardTitle className="text-lg">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-center">{value.description}</CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Our Story */}
          <div className="bg-gray-50 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-gray-600 leading-relaxed mb-4">
                REAM was founded in 2020 by a group of refugee entrepreneurs who recognized the need for structured
                support and community building within Melkadida camp. What started as informal gatherings to share
                business ideas has grown into a comprehensive organization serving hundreds of entrepreneurs.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our founders understood firsthand the challenges of starting a business in a refugee camp - limited
                resources, restricted movement, and lack of traditional business networks. They envisioned an
                organization that could bridge these gaps and create opportunities for economic empowerment.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, REAM continues to grow and evolve, adapting our programs to meet the changing needs of our
                community while staying true to our core mission of empowerment through entrepreneurship.
              </p>
            </div>
          </div>

          {/* Impact Numbers */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold text-emerald-600 mb-2">500+</div>
                <div className="text-gray-600">Entrepreneurs Supported</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-emerald-600 mb-2">150+</div>
                <div className="text-gray-600">Businesses Launched</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-emerald-600 mb-2">25+</div>
                <div className="text-gray-600">Training Programs</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-emerald-600 mb-2">1000+</div>
                <div className="text-gray-600">Lives Impacted</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
