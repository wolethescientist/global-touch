import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { referralCode, propertyId, propertyTitle, visitorId } = await request.json()

    if (!referralCode || !propertyId || !propertyTitle || !visitorId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const { data: affiliate, error: affiliateError } = await supabase
      .from('affiliates')
      .select('id')
      .eq('referral_code', referralCode)
      .single()

    if (affiliateError || !affiliate) {
      return NextResponse.json({ error: 'Invalid referral code' }, { status: 404 })
    }

    const { data, error } = await supabase
      .from('referrals')
      .insert({
        affiliate_id: affiliate.id,
        referral_code: referralCode,
        visitor_id: visitorId,
        property_id: propertyId,
        property_title: propertyTitle,
      })
      .select('*')
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to record referral' }, { status: 500 })
  }
}
