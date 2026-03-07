"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Horizon Realty made our dream of owning a home come true. Their team was incredibly patient and found us the perfect property within our budget.",
    name: "Priya Sharma",
    location: "Banjara Hills, Hyderabad"
  },
  {
    quote: "The level of professionalism and attention to detail was outstanding. They handled everything from property visits to documentation seamlessly.",
    name: "Rajesh Kumar",
    location: "Jubilee Hills, Hyderabad"
  },
  {
    quote: "I was skeptical at first, but their transparent approach and honest pricing won me over. Highly recommend for anyone looking to invest in property.",
    name: "Ananya Reddy",
    location: "Gachibowli, Hyderabad"
  },
  {
    quote: "From our first meeting to getting the keys, every interaction was professional and caring. They truly understand what families need.",
    name: "Vikram Patel",
    location: "Madhapur, Hyderabad"
  }
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-accent text-sm uppercase tracking-wider mb-3">Testimonials</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground">
            What Our Clients Say
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative bg-card rounded-lg p-8 lg:p-12 border border-border">
            <Quote className="w-12 h-12 text-accent/20 absolute top-6 left-6" />
            
            <div className="relative z-10">
              <blockquote className="font-serif text-xl lg:text-2xl text-foreground leading-relaxed mb-8 text-center">
                &ldquo;{testimonials[currentIndex].quote}&rdquo;
              </blockquote>
              
              <div className="text-center">
                <p className="font-semibold text-foreground">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[currentIndex].location}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-card border border-border rounded-full hover:bg-secondary transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    index === currentIndex ? "bg-accent" : "bg-border"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 bg-card border border-border rounded-full hover:bg-secondary transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
