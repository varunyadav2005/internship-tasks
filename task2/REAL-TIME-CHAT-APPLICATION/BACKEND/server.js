const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", (ws) => {
  ws.on("message", (msg) => {
    const data = JSON.parse(msg);

    // JOIN
    if (data.type === "join") {
      ws.username = data.username;

      wss.clients.forEach((client) => {
        client.send(
          JSON.stringify({
            type: "notification",
            text: `${data.username} joined the chat`,
          })
        );
      });
    }

    // MESSAGE
    if (data.type === "message") {
      wss.clients.forEach((client) => {
        client.send(
          JSON.stringify({
            type: "message",
            username: ws.username,
            text: data.text,
            time:new Date().toLocaleTimeString(),
          })
        );
      });
    }

    // TYPING
    if (data.type === "typing") {
      wss.clients.forEach((client) => {
        if (client !== ws) {
          client.send(
            JSON.stringify({
              type: "typing",
              username: ws.username,
            })
          );
        }
      });
    }
  });
});
