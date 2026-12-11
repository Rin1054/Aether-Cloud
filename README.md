# Aether Cloud — Starter Frontend

A responsive static dashboard prototype for a cloud-gaming platform.

## Included
- Responsive overview dashboard
- Game catalogue with search
- Own-server and cloud-server information panels
- Mobile navigation
- Honest connection state: Play is disabled until a real streaming integration exists

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server.

## Publish with GitHub Pages
1. Create a GitHub repository, for example `aether-cloud`.
2. Upload `index.html`, `style.css`, `app.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Important architecture note
GitHub Pages hosts only the static frontend. It does not run game processes, GPU encoding, authentication servers, or WebRTC streaming hosts.

## Next integration milestones
1. Choose and test a real host: Sunshine on a PC you control.
2. Test Moonlight locally on the same network.
3. Evaluate Moonlight-Web for browser streaming.
4. Add a backend for user accounts, server registration, and session management.
5. Build an Android app only after the streaming protocol and backend design are settled.

## Safety
Do not expose Sunshine administration ports directly to the public internet. Use a secure private network/VPN or a properly secured gateway, and keep host software updated.
