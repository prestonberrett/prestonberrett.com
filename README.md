# prestonberrett.com

This is the code for my personal website. It has three pages: Home, About and Contact.

Built with [Astro](https://astro.build) 7 and plain scoped CSS (no CSS framework).

## Getting started

Requires Node 22.12+ and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev        # dev server at http://127.0.0.1:4321
pnpm check      # type-check .astro and .ts files (also runs in CI)
pnpm build      # production build to ./dist/
pnpm preview    # preview the production build
```

`pnpm dev` runs in the background. Use `pnpm astro dev stop`, `status` or `logs` to manage it.

### Viewing the dev server from another hostname

The dev server only accepts requests for hostnames it knows about. To open it at another hostname, such as a Tailscale `*.ts.net` address, put that hostname in a local `.env` file. The file is gitignored, so it isn't committed:

```sh
DEV_HOST=yourmachine.your-tailnet.ts.net
```

### Running the dev server in a Docker container

The dev server listens on `127.0.0.1` by default. Inside a Docker container that refuses forwarded connections, because Docker forwards published ports to the container's network interface, not its loopback. Set `DEV_BIND` in `.env` to listen on all interfaces:

```sh
DEV_BIND=0.0.0.0
```

Publish the port to the host's loopback only (for example `127.0.0.1:4321:4321` in Compose), so other machines can't reach it directly. Leave `DEV_BIND` unset when the dev server runs directly on your machine.

## Project structure

```text
src/
├── components/   Nav and Footer
├── layouts/      Page shell, design tokens and shared styles
└── pages/        index, about and contact (file-based routes)
public/           Favicons and other static files
```

## Deployment

Every push to `main` runs CI (`.github/workflows/ci.yml`): type check, build, then deploy `dist/` to the Cloudflare Pages project `prestonberrett` with wrangler. Pull requests run the check and build only.

The deploy step needs two repository secrets:

- `CLOUDFLARE_API_TOKEN`: an API token with the **Account > Cloudflare Pages > Edit** permission.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID.

The first deploy creates the Pages project if it doesn't exist yet.
