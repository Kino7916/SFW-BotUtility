import { request } from 'undici'

const SourceURL = new URL("https://api.scplist.kr/api/v2")

type FetchOptions = { serverId: number }

export function fetchServers(country = "SG") {
    const targetURL = new URL(SourceURL)
    targetURL.pathname += "/servers";
    targetURL.searchParams.append("country", country)

    return request(targetURL, { headers: { 'Content-Type': 'application/json' } })
}