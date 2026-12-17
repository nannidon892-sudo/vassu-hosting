# VASSU HOSTING — Starter UI

A responsive, mobile-friendly frontend prototype for a Minecraft hosting control panel.

## Included screens
- Dashboard
- My Servers
- Files
- Console
- Modes / server software
- Backups
- Plugins
- Player management
- Sub users
- Settings

## Run locally
Open `index.html` in a browser.

## Deploy with GitHub Pages
1. Upload all files in this folder to the root of your `vassu-hosting` GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under Build and deployment, select **Deploy from a branch**.
4. Select branch `main`, folder `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site.

## Important
This is a frontend-only prototype. It does **not** create, start, stop, or manage real Minecraft servers. Real hosting requires a Linux server/node with sufficient physical RAM, a secure backend, authentication, server isolation, storage, and a properly configured game-server manager such as Pterodactyl. Never expose panel API keys in browser JavaScript or commit secrets to GitHub.
