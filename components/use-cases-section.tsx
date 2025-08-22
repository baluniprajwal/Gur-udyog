import { Card, CardContent } from "@/components/ui/card"

const useCases = [
  {
    title: "Daily Cooking",
    image: "/indian-kitchen-jaggery-sweets.png",
    description: "Perfect for everyday cooking and traditional recipes",
  },
  {
    title: "Chai",
    image: "/placeholder-22h5j.png",
    description: "Add natural sweetness to your morning chai",
  },
  {
    title: "Coffee",
    image: "/placeholder-82c70.png",
    description: "Enhance your coffee with organic jaggery",
  },
  {
    title: "Immunity",
    image: "/immunity-boosting-drink.png",
    description: "Boost immunity with natural minerals",
  },
  {
    title: "Baking",
    image: "/jaggery-baked-goods.png",
    description: "Healthy alternative for baking and desserts",
  },
  {
    title: "Kids",
    image: "/happy-children-jaggery.png",
    description: "Nutritious treats for growing children",
  },
]

export function UseCasesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Use Case Categories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the versatile uses of our premium jaggery in your daily life
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {useCases.map((useCase, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer bg-card border-border"
            >
              <CardContent className="p-4 text-center space-y-3">
                <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-muted">
                  <img
                    src={useCase.image || "/placeholder.svg"}
                    alt={useCase.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-card-foreground mb-1">{useCase.title}</h3>
                  <p className="text-xs text-muted-foreground">{useCase.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
