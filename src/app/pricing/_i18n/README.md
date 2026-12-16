# Pricing page translations

The Pricing page is built once (`../_views/PricingView.tsx`) and published per locale:

| Locale  | Public URL                            | Route in this app     | Copy      |
| ------- | ------------------------------------- | --------------------- | --------- |
| English | `https://www.pingcap.com/pricing/`    | `src/app/pricing/`    | `en.json` |
| Korean  | `https://www.pingcap.com/ko/pricing/` | `src/app/ko/pricing/` | `ko.json` |

## Status: Korean copy not yet supplied

`ko.json` is currently a copy of `en.json`, and `KO_PRICING_LIVE` in `index.ts` is
`false`. While it is false, `/ko/pricing/` renders with `noindex` and neither page
lists the other in hreflang.

## Adding the Korean text

1. Replace the values in `ko.json` with the reviewed Korean text. **Change values,
   not keys**: the file must keep `en.json`'s keys and list lengths, or
   `pnpm type-check` fails.
2. Keep prices, units and product/plan names exactly as Product publishes them
   (for example `$0`, `/month`, `TiDB Cloud`, `Starter`), unless Product supplies a
   Korean form.
3. Set `KO_PRICING_LIVE = true` in `index.ts` in the same PR.

Links are not in the JSON. On the Korean page, every `https://www.pingcap.com/...`
link is pointed at its `/ko/...` copy (the WordPress TranslatePress pages);
docs and tidbcloud.com links are unchanged.

The header and footer stay English, as they mirror the WordPress menus; only their
language selectors show 한국어.

## Going live: nginx

Today the WordPress nginx host forwards `/ko/pricing/` to this app with the `/ko`
prefix stripped (`rewrite ^/ko/(.*)$ /$1 break;`), so Korean visitors get the
English page. To serve the Korean route, `/ko/pricing/` must be forwarded **without**
that rewrite, in a block placed **before** the generic `/ko/` regex (nginx uses the
first matching regex location).

Order matters: merge the PR that makes `/ko/pricing/` exist (with the Korean copy)
**first**, then change nginx. Changed in the other order, `/ko/pricing/` returns a
404 until the merge deploys.

After the nginx change, verify with `curl -A "Mozilla/5.0"`: the page should have
`<main lang="ko"` and `canonical` `https://www.pingcap.com/ko/pricing/`.
