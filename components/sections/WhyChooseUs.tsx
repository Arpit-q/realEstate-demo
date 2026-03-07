import { Users, Shield, FileCheck, Headphones } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Expert Consultants",
    description: "Our team of seasoned professionals brings deep market expertise to every client interaction."
  },
  {
    icon: Shield,
    title: "Verified Listings",
    description: "Every property in our portfolio undergoes thorough verification for your peace of mind."
  },
  {
    icon: FileCheck,
    title: "Transparent Process",
    description: "Clear communication and honest dealings at every step of your property journey."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated client support available round the clock to address your queries."
  }
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-accent text-sm uppercase tracking-wider mb-3">Why Choose Us</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground">
            What Sets Us Apart
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div 
                key={index}
                className="p-6 bg-card rounded-lg border border-border text-center"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
