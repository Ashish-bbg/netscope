const net = require("net");

const client = net.createConnection({
  host: "127.0.0.1",
  port: "5000",
});

client.on("connect", () => {
  console.log("Connected to Server!");

  client.write("Hello from Client!");

  // use end() when we confirm from now on we will not send any data, but we are open to receive data
  //   client.end()

  // we can use destroy() if we want whole tcp connection to close
  //   client.destroy();
  //   client.write("Ending client write side...");
});

client.on("data", (data) => {
  console.log("Server Says, data came from server as: ", data.toString());

  client.end();
});

client.on("end", () => {
  console.log("Connection is closed");
});

client.on("error", (error) => {
  console.log("Connection error:", error.message);
});
