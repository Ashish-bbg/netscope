
// module require to create client & server manually
const net = require("node:net")

const  HOST = "127.0.0.1"
const PORT = 5000

// Creating TCP Server
const server = net.createServer((socket)=>{
    console.log("Client connected!")

    // Receiving data from client
    socket.on("data", (data)=>{
        console.log(data.toString())

        // Sending resposne to client from server
        socket.write("Hello from server!")
    })

    // Disconnect from the client
    socket.on("end", ()=>{
        console.log("Client disconnected!")
    })

    socket.on("error",(error)=>{
        console.log("Socket error", error.code)
    })
})

// start listening
server.listen(PORT, HOST, ()=>{
    console.log(`Server listening on ${HOST}:${PORT}`)
})

