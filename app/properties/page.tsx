import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import PropertyCard from "@/components/PropertyCard"
import PropertyFilters from "@/components/PropertyFilters"
import { properties } from "@/data/properties"

export const metadata: Metadata = {
  title: "Properties | Horizon Realty",
  description: "Browse our collection of premium properties including villas, apartments, and penthouses in Hyderabad's most sought-after locations.",
}

export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="bg-secondary py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">
                Our Properties
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover our curated collection of premium properties in Hyderabad&apos;s most desirable neighborhoods.
              </p>
            </div>
          </div>
        </section>

        {/* Filters & Grid */}
        <section className="py-12 lg:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PropertyFilters />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {properties.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>

            {/* Results info */}
            <div className="mt-12 text-center text-sm text-muted-foreground">
              Showing {properties.length} properties
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
