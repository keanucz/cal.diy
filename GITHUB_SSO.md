# Cal.diy with GitHub SSO

The github-sso branch tracks the MIT Cal.diy code at ae027bb70e with GitHub-only
sign-in. The upstream workflows are kept outside the active workflows directory.
The main branch is the upstream baseline.

To build an image, open Actions, choose Build Cal.diy image and run it on
github-sso. You can also use the GitHub CLI.

```sh
gh workflow run ghcr.yml --repo keanucz/cal.diy --ref github-sso
```

The workflow publishes ghcr.io/keanucz/cal.diy:sha-COMMIT and reports the
digest in the run summary. A build does not deploy to the server. Use the
digest when updating Compose, and grant the VPS read access if the package
is private. No deployment credentials are required to build.

The linux/amd64 image takes its public origin from NEXT_PUBLIC_WEBAPP_URL
at startup. Use an HTTPS origin without a trailing slash. GitHub normally
returns to /api/auth/callback/github on that origin. To use a shared OAuth
app, set CAL_GITHUB_REDIRECT_URI to a trusted callback that forwards the
authorization response to that path. Cal verifies state and PKCE before
looking up GitHub IDs and verified primary email addresses. The unused SAML
identity value represents GitHub in this fork. Keep the identity mapping
and provider list in sync during upstream updates.

Set CAL_OWNER_ID and CAL_SECOND_ID to numeric GitHub IDs at runtime. Only
the owner gets instance administration. Also set CAL_GITHUB_CLIENT_ID,
CAL_GITHUB_CLIENT_SECRET, NEXTAUTH_SECRET, CALENDSO_ENCRYPTION_KEY,
NEXTAUTH_URL, NEXT_PUBLIC_WEBAPP_URL, DATABASE_URL and DATABASE_DIRECT_URL.
Start with a healthy dedicated PostgreSQL database. The entrypoint runs
migrations and seeds the app store before starting Next.js. Configure
mail separately. Do not expose signup or first-run setup routes.
