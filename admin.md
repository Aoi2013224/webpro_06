# 管理者向け仕様書

## 対象システム

このリポジトリには、初代スマブラ、筋トレ、長野県の市の3つのWebシステムがあります。3システムは`report.js`で起動します。

## 動作環境

- Node.js
- npm
- Webブラウザ

## 起動

1. ターミナルで`webpro_06`ディレクトリに移動します。
2. 初回、または必要なモジュールがない場合は、次を実行します。

```sh
npm install
```

3. 次のコマンドで起動します。

```sh
node report.js
```

4. ブラウザで`http://localhost:8080/`を開きます。初代スマブラの一覧が開きます。

筋トレは`http://localhost:8080/training`、長野県の市は`http://localhost:8080/nagano-cities`です。`package.json`の`npm start`は現在`app4.js`を起動する設定です。今回の3システムには`node report.js`を使ってください。

## 終了とデータ

サーバを起動したターミナルでControl + Cを押して終了します。データは`report.js`内の配列で管理され、データベースやファイルには保存されません。サーバ再起動で初期状態に戻ります。

## ファイルの役割

- `report.js`：サーバ設定、初期データ、URLごとの処理
- `views/`：EJS画面
- `public/report.css`：CSSファイル。現行EJSでは読み込み指定がありません。
- `app5.js`：既存の授業用プログラム。保持し、今回の3システムでは使用しません。

## 困ったとき

### `Cannot find module`と表示される

`webpro_06`ディレクトリにいることを確認し、`npm install`を実行してから`node report.js`を実行します。

### `EADDRINUSE`またはポート8080が使用中と表示される

ポート8080を使っている別のサーバを終了してから、再度`node report.js`を実行します。`report.js`と`app5.js`を同時に起動すると同じポートを使うため、どちらかを終了してください。

## 長野県の人口データ

画面では人口基準日を2026年11月1日と表示し、出典として[長野県「市町村別人口・世帯数」](https://www.pref.nagano.lg.jp/tokei/tyousa/documents/jinkou0811.pdf)を案内します。人口値と出典資料の基準日の一致は、提出前に確認してください。
