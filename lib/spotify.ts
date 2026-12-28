export type SpotifyTrack = {
  name: string
  artists: string
  album: string
  url: string
  durationMs: number
}

export type SpotifyNowPlaying = SpotifyTrack & {
  isPlaying: boolean
  progressMs: number
}

export type SpotifySummary = {
  name: string
  profileUrl: string
  nowPlaying: SpotifyNowPlaying | null
  recent: SpotifyTrack[]
}

type TokenResponse = {
  access_token?: string
  expires_in?: number
}

type SpotifyArtist = {
  name?: string
}

type SpotifyItem = {
  type?: string
  name?: string
  duration_ms?: number
  artists?: SpotifyArtist[]
  album?: { name?: string }
  show?: { name?: string }
  external_urls?: { spotify?: string }
}

type CurrentlyPlayingResponse = {
  is_playing?: boolean
  progress_ms?: number
  currently_playing_type?: string
  item?: SpotifyItem | null
}

type RecentlyPlayedResponse = {
  items?: Array<{
    track?: SpotifyItem
  }>
}

type ProfileResponse = {
  display_name?: string
  id?: string
  external_urls?: { spotify?: string }
}

let cachedToken: { value: string; expiresAt: number } | null = null

function getCredentials() {
  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('Spotify is not configured')
  }

  return { clientId, clientSecret, refreshToken }
}

function artistsFrom(item: SpotifyItem) {
  if (item.type === 'episode') return item.show?.name ?? 'Podcast'
  const names = (item.artists ?? []).map((artist) => artist.name).filter(Boolean)
  return names.join(', ') || 'Unknown artist'
}

function albumFrom(item: SpotifyItem) {
  if (item.type === 'episode') return item.show?.name ?? ''
  return item.album?.name ?? ''
}

function toTrack(item: SpotifyItem | null | undefined): SpotifyTrack | null {
  if (!item?.name) return null
  return {
    name: item.name,
    artists: artistsFrom(item),
    album: albumFrom(item),
    url: item.external_urls?.spotify ?? '',
    durationMs: item.duration_ms ?? 0,
  }
}

async function getAccessToken() {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 30_000) {
    return cachedToken.value
  }

  const { clientId, clientSecret, refreshToken } = getCredentials()
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
  })

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('Spotify token refresh failed')
  }

  const json = (await response.json()) as TokenResponse
  if (!json.access_token) {
    throw new Error('Spotify token missing')
  }

  cachedToken = {
    value: json.access_token,
    expiresAt: Date.now() + (json.expires_in ?? 3600) * 1000,
  }

  return cachedToken.value
}

async function spotifyGet<T>(path: string, token: string): Promise<T | null> {
  const response = await fetch(`https://api.spotify.com/v1${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  })

  if (response.status === 204) return null
  if (!response.ok) {
    throw new Error('Spotify request failed')
  }

  return (await response.json()) as T
}

export async function getSpotifySummary(): Promise<SpotifySummary> {
  const token = await getAccessToken()
  const [profile, playing, recent] = await Promise.all([
    spotifyGet<ProfileResponse>('/me', token),
    spotifyGet<CurrentlyPlayingResponse>('/me/player/currently-playing', token),
    spotifyGet<RecentlyPlayedResponse>('/me/player/recently-played?limit=5', token),
  ])

  const profileUrl =
    profile?.external_urls?.spotify ??
    (profile?.id ? `https://open.spotify.com/user/${profile.id}` : '')

  if (!profileUrl) {
    throw new Error('Spotify profile unavailable')
  }

  const playingTrack = toTrack(playing?.item)
  const nowPlaying =
    playingTrack && playing?.currently_playing_type !== 'ad'
      ? {
          ...playingTrack,
          isPlaying: Boolean(playing?.is_playing),
          progressMs: playing?.progress_ms ?? 0,
        }
      : null

  const seen = new Set<string>()
  const recentTracks: SpotifyTrack[] = []
  for (const entry of recent?.items ?? []) {
    const track = toTrack(entry.track)
    if (!track) continue
    const key = track.url || `${track.name}:${track.artists}`
    if (seen.has(key)) continue
    seen.add(key)
    recentTracks.push(track)
  }

  return {
    name: profile?.display_name || 'Spotify',
    profileUrl,
    nowPlaying,
    recent: recentTracks,
  }
}
