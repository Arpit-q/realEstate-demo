import Link from "next/link"
import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
              alt="Luxury property interior"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-accent text-sm uppercase tracking-wider mb-3">About Us</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-6">
              Building Trust Through Excellence
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Horizon Realty has been a cornerstone of the real estate industry for over 15 years. 
              We specialize in connecting families with their dream homes, combining deep market 
              knowledge with a personalized approach to every transaction.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our team of dedicated professionals understands that buying or selling a property is 
              one of life&apos;s most significant decisions. That&apos;s why we go above and beyond to ensure 
              a smooth, transparent, and rewarding experience for every client.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <p className="font-serif text-2xl lg:text-3xl font-semibold text-foreground">15+</p>
                <p className="text-sm text-muted-foreground mt-1">Years</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <p className="font-serif text-2xl lg:text-3xl font-semibold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground mt-1">Properties</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <p className="font-serif text-2xl lg:text-3xl font-semibold text-foreground">98%</p>
                <p className="text-sm text-muted-foreground mt-1">Satisfaction</p>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
