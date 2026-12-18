# Webプログラミング レポート設計書

## システム1：初代スマブラ キャラクター管理システム

### 1. 対象の概要
初代スマブラに登場するキャラクターについて，キャラクター名，出身作品，必殺技の情報を管理・閲覧するシステム．
初期データとして12キャラクターを登録し，一覧表示，詳細表示，新規追加，編集，削除を行うことができる．

### 2. スキーマ
| 項目名 | 型 | 内容 |
| :--- | :--- | :--- |
| id | 数値 | キャラクターID |
| name | 文字列 | キャラクター名 |
| origin | 文字列 | 出身作品 |
| bSpecial | 文字列 | Bボタンの必殺技 |
| upSpecial | 文字列 | 上Bの必殺技 |
| downSpecial | 文字列 | 下Bの必殺技 |

### 3. ページ遷移図
```mermaid
flowchart TD
    A["/smash<br>キャラクター一覧"]
    B["/smash/:id<br>キャラクター詳細"]
    C["/smash/create<br>新規追加画面"]
    D["POST /smash<br>追加処理"]
    E["/smash/edit/:id<br>編集画面"]
    F["POST /smash/update/:id<br>更新処理"]
    G["POST /smash/delete/:id<br>削除処理"]

    A -->|詳細を見る| B
    A -->|キャラクターを追加| C
    C -->|追加する| D
    D -->|一覧へ移動| A
    C -->|キャンセル| A
    B -->|編集| E
    E -->|更新する| F
    F -->|詳細へ移動| B
    E -->|キャンセル| A
    B -->|削除| G
    G -->|一覧へ移動| A
    B -->|一覧へ戻る| A
```


---

## システム2：筋トレ種目管理システム

### 1. 対象の概要
筋トレの種目について，種目名，鍛える部位，回数，セット数を管理・閲覧するシステム．
初期データとして4種目を登録し，一覧表示，詳細表示，新規追加，編集，削除を行うことができる．

### 2. スキーマ
| 項目名 | 型 | 内容 |
| :--- | :--- | :--- |
| id | 数値 | 種目ID |
| name | 文字列 | 種目名 |
| bodyPart | 文字列 | 鍛える部位（足，胸，背中，腕） |
| reps | 数値 | 回数 |
| sets | 数値 | セット数 |

### 3. ページ遷移図
```mermaid
flowchart TD
    A["/training<br>筋トレ種目一覧"]
    B["/training/:id<br>種目詳細"]
    C["/training/create<br>新規追加画面"]
    D["POST /training<br>追加処理"]
    E["/training/edit/:id<br>編集画面"]
    F["POST /training/update/:id<br>更新処理"]
    G["POST /training/delete/:id<br>削除処理"]

    A -->|詳細を見る| B
    A -->|種目を追加| C
    C -->|追加する| D
    D -->|一覧へ移動| A
    C -->|キャンセル| A
    B -->|編集| E
    E -->|更新する| F
    F -->|詳細へ移動| B
    E -->|キャンセル| A
    B -->|削除| G
    G -->|一覧へ移動| A
    B -->|一覧へ戻る| A
```


---

## システム3：長野県の市一覧システム

### 1. 対象の概要
長野県内の19市について，市名，読み方，人口，名所などの基本情報を管理・閲覧するシステム．
初期データとして19市を登録し，一覧表示，詳細表示，新規追加，編集，削除を行うことができる．
人口は2026年11月1日現在の長野県の推計人口を使用する．

### 2. スキーマ
| 項目名 | 型 | 内容 |
| :--- | :--- | :--- |
| id | 数値 | 市ID |
| name | 文字列 | 市名 |
| reading | 文字列 | 読み方（ひらがな） |
| population | 数値 | 人口（人） |
| landmark | 文字列 | 市の代表的な名所 |

### 3. ページ遷移図
```mermaid
flowchart TD
    A["/nagano-cities<br>長野県の市一覧"]
    B["/nagano-cities/:id<br>市の詳細"]
    C["/nagano-cities/create<br>新規追加画面"]
    D["POST /nagano-cities<br>追加処理"]
    E["/nagano-cities/edit/:id<br>編集画面"]
    F["POST /nagano-cities/update/:id<br>更新処理"]
    G["POST /nagano-cities/delete/:id<br>削除処理"]

    A -->|詳細を見る| B
    A -->|市を追加| C
    C -->|追加する| D
    D -->|一覧へ移動| A
    C -->|キャンセル| A
    B -->|編集| E
    E -->|更新する| F
    F -->|詳細へ移動| B
    E -->|キャンセル| A
    B -->|削除| G
    G -->|一覧へ移動| A
    B -->|一覧へ戻る| A
```

### 4. 参考資料
長野県「令和8年11月1日現在の市町村別人口と世帯数」

https://www.pref.nagano.lg.jp/tokei/tyousa/documents/jinkou0811.pdf

長野県「市町村一覧」

https://www.pref.nagano.lg.jp/shichoson/kensei/shichoson/gappei/gappei/mejiiko/ichiran/index.html