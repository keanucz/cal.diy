import GitHub from "next-auth/providers/github";

// An optional shared OAuth callback can forward the authorization
// response to NextAuth for state and PKCE verification.
const redirect_uri = process.env.CAL_GITHUB_REDIRECT_URI ?? `${process.env.NEXTAUTH_URL}/api/auth/callback/github`;

export const github = GitHub({
  clientId: process.env.CAL_GITHUB_CLIENT_ID ?? "",
  clientSecret: process.env.CAL_GITHUB_CLIENT_SECRET ?? "",
  checks: ["state", "pkce"],
  token: {
    url: "https://github.com/login/oauth/access_token",
    async request({ client, params, checks }) {
      return { tokens: await client.oauthCallback(redirect_uri, params, checks) };
    },
  },
  authorization: { params: { redirect_uri, scope: "read:user user:email" } },
  userinfo: {
    url: "https://api.github.com/user",
    async request({ tokens }) {
      const headers = { Authorization: `Bearer ${tokens.access_token}` };
      const user = await fetch("https://api.github.com/user", { headers });
      if (!user.ok) throw new Error("GitHub identity unavailable");
      const profile = await user.json();
      const allowed = [process.env.CAL_OWNER_ID, process.env.CAL_SECOND_ID];
      if (!Number.isSafeInteger(profile.id) || !allowed.includes(String(profile.id))) {
        throw new Error("Access denied");
      }
      const emails = await fetch("https://api.github.com/user/emails", { headers });
      if (!emails.ok) throw new Error("GitHub email unavailable");
      const primary = (await emails.json()).find(
        (entry: { primary: boolean; verified: boolean }) => entry.primary && entry.verified
      );
      if (!primary?.email) throw new Error("Verified primary GitHub email required");
      delete tokens.access_token;
      return { ...profile, email: primary.email.toLowerCase(), email_verified: true };
    },
  },
});
