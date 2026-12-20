# Arun Loganathan’s portfolio

A static, bilingual portfolio with a cinematic 3D introduction and dedicated résumé chapters.

## Preview

From the repository root, run

```sh
./start-portfolio-preview.sh
```

The script starts the preview in the background. Its log is at `/tmp/arun-portfolio-preview.log`. To stop it, run `kill "$(cat .portfolio-preview.pid)"` from the repository root.

Open http://127.0.0.1:8767/ for English or http://127.0.0.1:8767/ta/ for Tamil.

## Edit content

Edit `arun-content.py` in the repository root, then run `python3 build-arun-portfolio.py` from that root. The generator writes both languages and all chapter pages into this folder. Scene assets and styles live here separately.

## Deploy

Publish the contents of this folder at the root of a static web host. The site uses root-relative URLs and directory index pages. No server-side runtime is required. The original visual assets are retained from the reference site. Confirm your rights to publish them before deploying publicly.

The three proposed engineering projects are labeled as planned. The downloadable résumé is in `assets/resume.pdf`.


## Verify routes

With the preview running, execute `python3 check-portfolio-routes.py --http` from the repository root. Omit `--http` to check files without a server.
