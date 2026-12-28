import { NextResponse } from 'next/server'
import { getSpotifySummary } from '@/lib/spotify'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const summary = await getSpotifySummary()
    return NextResponse.json(summary)
  } catch {
    return NextResponse.json({ error: 'Spotify unavailable' }, { status: 502 })
  }
}
