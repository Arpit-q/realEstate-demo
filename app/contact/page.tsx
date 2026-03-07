import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ContactForm from "@/components/ContactForm"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us | Horizon Realty",
  description: "Get in touch with Horizon Realty. Our team is ready to help you find your perfect property or answer any questions you may have.",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 98765 43210", "+91 98765 43211"],
    href: "tel:+919876543210"
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@horizonrealty.com", "sales@horizonrealty.com"],
    href: "mailto:info@horizonrealty.com"
  },
  {
    icon: MapPin,
    title: "Office Address",
    details: ["123 Business District", "Hyderabad, Telangana 500081"],
    href: null
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sunday: 10:00 AM - 5:00 PM"],
    href: null
  }
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 bg-background">
        {/* Header */}
        <section className="bg-secondary py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">
                Contact Us
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Have questions or ready to start your property journey? Our team is here to help you every step of the way.
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Information */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  Get in Touch
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Whether you&apos;re looking to buy, sell, or simply learn more about the real estate 
                  market, our experienced team is ready to assist you. Reach out through any of 
                  the channels below or fill out the contact form.
                </p>

                <div className="grid gap-6">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon
                    const Wrapper = item.href ? "a" : "div"
                    const wrapperProps = item.href 
                      ? { href: item.href, className: "flex items-start gap-4 p-5 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors" }
                      : { className: "flex items-start gap-4 p-5 bg-card rounded-lg border border-border" }
                    
                    return (
                      <Wrapper key={index} {...wrapperProps}>
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                          {item.details.map((detail, i) => (
                            <p key={i} className="text-muted-foreground text-sm">{detail}</p>
                          ))}
                        </div>
                      </Wrapper>
                    )
                  })}
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <div className="bg-card border border-border rounded-lg p-8">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Fill out the form below and we&apos;ll respond within 24 hours.
                  </p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="h-80 bg-secondary relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-accent/30 mx-auto mb-4" />
              <p className="text-muted-foreground">
                123 Business District, Hyderabad
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
