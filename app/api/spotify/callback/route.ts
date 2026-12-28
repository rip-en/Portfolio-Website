import { NextRequest, NextResponse } from 'next/server'
import {
  SPOTIFY_REDIRECT_URI,
  SPOTIFY_STATE_COOKIE,
  getSpotifyAppCredentials,
  isSpotifySetupEnabled,
} from '@/lib/spotify-auth'

export const dynamic = 'force-dynamic'

type TokenResponse = {
  refresh_token?: string
  error?: string
  error_description?: string
}

function textResponse(body: string, status = 200) {
  return new NextResponse(body, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}

export async function GET(request: NextRequest) {
  if (!isSpotifySetupEnabled()) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  const error = request.nextUrl.searchParams.get('error')
  if (error) {
    return textResponse(`Spotify authorization failed: ${error}`, 400)
  }

  const code = request.nextUrl.searchParams.get('code')
  const state = request.nextUrl.searchParams.get('state')
  const expectedState = request.cookies.get(SPOTIFY_STATE_COOKIE)?.value

  if (!code || !state || !expectedState || state !== expectedState) {
    return textResponse('Spotify authorization failed: invalid state.', 400)
  }

  try {
    const { clientId, clientSecret } = getSpotifyAppCredentials()
    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: SPOTIFY_REDIRECT_URI,
      }),
      cache: 'no-store',
    })

    const json = (await tokenResponse.json()) as TokenResponse
    if (!tokenResponse.ok || !json.refresh_token) {
      return textResponse(
        `Spotify token exchange failed: ${json.error_description || json.error || 'unknown error'}`,
        502
      )
    }

    const response = textResponse(
      [
        'Spotify is connected.',
        '',
        'Add this line to .env.local, then restart the dev server:',
        '',
        `SPOTIFY_REFRESH_TOKEN=${json.refresh_token}`,
        '',
        'After that, type spotify in the terminal.',
      ].join('\n')
    )
    response.cookies.set(SPOTIFY_STATE_COOKIE, '', { path: '/', maxAge: 0 })
    return response
  } catch {
    return textResponse('Spotify app is not configured.', 500)
  }
}
