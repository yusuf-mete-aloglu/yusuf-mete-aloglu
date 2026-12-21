"""Find the existing Pages project by its custom domain before deploying."""
import json
import os
import re
import urllib.error
import urllib.request

DOMAIN = "ymetealoglu.xyz"


def main():
    token = os.environ.get("CLOUDFLARE_API_TOKEN", "")
    account = os.environ.get("CLOUDFLARE_ACCOUNT_ID", "")
    if not token or not re.fullmatch(r"[0-9a-fA-F]{32}", account):
        raise SystemExit("Configure CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID in GitHub Actions secrets.")

    matches = []
    page = 1
    while True:
        url = f"https://api.cloudflare.com/client/v4/accounts/{account}/pages/projects?page={page}&per_page=100"
        request = urllib.request.Request(url, headers={
            "Authorization": f"Bearer {token}",
            "User-Agent": "portfolio-pages-deployment/1.0",
            "Accept": "application/json",
        })
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                data = json.load(response)
        except urllib.error.HTTPError as error:
            try:
                body = json.load(error)
                codes = [item.get("code") for item in body.get("errors", []) if isinstance(item.get("code"), int)]
            except (ValueError, OSError):
                codes = []
            raise SystemExit(f"Cloudflare API returned HTTP {error.code}; error codes: {codes}. Check the account ID and Pages token.") from None
        except (urllib.error.URLError, ValueError):
            raise SystemExit("Cloudflare API connection or response failed. Retry or check the API status.") from None
        if not data.get("success"):
            raise SystemExit("Cloudflare could not list Pages projects.")
        matches.extend(p for p in data["result"] if DOMAIN in [d.lower().rstrip(".") for d in p.get("domains", [])])
        if page >= (data.get("result_info") or {}).get("total_pages", 1):
            break
        page += 1

    if len(matches) != 1:
        raise SystemExit("Expected exactly one Pages project with the portfolio domain. Nothing was deployed.")
    project = matches[0].get("name", "")
    branch = matches[0].get("production_branch", "")
    if not re.fullmatch(r"[a-z0-9-]+", project) or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._/-]*", branch):
        raise SystemExit("Invalid Pages project name or production branch. Nothing was deployed.")
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        output.write(f"project={project}\nbranch={branch}\n")


if __name__ == "__main__":
    main()
