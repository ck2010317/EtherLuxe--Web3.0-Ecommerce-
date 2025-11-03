import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

interface CategoryRecommendation {
  name: string
  description: string
  image: string
  link: string
}

interface CategoryRecommendationsProps {
  title: string
  description: string
  recommendations: CategoryRecommendation[]
}

export default function CategoryRecommendations({ title, description, recommendations }: CategoryRecommendationsProps) {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter">{title}</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground">{description}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendations.map((item) => (
            <Card key={item.name} className="overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Link href={item.link} className="w-full">
                  <Button variant="outline" className="w-full">
                    Explore
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
