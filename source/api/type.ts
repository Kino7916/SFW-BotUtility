export type ServerSearchItem = {
    serverId: number,
    accountId: number,
    name: string,
    currentPlayers: number,
    maxPlayers: number
}
export type ServerDetailed = {
    serverId: number,
    accountId: number,
    ip: string,
    port: number,
    online: boolean,
    version: string,
    friendlyFire: boolean,
    modded: boolean,
    whitelist: boolean,
    isoCode: number,
    players: string,
    info: string,
    pastebin: string,
    official: number,
    distance: number,
    techList: ServerSoftwareTech[]
}
export type ServerSoftwareTech = {
    id: number,
    name: string,
    version: string
}