# Cloudflare Pages deployment

Pushes to `main` that change public site files deploy to the existing Pages project for `ymetealoglu.xyz`. The workflow looks up the project by its custom domain and uses its production branch.

## One-time setup

1. In the Cloudflare dashboard, create an API token with **Account → Cloudflare Pages → Edit**, scoped to the account containing the site. Copy the account ID from the dashboard.
2. In [GitHub Actions secrets](https://github.com/yusuf-mete-aloglu/yusuf-mete-aloglu/settings/secrets/actions), add repository secrets named `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` with those values. Keep the token private.
3. Open [Actions](https://github.com/yusuf-mete-aloglu/yusuf-mete-aloglu/actions/workflows/deploy-pages.yml), choose **Deploy portfolio to Cloudflare Pages**, then **Run workflow** on `main` to publish the current version.

The workflow stops without deploying if it cannot find exactly one Pages project with the domain. Subsequent site changes publish on push.
