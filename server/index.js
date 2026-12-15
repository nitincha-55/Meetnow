
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import { AccessToken } from 'livekit-server-sdk';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'MeetNow' });
});

app.post('/token', async (req, res) => {
  try {
    const { room, name } = req.body || {};

    if (!room || !name) {
      return res.status(400).json({
        error: 'Name and room required'
      });
    }

    const url = process.env.LIVEKIT_URL;
    const key = process.env.LIVEKIT_API_KEY;
    const secret = process.env.LIVEKIT_API_SECRET;

    if (!url || !key || !secret) {
      return res.status(503).json({
        error: 'Meeting service not configured'
      });
    }

    const safeRoom = String(room)
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 80);

    const safeName = String(name).trim().slice(0, 40);

    const at = new AccessToken(key, secret, {
      identity: randomUUID(),
      name: safeName,
      ttl: '2h'
    });

    at.addGrant({
      roomJoin: true,
      room: safeRoom,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true
    });

    res.json({
      token: await at.toJwt(),
      url,
      room: safeRoom
    });

  } catch (error) {
    res.status(500).json({
      error: 'Could not create meeting token'
    });
  }
});

const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`MeetNow running on ${port}`);
});
