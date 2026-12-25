# arshad shiju: personal site

The finished website is the `site` folder: `index.html`, `app.js`, the paper PDF, the link preview image and the icons. Upload the whole folder.

## Put it online (pick one)

### Recommended: Cloudflare Pages (your domain arshadshiju.com is already on Cloudflare)
1. In the Cloudflare dashboard, open Compute (Workers & Pages) > Create > Pages > "Upload assets" (Direct Upload).
2. Name the project `arshadshiju`, then drag in the `site` folder and click Deploy.
   It goes live at `arshadshiju.pages.dev` straight away.
3. In the project, open Custom domains > Set up a custom domain, type `arshadshiju.com` and confirm.
   Because the domain is registered with Cloudflare, it adds the DNS record for you. HTTPS is automatic.
4. Repeat step 3 with `www.arshadshiju.com` so both addresses work.
To update later: open the project > Create deployment > drag in the new `site` folder.

### Option A: Netlify Drop (easiest, about 2 minutes, no code)
1. Go to https://app.netlify.com/drop and make a free account.
2. Drag the `site` folder onto the page.
3. You get a link like `random-name.netlify.app`. In Site settings you can rename it, e.g. `arshadshiju.netlify.app`.
To update later: open the site in Netlify, go to Deploys, and drag the new `site` folder in.

### Option B: GitHub Pages (free, lives at arshadshiju.github.io)
1. On GitHub, create a new public repository named exactly `arshadshiju.github.io`.
2. Click "uploading an existing file" and upload `index.html` and `app.js` from inside the `site` folder (the two files, not the folder).
3. Commit. After a minute or two the site is live at https://arshadshiju.github.io
   (If it isn't, go to the repo's Settings > Pages and set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.)
To update later: upload the new `index.html` / `app.js` over the old ones.

### Option C: Vercel
Similar to Netlify: https://vercel.com/new, import the GitHub repo from option B, no build settings needed.

### Using arshadshiju.com with Netlify, GitHub Pages or Vercel instead
Follow the host's custom-domain guide (Netlify: Domain management > Add a domain; GitHub Pages: Settings > Pages > Custom domain), then add the DNS records it shows you under your domain's DNS > Records in Cloudflare.

The link preview tags in `index.html` already point at https://arshadshiju.com/og-image.png. If you ever use a different address, update those tags.

## Editing the site
- Text, colours and layout: `site/index.html` (edit directly, then re-upload).
- Link preview image and icons: `site/og-image.png`, `site/favicon-32.png`, `site/apple-touch-icon.png`, `site/icon-512.png`.
- Roles, search answers, dashboard numbers, codebook: `src/data.js`.
- Demos and animations: `src/sections.js`. Dot-name hero: `src/hero_particles.js` (change `NAME` at the top).

After editing anything in `src/`, rebuild `site/app.js`. This needs Node.js (https://nodejs.org):

    npm install
    npm run dev      # live preview at the address it prints
    npm run build    # writes site/app.js for uploading

## Credits
Map: Natural Earth via world-atlas.
