export type SteamGame = {
  appid: number
  name: string
  playtime2Weeks: number
  playtimeForever: number
}

export type SteamSummary = {
  name: string
  profileUrl: string
  avatar: string
  status: string
  games: SteamGame[]
}

const personaStates: Record<number, string> = {
  0: 'offline',
  1: 'online',
  2: 'busy',
  3: 'away',
  4: 'snooze',
  5: 'looking to trade',
  6: 'looking to play',
}

type PlayerSummaryResponse = {
  response?: {
    players?: Array<{
      personaname?: string
      profileurl?: string
      avatarmedium?: string
      personastate?: number
    }>
  }
}

type RecentlyPlayedResponse = {
  response?: {
    games?: Array<{
      appid: number
      name: string
      playtime_2weeks?: number
      playtime_forever?: number
    }>
  }
}

export async function getSteamSummary(): Promise<SteamSummary> {
  const key = process.env.STEAM_API_KEY
  const steamId = process.env.STEAM_ID

  if (!key || !steamId) {
    throw new Error('Steam is not configured')
  }

  const summaryUrl = new URL('https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/')
  summaryUrl.searchParams.set('key', key)
  summaryUrl.searchParams.set('steamids', steamId)

  const recentUrl = new URL('https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v1/')
  recentUrl.searchParams.set('key', key)
  recentUrl.searchParams.set('steamid', steamId)

  const [summaryRes, recentRes] = await Promise.all([
    fetch(summaryUrl, { next: { revalidate: 120 } }),
    fetch(recentUrl, { next: { revalidate: 120 } }),
  ])

  if (!summaryRes.ok || !recentRes.ok) {
    throw new Error('Steam request failed')
  }

  const summaryJson = (await summaryRes.json()) as PlayerSummaryResponse
  const recentJson = (await recentRes.json()) as RecentlyPlayedResponse
  const player = summaryJson.response?.players?.[0]

  if (!player?.personaname || !player.profileurl) {
    throw new Error('Steam profile unavailable')
  }

  return {
    name: player.personaname,
    profileUrl: player.profileurl,
    avatar: player.avatarmedium ?? '',
    status: personaStates[player.personastate ?? 0] ?? 'offline',
    games: (recentJson.response?.games ?? []).map((game) => ({
      appid: game.appid,
      name: game.name,
      playtime2Weeks: game.playtime_2weeks ?? 0,
      playtimeForever: game.playtime_forever ?? 0,
    })),
  }
}
