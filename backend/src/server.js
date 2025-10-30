import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import http from 'http'
import { Server as SocketIOServer } from 'socket.io'
import { createRouter } from './routes.js'
import { createAuthRouter } from './auth/routes.js'
import { connectToDatabase } from './db.js'

const PORT = process.env.PORT || 4000
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000'
function buildCorsOptions(originValue) {
  // Support: '*', single origin, or comma-separated list
  if (originValue === '*') return { origin: true, credentials: false }
  const allowed = originValue.split(',').map(s => s.trim()).filter(Boolean)
  return {
    origin: function(origin, cb) {
      // Allow non-browser requests (no Origin header)
      if (!origin) return cb(null, true)
      cb(null, allowed.includes(origin))
    },
    credentials: true
  }
}

const app = express()
app.use(cors(buildCorsOptions(CORS_ORIGIN)))
app.use(express.json())

await connectToDatabase()
const server = http.createServer(app)
const io = new SocketIOServer(server, { cors: buildCorsOptions(CORS_ORIGIN) })

io.on('connection', socket => {
  socket.on('disconnect', () => {})
})

app.use('/auth', createAuthRouter())
app.use('/', createRouter(io))

server.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`)
})


