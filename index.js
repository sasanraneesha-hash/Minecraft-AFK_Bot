const http = require('http')
http.createServer((req, res) => {
  res.writeHead(200)
  res.end('Bot is Online!')
}).listen(process.env.PORT || 3000)

const mineflayer = require('mineflayer')
let loggedIn = false

function createBot() {
  console.log('Bot join wenawa...')
  const bot = mineflayer.createBot({
    host: process.env.MC_SERVER_HOST || 'mc.hungrybirds.org',
    port: 25565,
    username: process.env.MC_USERNAME || 'AFK_Bot',
    auth: 'offline',
    version: false
  })

  bot.on('messagestr', (m) => {
    console.log(m)
    let msg = m.toLowerCase()
    if (!loggedIn && msg.includes('please login')) {
      loggedIn = true
      setTimeout(() => bot.chat(`/login ${process.env.MC_PASSWORD}`), 3000)
    }
    if (msg.includes('successfully logged')) loggedIn = true
    if (msg.includes('has requested to teleport')) {
      setTimeout(() => bot.chat('/tpaccept'), 2000)
    }
  })

  bot.on('spawn', () => {
    console.log('Spawn una! AFK mode ON')
    setInterval(() => {
      bot.swingArm()
      bot.look(Math.random(), 0)
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 200)
    }, 45000)
  })

  bot.on('end', () => {
    console.log('Disconnect una, 10s walin ayeth enawa...')
    loggedIn = false
    setTimeout(createBot, 10000)
  })
  bot.on('error', (e) => console.log('Error: ' + e.message))
}
createBot()
