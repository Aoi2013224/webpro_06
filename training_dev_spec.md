# 開発者向け仕様書：筋トレシステム

## 1. 概要

筋トレ種目について、種目名、鍛える部位、回数、セット数を一覧表示・詳細表示・新規追加・編集・削除するWebシステムである。サーバ側の処理と初期データは `report.js` に記述し、画面はEJSテンプレートで生成する。

データはサーバ内の配列で管理し、データベースや外部ファイルへは保存しないため、サーバ再起動時に初期データへ戻る。本システムは授業で学習したNode.js、Express、EJS、HTML、標準JavaScriptのみで構成し、`report.js` の先頭には `"use strict";` を記述している。

## 2. HTTPメソッドとリソース名一覧

| HTTPメソッド | リソース名（URL） | 処理内容 | 正常終了後の表示 |
|---|---|---|---|
| GET | `/training` | 種目一覧の取得・表示 | 一覧画面 |
| GET | `/training/create` | 新規追加フォームの表示 | 追加フォーム画面 |
| POST | `/training` | 種目の新規登録 | `/training` へredirect |
| GET | `/training/:id` | 指定IDの種目詳細を表示 | 詳細画面 |
| GET | `/training/edit/:id` | 指定IDの編集フォームを表示 | 編集フォーム画面 |
| POST | `/training/update/:id` | 指定IDの種目情報を更新 | `/training/:id` へredirect |
| POST | `/training/delete/:id` | 指定IDの種目を削除 | `/training` へredirect |

## 3. データ構造

データを保持する配列名は `training` である。初期データとして4種目（スクワット：足、ベンチプレス：胸、デッドリフト：背中、ダンベルカール：腕、いずれも10回・3セット）を登録している。

| 項目名 | 型 | 内容・制約 |
|---|---|---|
| `id` | 数値 | 種目ID。サーバ側で自動採番（フォームからは入力しない） |
| `name` | 文字列 | 種目名（必須） |
| `bodyPart` | 文字列 | 鍛える部位（必須） |
| `reps` | 数値 | 回数。1以上の整数（必須） |
| `sets` | 数値 | セット数。1以上の整数（必須） |

IDの採番には `findNextId(training)`、IDによる検索には `findIndexById(training, id)` を使用する。

## 4. ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧画面: GET /training
    一覧画面 --> 詳細画面: 詳細を見る (GET /training/:id)
    詳細画面 --> 一覧画面: 一覧へ戻る
    一覧画面 --> 追加画面: 種目を追加 (GET /training/create)
    追加画面 --> 一覧画面: 追加する (POST /training 成功)
    追加画面 --> 追加画面: 入力エラー時 (再表示)
    追加画面 --> 一覧画面: キャンセル
    詳細画面 --> 編集画面: 編集 (GET /training/edit/:id)
    編集画面 --> 詳細画面: 更新する (POST /training/update/:id 成功)
    編集画面 --> 編集画面: 入力エラー時 (再表示)
    編集画面 --> 一覧画面: キャンセル
    詳細画面 --> 一覧画面: 削除 (POST /training/delete/:id 成功)
```

各画面の上部には3システム共通のナビゲーション（`スマブラ | 筋トレ | 長野県の市`）を配置している。削除は詳細画面内のフォームから実行し、確認画面は挟まない。

## 5. ページ構造

| 画面・ファイル | 役割・主な表示要素 |
|---|---|
| `report.js` | サーバ設定、`training` 配列、初期データ、ルーティングおよび入力確認処理 |
| `views/training.ejs` | 共通メニュー、「種目を追加」リンク、種目名・部位・回数・セット数の一覧表、各行の「詳細を見る」リンク |
| `views/training_detail.ejs` | 共通メニュー、全4項目の詳細表、「編集」リンク、「削除」フォームボタン、「一覧へ戻る」リンク |
| `views/training_form.ejs` | 共通メニュー、エラーメッセージ表示欄、4項目の入力フォーム、送信ボタン、「キャンセル」リンク（`mode` により追加・編集を切り替え） |

## 6. リソース名ごとの機能の詳細

- **`GET /training`**
  - `training` 配列を `views/training.ejs` に渡し、種目名・部位・回数・セット数を一覧表示する。配列が空の場合は「登録データはありません。」と表示する。
- **`GET /training/create`**
  - `views/training_form.ejs` を `mode: "create"`、`record: {}`、`error: ""` で描画し、新規追加画面を表示する。
- **`POST /training`**
  - `req.body` から各項目を取得し、`reps` と `sets` は `Number()` で数値変換する。種目名または部位が空文字、あるいは回数・セット数が1未満もしくは整数でない（`% 1 != 0`）場合は保存せず、エラーメッセージ「種目名、部位、1以上の整数の回数とセット数を入力してください。」と入力値を保持してフォームを再表示する。正常時は `findNextId(training)` でIDを採番し、`training` 配列へ追加後に `/training` へリダイレクトする。
- **`GET /training/:id`**
  - `req.params.id` を `findIndexById(training, id)` で検索し、`views/training_detail.ejs` に該当データを渡して詳細を表示する。見つからない場合はステータス404で「トレーニングが見つかりません。」を返す。
- **`GET /training/edit/:id`**
  - 対象IDを検索し、見つからない場合は404を返す。見つかった場合は `views/training_form.ejs` に `mode: "edit"` と該当データを渡し、編集画面を描画する。
- **`POST /training/update/:id`**
  - 対象IDが見つからない場合は404を返す。`POST /training` と同一条件で入力検証を行い、不正な場合は `req.body.id = req.params.id` を設定してエラーメッセージと入力値を保持したまま編集画面を再表示する。正常時は対象要素を上書きし、`/training/:id` へリダイレクトする。
- **`POST /training/delete/:id`**
  - 対象IDが見つからない場合は404を返す。見つかった場合は `training.splice(index, 1)` で削除し、`/training` へリダイレクトする。
- **未定義URLへのアクセス（共通404処理）**
  - 上記いずれのルートにも一致しないURLへアクセスされた場合は、共通ミドルウェアによりステータス404で「ページが見つかりません。」を返す。

HTML側のフォームでは種目名・部位に `required`、回数・セット数に `required` および `min="1"` を設定している。サーバ側では種目名・部位の前後の空白除去を行っていない。

## 7. 設計上の注意点

- `/training/create` のような固定URLが `/training/:id` として解釈されるのを防ぐため、`GET /training/create` を `GET /training/:id` より前にルート登録している。
- 削除処理はGETではなくPOSTで受け付けている。データ変更を伴う処理のため、URLを開くだけで削除が実行されることを防ぎ、追加・更新と同じフォーム送信の方式に統一するためである。
