import Link from "next/link"
import PropertyCard from "@/components/PropertyCard"
import { properties } from "@/data/properties"
import { ArrowRight } from "lucide-react"

export default function FeaturedProperties() {
  const featuredProperties = properties.filter(p => p.featured).slice(0, 6)

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-accent text-sm uppercase tracking-wider mb-2">Our Collection</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground">
              Featured Properties
            </h2>
          </div>
          <Link 
            href="/properties" 
            className="inline-flex items-center gap-2 text-accent font-medium hover:underline"
          >
            View All Properties
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      </div>
    </section>
  )
}
