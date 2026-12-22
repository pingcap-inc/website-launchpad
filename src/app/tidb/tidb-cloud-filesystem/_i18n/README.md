# TiDB Cloud Filesystem page translations

One view (`../_views/FilesystemView.tsx`), published per locale:

| Locale  | Public URL                                               | Route in this app                        | Copy      |
| ------- | -------------------------------------------------------- | ---------------------------------------- | --------- |
| English | `https://www.pingcap.com/tidb/tidb-cloud-filesystem/`    | `src/app/tidb/tidb-cloud-filesystem/`    | `en.json` |
| Korean  | `https://www.pingcap.com/ko/tidb/tidb-cloud-filesystem/` | `src/app/ko/tidb/tidb-cloud-filesystem/` | `ko.json` |

## Editing

Change values, not keys: `ko.json` must keep `en.json`'s keys, or `pnpm type-check`
fails. When English copy changes, update the Korean text too. Terms follow the
Korean pricing page (`src/app/pricing/_i18n/README.md`). Product names, commands,
file names and the Git layer names (clean tree, dirty overlay, object pack) stay in
English.

Some text has inline tags, such as `<code>…</code>` or `<regions>…</regions>`. Each
name is a link or style set in the view (`richTags`). Keep the tags; move them with
the words they mark.

The pricing details page has no Korean version yet, so its `/ko/` URL shows English.

## Going live: nginx

nginx already forwards `/ko/tidb/tidb-cloud-filesystem/` to this app, but strips
`/ko` first (`rewrite ^/ko/(.*)$ /$1 break;`), so Korean visitors get the English
page. Merge the Korean page first, then forward this URL **without** the rewrite, in
a block placed **before** the one that strips it, as was done for `/ko/pricing/`. In
the other order the URL is a 404 until the merge deploys.

Check with `curl -A "Mozilla/5.0"`: the page should have `<main lang="ko"` and
canonical `https://www.pingcap.com/ko/tidb/tidb-cloud-filesystem/`.
