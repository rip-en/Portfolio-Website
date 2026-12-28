export const SPOTIFY_REDIRECT_URI = 'http://127.0.0.1:3000/api/spotify/callback'
export const SPOTIFY_SCOPES = 'user-read-currently-playing user-read-recently-played'
export const SPOTIFY_STATE_COOKIE = 'spotify_oauth_state'

export function isSpotifySetupEnabled() {
  return process.env.NODE_ENV !== 'production'
}

export function getSpotifyAppCredentials() {
  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    throw new Error('Spotify app is not configured')
  }

  return { clientId, clientSecret }
}
