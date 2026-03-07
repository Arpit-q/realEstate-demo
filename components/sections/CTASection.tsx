import Link from "next/link"
import Image from "next/image"

export default function CTASection() {
  return (
    <section className="relative py-24 lg:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&q=80"
          alt="Modern home interior"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/75" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-semibold text-primary-foreground mb-6 text-balance">
          Start Your Property Search Today
        </h2>
        <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-10">
          Whether you&apos;re looking to buy, sell, or invest, our team is ready to help you 
          make the right decision with confidence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/properties"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-colors"
          >
            Browse Properties
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-primary-foreground/10 text-primary-foreground font-medium rounded-md border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-colors backdrop-blur-sm"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  )
}
