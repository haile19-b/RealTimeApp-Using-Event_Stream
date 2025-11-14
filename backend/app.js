import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors())
// SSE endpoint
app.get("/events", (req, res) => {

    const name = req.query.name

  // Tell the client this is an Event Stream
  res.setHeader("Content-Type", "text/event-stream");
  // res.setHeader("Cache-Control", "no-cache");
  // res.setHeader("Connection", "keep-alive");

  // // Optional: allow CORS during testing
  // res.setHeader("Access-Control-Allow-Origin", "*");

  let counter = 0;

  // send an initial message
  res.write(`data: ${name}\n\n`);

  const interval = setInterval(() => {
    counter++;
    res.write(`data: ${name} #${counter} at ${new Date().toLocaleTimeString()}\n\n`);
  }, 3000);

  setTimeout(() => {
    res.end()
  },15000)
  // Clean up if client disconnects
  req.on("close", () => {
    clearInterval(interval);
    console.log("Client disconnected");
  });
});

// normal route
app.get("/", (req, res) => {
  res.send("Hello, TypeScript + Express + SSE!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});