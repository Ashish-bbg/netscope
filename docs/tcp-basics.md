# TCP Client-Server Communication

## 1. Node.js Net Module

`net`: This module is required to create our own TCP connection using Node.js.

It provides APIs to create TCP servers and clients and helps two programs communicate with each other.

## 2. Explanation of Server.js

We are hosting our server on `127.0.0.1`.

We are using port `5000`.

### Creating TCP Server

**createServer((socket)):** Creates a new TCP server.

**(socket):** Callback → when client establishes a connection, Node.js invokes this callback and provides us the socket object for that connection.

**on(): (The Listener Method)** Registers a callback function to wait for a named event.

**"data" (The Event):** Fires automatically whenever incoming bytes arrive from the client over the TCP connection.

**data.toString():** Using `toString()` as data comes in bytes, so `toString()` converts it into a string.

**"end" (The Event):** Fires automatically when the client closes its side of the connection (sends a TCP FIN packet).

**"error" (The Event):** Fires automatically when a socket error occurs. For example, when a client disconnects abruptly without a clean `end`, we may receive an error like `ECONNRESET`.

**write:** Sending data from the server.

**listen:** Starts listening for incoming connections on the specified port and host.

## 3. Explanation of Client.js

**createConnection:** Creates a new TCP connection as a client by passing the same host and port number so that a connection can be established with the mentioned host and port.

**connect:** Fires automatically when connected to the server.

**write:** Sending data to the server.

**data:** Fires automatically when receiving data from the server.

**end:** Closes the sending side of the connection (half-close), giving confirmation as the client won't send any data from now on, but is ready to receive server data.

**destroy:** Is used to destroy the socket immediately. It stops normal communication through that socket and may result in a TCP RST.

## 4. What is a Socket?

**Socket:** Helps us to send or receive data between two programs.

It represents one endpoint of a communication connection.

## 5. TCP FIN and TCP RST

**TCP FIN:** It is sent when we call the `end()` method. It confirms that I am finishing sending the data now. I can still receive data from the other side.

**TCP RST:** Abnormal disconnect after which the client and server can't continue normal communication with each other.

## 6. OSI Layers Used

In this whole experiment, we have used multiple OSI layers.

**Application Layer:** Is used as the terminal where we received and displayed the data. Our Node.js application handles the messages.

**Presentation Layer:** Handles data representation and encoding. We used `toString()` to convert the received bytes into a string. (This conversion is not encryption or decryption.)

**Session Layer:** Is a conceptual layer responsible for managing communication sessions. In our TCP experiment, we haven't implemented a separate Session Layer protocol.

**Transport Layer:** Is used as the TCP connection, ports, FIN, and RST.

**Network Layer:** We have used it by mentioning which IP to connect to as the host.

## 7. Responsibility of IP and TCP

IP responsibility is to know which IP or which host machine I should connect to, so there we are providing the IP address and port, and TCP uses those information to establish the connection.

- **IP:** Identifies the destination host and helps route packets to it.
- **TCP:** Provides reliable, ordered communication between application endpoints using port numbers.

For our experiment:

- `127.0.0.1` → IP address (Network Layer).
- `5000` → Port number (Transport Layer).
- `net` module → Node.js TCP socket API.

## 8. Practical Experiments

During this experiment, we tested:

- TCP client-server communication.
- Sending data from client to server.
- Sending a response from server to client.
- Using `client.end()` and understanding TCP half-close.
- Trying to send data after `client.end()` and observing `write after end`.
- Using `client.destroy()` and observing abrupt socket destruction.
- Understanding TCP FIN, RST, and `ECONNRESET` errors.
