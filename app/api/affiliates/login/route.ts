import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('affiliates')
      .select('*')
      .eq('email', email)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
    }

    if (data.password !== password) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pw, ...affiliate } = data

    return NextResponse.json(affiliate)
  } catch {
    return NextResponse.json({ error: 'Login failed' }, { status: 500 })
  }
}
