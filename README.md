# LIFE CARE INDIA website

Responsive React + Vite website with Home, About Us, Our Services, Why Choose Us and Contact Us routes. The routes use URL hashes so they work on static hosting such as GitHub Pages.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the site whenever `main` is updated. It sets the Vite base path from the repository name, so project Pages URLs load assets correctly.

The contact form performs browser validation and displays a clear notice on submit. It does not send or store submissions; connect an email service or backend before using it for enquiries. The provided prompt attachment did not include the visiting card or company profile images, so the page uses the supplied brand colors and a simple text logo. Photography is loaded from Unsplash.

