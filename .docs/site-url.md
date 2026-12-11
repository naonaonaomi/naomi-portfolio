# 公開先 URL の設定

URL を決めている場所: `lib/constants/site.ts`

## このサイトの URL（`siteUrl`）

次のどちらかに当てはまるときだけ行う。

- Vercel 以外に公開する。
- Vercel で、自動で選ばれるドメインとは別のドメインを正規の URL にしたい。

1. 環境変数 `NEXT_PUBLIC_SITE_URL` に公開先の URL を設定する。例: `https://example.com`
2. ビルドし直す。
3. 本番の HTML で `<link rel="canonical">` と `og:image` が本番ドメインで始まることを確かめる。
4. `/sitemap.xml` と `/robots.txt` の URL も本番ドメインであることを確かめる。

## ECLIPSE のサイトの URL（`eclipseUrl`）

- 既定値は `https://eclipse-three-olive.vercel.app`（`lib/constants/site.ts:10`）。
- 作品カードのリンク先は、この URL に言語を付けたものになる（`app/[lang]/page.tsx:35`）。例: `/ja`、`/en-US`

別の URL にしたいときだけ行う。

1. 環境変数 `NEXT_PUBLIC_ECLIPSE_URL` に URL を設定する。例: `http://localhost:3000`
2. ビルドし直す。
3. TOP ページの作品カードのリンク先が、設定した URL で始まることを確かめる。

## 開発時のポート

- このサイト: `http://localhost:3001`（`package.json` の `dev`）
- ECLIPSE: `http://localhost:3000`
