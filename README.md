# Black Sea Hotel

Black Sea Hotel is an independent portfolio project that presents a boutique hotel website concept inspired by Batumi, Georgia. Visitors can browse sample rooms, view a photo gallery, and try a simulated booking flow. The demo does not create reservations, process payments, collect contact details, or send form data to a server.

## Features

- Responsive layout with navigation, room cards, and a photo gallery.
- Demo booking calculator that validates check-in and check-out dates and calculates a total from the number of nights and the room's nightly rate.
- Keyboard-accessible photo gallery with a lightbox and full-size image links.
- Scroll animations that respect reduced-motion preferences and a back-to-top button that appears after 400 pixels of scrolling.
- Locally hosted WebP images, responsive cover images, and lazy-loaded thumbnails.

## Technology

The site uses semantic HTML, CSS Grid, Flexbox, media queries, and vanilla JavaScript. It uses browser APIs for date inputs, the gallery dialog, and scroll-triggered animation. It has no runtime dependencies, build step, backend, or API keys.

## Run locally

Open **index.html** in a modern browser. Keep the **assets/** folder alongside the page so that the relative image paths resolve.

## Publish on GitHub Pages

1. Add **index.html**, **style.css**, **script.js**, **favicon.svg**, **README.md**, **IMAGE_CREDITS.md**, **.gitignore**, and the entire **assets/** directory to the root of the repository.
2. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Select the branch containing the site if it has a different name.
3. Open the published URL shown in **Settings → Pages** after deployment.

Keep local caches, editor files, and private configuration out of the public repository. See [GitHub's publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Photo credits

See [IMAGE_CREDITS.md](IMAGE_CREDITS.md) for the photographers, original Pexels pages, and license terms.
