import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data: affiliates, error } = await supabase
      .from('affiliates')
      .select('id, name, email, phone, referral_code, created_at')
      .order('created_at', { ascending: false })

    if (error) throw error

    const { data: referralCounts, error: refError } = await supabase
      .from('referrals')
      .select('affiliate_id')

    if (refError) throw refError

    const countMap: Record<string, number> = {}
    referralCounts.forEach((r) => {
      countMap[r.affiliate_id] = (countMap[r.affiliate_id] || 0) + 1
    })

    const enriched = affiliates.map((a) => ({
      ...a,
      total_referrals: countMap[a.id] || 0,
    }))

    return NextResponse.json(enriched)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch affiliates' }, { status: 500 })
  }
}
