# Aqua Lizzard v3.2 — navigation fix

The same nine pages and original artwork. Pages now use real directory index files, for example websites/index.html at /websites/. Relative navigation and asset paths work on the Node.js server and conventional static directory hosting. The Node server also redirects older /websites and /websites.html links to /websites/.

## Bot-Hosting.net
1. Back up your current project. Stop your website server.
2. Extract the ZIP. Upload all extracted contents into the project root, including ALL eight page folders and the assets folder. The root must contain index.html, server.js and package.json. Remove obsolete root-level HTML pages from earlier versions except index.html.
3. Start the Node.js project with npm start (or node server.js). No packages are needed. Use Node.js 18 or newer. PORT or SERVER_PORT must match your assigned public HTTP port; default 3000.
4. Open the public site URL, then /health to confirm v3.2.0 is running. Hard-refresh the website to clear stale cached navigation. If it fails, check startup logs and public HTTP routing.

## Local testing
Run npm start and open http://localhost:3000. A conventional static server (such as python -m http.server 8000) also supports the folder URLs, but does not provide the Node server's old URL redirects or health check. Do not open local HTML files directly.

External profiles are unchanged and unverified. Hexo Security requests Administrator permissions.
