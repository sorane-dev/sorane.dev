# Sorane

Source for [sorane.dev](https://sorane.dev), the website for the Sorane open-source project. The site is built with [soraneSites](https://github.com/sorane-dev/sites).

## Build and publish

Use Node.js 23.6 or later. Install the locked CLI version to validate and build locally.

```sh
npm ci
npm run validate
npm run build
```

Set `SORANE_SITES_DIR` to a soraneSites checkout with its dependencies installed to build from that checkout or run `npm run watch` or `npm run deploy`. The deploy command runs the Sites publication coordinator, which checks that the published contact form matches the active intake policy.

## Update the project FAQ

Edit the relevant `content/faq-*.md` page. Keep existing question anchors and give new questions a stable anchor using `## Question {#stable-id}`. Update the page's `updated` date. Review submissions privately and remove identifying details before using them in the FAQ.

Check the question links, search, and the CSV, JSON, and OKFC downloads after publishing.
