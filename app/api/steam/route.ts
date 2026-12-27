import { NextResponse } from 'next/server'
import { getSteamSummary } from '@/lib/steam'

export async function GET() {
  try {
    const summary = await getSteamSummary()
    return NextResponse.json(summary)
  } catch {
    return NextResponse.json({ error: 'Steam unavailable' }, { status: 502 })
  }
}
