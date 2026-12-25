# 開発者向け仕様書：長野県の市システム

## 1. 概要

長野県内の市について、市名、読み、人口、代表的な名所を一覧表示・詳細表示・新規追加・編集・削除するWebシステムである。サーバ側の処理と初期データは `report.js` に記述し、画面はEJSテンプレートで生成する。

データはサーバ内の配列で管理し、データベースや外部ファイルへは保存しないため、サーバ再起動時に初期データへ戻る。本システムは授業で学習したNode.js、Express、EJS、HTML、標準JavaScriptのみで構成し、`report.js` の先頭には `"use strict";` を記述している。

## 2. HTTPメソッドとリソース名一覧

| HTTPメソッド | リソース名（URL） | 処理内容 | 正常終了後の表示 |
|---|---|---|---|
| GET | `/nagano-cities` | 市の一覧の取得・表示 | 一覧画面 |
| GET | `/nagano-cities/create` | 新規追加フォームの表示 | 追加フォーム画面 |
| POST | `/nagano-cities` | 市の情報を新規登録 | `/nagano-cities` へredirect |
| GET | `/nagano-cities/:id` | 指定IDの市の詳細を表示 | 詳細画面 |
| GET | `/nagano-cities/edit/:id` | 指定IDの編集フォームを表示 | 編集フォーム画面 |
| POST | `/nagano-cities/update/:id` | 指定IDの市の情報を更新 | `/nagano-cities/:id` へredirect |
| POST | `/nagano-cities/delete/:id` | 指定IDの市の情報を削除 | `/nagano-cities` へredirect |

## 3. データ構造

データを保持する配列名は `cities` である。初期データとして長野県内の19市（長野市、松本市、上田市、小諸市、佐久市、東御市、岡谷市、諏訪市、茅野市、伊那市、駒ヶ根市、飯田市、塩尻市、安曇野市、大町市、須坂市、千曲市、中野市、飯山市）を登録している。

| 項目名 | 型 | 内容・制約 |
|---|---|---|
| `id` | 数値 | 市ID。サーバ側で自動採番（フォームからは入力しない） |
| `name` | 文字列 | 市名（必須） |
| `reading` | 文字列 | 市名の読み・ひらがな（必須） |
| `population` | 数値 | 人口（人）。0以上の整数（必須） |
| `landmark` | 文字列 | 代表的な名所（必須）。複数ある場合は読点「、」で区切る |

人口の基準日（`populationDate`: `"2026年11月1日"`）および出典URL（`populationSource`）は `report.js` 内で定数として定義し、一覧・詳細・フォームの各画面へ渡して表示している。IDの採番には `findNextId(cities)`、IDによる検索には `findIndexById(cities, id)` を使用する。

## 4. ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧画面: GET /nagano-cities
    一覧画面 --> 詳細画面: 詳細を見る (GET /nagano-cities/:id)
    詳細画面 --> 一覧画面: 一覧へ戻る
    一覧画面 --> 追加画面: 市を追加 (GET /nagano-cities/create)
    追加画面 --> 一覧画面: 追加する (POST /nagano-cities 成功)
    追加画面 --> 追加画面: 入力エラー時 (再表示)
    追加画面 --> 一覧画面: キャンセル
    詳細画面 --> 編集画面: 編集 (GET /nagano-cities/edit/:id)
    編集画面 --> 詳細画面: 更新する (POST /nagano-cities/update/:id 成功)
    編集画面 --> 編集画面: 入力エラー時 (再表示)
    編集画面 --> 一覧画面: キャンセル
    詳細画面 --> 一覧画面: 削除 (POST /nagano-cities/delete/:id 成功)
