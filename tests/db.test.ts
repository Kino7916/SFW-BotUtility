// import { Database } from '../source/database'

// const lmdb = Database.lmdb.openDB({ name: 'guilds' })

const guildConfig = {
    channels: [
        {
            channelId: '1533420229558800384',
            serverId: 85023,
            labelName: 'Vanilla I'
        },
        {
            channelId: '1533420248668049468',
            serverId: 85024,
            labelName: 'Vanilla U'
        },
        {
            channelId: '1533420276207849522',
            serverId: 85025,
            labelName: 'Yummy'
        }
    ]
}


import { describe, it } from 'node:test'

import { open } from 'lmdb'

const db = open('data', { compression: true })
const guilds = db.openDB({ name: 'guilds', compression: true })

guilds.putSync('848079481389973556', guildConfig)