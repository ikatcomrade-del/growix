GROWIX WEBSITE — RENDER STATIC SITE PACKAGE

Files:
- index.html: English website with Arabic language toggle and Oman-focused SEO metadata
- privacy-policy.html: English / Arabic privacy policy
- sitemap.xml: Homepage and privacy policy URLs
- robots.txt: Crawler rules and sitemap location
- google907e92c01325c5e8.html: Existing Google Search Console verification file
- assets/: GROWIX logo

Render settings:
- Service type: Static Site
- Build Command: leave blank
- Publish Directory: GROWIX-website-ready-for-Render/growix-website (when deploying from the full repository)

Notes:
- The website uses external Unsplash image URLs for the digital-marketing photo section and Google Fonts for typography; internet access is required to load them.
- Search ranking is not guaranteed. Google controls crawling, indexing and ranking.
- Replace the illustrative portfolio concepts with verified client work before presenting them as completed projects.

AI CHAT ASSISTANT:
- The website chat widget uses a separate Node API in ../growix-chat-api.
- The API must be deployed as a separate Render Web Service; keep this website as a Static Site.
- See ../growix-chat-api/README.md for exact Render settings and required environment variables.
- The frontend currently expects https://growix-chat-api.onrender.com/api/chat by default. If Render gives the API a different URL, set window.GROWIX_CHAT_API_URL in script.js to the actual API URL ending in /api/chat.
- The chat sends visitor messages to Google's Gemini API. Do not enter sensitive or confidential information.
