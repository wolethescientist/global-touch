'use client'

import { useEffect, useState } from 'react'
import CustomSelect from '@/components/CustomSelect'

interface Property {
  id: string
  title: string
  location: string
  price: number
  bedrooms: number
  type: string
  created_at: string
}

interface Referral {
  id: string
  referral_code: string
  property_title: string
  contacted_at: string
  affiliates: { name: string; email: string } | null
}

interface AffiliateRow {
  id: string
  name: string
  email: string
  referral_code: string
  total_referrals: number
}

const ADMIN_PASSWORD = 'admin1234'

function formatPrice(price: number): string {
  return '₦' + price.toLocaleString('en-NG')
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [passwordInput, setPasswordInput] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [activeTab, setActiveTab] = useState<'properties' | 'referrals'>('properties')

  const [properties, setProperties] = useState<Property[]>([])
  const [referrals, setReferrals] = useState<Referral[]>([])
  const [affiliates, setAffiliates] = useState<AffiliateRow[]>([])

  const [loadingProps, setLoadingProps] = useState(false)
  const [loadingRefs, setLoadingRefs] = useState(false)

  const [newProp, setNewProp] = useState({
    title: '', location: '', price: '', bedrooms: '', bathrooms: '',
    type: 'Apartment', description: '', image_url: '',
  })
  const [addingProp, setAddingProp] = useState(false)
  const [addError, setAddError] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const auth = sessionStorage.getItem('admin_auth')
      if (auth === 'true') setAuthed(true)
    }
  }, [])

  useEffect(() => {
    if (!authed) return
    fetchProperties()
    fetchReferrals()
    fetchAffiliates()
  }, [authed])

  function fetchProperties() {
    setLoadingProps(true)
    fetch('/api/properties')
      .then((r) => r.json())
      .then((d) => { setProperties(Array.isArray(d) ? d : []); setLoadingProps(false) })
      .catch(() => setLoadingProps(false))
  }

  function fetchReferrals() {
    setLoadingRefs(true)
    fetch('/api/admin/referrals')
      .then((r) => r.json())
      .then((d) => { setReferrals(Array.isArray(d) ? d : []); setLoadingRefs(false) })
      .catch(() => setLoadingRefs(false))
  }

  function fetchAffiliates() {
    fetch('/api/admin/affiliates')
      .then((r) => r.json())
      .then((d) => setAffiliates(Array.isArray(d) ? d : []))
      .catch(() => {})
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (passwordInput === ADMIN_PASSWORD) {
      sessionStorage.setItem('admin_auth', 'true')
      setAuthed(true)
    } else {
      setPasswordError('Incorrect password')
    }
  }

  async function handleAddProperty(e: React.FormEvent) {
    e.preventDefault()
    setAddError('')
    setAddingProp(true)

    try {
      const res = await fetch('/api/admin/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProp),
      })
      const data = await res.json()
      if (!res.ok) { setAddError(data.error || 'Failed to add property'); setAddingProp(false); return }
      setNewProp({ title: '', location: '', price: '', bedrooms: '', bathrooms: '', type: 'Apartment', description: '', image_url: '' })
      fetchProperties()
    } catch {
      setAddError('Something went wrong')
    } finally {
      setAddingProp(false)
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id)
    try {
      await fetch(`/api/admin/properties/${id}`, { method: 'DELETE' })
      setProperties((prev) => prev.filter((p) => p.id !== id))
    } catch {
      // ignore
    } finally {
      setDeletingId(null)
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 w-full max-w-sm shadow-sm">
          <div className="mb-6 text-center">
            <div className="w-12 h-12 bg-[#0F172A] rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-[#1E293B]">Admin Access</h1>
            <p className="text-[#64748B] text-sm mt-1">Enter the admin password to continue</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="adminpw" className="block text-sm font-medium text-[#1E293B] mb-1.5">Password</label>
              <input
                id="adminpw"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => { setPasswordInput(e.target.value); setPasswordError('') }}
                placeholder="Admin password"
                className="w-full border border-[#E2E8F0] rounded-lg px-3.5 py-2.5 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B] transition-colors duration-200"
              />
            </div>
            {passwordError && (
              <p className="text-[#B91C1C] text-sm">{passwordError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-semibold py-3 rounded-lg transition-colors duration-200 cursor-pointer text-sm"
            >
              Access Admin Panel
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-[#0F172A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg">EstateTrack</span>
            <span className="text-[#64748B] text-sm hidden sm:block">/ Admin Panel</span>
          </div>
          <button
            onClick={() => { sessionStorage.removeItem('admin_auth'); setAuthed(false) }}
            className="text-[#64748B] hover:text-white text-sm transition-colors duration-200 cursor-pointer"
          >
            Lock Panel
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1E293B]">Admin Panel</h1>
          <p className="text-[#64748B] text-sm mt-1">Manage properties and view referral data.</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#E2E8F0] mb-8">
          <button
            onClick={() => setActiveTab('properties')}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors duration-200 cursor-pointer -mb-px ${
              activeTab === 'properties'
                ? 'border-[#F59E0B] text-[#1E293B]'
                : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            Properties
          </button>
          <button
            onClick={() => setActiveTab('referrals')}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors duration-200 cursor-pointer -mb-px ${
              activeTab === 'referrals'
                ? 'border-[#F59E0B] text-[#1E293B]'
                : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            Referrals
          </button>
        </div>

        {/* Properties tab */}
        {activeTab === 'properties' && (
          <div className="space-y-8">
            <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
                <h2 className="font-semibold text-[#1E293B]">All Properties</h2>
                <span className="text-[#64748B] text-sm">{properties.length} total</span>
              </div>
              {loadingProps ? (
                <div className="px-6 py-8 text-center text-[#64748B] text-sm">Loading...</div>
              ) : properties.length === 0 ? (
                <div className="px-6 py-8 text-center text-[#64748B] text-sm">No properties yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Title</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Location</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Price</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Beds</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Type</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Added</th>
                        <th className="px-6 py-3" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {properties.map((p) => (
                        <tr key={p.id} className="hover:bg-[#F8FAFC] transition-colors duration-150">
                          <td className="px-6 py-4 text-[#1E293B] font-medium max-w-[200px] truncate">{p.title}</td>
                          <td className="px-6 py-4 text-[#64748B]">{p.location}</td>
                          <td className="px-6 py-4 text-[#1E293B] font-medium">{formatPrice(p.price)}</td>
                          <td className="px-6 py-4 text-[#64748B]">{p.bedrooms}</td>
                          <td className="px-6 py-4">
                            <span className="bg-[#F59E0B]/10 text-[#D97706] text-xs font-semibold px-2 py-0.5 rounded-full">{p.type}</span>
                          </td>
                          <td className="px-6 py-4 text-[#64748B] text-xs">
                            {new Date(p.created_at).toLocaleDateString('en-NG', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleDelete(p.id)}
                              disabled={deletingId === p.id}
                              className="text-[#EF4444] hover:text-[#B91C1C] text-xs font-semibold transition-colors duration-200 cursor-pointer disabled:opacity-50"
                            >
                              {deletingId === p.id ? 'Deleting...' : 'Delete'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Add property form */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
              <h2 className="font-semibold text-[#1E293B] mb-5">Add New Property</h2>
              <form onSubmit={handleAddProperty} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Title</label>
                  <input
                    required value={newProp.title}
                    onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
                    placeholder="3-Bedroom Apartment in Lekki"
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Location</label>
                  <input
                    required value={newProp.location}
                    onChange={(e) => setNewProp({ ...newProp, location: e.target.value })}
                    placeholder="Lekki, Lagos"
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Price (₦)</label>
                  <input
                    required type="number" min="1" value={newProp.price}
                    onChange={(e) => setNewProp({ ...newProp, price: e.target.value })}
                    placeholder="85000000"
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Bedrooms</label>
                  <input
                    required type="number" min="1" value={newProp.bedrooms}
                    onChange={(e) => setNewProp({ ...newProp, bedrooms: e.target.value })}
                    placeholder="3"
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Bathrooms</label>
                  <input
                    required type="number" min="1" value={newProp.bathrooms}
                    onChange={(e) => setNewProp({ ...newProp, bathrooms: e.target.value })}
                    placeholder="3"
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Type</label>
                  <CustomSelect
                    variant="light"
                    value={newProp.type}
                    onChange={(v) => setNewProp({ ...newProp, type: v })}
                    options={[
                      { value: 'Apartment', label: 'Apartment' },
                      { value: 'Duplex', label: 'Duplex' },
                      { value: 'Terrace', label: 'Terrace' },
                    ]}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Description</label>
                  <textarea
                    required value={newProp.description}
                    onChange={(e) => setNewProp({ ...newProp, description: e.target.value })}
                    rows={3}
                    placeholder="Describe the property..."
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B] resize-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#1E293B] mb-1.5">Image URL <span className="text-[#94A3B8] font-normal">(optional)</span></label>
                  <input
                    type="url" value={newProp.image_url}
                    onChange={(e) => setNewProp({ ...newProp, image_url: e.target.value })}
                    placeholder="Leave blank to use a placeholder image"
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B]"
                  />
                </div>

                {addError && (
                  <div className="sm:col-span-2 bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg px-4 py-2.5">
                    <p className="text-[#B91C1C] text-sm">{addError}</p>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={addingProp}
                    className="bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-60 disabled:cursor-not-allowed text-[#0F172A] font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer text-sm"
                  >
                    {addingProp ? 'Adding...' : 'Add Property'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Referrals tab */}
        {activeTab === 'referrals' && (
          <div className="space-y-8">
            {/* Referrals table */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
                <h2 className="font-semibold text-[#1E293B]">All Referrals</h2>
                <span className="text-[#64748B] text-sm">{referrals.length} total</span>
              </div>
              {loadingRefs ? (
                <div className="px-6 py-8 text-center text-[#64748B] text-sm">Loading...</div>
              ) : referrals.length === 0 ? (
                <div className="px-6 py-8 text-center text-[#64748B] text-sm">No referrals recorded yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Affiliate Name</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Referral Code</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Property</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Date &amp; Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {referrals.map((r) => (
                        <tr key={r.id} className="hover:bg-[#F8FAFC] transition-colors duration-150">
                          <td className="px-6 py-4 text-[#1E293B] font-medium">{r.affiliates?.name ?? '—'}</td>
                          <td className="px-6 py-4 text-[#64748B] font-mono text-xs">{r.referral_code}</td>
                          <td className="px-6 py-4 text-[#64748B]">{r.property_title}</td>
                          <td className="px-6 py-4 text-[#64748B] text-xs">
                            {new Date(r.contacted_at).toLocaleString('en-NG', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Affiliate summary */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E2E8F0]">
                <h2 className="font-semibold text-[#1E293B]">Affiliate Summary</h2>
              </div>
              {affiliates.length === 0 ? (
                <div className="px-6 py-8 text-center text-[#64748B] text-sm">No affiliates yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Name</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Email</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Code</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Total Referrals</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {affiliates.map((a) => (
                        <tr key={a.id} className="hover:bg-[#F8FAFC] transition-colors duration-150">
                          <td className="px-6 py-4 text-[#1E293B] font-medium">{a.name}</td>
                          <td className="px-6 py-4 text-[#64748B]">{a.email}</td>
                          <td className="px-6 py-4 text-[#64748B] font-mono text-xs">{a.referral_code}</td>
                          <td className="px-6 py-4">
                            <span className="bg-[#F59E0B]/10 text-[#D97706] text-xs font-semibold px-2 py-0.5 rounded-full">
                              {a.total_referrals}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
