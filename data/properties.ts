export interface Property {
  title: string
  slug: string
  price: string
  location: string
  bedrooms: number
  bathrooms: number
  area: string
  description: string
  image: string
  amenities: string[]
  featured: boolean
}

export const properties: Property[] = [
  {
    title: "Modern Hillside Villa",
    slug: "modern-hillside-villa",
    price: "₹2.5 Cr",
    location: "Banjara Hills, Hyderabad",
    bedrooms: 4,
    bathrooms: 4,
    area: "3,500 sq ft",
    description: "This stunning modern villa offers panoramic views of the city skyline. Featuring floor-to-ceiling windows, a private infinity pool, and premium finishes throughout. The open-concept living space flows seamlessly to an expansive outdoor terrace, perfect for entertaining. The chef's kitchen includes top-of-the-line appliances and a large island with seating.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    amenities: ["Private Pool", "Garden", "Parking", "Security", "Gym"],
    featured: true
  },
  {
    title: "Luxury Penthouse Suite",
    slug: "luxury-penthouse-suite",
    price: "₹4.2 Cr",
    location: "Jubilee Hills, Hyderabad",
    bedrooms: 5,
    bathrooms: 5,
    area: "5,200 sq ft",
    description: "Experience the pinnacle of luxury living in this magnificent penthouse. Spread across two floors with a private rooftop garden, this residence offers unmatched privacy and sophistication. Features include a home theater, wine cellar, and smart home automation throughout.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    amenities: ["Rooftop Garden", "Home Theater", "Wine Cellar", "Smart Home", "Concierge"],
    featured: true
  },
  {
    title: "Contemporary Garden Home",
    slug: "contemporary-garden-home",
    price: "₹1.8 Cr",
    location: "Gachibowli, Hyderabad",
    bedrooms: 3,
    bathrooms: 3,
    area: "2,800 sq ft",
    description: "A beautifully designed contemporary home surrounded by lush gardens. The property features an open floor plan with abundant natural light, designer kitchen, and premium wood flooring. The master suite includes a spa-like bathroom and walk-in closet.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    amenities: ["Garden", "Parking", "Security", "Power Backup", "Club Access"],
    featured: true
  },
  {
    title: "Riverside Luxury Apartment",
    slug: "riverside-luxury-apartment",
    price: "₹1.2 Cr",
    location: "Madhapur, Hyderabad",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,950 sq ft",
    description: "Elegant riverside apartment with stunning water views. This meticulously maintained unit features high ceilings, hardwood floors, and a gourmet kitchen. The building offers world-class amenities including a riverside promenade and fitness center.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    amenities: ["River View", "Gym", "Swimming Pool", "Clubhouse", "Parking"],
    featured: true
  },
  {
    title: "Classic Heritage Bungalow",
    slug: "classic-heritage-bungalow",
    price: "₹3.5 Cr",
    location: "Secunderabad, Hyderabad",
    bedrooms: 5,
    bathrooms: 4,
    area: "4,500 sq ft",
    description: "A rare heritage property combining classic architecture with modern comforts. Original hardwood floors, ornate moldings, and period details throughout. The property includes a separate guest cottage and beautifully landscaped grounds.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    amenities: ["Guest Cottage", "Large Garden", "Parking", "Security", "Servant Quarters"],
    featured: true
  },
  {
    title: "Smart City Apartment",
    slug: "smart-city-apartment",
    price: "₹85 L",
    location: "Kondapur, Hyderabad",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,350 sq ft",
    description: "Modern apartment in the heart of the IT corridor. Features smart home technology, modular kitchen, and high-quality finishes. Ideal for young professionals seeking convenience and style.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    amenities: ["Smart Home", "Gym", "Swimming Pool", "Parking", "Power Backup"],
    featured: false
  },
  {
    title: "Lakefront Premium Villa",
    slug: "lakefront-premium-villa",
    price: "₹5.8 Cr",
    location: "Gandipet, Hyderabad",
    bedrooms: 6,
    bathrooms: 6,
    area: "6,200 sq ft",
    description: "Exquisite lakefront villa offering unparalleled luxury and privacy. Features include a private dock, infinity pool overlooking the lake, and expansive outdoor entertainment areas. The interior boasts Italian marble flooring and custom millwork.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    amenities: ["Lake View", "Private Dock", "Infinity Pool", "Home Office", "Gym"],
    featured: true
  },
  {
    title: "Urban Studio Loft",
    slug: "urban-studio-loft",
    price: "₹55 L",
    location: "Hitech City, Hyderabad",
    bedrooms: 1,
    bathrooms: 1,
    area: "850 sq ft",
    description: "Stylish studio loft in a prime urban location. Features exposed brick walls, industrial-chic design, and floor-to-ceiling windows. Perfect for singles or couples seeking a vibrant city lifestyle.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    amenities: ["Gym", "Rooftop Lounge", "Parking", "24/7 Security", "High-Speed Internet"],
    featured: false
  },
  {
    title: "Executive Townhouse",
    slug: "executive-townhouse",
    price: "₹2.1 Cr",
    location: "Financial District, Hyderabad",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,400 sq ft",
    description: "Sophisticated townhouse designed for the modern executive. Features include a private home office, terrace garden, and premium finishes throughout. Located in a gated community with excellent security and amenities.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    amenities: ["Home Office", "Terrace Garden", "Clubhouse", "Swimming Pool", "Parking"],
    featured: false
  },
  {
    title: "Serene Family Home",
    slug: "serene-family-home",
    price: "₹1.6 Cr",
    location: "Manikonda, Hyderabad",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,600 sq ft",
    description: "A perfect family home in a peaceful neighborhood. Features spacious bedrooms, a large backyard, and modern amenities. Close to top schools and shopping centers, this property offers the ideal balance of comfort and convenience.",
    image: "https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?w=800&q=80",
    amenities: ["Backyard", "Children's Play Area", "Parking", "Security", "Club Access"],
    featured: false
  }
]
