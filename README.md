# Aqua Lizzard portfolio

Nine pages with your original Aqua Lizzard artwork. Node.js 18+; no external dependencies.

## Bot-Hosting.net
1. Create or select a Node.js project in https://bot-hosting.net/dash.
2. Extract and upload all ZIP contents to the project root (server.js and package.json must be at the root).
3. Set startup command to `npm start` or entry file to `server.js` if the panel uses an entry-file field.
4. Use the assigned HTTP port via PORT or SERVER_PORT; default 3000. If neither variable is supplied, configure PORT to match your assigned port.
5. Start the project and open its assigned public web URL. Public HTTP routing must be enabled by your hosting plan.

Local preview: `npm start`, then http://localhost:3000. No API keys required. External links are preserved as supplied and not verified. Hexo Security requests Administrator permission.

## Clean URLs (v3.1)
Pages are still HTML files, with styles in assets/styles.css and JavaScript in assets/site.js. Use the included Node.js server instead of opening HTML files directly. The site links to /, /websites, /discord, /social, /game-tags, /bots, /youtube, /twitch and /kick. Old .html addresses automatically redirect to the clean URLs, preserving query strings. No rewrite rules or additional packages required.
