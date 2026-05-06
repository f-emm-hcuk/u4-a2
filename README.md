# Fitness Challenge Scoring

A relatively simple [Nuxt](https://nuxt.com) website to register, record the ranking of, and view participants.

Nuxt is a full-stack Vue framework for creating functional and fast web apps - I prefer it to frameworks like Next (or React with React Router), Svelte or AngularJS due to its simplicity and focus on a good developer experience.

The project uses [Nuxt UI](https://ui.nuxt.com) for most of its functional UI to provide highly accessible (based on [Reka UI](https://reka-ui.com)) and nice-looking components, saving time and passively helping users.

## Omitted Features
It doesn't store data permanently, only in memory, but you can see an example of how I'd use a SQL database in (server/utils/store.ts)[server/utils/store.ts] using Nitro's integration with unstorage.

This site and its API endpoints do not have authentication as it was not mentioned in the brief.
If needed, something like Cloudflare Access could be used to limit access.

Because of the nature of the project (relatively simple, not a lot on pages), I decided against using components.

Additionally, things like managing participants' details after creation would be implemented in a final product to make things easier, currently users can delete and re-create them.

## Setup
This project is intended to be used with [Bun](https://bun.sh/) - you can use Node/NPM if you wish.

```bash
# Install dependencies
bun install

# Start development server
bun run dev
```
You can now access the website at http://localhost:3000 - if you want it to be pre-populated .

## Building
```bash

# Build for production
bun run build

# Locally preview production build
bun run preview
```

Check out the [Nuxt deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
