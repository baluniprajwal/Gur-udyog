import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    name: "Premium Jaggery Cubes",
    image: "/jaggery-cubes.png",
    price: "₹180/kg",
    originalPrice: "₹220/kg",
    description: "Pure organic jaggery cubes perfect for daily use",
    badge: "Best Seller",
  },
  {
    name: "Jaggery Powder",
    image: "/fine-jaggery-powder.png",
    price: "₹200/kg",
    originalPrice: "₹240/kg",
    description: "Finely ground jaggery powder for easy cooking",
    badge: "New",
  },
  {
    name: "Traditional Gud Blocks",
    image: "/jaggery-blocks.png",
    price: "₹160/kg",
    originalPrice: "₹190/kg",
    description: "Large blocks of pure jaggery in traditional style",
    badge: "Organic",
  },
  {
    name: "Flavored Jaggery",
    image: "/flavored-jaggery.png",
    price: "₹250/kg",
    originalPrice: "₹300/kg",
    description: "Jaggery infused with cardamom and coconut",
    badge: "Premium",
  },
  {
    name: "Liquid Jaggery",
    image: "/liquid-jaggery-syrup.png",
    price: "₹220/kg",
    originalPrice: "₹260/kg",
    description: "Pure liquid jaggery syrup for beverages",
    badge: "Popular",
  },
  {
    name: "Gift Hampers",
    image: "/jaggery-gift-hamper.png",
    price: "₹500/box",
    originalPrice: "₹600/box",
    description: "Beautifully packaged jaggery gift sets",
    badge: "Gift",
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">The Gudness Range</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our premium collection of organic jaggery products, each crafted with traditional methods and
            modern quality standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300 bg-card border-border">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                    {product.badge}
                  </Badge>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-card-foreground mb-2">{product.name}</h3>
                    <p className="text-muted-foreground text-sm">{product.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-primary">{product.price}</span>
                        <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                      </div>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}
