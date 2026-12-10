# 日本語IMEまとめリスト

全プラットフォームの日本語IMEと変換エンジンのまとめページ。

公開ページ: https://raruasu.github.io/ja-ime-list/

## 構成
- `index.html` — ページ本体（絞り込みUI）
- `data.js` — 掲載データ
- `build.mjs` — `node build.mjs` で noscript 用静的一覧と JSON-LD を `data.js` から生成する（データ更新時に再実行）
- `ogp.svg` — OGP用画像

## 掲載・修正の申請
`data.js` に1件追加・修正してPull Requestを送ってください。
項目は既存のエントリに合わせてください（name / type / platforms / license / price / engine / status / ai / live / url / developer / note）。任意で `licenseDetail`（SPDX名）/ `licenseUrl`（ライセンス本文へのリンク）/ `readmeUrl`（READMEへのリンク）を付けられます。
情報源（公式サイト・リポジトリ・レビュー記事など）が分かる形だと助かります。

## 方針
- こちらでキュレーションしつつ、申請（PR）も受け付ける
- 変換エンジン単体も掲載する

## ライセンス

MIT License（LICENSE参照）。掲載している各IME・製品の名称は各権利者の商標です。

## 掲載基準・定義

- 日本語入力に対応していれば、グローバル製品（Gboard、SwiftKey等）も掲載可。
- IME本体と変換エンジンは分けて掲載する（同じ製品が複数行になることがある）。
- `ai` は「変換・予測にAI／ニューラルモデルを使う」こと。文章作成アシスタントのみの場合は備考にその旨を書く。
- `status` は active=開発中 / beta=ベータ / maintenance=保守（小さな更新が続く） / abandoned=終了。
- 辞書・ベンチマークは形態素解析用も含む。音声入力も入力手段として含む。
- 情報の鮮度のため、確認したら `checked: "YYYY-MM"` を付ける。
