import Link from 'next/link'
import Image from 'next/image'

interface Property {
  id: string
  title: string
  location: string
  price: number
  bedrooms: number
  bathrooms: number
  type: string
  image_url: string
}

function formatPrice(price: number): string {
  if (price >= 1_000_000_000) {
    return `₦${(price / 1_000_000_000).toFixed(1)}B`
  }
  if (price >= 1_000_000) {
    return `₦${(price / 1_000_000).toFixed(1)}M`
  }
  return '₦' + price.toLocaleString('en-NG')
}

export default function PropertyCard({ property }: { property: Property }) {
  const isRent = property.type?.toLowerCase().includes('rent') || property.price < 2_000_000
  const statusLabel = isRent ? 'For Rent' : 'For Sale'
  const statusClass = isRent
    ? 'bg-[#1A3280] text-white'
    : 'bg-[#CC1111] text-white'

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] hover:border-[#CC1111]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col">

      {/* Image */}
      <div className="relative w-full h-52 overflow-hidden bg-[#E2E8F0]">
        <Image
          src={property.image_url}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className={`${statusClass} text-xs font-bold px-2.5 py-1 rounded-full`}>
            {statusLabel}
          </span>
          <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {property.type}
          </span>
        </div>

        {/* Save button */}
        <button
          type="button"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#94A3B8] hover:text-[#CC1111] transition-all duration-200 cursor-pointer shadow-sm"
          aria-label="Save property"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-[#1E293B] text-base leading-snug mb-1.5 line-clamp-2 group-hover:text-[#1A3280] transition-colors duration-200">
          {property.title}
        </h3>

        <p className="text-[#64748B] text-sm mb-3 flex items-center gap-1.5">
          <svg className="w-4 h-4 flex-shrink-0 text-[#CC1111]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          <span className="truncate">{property.location}</span>
        </p>

        <p className="text-[#0D1A3E] font-extrabold text-xl mb-4 tracking-tight">
          {formatPrice(property.price)}
        </p>

        {/* Feature Pills */}
        <div className="flex items-center gap-3 text-[#64748B] text-sm pt-4 border-t border-[#F1F5F9] mb-5">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#94A3B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            {property.bedrooms} Beds
          </span>
          <span className="text-[#CBD5E1]">•</span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#94A3B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            {property.bathrooms} Baths
          </span>
        </div>

        <div className="mt-auto">
          <Link
            href={`/properties/${property.id}`}
            className="block w-full text-center bg-[#1A3280] hover:bg-[#CC1111] text-white font-semibold text-sm py-2.5 rounded-xl transition-all duration-200 cursor-pointer"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
