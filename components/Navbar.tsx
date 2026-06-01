'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const loginRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (loginRef.current && !loginRef.current.contains(e.target as Node)) {
        setLoginOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#0D1A3E] border-b border-white/5 py-2 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6 text-xs text-[#94A3B8]">
            <a
              href="mailto:globaltouchestates@gmail.com"
              className="flex items-center gap-1.5 hover:text-[#CC1111] transition-colors duration-200 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              globaltouchestates@gmail.com
            </a>
            <span className="flex items-center gap-1.5 text-[#64748B]">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              Airport Road, Benin City
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" aria-label="X / Twitter" className="text-[#475569] hover:text-[#CC1111] transition-colors duration-200 cursor-pointer">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook" className="text-[#475569] hover:text-[#CC1111] transition-colors duration-200 cursor-pointer">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="text-[#475569] hover:text-[#CC1111] transition-colors duration-200 cursor-pointer">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-[#0D1A3E]/95 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link href="/" className="cursor-pointer flex-shrink-0">
              <div className="bg-white rounded-lg px-2.5 py-1 hover:shadow-md transition-shadow duration-200">
                <Image
                  src="/global-logo.jpeg"
                  alt="GlobalTouch Estates & Properties Ltd"
                  width={160}
                  height={54}
                  className="h-9 w-auto"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {[
                { label: 'Properties', href: '/#listings' },
                { label: 'Buy', href: '/#listings' },
                { label: 'Rent', href: '/#listings' },
                { label: 'About', href: '/#how-it-works' },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[#94A3B8] hover:text-white text-sm font-medium px-3 py-2 rounded-md hover:bg-white/5 transition-all duration-200 cursor-pointer"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <div className="relative" ref={loginRef}>
                <button
                  onClick={() => setLoginOpen(!loginOpen)}
                  className="text-[#64748B] hover:text-white text-sm transition-colors duration-200 cursor-pointer flex items-center gap-1"
                >
                  Login
                  <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${loginOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
                {loginOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-[#0D1A3E] border border-white/10 rounded-md shadow-lg py-1 z-50">
                    <Link
                      href="/affiliate/login"
                      onClick={() => setLoginOpen(false)}
                      className="block px-4 py-2 text-sm text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors duration-200"
                    >
                      Affiliate Login
                    </Link>
                    <Link
                      href="/admin"
                      onClick={() => setLoginOpen(false)}
                      className="block px-4 py-2 text-sm text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors duration-200"
                    >
                      Admin
                    </Link>
                  </div>
                )}
              </div>
              <Link
                href="/become-affiliate"
                className="bg-[#CC1111] hover:bg-[#B91C1C] text-white font-semibold text-sm px-4 py-2 rounded-md transition-colors duration-200 cursor-pointer"
              >
                Become an Affiliate
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-[#94A3B8] hover:text-white transition-colors duration-200 cursor-pointer p-2 rounded-md hover:bg-white/5"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0D1A3E]">
            <div className="px-4 py-4 space-y-1">
              {[
                { label: 'Properties', href: '/#listings' },
                { label: 'Buy', href: '/#listings' },
                { label: 'Rent', href: '/#listings' },
                { label: 'About', href: '/#how-it-works' },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-[#94A3B8] hover:text-white text-sm font-medium py-2.5 px-3 rounded-md hover:bg-white/5 transition-all duration-200 cursor-pointer"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 mt-3 border-t border-white/10 space-y-2">
                <Link
                  href="/affiliate/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-[#94A3B8] hover:text-white text-sm py-2 px-3 transition-colors duration-200 cursor-pointer"
                >
                  Affiliate Login
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block text-[#94A3B8] hover:text-white text-sm py-2 px-3 transition-colors duration-200 cursor-pointer"
                >
                  Admin Login
                </Link>
                <Link
                  href="/become-affiliate"
                  onClick={() => setIsOpen(false)}
                  className="block bg-[#CC1111] hover:bg-[#B91C1C] text-white font-semibold text-sm px-4 py-2.5 rounded-md transition-colors duration-200 cursor-pointer text-center"
                >
                  Become an Affiliate
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
