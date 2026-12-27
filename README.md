# Suresh Neupane's Academic Portal

A lightweight personal portal for courses, research resources, and data science
tools. The site uses plain HTML, CSS, and JavaScript, so it needs no build step
and can be deployed directly to Cloudflare Pages.

## Preview locally

From this folder, run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Add or edit links

Open `links.js`. Each resource is one item in `window.PORTAL_LINKS`:

```js
{
  title: "Resource name",
  description: "A short description.",
  url: "https://example.com/",
  category: "Courses",
}
```

Save the file and refresh the page. Categories are created automatically.

## Deploy to Cloudflare Pages

1. Put this folder in a GitHub repository.
2. In the Cloudflare dashboard, open **Workers & Pages** and choose
   **Create application → Pages → Connect to Git**.
3. Select the repository.
4. Use these deployment settings:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/`
5. Deploy the project.
6. In the Pages project, open **Custom domains**, choose **Set up a custom
   domain**, and enter `sureshneupane.com`.
7. Add `www.sureshneupane.com` as a second custom domain if desired. Cloudflare
   will configure the DNS records because the domain is already registered
   there.

Cloudflare will provide a temporary `pages.dev` address immediately. DNS and
SSL activation for the custom domain can take a few minutes.
