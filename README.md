# Portfolio

A single-page portfolio site built with Astro and Tailwind CSS v4.

## Prerequisites

- Node.js 20 (version 20.3 or newer)
- npm 9.6.5 or newer

## Development

Install dependencies and start the development server:

```sh
npm ci
npm run dev
```

## Production

Build the site and preview the production output locally:

```sh
npm run build
npm run preview
```

The build command generates the static site in `dist/`.

## Customization

Edit [`src/config.ts`](src/config.ts) to update the site content, including basic information, the accent color, social links, about text, skills, projects, experience, and education.

- Set a social value to an empty string to hide its icon in the hero and footer.
- Use empty `projects`, `experience`, or `education` arrays to hide those sections and their navigation links.
- Use an empty top-level `skills` array to omit the About section's skill tags. Project skill tags are configured separately in each project's `skills` array.

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── notices.txt        # Project and third-party license notices
├── src/
│   ├── components/       # Page sections, header, and footer
│   ├── pages/
│   │   └── index.astro   # Single-page layout
│   ├── styles/
│   │   └── global.css    # Global and Tailwind styles
│   └── config.ts         # Site content and theme
├── astro.config.mjs      # Astro and Tailwind integration
├── LICENSE.md
├── THIRD_PARTY_NOTICES.md
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Deployment

Deploy the generated `dist/` directory to any static hosting provider serving the site at its domain root. For provider-managed builds, use `npm run build` as the build command and `dist/` as the publish directory. Subpath deployments require appropriate Astro base and asset-path configuration.

## License

See [LICENSE.md](LICENSE.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for license information. Production builds include the combined notices at `/notices.txt`.
