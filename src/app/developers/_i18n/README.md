# Developer Hub translations

The Developer Hub (`/developers/*`) is published in English and Japanese.

| Locale   | Public URL                            | Route in this app        |
| -------- | ------------------------------------- | ------------------------ |
| English  | `https://www.pingcap.com/developers/` | `src/app/developers/`    |
| Japanese | `https://pingcap.co.jp/developers/`   | `src/app/ja/developers/` |

The pingcap.co.jp nginx forwards `/developers/*` to this app's `/ja/developers/*`
(and `/launchpad/_next/*` for the page assets). Until that rule is live,
pingcap.co.jp/developers/ still shows the old WordPress page; the new Japanese
pages can be reviewed on a Vercel preview at `/ja/developers/`.

## Where the Japanese text comes from

The six pages use the Japan team's translation. Still an AI draft, because their
documents did not cover them: the subnav and breadcrumbs, image descriptions, and the
page titles and meta descriptions of `build-ai-apps`, `migration-center` and `learn`.

The Japan team supplies translations as documents, and a developer copies them into
`messages/ja/` (rules below) and opens a pull request. Write Japanese and Latin text
without a space between them (`TiDBで`), as pingcap.co.jp does.
Check the pages on the PR's Vercel preview at
`/ja/developers/`; merging to `main` puts the text live.

The header and footer (`messages/ja/chrome.json`) are not part of that document.
They mirror pingcap.co.jp's own header and footer, and change when that site's
menu does.

## Editing the JSON

All visible text and links live in JSON, one file per page per language:

```
messages/en/<page>.json   English (www.pingcap.com)
messages/ja/<page>.json   Japanese (pingcap.co.jp)
messages/*/common.json    Subnav, breadcrumbs, shared card labels
messages/ja/chrome.json   pingcap.co.jp header and footer (developers only)
```

`<page>` is `hub` for `/developers/`, otherwise the path segment
(`get-started`, `build-data-apps`, `build-ai-apps`, `migration-center`, `learn`).

Rules that keep a page rendering correctly:

- **Change values, not keys.** The Japanese file must have the same keys as the
  English one; a missing or renamed key fails `pnpm type-check` and the build.
- **Keep list order and length.** Icons, colors and images are matched to list
  items by position, so adding, removing or reordering items needs a code change.
- **Links to other Developer Hub pages** are written as `/developers/<page>/` in
  both languages. The Japanese pages turn them into relative links automatically.
  Any other link in a Japanese file must be absolute (`https://...`), since a
  site-relative path would resolve against pingcap.co.jp.
- **`meta`** holds the `<title>` and meta description. Keep English titles
  50–60 characters and descriptions 120–160.
- **English headings use Title Case.** `title` and `headline` values in
  `messages/en/` are checked by `pnpm title-case:all` and the pre-commit hook.
  Japanese files are not checked.
- `\n` inside a heading renders as a space. Japanese has no spaces between words,
  so mark a place where a heading may wrap with `\u200b` instead (see `howTo.title`
  in `ja/hub.json`).

## Adding a language or page

A new page needs `messages/en/<page>.json`, `messages/ja/<page>.json`, a view in
`../_views/`, and thin routes in both `src/app/developers/<page>/` and
`src/app/ja/developers/<page>/`. See `HubView.tsx` for the pattern.
