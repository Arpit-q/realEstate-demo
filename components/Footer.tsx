import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl font-semibold">
              Horizon Realty
            </Link>
            <p className="mt-4 text-primary-foreground/80 text-sm leading-relaxed">
              Your trusted partner in finding the perfect property. With over 15 years of experience, we help families discover their dream homes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/properties" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="font-semibold mb-4">Property Types</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/properties" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Villas
                </Link>
              </li>
              <li>
                <Link href="/properties" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Apartments
                </Link>
              </li>
              <li>
                <Link href="/properties" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Penthouses
                </Link>
              </li>
              <li>
                <Link href="/properties" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Townhouses
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="text-sm text-primary-foreground/80">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="text-sm text-primary-foreground/80">info@horizonrealty.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  123 Business District,<br />
                  Hyderabad, Telangana 500081
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            2026 Horizon Realty. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
