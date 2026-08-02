import { open } from 'lmdb'

export const db = open('data', { compression: true })
const guildData = db.openDB({ name: 'guilds' })

function getConfiguration(guildId: string) {

}

export async function getAllConfigurations() {
    const raw = await guildData.getRange().asArray
    return Object.fromEntries(raw.map(item => [item.key, item.value]))
}