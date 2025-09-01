const { WebSocketServer } = require("ws")
const dotenv = require("dotenv")

dotenv.config()

const wss = new WebSocketServer({ port: process.env.PORT || 8080 })

wss.on("connection", (ws) => {
    console.log("🟢 Novo cliente conectado")

    ws.on("error", console.error)

    ws.on("message", (data) => {
        console.log("📩 Mensagem recebida do cliente:", data.toString())

        // Reenvia para todos os clientes conectados
        wss.clients.forEach((client) => {
            if (client.readyState === ws.OPEN) {
                client.send(data.toString())
            }
        })
    })

    ws.on("close", () => {
        console.log("🔴 Cliente desconectado")
    })
})