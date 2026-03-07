import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ContactForm from "@/components/ContactForm"
import { properties } from "@/data/properties"
import { MapPin, Bed, Bath, Square, ArrowLeft, Check } from "lucide-react"

interface PropertyPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params
  const property = properties.find(p => p.slug === slug)
  
  if (!property) {
    return {
      title: "Property Not Found | Horizon Realty",
    }
  }

  return {
    title: `${property.title} | Horizon Realty`,
    description: property.description.slice(0, 160),
  }
}

export function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug,
  }))
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params
  const property = properties.find(p => p.slug === slug)

  if (!property) {
    notFound()
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 bg-background">
        {/* Back Link */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>
        </div>

        {/* Property Image */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="relative aspect-[16/9] lg:aspect-[21/9] rounded-lg overflow-hidden">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="object-cover"
              priority
            />
            {property.featured && (
              <span className="absolute top-4 left-4 px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                Featured Property
              </span>
            )}
          </div>
        </section>

        {/* Property Content */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <h1 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-3">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5" />
                  <span>{property.location}</span>
                </div>
              </div>

              {/* Price & Specs */}
              <div className="bg-card border border-border rounded-lg p-6 mb-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Price</p>
                    <p className="font-serif text-3xl font-semibold text-foreground">
                      {property.price}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                      <Bed className="w-5 h-5 text-accent" />
                      <div>
                        <p className="font-semibold text-foreground">{property.bedrooms}</p>
                        <p className="text-sm text-muted-foreground">Bedrooms</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-accent" />
                      <div>
                        <p className="font-semibold text-foreground">{property.bathrooms}</p>
                        <p className="text-sm text-muted-foreground">Bathrooms</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Square className="w-5 h-5 text-accent" />
                      <div>
                        <p className="font-semibold text-foreground">{property.area}</p>
                        <p className="text-sm text-muted-foreground">Area</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                  About This Property
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {property.description}
                </p>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                  Amenities
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3 p-3 bg-secondary rounded-md"
                    >
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-sm text-foreground">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Contact Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-card border border-border rounded-lg p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Interested in this property?
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Fill out the form below and our team will get back to you shortly.
                </p>
                <ContactForm propertyTitle={property.title} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
