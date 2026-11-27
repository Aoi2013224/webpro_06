# Webプログラミング レポート設計書

## システム1：千葉県の市一覧システム
### 1. 対象の概要
千葉県内の各市について、地域区分や人口などの基本情報を管理・閲覧するシステム。

### 2. スキーマ
| 項目名 | 型 | 内容 |
| :--- | :--- | :--- |
| id | 数値 | 市ID |
| name | 文字列 | 市名 |
| reading | 文字列 | 読み方（ひらがな） |
| area | 文字列 | 地域区分（中央地域、葛南地域など） |
| population | 数値 | 人口（人） |

### 3. ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> /chiba_cities
    /chiba_cities --> /chiba_cities/番号: 市名リンク（詳細表示）
    /chiba_cities --> /public/chiba_city_add.html: 新規追加リンク
    /public/chiba_city_add.html --> /chiba_city_add: 登録ボタン送信
    /chiba_city_add --> /chiba_cities: 一覧表示
```

---

## システム2：（2つ目のテーマ名）
### 1. 対象の概要
（ここにシステムの概要を記述）

### 2. スキーマ
| 項目名 | 型 | 内容 |
| :--- | :--- | :--- |
| id | 数値 | 管理ID |
| name | 文字列 | 名称 |
| ... | ... | ... |

### 3. ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> /一覧のURL
    /一覧のURL --> /一覧のURL/番号: 詳細表示
    /一覧のURL --> /public/追加画面.html: 新規追加
    /public/追加画面.html --> /追加処理のURL: 登録
    /追加処理のURL --> /一覧のURL: 一覧表示
```

---

## システム3：（3つ目のテーマ名）
（システム2と同様に概要・スキーマ・ページ遷移図を記述）