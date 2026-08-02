import { describe, it } from 'node:test'
import * as API from '../source/api/index'

it("Fetching SG Servers", async() => {
    const data = await API.fetchServers("SG")
    if (data.statusCode >= 200 && data.statusCode < 400) {
        console.log(await data.body.json())
        return
    }

    console.log('OK')
    // console.log(await data.body.json())
})