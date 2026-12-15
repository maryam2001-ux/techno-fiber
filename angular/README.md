# Techno Fiber Angular migration

This Angular application lives alongside the current Next.js application in the migration branch.

## Development

From this directory, run `npm ci` and `npm start`. Run `npm run build` to generate the static website under `dist/techno-fiber/browser`. The build creates HTML for the home page, the catalog, every category and every product, and an independent 404 page.

## Structure

- `config` owns site identity and contact links.
- `core` owns app-wide services such as page metadata.
- `shell` provides the public navigation and footer.
- `features` owns lazy routes, page components and feature data.
- `shared` contains the locale service, site styles and the shared error page.

Arabic is delivered in the prerendered HTML. The language switch updates the content, metadata and direction in the browser and reuses the existing locale preference cookie. Direct product URLs retain their current paths.

## Netlify staging

Use a separate staging project for this migration branch. Select `angular` as the project base directory and explicitly use `angular/netlify.toml` for the build configuration. Verify that the resolved publish directory is `angular/dist/techno-fiber/browser` and that no Next.js plugin is configured for staging. This staging config adds an X-Robots-Tag: noindex header to every page. Use a production configuration without the staging header at cutover.

Before production, verify the current host and production branch. Check direct product URLs, unknown URLs returning 404, the language switch, contact links, and mobile layout on the preview. Record the currently published deploy so it can be restored. The root Netlify configuration remains available for the existing Next.js site.
