# MeetNow — Web + Android real-time video meetings

This is a shared React app for the browser and Android (via Capacitor). Live audio/video and in-room chat are provided by LiveKit/WebRTC. The token server keeps the LiveKit API secret off the client.

## Requirements
- Node.js 20+
- A LiveKit Cloud project (or a compatible self-hosted LiveKit server)
- Android Studio for building/installing the Android app

## Configure the meeting service
1. Create a LiveKit project and copy its WebSocket URL, API key and API secret.
2. Copy `.env.example` to `server/.env` and fill in the three LiveKit values.
3. Never put `LIVEKIT_API_SECRET` in the web app or commit your `.env` file.

## Run locally
```bash
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173). The token server runs on port 3001.

For two people on different devices, deploy the web app and token server to public HTTPS hosting, then set `VITE_TOKEN_SERVER` to the public HTTPS URL of the token server before building. Configure CORS/origins and HTTPS appropriately for production. LiveKit Cloud provides the media relay infrastructure.

## Build Android app
```bash
npm install
npm run android:add
npm run android:sync
npm run android:open
```
Android Studio opens the native project. Build an APK from **Build > Build Bundle(s) / APK(s) > Build APK(s)**. For real use, configure `VITE_TOKEN_SERVER` to your deployed token server before `android:sync`.

## Included controls
The LiveKit VideoConference UI provides participant video tiles, microphone, camera, device settings, screen sharing, participant list and in-call chat. Browser/device permissions for camera and microphone must be granted. Camera availability and switching depend on the device/browser.

## Important deployment note
This is a working starter project, not a hosted public service. LiveKit credentials and deployment are required before people on separate networks can meet. Use HTTPS in production; do not expose the token server's API secret.
