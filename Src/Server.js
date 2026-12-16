
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

const botState = {
  running: false,
  mode: "PAPER",
  startingBalance: 150,
  balance: 150,
  maxTrade: 5,
  maxPositions: 3,
  takeProfit: 30,
  stopLoss: 15,
  dailyLossLimit: 10,
  positions: [],
  history: []
};

app.get("/api/health", (req, res) => {
  res.json({ status: "online", mode: botState.mode });
});

app.get("/api/status", (req, res) => {
  res.json(botState);
});

app.post("/api/bot/start", (req, res) => {
  botState.running = true;
  res.json({ message: "Paper trading started", state: botState });
});

app.post("/api/bot/stop", (req, res) => {
  botState.running = false;
  res.json({ message: "Bot stopped", state: botState });
});

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>PumpSniper AI</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body {
            background: #10131b;
            color: white;
            font-family: Arial, sans-serif;
            padding: 25px;
          }
          .card {
            background: #1c2230;
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 15px;
          }
          button {
            padding: 12px 20px;
            border: 0;
            border-radius: 8px;
            margin-right: 8px;
            font-weight: bold;
          }
          .start { background: #20c997; }
          .stop { background: #ff5c5c; }
        </style>
      </head>
      <body>
        <h1>🚀 PumpSniper AI</h1>
        <div class="card">
          <h2>Bot Status</h2>
          <p id="status">Loading...</p>
          <p>Mode: PAPER TRADING</p>
        </div>
        <div class="card">
          <h2>Trading Settings</h2>
          <p>Starting balance: $150</p>
          <p>Maximum trade: $5</p>
          <p>Maximum positions: 3</p>
          <p>Take profit: 30%</p>
          <p>Stop loss: 15%</p>
          <p>Daily loss limit: $10</p>
        </div>
        <div class="card">
          <button class="start" onclick="control('start')">Start Bot</button>
          <button class="stop" onclick="control('stop')">Stop Bot</button>
        </div>
        <script>
          async function refresh() {
            const response = await fetch('/api/status');
            const data = await response.json();
            document.getElementById('status').textContent =
              data.running ? 'RUNNING' : 'STOPPED';
          }
          async function control(action) {
            await fetch('/api/bot/' + action, { method: 'POST' });
            refresh();
          }
          refresh();
          setInterval(refresh, 3000);
        </script>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`PumpSniper AI running on port ${PORT}`);
});
