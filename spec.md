# 開発者向け仕様書（共通設計）

## 対象と実行環境

このプロジェクトは、初代スマブラ、筋トレ、長野県の市を扱う3つのWebシステムで構成する。サーバ側の処理と初期データは `report.js` にまとめて記述し、Node.jsとExpressでポート8080を使って起動する。画面は `views/` 内のEJSテンプレート（計9ファイル）で生成し、`report.js` の配列データを渡して表示する。

```sh
node report.js
```

起動するとターミナルに `Report app listening on port 8080` と表示される。`GET /` にアクセスした場合は `/smash` へリダイレクトする。`app5.js` は既存の授業用プログラムとして保持しており、本3システムでは使用しない。また、`package.json` の `npm start` は `app4.js` を起動する設定のままのため、起動時は必ず `node report.js` を使用する。

各システムのデータ構造、ページ遷移図、ページ構造およびリソースごとの詳細仕様は、以下の個別仕様書に記載する。

- 初代スマブラシステム（`/smash`）：[smash_dev_spec.md](smash_dev_spec.md)
- 筋トレシステム（`/training`）：[training_dev_spec.md](training_dev_spec.md)
- 長野県の市システム（`/nagano-cities`）：[nagano_dev_spec.md](nagano_dev_spec.md)

## 共通のデータ管理

- 3システムともデータベースや外部ファイルを使わず、`report.js` 内の配列でデータを管理する。
  - 初代スマブラ：`smash`（初期12件）
  - 筋トレ：`training`（初期4件）
  - 長野県の市：`cities`（初期19件。人口基準日 `populationDate` と出典URL `populationSource` も定数で定義）
- 各配列内の `id` は共通関数 `findNextId(array)` によりサーバ側で自動採番する（現在の最大IDに1を加えた値）。フォームからはIDを入力させない。
- IDによるデータ検索は共通関数 `findIndexById(array, id)` で行う（該当する添字を返し、存在しない場合は `-1` を返す）。
- 追加・編集・削除したデータはサーバ再起動時に初期データへ戻る。
- URL内のIDは `req.params.id`、POSTフォームの送信値は `express.urlencoded({ extended: true })` を通じて `req.body` から取得する。

## 共通のURL設計と画面処理

3システムとも統一したリソース名構造とページ遷移を採用する（以下、`:resource` は `smash`、`training`、`nagano-cities` のいずれか）。

| HTTPメソッド | リソース名（URL） | 処理内容 | 正常終了後の表示 |
|---|---|---|---|
| GET | `/:resource` | データ一覧の表示 | 一覧画面 |
| GET | `/:resource/create` | 新規追加フォームの表示 | 追加フォーム画面 |
| POST | `/:resource` | データの新規登録 | `/:resource` へredirect |
| GET | `/:resource/:id` | 指定IDのデータ詳細を表示 | 詳細画面 |
| GET | `/:resource/edit/:id` | 指定IDの編集フォームを表示 | 編集フォーム画面 |
| POST | `/:resource/update/:id` | 指定IDのデータを更新 | `/:resource/:id` へredirect |
| POST | `/:resource/delete/:id` | 指定IDのデータを削除 | `/:resource` へredirect |

- 各システムは「一覧」「詳細」「フォーム（追加・編集兼用）」の3枚のEJSテンプレートで構成し、フォーム画面は `mode`（`"create"` / `"edit"`）で表示と送信先を切り替える。
- 全画面の上部に3システム間を移動できる共通ナビゲーション（`スマブラ | 筋トレ | 長野県の市`）を配置する。
- 一覧データが空の場合は「登録データはありません。」と表示する。
- 入力エラー時はデータを保存・更新せず、エラーメッセージと入力値（`req.body`。更新時は `req.body.id = req.params.id` を付与）を保持したままフォーム画面を再表示する。
- 存在しないIDが指定された場合はステータス404で各システム固有のエラーメッセージを返す。また、未定義のURLへアクセスされた場合は共通の404ミドルウェアによりステータス404で「ページが見つかりません。」を返す。

## 設計上の注意点と授業要件への適合

- **ルート登録順序**：第10回資料の注意に従い、`GET /:resource/create` のような固定URLを `GET /:resource/:id` より前に登録している。`/create` が動的パラメータ `:id` として解釈されるのを防ぐためである。
- **HTTPメソッドの選定**：第12回資料ではクライアントサイドJavaScript（`fetch`）と組み合わせた REST API の例として GET / POST / PUT / DELETE が紹介されているが、本システムは第10回資料の構成に沿ったサーバサイド描画（EJS）とHTMLフォームによる画面遷移型で実装しているため、HTMLフォームで標準対応しているGETとPOSTを使用する。また、第10回資料の削除例はGETであるが、データ変更を伴う操作のためURLを開くだけで削除が実行されないようPOSTに変更し、追加・更新と同じフォーム送信方式に統一している。
- **使用技術の範囲**：授業で学習したNode.js、Express、EJS、HTML、標準JavaScriptのみで構成し、Reactなどのフレームワークやデータベースは使用しない。`report.js` の先頭には指定どおり `"use strict";` を記述している。
- **既知の制限事項**：HTML側の各入力欄には `required` や `min` 属性を設定しているが、サーバ側では文字列前後の空白除去を行っていないため、空白文字のみの入力は未入力エラーにならない。
