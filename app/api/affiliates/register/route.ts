import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { generateReferralCode } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, password } = await request.json()

    if (!name || !email || !phone || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    const { data: existing } = await supabase
      .from('affiliates')
      .select('id')
      .eq('email', email)
      .single()

    if (existing) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 409 })
    }

    let referralCode = generateReferralCode(name)
    let codeUnique = false

    while (!codeUnique) {
      const { data: codeCheck } = await supabase
        .from('affiliates')
        .select('id')
        .eq('referral_code', referralCode)
        .single()

      if (!codeCheck) {
        codeUnique = true
      } else {
        referralCode = generateReferralCode(name)
      }
    }

    const { data, error } = await supabase
      .from('affiliates')
      .insert({ name, email, phone, password, referral_code: referralCode })
      .select('id, name, email, phone, referral_code, created_at')
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 })
  }
}
