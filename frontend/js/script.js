// login elements
const login = document.querySelector(".login")
const loginForm = document.querySelector(".login__form")
const loginInput = document.querySelector(".login__input")

// chat elements
const chat = document.querySelector(".chat")
const chatForm = document.querySelector(".chat__form")
const chatInput = document.querySelector(".chat__input")
const chatMessages = chat.querySelector(".chat__messages")

const colors = [ 
    "steelblue",
    "midnightblue",
    "dodgerblue",
    "darkcyan"
]

const user = { id: "", name: "", color: "" }

let websocket

const createMessageSelfElement = (content) => {
    const div = document.createElement("div")
    div.classList.add("message__self")
    div.innerHTML = content
    return div
}

const createMessageOtherElement = (content, sender, senderColor) => {
    const div = document.createElement("div")
    const span = document.createElement("span")

    div.classList.add("message__other")
    span.classList.add("message__sender")
    span.style.color = senderColor
    span.innerHTML = sender

    div.appendChild(span)
    div.innerHTML += content

    return div
}

const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)]

const scrollScreen = () => {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    })
}

const processMessage = ({ data }) => {
    const { userId, userName, userColor, content } = JSON.parse(data)

    if (userId === user.id) return

    const message = createMessageOtherElement(content, userName, userColor)
    chatMessages.appendChild(message)
    scrollScreen()
}

const handleLogin = (event) => {
    event.preventDefault()

    user.id = crypto.randomUUID()
    user.name = loginInput.value
    user.color = getRandomColor()

    login.style.display = "none"
    chat.style.display = "flex"

    websocket = new WebSocket("ws://localhost:8080")

    websocket.addEventListener("open", () => {
        chatForm.addEventListener("submit", sendMessage)
    })

    websocket.onmessage = processMessage
    websocket.onerror = (err) => console.error("WebSocket error:", err)
}

const sendMessage = (event) => {
    event.preventDefault()

    if (websocket.readyState !== WebSocket.OPEN) {
        alert("Conexão não aberta ainda!")
        return
    }

    const message = {
        userId: user.id,
        userName: user.name,
        userColor: user.color,
        content: chatInput.value
    }

    const messageElement = createMessageSelfElement(chatInput.value)
    chatMessages.appendChild(messageElement)
    scrollScreen()

    websocket.send(JSON.stringify(message))
    chatInput.value = ""
}

loginForm.addEventListener("submit", handleLogin)