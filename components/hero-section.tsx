import { Button } from "@/components/ui/button"
import { Star, Award, Leaf } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-background to-card py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-secondary">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-sm font-medium">40+ Years of Excellence</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-serif font-black text-foreground leading-tight">
                Pure, Organic
                <span className="text-primary block">Jaggery</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Experience the authentic taste of traditional Indian gud, crafted with organic sugarcane and
                time-honored methods passed down through generations.
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">100% Organic</span>
              </div>
              <div className="flex items-center space-x-2">
                <Leaf className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">Chemical Free</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">Premium Quality</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                Shop Now
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                Learn More
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-card">
              <img
                src="/jaggery-sugarcane-bowl.png"
                alt="Premium organic jaggery blocks"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground p-4 rounded-xl shadow-lg">
              <p className="text-sm font-medium">Since 1984</p>
              <p className="text-2xl font-bold">40+ Years</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
