import { AttachmentBuilder, Client } from 'discord.js'
import { getAllConfigurations } from './database'
import { fetchServers, ServerSearchItem } from './api';
import { log } from './logger';

const client = new Client({
    intents: [
        "MessageContent",
        "Guilds",
        "GuildMessages",
        "GuildMembers"
    ]
})
client.on('error', console.error)

let serversCache = [] as ServerSearchItem[]
let configs 
const fetchInterval = setInterval(async() => {
    const request = await fetchServers()
    if (request.statusCode >= 200 && request.statusCode < 400) {
        log.info('Service ran fetch, results OK')
        serversCache = await request.body.json() as typeof serversCache
        return;
    }
    log.info('Service ran fetch, it failed D;')
    log.error(request)
}, 25_000)

let finishedChanged = true
const updateInterval = setInterval(async() => {
    if (! client.isReady()) return;
    if (! serversCache) {
        log.info('No servers in cache D;')
        return
    }
    if (! finishedChanged) {
        log.info('Busy')
        return;
    }

    // Getting all configurations
    const configurations = await getAllConfigurations()
    if (! configurations) {
        log.info('No guilds in settings D;')
        return;
    }

    const promises = []
    finishedChanged = false
    for (const [guildId, config] of Object.entries<any>(configurations)) {
        const guild = client.guilds.cache.get(guildId) || await client.guilds.fetch(guildId)
        
        for (const channelPartial of config.channels) {
            const discordChannel = guild.channels.cache.get(channelPartial.channelId) || await guild.channels.fetch(channelPartial.channelId)
            if (! discordChannel) {
                log.info('channel is missing D;')
                return 
            }

            const serverInfo = serversCache.find(server => server.serverId === channelPartial.serverId)
            log.info(discordChannel.name)
            log.info(`Editing channel into ${channelPartial.labelName} ${serverInfo?.currentPlayers}/${serverInfo?.maxPlayers}`)
            await discordChannel.setName(`${channelPartial.labelName} ${serverInfo?.currentPlayers}/${serverInfo?.maxPlayers}`, "SFW Statistics")
                .then(chan => log.info(`Successfully changed channel name to ${chan.name}`))
            await delay(1)
        }
    }

    finishedChanged = true

}, 30_000)

const delay = (s: number) => new Promise(res => setTimeout(res, s * 1000))

client.on('messageCreate', message => {
    if (message.content.trim() === '$servers') {
        message.reply("https://static2.klipy.com/ii/a8ada81afc59159ea5c8927feffa2e31/fe/3e/km0AUNJRv5AxqtIkWos.gif")
    }
})
client.login(process.env.DISCORD_TOKEN)