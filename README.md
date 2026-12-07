# Sorane 製品サイト

soraneDocs、soraneSend、soraneSitesの紹介と製品FAQを公開します。ビルドと受付の切り替えに [sorane-dev/sites](https://github.com/sorane-dev/sites) のソースを使用します。

## ビルドと公開

Node.js 23.6以降と、依存関係を `npm ci` でインストールした Sites のソースチェックアウトが必要です。問い合わせフォーム、OKFCの分野別パック、`deploy-pages.ts --site-dir` を含む版を使います。

```sh
export SORANE_SITES_DIR=/path/to/sites
npm run validate
npm run build
npm run deploy
```

`npm run deploy` は、公開されたフォームと受付ポリシーを照合する Sites の公開コーディネーターを起動します。

## 問い合わせからFAQを更新する

1. [受信箱](https://admin.sorane.dev/sites/sorane/inquiries)で内容を確認し、メールアプリから返信して対応状況を更新します。
2. 他の利用者にも役立つ内容を、製品別の `content/faq-docs.md`、`content/faq-send.md`、`content/faq-sites.md` のいずれかに反映します。個人を特定できる情報や受付番号を原稿に含めず、対象バージョンと根拠を確認します。
3. 既存の質問を修正する際はアンカーを保ちます。追加には `## 質問文 {#stable-id}` を使い、製品FAQの `updated` を更新します。担当者が差分を確認してから公開します。
4. 公開後に質問のURL、キーワード検索、CSV・JSON・OKFCを確認します。HTML、検索、配布データは同じビルドから生成されます。
