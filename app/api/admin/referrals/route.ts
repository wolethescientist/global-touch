import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('referrals')
      .select('*, affiliates(name, email)')
      .order('contacted_at', { ascending: false })

    if (error) throw error

    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch referrals' }, { status: 500 })
  }
}
