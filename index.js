const http = require("http");
const express = require("express");
const { Server } = require("socket.io");

const app = express();
const path = require("path");
const server = http.createServer(app);
const io = new Server(server);

//socket io handle
io.on("connection", (client) => {
 client.on("user-message",(message)=>{
 io.emit("message", message);
 });
});

app.use(express.static(path.resolve("./public")));

app.get("/", (req, res) => {
  return res.sendFile("/public/index.html");
});

server.listen(9000, () => console.log("server started at PORT:9000"));
