# Lightspeeders setup

The site is a static frontend. Vercel or GitHub Pages can serve the files; Supabase provides accounts and shared profile/travel data.

## 1. Create the Supabase project

1. Create a project at [supabase.com](https://supabase.com/).
2. Open **SQL Editor**, create a query, paste in [`supabase/schema.sql`](./supabase/schema.sql), and run it.
   If your project already exists, rerun the updated schema to add the current-location profile field, latest-country selection, and travel recommendation fields.
3. Under **Integrations → Data API**, copy the **API URL** but remove the trailing `/rest/v1` (for example, change `https://your-project.supabase.co/rest/v1` to `https://your-project.supabase.co`). Find the **publishable key** under **Project Settings → API Keys** (the legacy `anon` key also works). Do not use or publish the `service_role` key.
4. Put those two values in [`supabase-config.js`](./supabase-config.js) before deploying. Localhost ignores this config and uses demo data. The URL and publishable key are intended to be visible in browser code; the database policies in the SQL file enforce access.

## 2. Configure authentication URLs

In Supabase, open **Authentication → URL Configuration**:

- Localhost runs in demo mode and does not use Supabase Auth, so no localhost redirect URL is needed.
- Before deploying, set **Site URL** to your Vercel site origin (for example `https://your-site.vercel.app`) and add `https://your-site.vercel.app/**` to **Redirect URLs**. This is where account confirmation links will return users.
- Under **Authentication → Sign In / Providers → Email**, make sure **Confirm email** is enabled. Hosted Supabase projects enable this by default. New users must enter the referral code configured in `app.js` and confirm their email before signing in.
- The referral-code check is in the frontend JavaScript, so it is a soft gate: visitors can inspect the code or bypass the check. For stronger invite-only control, validate codes on a server or in Supabase instead.
- Supabase's built-in email sender is limited to 2 Auth emails per hour per project. For more testing or production volume, configure custom SMTP. See [Supabase Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits).

## 3. Run locally

From the project directory, run this if Python is installed:

```powershell
py -m http.server 8000
```

If `py` is not recognized but Node.js is installed, use:

```powershell
npx.cmd --yes http-server . -p 8000 -a 127.0.0.1
```

Open `http://localhost:8000` and choose **Continue to local demo**. Localhost (including `127.0.0.1`) uses sample profiles and travel data; changes are saved only in your browser and no Supabase requests or confirmation emails are sent. Other people cannot visit your localhost address. Do not open `index.html` directly as a file. To publish the site and use real accounts/data with the referral-code gate, continue to the Vercel deployment step below.

## 4. Deploy with Vercel (optional)

1. Create a Vercel account at [vercel.com](https://vercel.com/). Choosing **Continue with GitHub** is the simplest way to connect your repository; review and authorize Vercel's GitHub access.
2. Commit and push the project files from your computer to a GitHub repository. A folder under `Documents\GitHub` is still local until you publish or push it.
3. In Vercel, choose **Add New → Project** and import the GitHub repository.
4. For this plain HTML/CSS/JavaScript project, select **Other** as the framework preset and deploy from the repository root without a build command.
5. Add the final Vercel URL to Supabase's Site URL and Redirect URLs.
6. Visit the deployed Vercel site and test account creation, sign-in, profile editing, private/public visibility, and travel-list changes. Non-localhost domains use Supabase rather than demo data.

## Alternative: deploy with GitHub Pages

If you don't want to create a Vercel account, GitHub Pages can host this static site:

1. Push the project to GitHub. With GitHub Free, the repository may need to be public for Pages.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/(root)`, then save.
3. After GitHub Pages publishes the site, set Supabase's **Site URL** to `https://YOUR_GITHUB_NAME.github.io/YOUR_REPOSITORY` and add `https://YOUR_GITHUB_NAME.github.io/YOUR_REPOSITORY/**` to **Redirect URLs**.
4. Open the published URL and test sign-up with the referral code. The local demo remains available only on localhost.

## Data visibility

- Country selectors use the UN member-state list plus Taiwan, Hong Kong, and Macau; maintain the list in `app.js`.
- Public profiles show the display name, username, optional current location, bio, photo URL, visited countries, and travel recommendations.
- Explorer recommendations are ranked from tips shared by public profiles; private profiles and their recommendations are not shown to other users.
- Email addresses and wishlists are not shown to other users.
- A private profile and its visited countries are excluded from community search and maps. The owner can still see and edit their own profile and entries.
- Supabase RLS restricts profile/travel changes to the signed-in owner. Keep the SQL policies in place when changing the schema.

The Supabase Free plan can pause inactive projects and does not provide downloadable database backups. Review current plan limits before relying on it for a live community.
