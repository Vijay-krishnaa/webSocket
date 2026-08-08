import http from "node:http";
import { WebSocketServer } from "ws";
import {} from "ws";
const PORT = process.env.PORT ?? 9000;
const httpServer = http.createServer(async function (req, res) {});
const wsServer = new WebSocketServer({ server: httpServer });

wsServer.on("connection", (WebSocket) => {
  console.log(`webSocket Connection`);
});
wsServer.on("message", (data) => {
  console.log(`ws message recv`, data.toString());
});

console.log(`server is running on http://localhost:${PORT}`);
