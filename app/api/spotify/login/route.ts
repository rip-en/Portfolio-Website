import { randomBytes } from 'crypto'
import { NextResponse } from 'next/server'
import {
  SPOTIFY_REDIRECT_URI,
  SPOTIFY_SCOPES,
  SPOTIFY_STATE_COOKIE,
  getSpotifyAppCredentials,
  isSpotifySetupEnabled,
} from '@/lib/spotify-auth'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!isSpotifySetupEnabled()) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  try {
    const { clientId } = getSpotifyAppCredentials()
    const state = randomBytes(16).toString('hex')
    const authorizeUrl = new URL('https://accounts.spotify.com/authorize')
    authorizeUrl.searchParams.set('client_id', clientId)
    authorizeUrl.searchParams.set('response_type', 'code')
    authorizeUrl.searchParams.set('redirect_uri', SPOTIFY_REDIRECT_URI)
    authorizeUrl.searchParams.set('scope', SPOTIFY_SCOPES)
    authorizeUrl.searchParams.set('state', state)

    const response = NextResponse.redirect(authorizeUrl)
    response.cookies.set(SPOTIFY_STATE_COOKIE, state, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 600,
    })
    return response
  } catch {
    return new NextResponse(
      'Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local, restart the dev server, then open this page again.',
      { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    )
  }
}
