# TiDB Self-Managed page translations

One view (`../_views/SelfManagedView.tsx`), published per locale:

| Locale  | Public URL                                      | Route in this app               | Copy      |
| ------- | ----------------------------------------------- | ------------------------------- | --------- |
| English | `https://www.pingcap.com/tidb/self-managed/`    | `src/app/tidb/self-managed/`    | `en.json` |
| Korean  | `https://www.pingcap.com/ko/tidb/self-managed/` | `src/app/ko/tidb/self-managed/` | `ko.json` |

## Editing

Change values, not keys: `ko.json` must keep `en.json`'s keys, or `pnpm type-check`
fails. When English copy changes, update the Korean text too. Terms follow the
Korean pricing page (`src/app/pricing/_i18n/README.md`): product and plan names stay
in English, Contact Sales is 영업팀 문의, Preview is 프리뷰.

Links are set in the view. On the Korean page `navHref` points www.pingcap.com links
at their `/ko/` copies. In FAQ answers, `<link>…</link>` marks the linked words; keep the
tags when editing.

The HubSpot form's own fields are set up in HubSpot, not here.

## Going live: nginx

Both URLs are served by WordPress until nginx forwards them. Merge the page first,
then change nginx; in the other order the URL is a 404 until the merge deploys.

`/ko/tidb/self-managed/` must be forwarded **without** the usual `/ko` rewrite
(`rewrite ^/ko/(.*)$ /$1 break;`), in a block placed **before** any regex location
that also matches it, as was done for `/ko/pricing/`. With the rewrite, Korean
visitors get the English page.

Check with `curl -A "Mozilla/5.0"`: the page should have `<main lang="ko"` and
canonical `https://www.pingcap.com/ko/tidb/self-managed/`.
