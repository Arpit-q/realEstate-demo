import Link from "next/link"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"

export default function ContactPreview() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <p className="text-accent text-sm uppercase tracking-wider mb-3">Get in Touch</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-6">
              Ready to Find Your Perfect Property?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our team of experts is here to guide you through every step of your property 
              journey. Reach out today and let us help you find the home of your dreams.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
            >
              Send Inquiry
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Contact Cards */}
          <div className="grid gap-4">
            <a 
              href="tel:+919876543210" 
              className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Call Us</h3>
                <p className="text-muted-foreground">+91 98765 43210</p>
              </div>
            </a>

            <a 
              href="mailto:info@horizonrealty.com" 
              className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Email Us</h3>
                <p className="text-muted-foreground">info@horizonrealty.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Visit Us</h3>
                <p className="text-muted-foreground">
                  123 Business District,<br />
                  Hyderabad, Telangana 500081
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
