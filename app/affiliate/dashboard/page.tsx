'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface Affiliate {
  id: string
  name: string
  email: string
  referral_code: string
}

interface Referral {
  id: string
  property_title: string
  contacted_at: string
  visitor_id: string
}

interface Stats {
  total: number
  thisMonth: number
  uniqueProperties: number
  memberSince: string
}

export default function AffiliateDashboardPage() {
  const router = useRouter()
  const [affiliate, setAffiliate] = useState<Affiliate | null>(null)
  const [referrals, setReferrals] = useState<Referral[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const session = localStorage.getItem('affiliate_session')
    if (!session) {
      router.push('/affiliate/login')
      return
    }

    try {
      const parsed = JSON.parse(session) as Affiliate
      setAffiliate(parsed)

      fetch(`/api/affiliates/${parsed.id}/referrals`)
        .then((r) => r.json())
        .then((data) => {
          setReferrals(data.referrals || [])
          setStats(data.stats || null)
          setLoading(false)
        })
        .catch(() => setLoading(false))
    } catch {
      localStorage.removeItem('affiliate_session')
      router.push('/affiliate/login')
    }
  }, [router])

  function handleLogout() {
    localStorage.removeItem('affiliate_session')
    router.push('/affiliate/login')
  }

  async function handleCopy() {
    if (!affiliate) return
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || ''
    await navigator.clipboard.writeText(`${baseUrl}/?ref=${affiliate.referral_code}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!affiliate || loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#F59E0B] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const referralLink = `${process.env.NEXT_PUBLIC_BASE_URL || ''}/?ref=${affiliate.referral_code}`

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-[#0F172A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg">EstateTrack</span>
            <span className="hidden sm:block text-[#64748B] text-sm">/ Dashboard</span>
          </div>
          <button
            onClick={handleLogout}
            className="text-[#64748B] hover:text-white text-sm transition-colors duration-200 cursor-pointer flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
            Log Out
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1E293B]">Welcome back, {affiliate.name}</h1>
          <p className="text-[#64748B] text-sm mt-1">Here&apos;s an overview of your referral activity.</p>
        </div>

        {/* Referral link box */}
        <div className="bg-[#0F172A] rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-[#94A3B8] text-xs font-medium uppercase tracking-widest mb-1">Your Referral Link</p>
            <p className="text-white text-sm font-mono truncate">{referralLink}</p>
          </div>
          <button
            onClick={handleCopy}
            className="bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-semibold px-4 py-2 rounded-lg text-sm transition-colors duration-200 cursor-pointer flex items-center gap-2 flex-shrink-0"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
                </svg>
                Copy Link
              </>
            )}
          </button>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <p className="text-[#64748B] text-xs font-medium uppercase tracking-wide mb-1">Total Referrals</p>
              <p className="text-3xl font-bold text-[#1E293B]">{stats.total}</p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <p className="text-[#64748B] text-xs font-medium uppercase tracking-wide mb-1">This Month</p>
              <p className="text-3xl font-bold text-[#1E293B]">{stats.thisMonth}</p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <p className="text-[#64748B] text-xs font-medium uppercase tracking-wide mb-1">Unique Properties</p>
              <p className="text-3xl font-bold text-[#1E293B]">{stats.uniqueProperties}</p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <p className="text-[#64748B] text-xs font-medium uppercase tracking-wide mb-1">Member Since</p>
              <p className="text-xl font-bold text-[#1E293B]">{stats.memberSince}</p>
            </div>
          </div>
        )}

        {/* Referrals table */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E2E8F0]">
            <h2 className="font-semibold text-[#1E293B]">Referral Activity</h2>
          </div>
          {referrals.length === 0 ? (
            <div className="px-6 py-12 text-center text-[#64748B]">
              <svg className="w-10 h-10 mx-auto mb-3 text-[#CBD5E1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
              </svg>
              <p className="text-sm font-medium text-[#1E293B]">No referrals yet</p>
              <p className="text-xs mt-1">Share your referral link to start tracking visits.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Property Name</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Date &amp; Time</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide">Visitor ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {referrals.map((r) => (
                    <tr key={r.id} className="hover:bg-[#F8FAFC] transition-colors duration-150">
                      <td className="px-6 py-4 text-[#1E293B] font-medium">{r.property_title}</td>
                      <td className="px-6 py-4 text-[#64748B]">
                        {new Date(r.contacted_at).toLocaleString('en-NG', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-6 py-4 text-[#64748B] font-mono text-xs">{r.visitor_id.substring(0, 8)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
