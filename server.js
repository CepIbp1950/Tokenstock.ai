import express from 'express';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 3000;

// Serve public asset files if dashboard frontend modules are added later
app.use(express.static('public'));

app.get('/api/status', (req, res) => {
    res.json({ status: "online", system: "Tokenstock.ai Platform Infrastructure V2" });
});

const server = createServer(app);
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
    console.log('🖥️ Dashboard frontend connected to local stream server');
    
    ws.on('close', () => {
        console.log('🔌 Dashboard frontend disconnected');
    });
});

server.listen(port, () => {
    console.log(`📊 Tokenstock API and Dashboard server active at http://localhost:${port}`);
});
