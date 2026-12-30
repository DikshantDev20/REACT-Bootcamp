# Generate Google Client ID & Client Secret (Step by Step)

This guide explains how to create a **Google Client ID** and **Client Secret** for “Login with Google” in this project (`auth-practice`).

---

## What are these?

| Item | Meaning |
|------|--------|
| **Client ID** | Public ID of your app (Google uses this to know which app is asking to log in) |
| **Client Secret** | Private key of your app (keep it secret, never commit to GitHub) |

They go into your `.env.local` file as:

```bash
GOOGLE_CLIENT_ID=your-client-id-here
GOOGLE_CLIENT_SECRET=your-client-secret-here
```

---

## Step 1: Open Google Cloud Console

1. Go to: [https://console.cloud.google.com/](https://console.cloud.google.com/)
2. Sign in with your Google account.

---

## Step 2: Create a new project

1. At the top bar, click the **project dropdown**.
2. Click **New Project**.
3. Project name example: `auth-practice`.
4. Click **Create**.
5. Make sure this new project is **selected** in the top bar.

---

## Step 3: Set up the OAuth consent screen

1. Left menu → **APIs & Services** → **OAuth consent screen**.
2. Choose **External** (good for learning / personal use).
3. Click **Create**.
4. Fill these fields:
   - **App name:** `auth-practice`
   - **User support email:** your Gmail
   - **Developer contact email:** your Gmail
5. Click **Save and Continue**.
6. On **Scopes** page → click **Save and Continue** (defaults are fine).
7. On **Test users** page:
   - Click **Add users**
   - Add your own Gmail address
   - Click **Save and Continue**
8. Finish / go back to dashboard.

> While the app is in **Testing** mode, only emails listed as **Test users** can log in.

---

## Step 4: Create OAuth Client ID

1. Left menu → **APIs & Services** → **Credentials**.
2. Click **+ Create Credentials**.
3. Choose **OAuth client ID**.
4. Application type: **Web application**.
5. Name example: `auth-practice-web`.

### Authorized JavaScript origins

Add:

```text
http://localhost:3000
```

### Authorized redirect URIs

Add **exactly** this (very important):

```text
http://localhost:3000/api/auth/callback/google
```

6. Click **Create**.

Google will show a popup with:

- **Client ID** (looks like `xxxxx.apps.googleusercontent.com`)
- **Client Secret** (a secret string)

Copy both and keep them safe.

---

## Step 5: Put values in `.env.local`

Open the file:

`auth-practice/.env.local`

Paste like this (no quotes, no spaces around `=`):

```bash
GOOGLE_CLIENT_ID=paste-your-google-client-id-here.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=paste-your-google-client-secret-here
```

Also make sure these exist (already set in this project):

```bash
AUTH_SECRET=your-auth-secret
AUTH_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
```

Save the file (`Ctrl + S`).

---

## Step 6: Restart the app

Env files load only when the server starts.

1. Stop the server: `Ctrl + C`
2. Start again:

```bash
pnpm dev
```

3. Open: `http://localhost:3000/login`
4. Click the **Google** button.

You should see the Google login / consent screen.

---

## Common mistakes (and fixes)

| Problem | Fix |
|--------|-----|
| `Missing required parameter: client_id` | `GOOGLE_CLIENT_ID` is empty — paste it and restart |
| Redirect URI mismatch | Must be exactly `http://localhost:3000/api/auth/callback/google` |
| Access blocked / app not verified | Add your Gmail under **Test users** |
| Changes not working | Save `.env.local` and restart `pnpm dev` |
| Used `https://` locally by mistake | Use `http://localhost:3000` for local development |

---

## How long can you use Client ID & Secret?

- They do **not** expire every few days.
- You can use them until you **delete** the OAuth client or **reset** the secret in Google Cloud Console.
- This is different from short-lived **access tokens** after login.

---

## Is there billing?

For normal “Login with Google” practice:

- Usually **no billing**.
- Creating Client ID / Secret for local learning is free.
- Billing is mainly for paid Google Cloud products (Maps, heavy APIs, etc.), not basic OAuth sign-in.

Still avoid sharing your Client Secret publicly.

---

## Quick checklist

- [ ] Google Cloud project created
- [ ] OAuth consent screen configured
- [ ] Your email added as Test user
- [ ] Web OAuth client created
- [ ] JavaScript origin: `http://localhost:3000`
- [ ] Redirect URI: `http://localhost:3000/api/auth/callback/google`
- [ ] Values pasted into `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- [ ] `.env.local` saved
- [ ] Dev server restarted
- [ ] Google login button tested

---

## Note about GitHub

Google Client ID **cannot** be used for GitHub.

GitHub needs its own values:

```bash
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
```

Create those separately in:

**GitHub → Settings → Developer settings → OAuth Apps**

Callback URL for GitHub:

```text
http://localhost:3000/api/auth/callback/github
```
