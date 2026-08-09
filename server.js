import http from "node:http";
import { WebSocketServer } from "ws";
import path from "node:path";
import fs from "node:fs";
import {} from "ws";
const PORT = process.env.PORT ?? 9000;
const httpServer = http.createServer(async function (req, res) {
  const indexFile = await fs.promises.readFile(
    path.resolve("./index.html"),
    "utf-8",
  );
  res.setHeader("Content-Type", "text/html");
  return res.end(indexFile);
});
const wsServer = new WebSocketServer({ server: httpServer });

wsServer.on("connection", (WebSocket) => {
  console.log(`webSocket Connection.....`);
  WebSocket.on("message", (data) => {
    console.log(`ws message recv...`, data.toString());
    wsServer.clients.forEach((client) => {
      client.send(data.toString());
    });
  });
});

httpServer.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
