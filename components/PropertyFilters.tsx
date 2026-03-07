"use client"

import { useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"

export default function PropertyFilters() {
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="mb-10">
      {/* Filter Toggle for Mobile */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden flex items-center gap-2 px-4 py-2.5 bg-card border border-border rounded-md text-sm font-medium text-foreground mb-4"
      >
        <SlidersHorizontal className="w-4 h-4" />
        {showFilters ? "Hide Filters" : "Show Filters"}
      </button>

      {/* Filters Container */}
      <div className={`${showFilters ? "block" : "hidden"} md:block bg-card border border-border rounded-lg p-6`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Location */}
          <div>
            <label htmlFor="filter-location" className="block text-sm font-medium text-foreground mb-1.5">
              Location
            </label>
            <select
              id="filter-location"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">All Locations</option>
              <option value="banjara-hills">Banjara Hills</option>
              <option value="jubilee-hills">Jubilee Hills</option>
              <option value="gachibowli">Gachibowli</option>
              <option value="madhapur">Madhapur</option>
              <option value="hitech-city">Hitech City</option>
              <option value="kondapur">Kondapur</option>
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label htmlFor="filter-price" className="block text-sm font-medium text-foreground mb-1.5">
              Price Range
            </label>
            <select
              id="filter-price"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Any Price</option>
              <option value="0-1cr">Under 1 Cr</option>
              <option value="1-2cr">1 - 2 Cr</option>
              <option value="2-3cr">2 - 3 Cr</option>
              <option value="3-5cr">3 - 5 Cr</option>
              <option value="5cr+">Above 5 Cr</option>
            </select>
          </div>

          {/* Bedrooms */}
          <div>
            <label htmlFor="filter-bedrooms" className="block text-sm font-medium text-foreground mb-1.5">
              Bedrooms
            </label>
            <select
              id="filter-bedrooms"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Any</option>
              <option value="1">1 Bedroom</option>
              <option value="2">2 Bedrooms</option>
              <option value="3">3 Bedrooms</option>
              <option value="4">4 Bedrooms</option>
              <option value="5+">5+ Bedrooms</option>
            </select>
          </div>

          {/* Property Type */}
          <div>
            <label htmlFor="filter-type" className="block text-sm font-medium text-foreground mb-1.5">
              Property Type
            </label>
            <select
              id="filter-type"
              className="w-full px-4 py-2.5 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">All Types</option>
              <option value="villa">Villa</option>
              <option value="apartment">Apartment</option>
              <option value="penthouse">Penthouse</option>
              <option value="townhouse">Townhouse</option>
            </select>
          </div>

          {/* Apply Button */}
          <div className="flex items-end">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
            >
              <Search className="w-4 h-4" />
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
