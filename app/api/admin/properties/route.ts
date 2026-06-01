import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, location, price, bedrooms, bathrooms, type, description, image_url } = body

    if (!title || !location || !price || !bedrooms || !bathrooms || !type || !description) {
      return NextResponse.json({ error: 'All fields except image URL are required' }, { status: 400 })
    }

    const crypto = await import('crypto')
    const newId = crypto.randomUUID()
    const finalImageUrl = image_url?.trim()
      ? image_url.trim()
      : `https://picsum.photos/seed/${newId}/800/500`

    const { data, error } = await supabase
      .from('properties')
      .insert({
        title,
        location,
        price: parseInt(price, 10),
        bedrooms: parseInt(bedrooms, 10),
        bathrooms: parseInt(bathrooms, 10),
        type,
        description,
        image_url: finalImageUrl,
      })
      .select('*')
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create property' }, { status: 500 })
  }
}
