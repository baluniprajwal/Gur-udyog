import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-secondary-foreground">भ</span>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">Bhagvati Gur Udhyog</h3>
                <p className="text-sm opacity-80">Premium Organic Jaggery</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Bringing you the finest organic jaggery with 40+ years of traditional expertise and modern quality
              standards.
            </p>
            <div className="flex space-x-3">
              <Button size="sm" variant="secondary" className="p-2">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-serif font-bold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="opacity-80 hover:opacity-100 transition-opacity">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="opacity-80 hover:opacity-100 transition-opacity">
                  Products
                </a>
              </li>
              <li>
                <a href="#about" className="opacity-80 hover:opacity-100 transition-opacity">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
                  Bulk Orders
                </a>
              </li>
              <li>
                <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
                  Wholesale
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-serif font-bold">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 opacity-80" />
                <span className="opacity-80">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 opacity-80" />
                <span className="opacity-80">info@bhagvatigur.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 opacity-80 mt-0.5" />
                <span className="opacity-80">Village Kolhapur, Maharashtra, India - 416001</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-serif font-bold">Stay Updated</h4>
            <p className="text-sm opacity-80">Subscribe to get updates on new products and special offers.</p>
            <div className="space-y-2">
              <Input placeholder="Enter your email" className="bg-primary-foreground text-foreground" />
              <Button variant="secondary" className="w-full">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-sm opacity-80">© 2024 Bhagvati Gur Udhyog. All rights reserved. | Made with ❤️ in India</p>
        </div>
      </div>
    </footer>
  )
}
