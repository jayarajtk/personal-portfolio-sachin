---
name: deploy-netlify
description: Trigger the GitHub Actions workflow that deploys the portfolio to https://sachinlalcp.netlify.app
disable-model-invocation: true
---

Deploy the current `main` branch to Netlify by running the `deploy-netlify.yml` GitHub Actions workflow.

1. Check that the `gh` CLI is installed and signed in (`gh auth status`). If it is not, stop and tell the user to run `brew install gh` and `gh auth login`.
2. Check that local `main` has no unpushed commits (`git fetch origin main` then `git status -sb`). The workflow deploys what is on GitHub, so if there are unpushed commits, tell the user and ask whether to push first.
3. Trigger the deploy: `gh workflow run deploy-netlify.yml --ref main`.
4. Find the run (`gh run list --workflow deploy-netlify.yml --limit 1`) and watch it in the background with `gh run watch <run-id> --exit-status`.
5. When it finishes, report the result. On success, confirm https://sachinlalcp.netlify.app returns 200. On failure, show the failing step's log (`gh run view <run-id> --log-failed`).
