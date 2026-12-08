const mineflayer = require('mineflayer')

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
    if (m.toLowerCase().includes('/login')) {
      setTimeout(() => bot.chat(`/login ${process.env.MC_PASSWORD}`), 3000)
    }
    if (m.toLowerCase().includes('/register')) {
      setTimeout(() => bot.chat(`/register ${process.env.MC_PASSWORD} ${process.env.MC_PASSWORD}`), 3000)
    }
  })

  bot.on('spawn', () => {
    console.log('Spawn una! AFK mode ON')
    setTimeout(() => bot.chat('/afk'), 6000)
    setInterval(() => {
      bot.swingArm()
      bot.look(Math.random(), 0)
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 200)
    }, 45000)
  })

  bot.on('end', () => {
    console.log('Disconnect una, 10s walin ayeth enawa...')
    setTimeout(createBot, 10000)
  })
  bot.on('error', (e) => console.log('Error: ' + e.message))
}
createBot()
