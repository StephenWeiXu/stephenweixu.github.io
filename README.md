# stephenweixu.github.io

Personal portfolio and developer blog at [stephenweixu.github.io](https://stephenweixu.github.io).

## Tech stack

- Next.js 15 (static export)
- React 19
- Sass (CSS modules)
- ButterCMS (blog content)

## Development

```bash
cp .env.example .env.local  # add your ButterCMS API key
npm install
npm run dev
```

## Deployment

Pushes to `main` trigger a GitHub Actions workflow that builds and deploys to GitHub Pages.

Add `BUTTERCMS_API_KEY` as a repository secret in GitHub Settings > Secrets > Actions.
