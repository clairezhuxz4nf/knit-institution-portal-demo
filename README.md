# Knit for Organizations: portal demo

A clickable demo of the portal where a community organization sees and
organizes the oral history stories its community contributes through the
Knit app. It runs entirely in the browser on built-in **sample data**: people
and stories are fictional; places are real Oakland Chinatown streets and
landmarks with approximate positions. There is no backend. The sign-in screen
is pretend: any email and password open the portal, and nothing is sent anywhere.

**Live demo:** https://clairezhuxz4nf.github.io/knit-institution-portal-demo/

Changes made while clicking around (review status, themes, new campaigns)
stay in that browser only. Settings → Reset sample data restores the demo.

## Update the live demo

The site is served by GitHub Pages from the `docs/` folder of `main`.

```bash
npm install
npm run build:pages
```

Commit and push `docs/` with the source change.

## Run locally

```bash
npm install
npm run dev
```

The source of truth is `portal/` in the Knit iOS repository; this repository
holds a copy for the public demo.
