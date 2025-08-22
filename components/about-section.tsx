import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Leaf, Heart } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Family Heritage",
    description: "Four decades of traditional jaggery making passed down through generations",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Certified organic products meeting the highest quality standards",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "No chemicals, preservatives, or artificial additives - just pure goodness",
  },
  {
    icon: Heart,
    title: "Health First",
    description: "Rich in minerals and nutrients, a healthy alternative to refined sugar",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-card-foreground">40 Years of "Gud" Experience</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Gudworld is India's first curated & ethically-manufactured Organic Jaggery brand built to bring your
                childhood memories gushing back.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At Bhagvati Gur Udhyog, we believe in preserving the traditional art of jaggery making while embracing
                modern quality standards. Our organic sugarcane is carefully selected from certified farms, and our
                time-honored production methods ensure that every piece of jaggery retains its natural goodness and
                authentic taste.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-card-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="/indian-family-jaggery.png"
                alt="Traditional jaggery making process"
                className="w-full h-full object-cover"
              />
            </div>
            <Card className="absolute -bottom-8 -left-8 bg-background shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-1">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
