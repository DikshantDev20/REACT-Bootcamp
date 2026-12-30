# Generate GitHub Client ID & Client Secret (Step by Step)

This guide explains how to create a **GitHub Client ID** and **Client Secret** for “Login with GitHub” in this project (`auth-practice`).

---

## What are these?

| Item | Meaning |
|------|--------|
| **Client ID** | Public ID of your app (GitHub uses this to know which app is asking to log in) |
| **Client Secret** | Private key of your app (keep it secret, never commit to GitHub) |

They go into your `.env.local` file as:

```bash
GITHUB_CLIENT_ID=your-github-client-id-here
GITHUB_CLIENT_SECRET=your-github-client-secret-here
```

> Important: GitHub Client ID/Secret are **not** the same as Google’s. Each provider needs its own pair.

---

## Step 1: Open GitHub Developer Settings

1. Go to: [https://github.com/settings/developers](https://github.com/settings/developers)
2. Sign in to your GitHub account if needed.

---

## Step 2: Open OAuth Apps

1. On the left side, click **OAuth Apps**.
2. Click **New OAuth App**.

---

## Step 3: Fill the OAuth App form

Use these values for local development:

| Field | What to enter |
|------|----------------|
| **Application name** | `auth-practice` (any name is fine) |
| **Homepage URL** | `http://localhost:3000` |
| **Application description** | Optional — you can leave it empty |
| **Authorization callback URL** | `http://localhost:3000/api/auth/callback/github` |

### Exact callback URL (very important)

```text
http://localhost:3000/api/auth/callback/github
```

This must match exactly. One wrong slash or spelling will break login.

---

## Step 4: Register the application

1. Click **Register application**.
2. On the next page, you will see your **Client ID**.
3. Copy the **Client ID**.

---

## Step 5: Generate Client Secret

1. On the same OAuth App page, click **Generate a new client secret**.
2. Copy the **Client secret** immediately.
3. GitHub shows the secret only once — if you lose it, generate a new one.

---

## Step 6: Put values in `.env.local`

Open the file:

`auth-practice/.env.local`

Paste like this (no quotes, no spaces around `=`):

```bash
GITHUB_CLIENT_ID=paste-your-github-client-id-here
GITHUB_CLIENT_SECRET=paste-your-github-client-secret-here
```

Also make sure these exist (already set in this project):

```bash
AUTH_SECRET=your-auth-secret
AUTH_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
```

Do **not** put GitHub values into `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.

Save the file (`Ctrl + S`).

---

## Step 7: Restart the app

Env files load only when the server starts.

1. Stop the server: `Ctrl + C`
2. Start again:

```bash
pnpm dev
```

3. Open: `http://localhost:3000/login`
4. Click the **GitHub** button.

You should see the GitHub authorize page.

---

## Common mistakes (and fixes)

| Problem | Fix |
|--------|-----|
| `Missing required parameter: client_id` / invalid client | `GITHUB_CLIENT_ID` is empty or wrong — paste again and restart |
| Redirect URI / callback mismatch | Must be exactly `http://localhost:3000/api/auth/callback/github` |
| Used Google credentials for GitHub | Create a separate GitHub OAuth App |
| Changes not working | Save `.env.local` and restart `pnpm dev` |
| Lost Client Secret | Open the OAuth App → generate a new client secret |
| Used `https://` locally by mistake | Use `http://localhost:3000` for local development |

---

## How long can you use Client ID & Secret?

- They do **not** expire every few days.
- You can use them until you **delete** the OAuth App or **regenerate/revoke** the secret.
- This is different from short-lived **access tokens** after login.

---

## Is there billing?

For normal “Login with GitHub” practice:

- Usually **no billing**.
- Creating an OAuth App and Client ID/Secret for local learning is free.
- Still avoid sharing your Client Secret publicly.

---

## Quick checklist

- [ ] Opened GitHub Developer Settings → OAuth Apps
- [ ] Created New OAuth App
- [ ] Homepage URL: `http://localhost:3000`
- [ ] Callback URL: `http://localhost:3000/api/auth/callback/github`
- [ ] Copied Client ID
- [ ] Generated and copied Client Secret
- [ ] Values pasted into `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`
- [ ] `.env.local` saved
- [ ] Dev server restarted
- [ ] GitHub login button tested

---

## Note about Google

GitHub Client ID **cannot** be used for Google.

Google needs its own values:

```bash
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

See also: `google-client-id-secret-generate.md`
