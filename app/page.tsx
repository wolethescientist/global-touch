'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PropertyCard from '@/components/PropertyCard'
import CustomSelect from '@/components/CustomSelect'
import { generateId } from '@/lib/utils'

interface Property {
  id: string
  title: string
  location: string
  price: number
  bedrooms: number
  bathrooms: number
  type: string
  image_url: string
  description: string
  created_at: string
}

function ReferralCapture() {
  const searchParams = useSearchParams()
  useEffect(() => {
    const ref = searchParams.get('ref')
    if (ref) sessionStorage.setItem('ref', ref)
    if (!sessionStorage.getItem('visitorId')) {
      sessionStorage.setItem('visitorId', 'vis_' + generateId())
    }
  }, [searchParams])
  return null
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  const [propType, setPropType] = useState('')
  const [budget, setBudget] = useState('')
  return (
    <section className="relative bg-[#0D1A3E] overflow-hidden min-h-[88vh] flex items-center">
      {/* Brand-color radial glows */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 15% 60%, rgba(204,17,17,0.10) 0%, transparent 55%), radial-gradient(ellipse at 85% 40%, rgba(26,50,128,0.18) 0%, transparent 55%)',
        }}
      />
      {/* Subtle dot-grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
        <div className="text-center">

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-6">
            FIND YOUR PERFECT
            <br />
            <span className="text-[#CC1111]">DREAM HOME</span>
          </h1>

          <p className="text-[#94A3B8] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            GlobalTouch Estates &amp; Properties Ltd — your trusted partner for verified real estate in Benin City, Lagos, Abuja and across Nigeria.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-2 shadow-[0_25px_60px_-12px_rgba(0,0,0,0.6)] mb-7">
            <div className="flex flex-col sm:flex-row gap-0">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 border-b sm:border-b-0 sm:border-r border-[#E2E8F0]">
                <svg className="w-5 h-5 text-[#94A3B8] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                <label htmlFor="hero-location" className="sr-only">Location</label>
                <input
                  id="hero-location"
                  type="text"
                  placeholder="City, neighborhood, or address..."
                  className="w-full text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none bg-transparent"
                />
              </div>
              <div className="flex items-center px-4 py-3 border-b sm:border-b-0 sm:border-r border-[#E2E8F0]">
                <label htmlFor="hero-type" className="sr-only">Property Type</label>
                <CustomSelect
                  id="hero-type"
                  variant="ghost"
                  placeholder="Property Type"
                  value={propType}
                  onChange={setPropType}
                  className="w-full sm:w-36"
                  options={[
                    { value: 'apartment', label: 'Apartment' },
                    { value: 'detached', label: 'Detached House' },
                    { value: 'semi-detached', label: 'Semi-Detached' },
                    { value: 'duplex', label: 'Duplex' },
                    { value: 'penthouse', label: 'Penthouse' },
                    { value: 'commercial', label: 'Commercial' },
                    { value: 'land', label: 'Land' },
                  ]}
                />
              </div>
              <div className="flex items-center px-4 py-3 border-b sm:border-b-0 sm:border-r border-[#E2E8F0]">
                <label htmlFor="hero-budget" className="sr-only">Budget</label>
                <CustomSelect
                  id="hero-budget"
                  variant="ghost"
                  placeholder="Any Budget"
                  value={budget}
                  onChange={setBudget}
                  className="w-full sm:w-36"
                  options={[
                    { value: 'under-5m', label: 'Under ₦5M' },
                    { value: '5m-20m', label: '₦5M – ₦20M' },
                    { value: '20m-50m', label: '₦20M – ₦50M' },
                    { value: '50m-100m', label: '₦50M – ₦100M' },
                    { value: 'above-100m', label: 'Above ₦100M' },
                  ]}
                />
              </div>
              <a
                href="#listings"
                className="bg-[#CC1111] hover:bg-[#B91C1C] text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors duration-200 cursor-pointer flex items-center gap-2 justify-center flex-shrink-0 m-1"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
                Search
              </a>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-[#475569] text-xs">Popular:</span>
            {['Airport Road', 'GRA Benin', 'Ugbowo', 'New Benin', 'Lekki Phase 1', 'Maitama Abuja'].map((loc) => (
              <a
                key={loc}
                href="#listings"
                className="bg-white/5 hover:bg-[#CC1111]/10 border border-white/10 hover:border-[#CC1111]/30 text-[#94A3B8] hover:text-[#CC1111] text-xs px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer"
              >
                {loc}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Stats ────────────────────────────────────────────────────────────────────
function StatsSection() {
  const stats = [
    {
      value: '2,500+',
      label: 'Properties Listed',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      ),
    },
    {
      value: '12+',
      label: 'Cities Covered',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
      ),
    },
    {
      value: '8,000+',
      label: 'Happy Clients',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>
      ),
    },
    {
      value: '10+',
      label: 'Years Experience',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
        </svg>
      ),
    },
  ]

  return (
    <section className="bg-white border-y border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-[#FEE2E2] flex items-center justify-center text-[#CC1111] flex-shrink-0">
                {stat.icon}
              </div>
              <div>
                <p className="text-3xl font-black text-[#0D1A3E] leading-none mb-1">{stat.value}</p>
                <p className="text-sm text-[#64748B]">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Property Categories ──────────────────────────────────────────────────────
function CategoriesSection() {
  const categories = [
    {
      name: 'Apartment',
      count: '450+',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
        </svg>
      ),
    },
    {
      name: 'Detached House',
      count: '280+',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      ),
    },
    {
      name: 'Semi-Detached',
      count: '190+',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
        </svg>
      ),
    },
    {
      name: 'Duplex',
      count: '320+',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
        </svg>
      ),
    },
    {
      name: 'Penthouse',
      count: '80+',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
        </svg>
      ),
    },
    {
      name: 'Commercial',
      count: '150+',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M12 3.75h.008v.008H12V3.75Z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="categories" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#CC1111] text-xs font-bold uppercase tracking-widest">Browse By Type</span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#0D1A3E] mt-2 mb-4">
            PROPERTY CATEGORIES
          </h2>
          <p className="text-[#64748B] max-w-xl mx-auto leading-relaxed">
            Find the perfect property type that matches your lifestyle and investment goals across Benin City and Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#listings"
              className="bg-white border border-[#E2E8F0] hover:border-[#CC1111] rounded-2xl p-5 text-center hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-[#F8FAFC] group-hover:bg-[#FEE2E2] rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors duration-200 text-[#64748B] group-hover:text-[#CC1111]">
                {cat.icon}
              </div>
              <p className="font-semibold text-[#1E293B] text-sm leading-snug">{cat.name}</p>
              <p className="text-[#94A3B8] text-xs mt-1">{cat.count}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
function WhyUsSection() {
  const features = [
    {
      title: 'Verified Listings',
      desc: 'Every property is verified by our team. No ghost listings, no fake addresses — just real, inspected properties.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      ),
    },
    {
      title: 'Nationwide Coverage',
      desc: 'Benin City headquarters with listings across Lagos, Abuja, Port Harcourt and every major Nigerian city.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
        </svg>
      ),
    },
    {
      title: 'Expert Support',
      desc: 'Our experienced property consultants in Benin City are available 7 days a week to guide every step of your journey.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
        </svg>
      ),
    },
    {
      title: 'Affiliate Earnings',
      desc: 'Share our listings with your network and earn commissions on every successful referral — simple and transparent.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#CC1111] text-xs font-bold uppercase tracking-widest">Why GlobalTouch</span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#0D1A3E] mt-2 mb-5 leading-tight">
              THE SMARTER WAY TO FIND PROPERTY IN NIGERIA
            </h2>
            <p className="text-[#64748B] leading-relaxed mb-8">
              Since our founding in Benin City, we have helped thousands of Nigerians buy, rent and invest with confidence. Verified listings. Expert guidance. Real results.
            </p>
            <Link
              href="/become-affiliate"
              className="inline-flex items-center gap-2 bg-[#CC1111] hover:bg-[#B91C1C] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer"
            >
              Start Earning Today
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#F8FAFC] hover:bg-[#FEE2E2]/30 border border-[#E2E8F0] hover:border-[#CC1111]/20 rounded-2xl p-6 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FEE2E2] flex items-center justify-center text-[#CC1111] mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-[#1E293B] mb-2">{f.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Featured Cities ──────────────────────────────────────────────────────────
function CitiesSection() {
  const cities = [
    {
      name: 'Benin City',
      listings: '780+ listings',
      desc: 'Our home base — Airport Road, GRA, Ugbowo and beyond.',
      gradient: 'from-[#0D1A3E] via-[#1a2b6b] to-[#1A3280]',
      featured: true,
    },
    {
      name: 'Lagos',
      listings: '980+ listings',
      desc: 'Nigeria\'s commercial capital — Lekki, Victoria Island, Ikoyi.',
      gradient: 'from-[#0D1A3E] via-[#1a1a2e] to-[#7B0000]',
      featured: false,
    },
    {
      name: 'Abuja',
      listings: '540+ listings',
      desc: 'The Federal Capital — Maitama, Asokoro, Gwarinpa.',
      gradient: 'from-[#0A0F1E] via-[#0D1A3E] to-[#1A3280]',
      featured: false,
    },
    {
      name: 'Port Harcourt',
      listings: '320+ listings',
      desc: 'Oil-city opportunities — GRA, Rumuola and beyond.',
      gradient: 'from-[#0D1A3E] via-[#1a2e1e] to-[#14532d]',
      featured: false,
    },
  ]

  return (
    <section id="cities" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#CC1111] text-xs font-bold uppercase tracking-widest">Explore Locations</span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#0D1A3E] mt-2 mb-4">
            FEATURED CITIES
          </h2>
          <p className="text-[#64748B] max-w-xl mx-auto leading-relaxed">
            Properties in Benin City and Nigeria&apos;s most sought-after cities, ready for your investment or next home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cities.map((city) => (
            <a
              key={city.name}
              href="#listings"
              className={`relative rounded-2xl overflow-hidden h-64 bg-gradient-to-br ${city.gradient} cursor-pointer group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end p-6`}
            >
              {city.featured && (
                <div className="absolute top-4 left-4 bg-[#CC1111] text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                  HQ
                </div>
              )}
              <div className="absolute inset-0 opacity-[0.05]" style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }} />
              <div className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#CC1111] flex items-center justify-center transition-colors duration-200">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </div>
              <div className="relative">
                <p className="text-[#CC1111] text-xs font-semibold mb-1">{city.listings}</p>
                <h3 className="font-display text-2xl text-white mb-1">{city.name.toUpperCase()}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{city.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      title: 'Search & Discover',
      desc: 'Browse thousands of verified listings across Benin City and Nigeria. Filter by location, type, and budget.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
      ),
    },
    {
      title: 'Connect with Agent',
      desc: 'View full property details and contact our verified GlobalTouch agents directly. No middlemen, no hidden fees.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
        </svg>
      ),
    },
    {
      title: 'Close & Move In',
      desc: 'Complete your deal with full transparency. Our team supports you through documentation and property handover.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
        </svg>
      ),
    },
  ]

  return (
    <section id="how-it-works" className="py-20 bg-[#0D1A3E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#CC1111] text-xs font-bold uppercase tracking-widest">Simple Process</span>
          <h2 className="font-display text-3xl sm:text-4xl text-white mt-2 mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-[#64748B] max-w-xl mx-auto leading-relaxed">
            Finding your next property with GlobalTouch has never been easier — three simple steps and you&apos;re home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px bg-gradient-to-r from-[#CC1111]/20 via-[#CC1111]/60 to-[#CC1111]/20" />

          {steps.map((step, i) => (
            <div key={step.title} className="relative text-center group">
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-[#CC1111]/10 border border-[#CC1111]/20 group-hover:bg-[#CC1111]/20 transition-colors duration-300 flex items-center justify-center text-[#CC1111]">
                  {step.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#CC1111] text-white text-xs font-black flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-bold text-white text-lg mb-3">{step.title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Osasere Osagie',
      role: 'First-time Buyer · Benin City',
      rating: 5,
      text: 'GlobalTouch helped me find the perfect home on Airport Road. The listings were accurate and the agent was incredibly helpful from start to finish.',
      initials: 'OO',
      color: 'bg-[#1A3280]',
    },
    {
      name: 'Chukwuemeka Nwosu',
      role: 'Property Investor · Lagos',
      rating: 5,
      text: 'I\'ve used several platforms but GlobalTouch has the most verified data. Closed two investment properties through their affiliate referral system. Excellent.',
      initials: 'CN',
      color: 'bg-[#CC1111]',
    },
    {
      name: 'Fatima Al-Hassan',
      role: 'Affiliate Partner · Abuja',
      rating: 5,
      text: 'The affiliate programme is genuinely rewarding. I share listings with my network and earn every time a deal closes. GlobalTouch pays on time, every time.',
      initials: 'FA',
      color: 'bg-[#0D1A3E]',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#CC1111] text-xs font-bold uppercase tracking-widest">Testimonials</span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#0D1A3E] mt-2 mb-4">
            WHAT OUR CLIENTS SAY
          </h2>
          <p className="text-[#64748B] max-w-xl mx-auto leading-relaxed">
            Thousands of Nigerians have found their home, investment, or income stream through GlobalTouch Estates &amp; Properties Ltd.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CC1111]/30 hover:shadow-lg rounded-2xl p-7 transition-all duration-300"
            >
              <div className="flex items-center gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#CC1111]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                  </svg>
                ))}
              </div>
              <p className="text-[#374151] text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-[#1E293B] text-sm">{t.name}</p>
                  <p className="text-[#94A3B8] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Affiliate CTA ────────────────────────────────────────────────────────────
function AffiliateCTASection() {
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-[#0D1A3E] via-[#1A3280] to-[#0D1A3E] rounded-3xl overflow-hidden px-8 py-14 text-center">
          <div className="absolute inset-0 opacity-20" style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(204,17,17,0.5) 0%, transparent 60%)',
          }} />
          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-[#CC1111]/15 border border-[#CC1111]/25 text-[#CC1111] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              Affiliate Programme
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
              EARN MONEY SHARING
              <br />
              PREMIUM PROPERTIES
            </h2>
            <p className="text-[#94A3B8] max-w-xl mx-auto mb-8 leading-relaxed">
              Join GlobalTouch&apos;s affiliate programme and earn commissions by sharing our verified listings with your network. Get your unique referral link in minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/become-affiliate"
                className="bg-[#CC1111] hover:bg-[#B91C1C] text-white font-bold px-8 py-3.5 rounded-xl transition-colors duration-200 cursor-pointer flex items-center gap-2"
              >
                Join as Affiliate
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/affiliate/login"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors duration-200 cursor-pointer border border-white/20"
              >
                Affiliate Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Newsletter ───────────────────────────────────────────────────────────────
function NewsletterSection() {
  return (
    <section className="py-16 bg-white border-t border-[#E2E8F0]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#FEE2E2] flex items-center justify-center text-[#CC1111] mx-auto mb-5">
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
          </svg>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl text-[#0D1A3E] mb-3">
          GET NEW LISTINGS FIRST
        </h2>
        <p className="text-[#64748B] mb-8 leading-relaxed">
          Subscribe to receive the latest GlobalTouch property listings, Benin City market insights, and exclusive investment deals.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#CC1111] focus:border-transparent transition-all"
          />
          <button
            type="button"
            className="bg-[#CC1111] hover:bg-[#B91C1C] text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors duration-200 cursor-pointer flex-shrink-0"
          >
            Subscribe
          </button>
        </div>
        <p className="text-[#94A3B8] text-xs mt-4">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  )
}

// ─── Property Listings Section ────────────────────────────────────────────────
function ListingsSection({ properties, loading }: { properties: Property[]; loading: boolean }) {
  return (
    <section id="listings" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[#CC1111] text-xs font-bold uppercase tracking-widest">Live Listings</span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#0D1A3E] mt-2">
              AVAILABLE PROPERTIES
            </h2>
            <p className="text-[#64748B] text-sm mt-1.5">
              {loading
                ? 'Loading latest listings…'
                : `${properties.length} verified propert${properties.length === 1 ? 'y' : 'ies'} available`}
            </p>
          </div>
          <Link
            href="/admin"
            className="hidden sm:flex items-center gap-2 text-[#64748B] hover:text-[#0D1A3E] text-sm border border-[#E2E8F0] hover:border-[#1A3280] px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            List a Property
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden animate-pulse">
                <div className="h-52 bg-[#E2E8F0]" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-[#E2E8F0] rounded-lg w-3/4" />
                  <div className="h-3 bg-[#E2E8F0] rounded-lg w-1/2" />
                  <div className="h-6 bg-[#E2E8F0] rounded-lg w-1/3" />
                  <div className="h-10 bg-[#E2E8F0] rounded-xl mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-24 text-[#64748B]">
            <div className="w-16 h-16 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-[#CBD5E1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
              </svg>
            </div>
            <p className="font-semibold text-[#1E293B] text-lg mb-2">No properties yet</p>
            <p className="text-sm text-[#94A3B8]">Run the schema SQL to seed listings.</p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 mt-5 bg-[#CC1111] hover:bg-[#B91C1C] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors duration-200 cursor-pointer"
            >
              Add First Property
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/properties')
      .then((r) => r.json())
      .then((data) => {
        setProperties(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <Suspense fallback={null}>
        <ReferralCapture />
      </Suspense>

      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <CategoriesSection />
        <ListingsSection properties={properties} loading={loading} />
        <WhyUsSection />
        <CitiesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <AffiliateCTASection />
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  )
}
