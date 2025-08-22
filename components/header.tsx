import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function Header() {
  return (
    <header className="w-full">
      {/* Top notification bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-sm">
        <p>Free India-wide delivery for orders above ₹500 • Call us: +91 98765 43210</p>
      </div>

      {/* Main header */}
      <div className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-secondary-foreground">भ</span>
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold text-foreground">Bhagvati Gur Udhyog</h1>
                <p className="text-sm text-muted-foreground">Premium Organic Jaggery</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#products" className="text-foreground hover:text-primary transition-colors">
                Products
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </nav>

            {/* Contact info */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </div>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Order Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
