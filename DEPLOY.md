# Deploying Haarmony to GitHub Pages

This project uses CRA with CRACO in `frontend/`.

## 1) Ensure deploy config is set

In `frontend/package.json`, this should be present:

```json
"homepage": "https://JohnWick-420.github.io/Haarmony",
"scripts": {
  "predeploy": "yarn build",
  "deploy": "gh-pages -d build"
}
```

And `gh-pages` should be in `devDependencies`.

## 2) Install dependencies

```bash
cd frontend
yarn install
```

## 3) Deploy

```bash
yarn deploy
```

## 4) Verify

Open: `https://JohnWick-420.github.io/Haarmony`

If not live, wait a minute and refresh.

## 5) Push changes

From the repo root:

```bash
git add frontend/package.json
git commit -m "Add GitHub Pages deploy config"
git push origin main
```

---

### Notes
- For custom domain, add `CNAME` under `frontend/public` and configure in repo settings.
- Use `yarn deploy` after any changes to publish updates.
cd /workspaces/Haarmony
git add frontend/package.json
git commit -m "Add GitHub Pages deploy config"
git push origin main
