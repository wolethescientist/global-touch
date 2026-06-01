import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { data: referrals, error } = await supabase
      .from('referrals')
      .select('*')
      .eq('affiliate_id', params.id)
      .order('contacted_at', { ascending: false })

    if (error) throw error

    const { data: affiliate, error: affiliateError } = await supabase
      .from('affiliates')
      .select('created_at')
      .eq('id', params.id)
      .single()

    if (affiliateError) throw affiliateError

    const now = new Date()
    const thisMonth = referrals.filter((r) => {
      const d = new Date(r.contacted_at)
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    }).length

    const uniqueProperties = new Set(referrals.map((r) => r.property_id)).size

    const memberSince = new Date(affiliate.created_at).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })

    return NextResponse.json({
      referrals,
      stats: {
        total: referrals.length,
        thisMonth,
        uniqueProperties,
        memberSince,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch referrals' }, { status: 500 })
  }
}
