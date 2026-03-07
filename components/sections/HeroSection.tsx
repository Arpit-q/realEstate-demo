"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { useState, type FormEvent } from "react"

export default function HeroSection() {
  const router = useRouter()
  const [location, setLocation] = useState("")

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    router.push("/properties")
  }

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury home exterior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <p className="text-primary-foreground/80 text-sm uppercase tracking-wider mb-4">
            Premium Real Estate Agency
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-primary-foreground leading-tight mb-6 text-balance">
            Find Your Dream Home with Confidence
          </h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8 max-w-lg">
            Trusted real estate experts with over 15 years of experience helping families discover premium properties that match their lifestyle.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="bg-card/95 backdrop-blur-sm rounded-lg p-4 mb-8 shadow-lg">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label htmlFor="location" className="sr-only">Location</label>
                <input
                  type="text"
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location or property type..."
                  className="w-full px-4 py-3 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </form>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-colors"
            >
              View Properties
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary-foreground/10 text-primary-foreground font-medium rounded-md border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-colors backdrop-blur-sm"
            >
              Contact Agent
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-primary-foreground/20">
            <div>
              <p className="font-serif text-3xl font-semibold text-primary-foreground">15+</p>
              <p className="text-sm text-primary-foreground/70">Years Experience</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-primary-foreground">500+</p>
              <p className="text-sm text-primary-foreground/70">Properties Sold</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-primary-foreground">1000+</p>
              <p className="text-sm text-primary-foreground/70">Happy Families</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
