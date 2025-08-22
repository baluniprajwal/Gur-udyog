const mediaLogos = [
  {
    name: "TV9 Marathi",
    image: "/tv9-marathi-logo.png",
  },
  {
    name: "Zee 24 Taas",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    name: "UniPharma",
    image: "/placeholder.svg?height=80&width=120",
  },
]

const retailers = [
  {
    name: "InstaCart",
    image: "/placeholder.svg?height=60&width=100",
  },
  {
    name: "LuLu",
    image: "/placeholder.svg?height=60&width=100",
  },
  {
    name: "Nature's Basket",
    image: "/placeholder.svg?height=60&width=100",
  },
]

export function MediaSection() {
  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        {/* Media Coverage */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-serif font-bold text-card-foreground mb-8">As seen on</h3>
          <div className="flex justify-center items-center space-x-12 opacity-70">
            {mediaLogos.map((media, index) => (
              <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300">
                <img src={media.image || "/placeholder.svg"} alt={media.name} className="h-12 object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Retailers */}
        <div className="text-center">
          <h3 className="text-2xl font-serif font-bold text-card-foreground mb-8">Find us at</h3>
          <div className="flex justify-center items-center space-x-12 opacity-70">
            {retailers.map((retailer, index) => (
              <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300">
                <img src={retailer.image || "/placeholder.svg"} alt={retailer.name} className="h-10 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