```

各画面の上部には3システム共通のナビゲーション（`スマブラ | 筋トレ | 長野県の市`）を配置している。削除は詳細画面内のフォームから実行し、確認画面は挟まない。

## 5. ページ構造

| 画面・ファイル | 役割・主な表示要素 |
|---|---|
| `report.js` | サーバ設定、`cities` 配列、人口基準日・出典URL、ルーティングおよび入力確認処理 |
| `views/nagano_cities.ejs` | 共通メニュー、人口の基準日と出典リンク、「市を追加」リンク、市名・読み・人口の一覧表、各行の「詳細を見る」リンク |
| `views/nagano_city_detail.ejs` | 共通メニュー、人口の基準日と出典リンク、名所を含む全4項目の詳細表、「編集」リンク、「削除」フォームボタン、「一覧へ戻る」リンク |
| `views/nagano_city_form.ejs` | 共通メニュー、人口の基準日と出典リンク、エラーメッセージ表示欄、4項目の入力フォーム、送信ボタン、「キャンセル」リンク（`mode` により追加・編集を切り替え） |

## 6. リソース名ごとの機能の詳細

- **`GET /nagano-cities`**
  - `cities` 配列、`populationDate`、`populationSource` を `views/nagano_cities.ejs` に渡し、市名・読み・人口を一覧表示する。配列が空の場合は「登録データはありません。」と表示する。
- **`GET /nagano-cities/create`**
  - `views/nagano_city_form.ejs` を `mode: "create"` で描画し、新規追加画面を表示する。画面上で人口の基準日・出典、および名所が複数ある場合は「、」で区切る旨を案内する。
- **`POST /nagano-cities`**
  - `req.body` から各項目を取得し、`population` を `Number()` で数値変換する。市名・読み・名所・人口のいずれかが空文字、または人口が0未満もしくは整数でない（`% 1 != 0`）場合は保存せず、エラーメッセージ「市名、読み、名所と0以上の整数の人口を入力してください。」と入力値を保持してフォームを再表示する。正常時は `findNextId(cities)` でIDを採番し、`cities` 配列へ追加後に `/nagano-cities` へリダイレクトする。
- **`GET /nagano-cities/:id`**
  - `req.params.id` を `findIndexById(cities, id)` で検索し、`views/nagano_city_detail.ejs` に該当データを渡して名所を含む全項目を表示する。見つからない場合はステータス404で「市の情報が見つかりません。」を返す。
- **`GET /nagano-cities/edit/:id`**
  - 対象IDを検索し、見つからない場合は404を返す。見つかった場合は `views/nagano_city_form.ejs` に `mode: "edit"` と該当データを渡し、編集画面を描画する。
- **`POST /nagano-cities/update/:id`**
  - 対象IDが見つからない場合は404を返す。`POST /nagano-cities` と同一条件で入力検証を行い、不正な場合は `req.body.id = req.params.id` を設定してエラーメッセージと入力値を保持したまま編集画面を再表示する。正常時は対象要素を上書きし、`/nagano-cities/:id` へリダイレクトする。
- **`POST /nagano-cities/delete/:id`**
  - 対象IDが見つからない場合は404を返す。見つかった場合は `cities.splice(index, 1)` で削除し、`/nagano-cities` へリダイレクトする。
- **未定義URLへのアクセス（共通404処理）**
  - 上記いずれのルートにも一致しないURLへアクセスされた場合は、共通ミドルウェアによりステータス404で「ページが見つかりません。」を返す。

HTML側のフォームでは全項目に `required`、人口に `min="0"` を設定している。サーバ側では市名・読み・名所の前後の空白除去や、入力された市名が実在する長野県内の市かどうかの判定は行っていない。

## 7. 設計上の注意点

- `/nagano-cities/create` のような固定URLが `/nagano-cities/:id` として解釈されるのを防ぐため、`GET /nagano-cities/create` を `GET /nagano-cities/:id` より前にルート登録している。
- 削除処理はGETではなくPOSTで受け付けている。データ変更を伴う処理のため、URLを開くだけで削除が実行されることを防ぎ、追加・更新と同じフォーム送信の方式に統一するためである。

## 8. 参考資料

- [長野県「令和8年11月1日現在の市町村別人口と世帯数」](https://www.pref.nagano.lg.jp/tokei/tyousa/documents/jinkou0811.pdf)
- [長野県「市町村一覧」](https://www.pref.nagano.lg.jp/shichoson/kensei/shichoson/gappei/gappei/mejiiko/ichiran/index.html)
