# GROWIX AI Chat API

Private server-side Gemini integration for the GROWIX static website.

## Render Web Service

Create a **new Web Service** from the same GitHub repository. Do not change the existing Static Site.

- Root Directory: `GROWIX-website-ready-for-Render/growix-chat-api`
- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Health Check Path: `/health`

Set these environment variables in the Render dashboard:

- `GEMINI_API_KEY`: create an API key in Google AI Studio; add it only to Render Environment Variables. Never commit it to GitHub or put it in browser JavaScript.
- `GEMINI_MODEL`: `gemini-4-hydrogen` (change only if your Google AI Studio project does not have access to this model).
- `ALLOWED_ORIGINS`: `https://growix-v2rx.onrender.com`

After the Web Service is created, copy its public URL. If Render assigns a URL other than `https://growix-chat-api.onrender.com`, update `GROWIX_CHAT_API_URL` in the website's `script.js` to that service URL plus `/api/chat`.

## Security and privacy

- The API key is read only from the server environment.
- CORS is restricted to the configured website origin.
- Requests are rate-limited to 12 per 10 minutes per client IP.
- Request bodies and individual messages have size limits.
- Chat text is not written to application logs or a database by this service.
- Chat messages are sent to Google's Gemini API to generate replies and are subject to Google's applicable API data terms and settings. Do not enter sensitive or confidential information.
- This service does not store conversation history; the browser sends a short recent history with each request.

## Local run

Node.js 22 or later:

```sh
npm install
GEMINI_API_KEY=your_key ALLOWED_ORIGINS=http://localhost:5500 npm start
```
