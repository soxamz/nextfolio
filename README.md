# soxamz portfolio

[Sohom Mondal’s portfolio](https://soxamz.me) is built with Next.js, TypeScript, Tailwind CSS, and Motion. The source is available as a starting point for your own portfolio, with featured projects, a GitHub repository list, an MDX blog, and an optional freelance inquiry page.

## Getting started

On GitHub, choose **Use this template → Create a new repository** and clone your copy. You can also fork or download the source.

Use Node.js 22 or newer and pnpm 12.15.0. If you need pnpm, install it with `npm install --global pnpm@12.15.0`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The portfolio runs locally without API keys or a database.

## Make it yours

1. Edit [`app/lib/config.ts`](app/lib/config.ts) with your name, bio, social links, contact email, hero copy, experience, and featured projects. Edit the open-source and tech stack sections in [`app/page.tsx`](app/page.tsx). Set `SITE_URL` in your environment or edit the fallback in the config. Use an absolute URL such as `https://your-domain.example`.
2. Set `hero.image` to your profile image and add an `image` to any featured project you want to illustrate. For local images, add them to [`public/`](public/) and use paths like `/profile.webp`. For remote images, allow their URL patterns in [`next.config.ts`](next.config.ts). Replace the social preview and favicon in `public/`, and update their paths in the site config and [root layout](app/layout.tsx) as needed. Adjust colors in [`app/globals.css`](app/globals.css).
3. Replace the posts in [`content/`](content/) with your own `.mdx` files. Start with `title`, `publishedAt` (YYYY-MM-DD), `summary`, and `tags` in the frontmatter. Each filename becomes the post URL. The sitemap and RSS, Atom, and JSON feeds update from this directory. Add only trusted MDX files since MDX can contain executable JSX.
4. Set `PORTFOLIO_GITHUB_USERNAME` to your public GitHub handle or edit its fallback in the config. Leave the environment variable blank to hide the imported repositories.
5. Customize the optional [freelance page](app/freelance/page.tsx) and [form](app/freelance/freelance-application-form.tsx), or set `features.freelance` to `false`. The form opens a draft in the visitor’s email app using the configured `mailto:` address. Set an unused social link or email address to an empty string to hide its links.

Copy [`.env.example`](.env.example) to `.env.local` if you want local environment overrides. Restart the development server after editing it.

## Deploy

Import your repository into Vercel as a Next.js project, or deploy on a host that supports a Next.js Node.js server. Set `SITE_URL` to your production origin before building so metadata, feeds, and the sitemap point to your domain.

The live portfolio uses Vercel Web Analytics and Speed Insights. For your own site, enable them in your Vercel dashboard or turn off the corresponding flags in [the site config](app/lib/config.ts).

```sh
pnpm typecheck
pnpm build
pnpm start
```

## Contributing

Open an issue for a bug or an improvement. Include the affected route and reproduction steps for bugs. For a pull request, describe the change and run `pnpm typecheck` and `pnpm build` locally.

## License and credits

The portfolio source code is available under the [MIT License](LICENSE). Replace Sohom Mondal’s personal copy, articles, photos, and project artwork with your own when creating a portfolio. Those materials and third-party brand marks are outside the code license.

- This site builds on [Nextfolio](https://github.com/web3-antivirus/Nextfolio), with components from [shadcn/ui](https://github.com/shadcn-ui/ui).
- The bundled cursor, slot, and context helpers come from an [MIT-licensed Animate UI revision](https://github.com/imskyleen/animate-ui/tree/38b917762e3b6059c06a7af703071ba11a89091e).
- [Inter](app/fonts/inter-OFL.txt) and [Space Grotesk](app/fonts/space-grotesk-OFL.txt) are bundled under the SIL Open Font License 1.1.
