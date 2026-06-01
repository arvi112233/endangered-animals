# Wild Futures — Endangered Animals

A static awareness site highlighting critically endangered species, conservation threats, and ways to help.

## Run locally

Open `index.html` in your browser, or start a simple server:

```powershell
cd $env:USERPROFILE\endangered-animals
python -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

## Structure

- `index.html` — page layout and sections
- `styles.css` — visual design
- `data.js` — species data
- `main.js` — cards, modal, navigation

No build step required.

## Publish to GitHub

From this folder (after [GitHub CLI](https://cli.github.com/) login):

```powershell
gh auth login
gh repo create endangered-animals --public --source=. --remote=origin --push --description "Wild Futures — endangered animals awareness site"
gh api repos/{owner}/endangered-animals/pages -X POST -f "build_type=legacy" -f "source[branch]=main" -f "source[path]=/" 2>$null; gh api repos/{owner}/endangered-animals/pages 2>$null
```

Replace `{owner}` with your GitHub username, or enable **Pages** in the repo settings: branch `main`, folder `/ (root)`.

Live site URL will be: `https://<username>.github.io/endangered-animals/`
