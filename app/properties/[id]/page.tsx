'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface Property {
  id: string
  title: string
  location: string
  price: number
  bedrooms: number
  bathrooms: number
  type: string
  description: string
  image_url: string
}

function formatPrice(price: number): string {
  return '₦' + price.toLocaleString('en-NG')
}

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [contacted, setContacted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetch(`/api/properties/${id}`)
      .then((r) => {
        if (r.status === 404) { setNotFound(true); setLoading(false); return null }
        return r.json()
      })
      .then((data) => {
        if (data) { setProperty(data); setLoading(false) }
      })
      .catch(() => setLoading(false))
  }, [id])

  async function handleContact() {
    if (submitting || contacted) return
    setSubmitting(true)

    const ref = sessionStorage.getItem('ref')
    const visitorId = sessionStorage.getItem('visitorId')

    if (ref && visitorId && property) {
      try {
        await fetch('/api/referrals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referralCode: ref,
            propertyId: property.id,
            propertyTitle: property.title,
            visitorId,
          }),
        })
      } catch {
        // fail silently
      }
    }

    setContacted(true)
    setSubmitting(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#F59E0B] border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </div>
    )
  }

  if (notFound || !property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
          <p className="text-5xl font-bold text-[#E2E8F0] mb-4">404</p>
          <h2 className="text-xl font-semibold text-[#1E293B] mb-2">Property Not Found</h2>
          <p className="text-[#64748B] mb-6">This listing may have been removed or doesn&apos;t exist.</p>
          <Link href="/" className="bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer text-sm">
            Back to Listings
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero image */}
        <div className="relative w-full h-72 sm:h-96 lg:h-[480px] bg-[#E2E8F0]">
          <Image
            src={property.image_url}
            alt={property.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#64748B] mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#1E293B] transition-colors duration-200 cursor-pointer">Home</Link>
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-[#1E293B] font-medium truncate">{property.title}</span>
          </nav>

          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <span className="inline-block bg-[#F59E0B]/10 text-[#D97706] text-xs font-semibold px-2.5 py-1 rounded-full border border-[#F59E0B]/30 mb-3">
                {property.type}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B] leading-snug">{property.title}</h1>
              <p className="text-[#64748B] mt-2 flex items-center gap-1.5">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                {property.location}
              </p>
            </div>
            <p className="text-3xl font-bold text-[#F59E0B]">{formatPrice(property.price)}</p>
          </div>

          {/* Key details */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#F8FAFC] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#64748B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Bedrooms</p>
                <p className="text-base font-semibold text-[#1E293B]">{property.bedrooms}</p>
              </div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#F8FAFC] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#64748B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Bathrooms</p>
                <p className="text-base font-semibold text-[#1E293B]">{property.bathrooms}</p>
              </div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 flex items-center gap-3 col-span-2 sm:col-span-1">
              <div className="w-9 h-9 rounded-lg bg-[#F8FAFC] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#64748B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Property Type</p>
                <p className="text-base font-semibold text-[#1E293B]">{property.type}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 mb-8">
            <h2 className="text-base font-semibold text-[#1E293B] mb-3">About This Property</h2>
            <p className="text-[#475569] leading-relaxed text-sm">{property.description}</p>
          </div>

          {/* CTA */}
          {contacted ? (
            <div className="bg-[#10B981]/10 border border-[#10B981]/30 rounded-xl p-5 flex items-center gap-3">
              <svg className="w-5 h-5 text-[#10B981] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              <p className="text-[#065F46] font-medium text-sm">
                Your inquiry has been received. An agent will contact you shortly.
              </p>
            </div>
          ) : (
            <button
              onClick={handleContact}
              disabled={submitting}
              className="w-full sm:w-auto bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-60 disabled:cursor-not-allowed text-[#0F172A] font-semibold px-8 py-3.5 rounded-lg transition-colors duration-200 cursor-pointer text-sm"
            >
              {submitting ? 'Sending inquiry...' : 'Contact Us About This Property'}
            </button>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
