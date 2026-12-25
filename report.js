"use strict";

const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.use("/public", express.static(path.join(__dirname + "/public")));
app.use(express.urlencoded({ extended: true }));

const smash = [
  {
    id: 1,
    name: "マリオ",
    origin: "スーパーマリオシリーズ",
    bSpecial: "ファイアボール",
    upSpecial: "スーパージャンプパンチ",
    downSpecial: "マリオトルネード"
  },
  {
    id: 2,
    name: "ドンキーコング",
    origin: "ドンキーコングシリーズ",
    bSpecial: "ジャイアントパンチ",
    upSpecial: "スピニングコング",
    downSpecial: "ハンドスラップ"
  },
  {
    id: 3,
    name: "リンク",
    origin: "ゼルダの伝説シリーズ",
    bSpecial: "ブーメラン",
    upSpecial: "回転斬り",
    downSpecial: "爆弾"
  },
  {
    id: 4,
    name: "サムス",
    origin: "メトロイドシリーズ",
    bSpecial: "チャージショット",
    upSpecial: "スクリューアタック",
    downSpecial: "ボム"
  },
  {
    id: 5,
    name: "ヨッシー",
    origin: "ヨッシーシリーズ",
    bSpecial: "たまご産み",
    upSpecial: "たまご投げ",
    downSpecial: "ヒップドロップ"
  },
  {
    id: 6,
    name: "カービィ",
    origin: "星のカービィシリーズ",
    bSpecial: "すいこみ",
    upSpecial: "ファイナルカッター",
    downSpecial: "ストーン"
  },
  {
    id: 7,
    name: "フォックス",
    origin: "スターフォックスシリーズ",
    bSpecial: "ブラスターショット",
    upSpecial: "ファイアフォックス",
    downSpecial: "リフレクター"
  },
  {
    id: 8,
    name: "ピカチュウ",
    origin: "ポケットモンスターシリーズ",
    bSpecial: "でんげき",
    upSpecial: "でんこうせっか",
    downSpecial: "かみなり"
  },
  {
    id: 9,
    name: "ルイージ",
    origin: "スーパーマリオシリーズ",
    bSpecial: "ファイアボール",
    upSpecial: "スーパージャンプパンチ",
    downSpecial: "ルイージサイクロン"
  },
  {
    id: 10,
    name: "キャプテン・ファルコン",
    origin: "F-ZEROシリーズ",
    bSpecial: "ファルコンパンチ",
    upSpecial: "ファルコンダイブ",
    downSpecial: "ファルコンキック"
  },
  {
    id: 11,
    name: "ネス",
    origin: "MOTHERシリーズ",
    bSpecial: "PKファイヤー",
    upSpecial: "PKサンダー",
    downSpecial: "サイマグネット"
  },
  {
    id: 12,
    name: "プリン",
    origin: "ポケットモンスターシリーズ",
    bSpecial: "はたく",
    upSpecial: "うたう",
    downSpecial: "ねむる"
  }
];

const training = [
  { id: 1, name: "スクワット", bodyPart: "足", reps: 10, sets: 3 },
  { id: 2, name: "ベンチプレス", bodyPart: "胸", reps: 10, sets: 3 },
  { id: 3, name: "デッドリフト", bodyPart: "背中", reps: 10, sets: 3},
  { id: 4, name: "ダンベルカール", bodyPart: "腕", reps: 10, sets: 3 }

];

const cities = [
  { id: 1, name: "長野市", reading: "ながのし", population: 354120, landmark: "善光寺" },
  { id: 2, name: "松本市", reading: "まつもとし", population: 230535, landmark: "松本城" },
  { id: 3, name: "上田市", reading: "うえだし", population: 143036, landmark: "上田城跡公園" },
  { id: 4, name: "小諸市", reading: "こもろし", population: 39789, landmark: "小諸城址懐古園" },
  { id: 5, name: "佐久市", reading: "さくし", population: 96650, landmark: "旧中込学校" },
  { id: 6, name: "東御市", reading: "とうみし", population: 28216, landmark: "海野宿" },
  { id: 7, name: "岡谷市", reading: "おかやし", population: 43852, landmark: "岡谷蚕糸博物館" },
  { id: 8, name: "諏訪市", reading: "すわし", population: 46178, landmark: "諏訪湖" },
  { id: 9, name: "茅野市", reading: "ちのし", population: 54188, landmark: "蓼科高原" },
  { id: 10, name: "伊那市", reading: "いなし", population: 62997, landmark: "高遠城址公園" },
  { id: 11, name: "駒ヶ根市", reading: "こまがねし", population: 30516, landmark: "千畳敷カール" },
  { id: 12, name: "飯田市", reading: "いいだし", population: 89687, landmark: "天竜峡" },
  { id: 13, name: "塩尻市", reading: "しおじりし", population: 65119, landmark: "奈良井宿" },
  { id: 14, name: "安曇野市", reading: "あづみのし", population: 91371, landmark: "大王わさび農場" },
  { id: 15, name: "大町市", reading: "おおまちし", population: 23606, landmark: "仁科三湖" },
  { id: 16, name: "須坂市", reading: "すざかし", population: 47437, landmark: "臥竜公園" },
  { id: 17, name: "千曲市", reading: "ちくまし", population: 56735, landmark: "姨捨の棚田" },
  { id: 18, name: "中野市", reading: "なかのし", population: 39809, landmark: "一本木公園" },
  { id: 19, name: "飯山市", reading: "いいやまし", population: 17168, landmark: "菜の花公園" }
];

const populationDate = "2026年11月1日";
const populationSource = "https://www.pref.nagano.lg.jp/tokei/tyousa/documents/jinkou0811.pdf";

function findIndexById(data, id) {
  for (let i = 0; i < data.length; i++) {
    if (data[i].id == Number(id)) return i;
  }
  return -1;
}

function findNextId(data) {
  let nextId = 1;
  for (let row of data) {
    if (row.id >= nextId) nextId = row.id + 1;
  }
  return nextId;
}

// 初代スマブラ：一覧、詳細、追加、編集、削除
app.get("/smash", (req, res) => {
  res.render("smash", { data: smash });
});

app.get("/smash/create", (req, res) => {
  res.render("smash_form", { mode: "create", record: {}, error: "" });
});

app.post("/smash", (req, res) => {
  if (
    req.body.name == "" ||
    req.body.origin == "" ||
    req.body.bSpecial == "" ||
    req.body.upSpecial == "" ||
    req.body.downSpecial == ""
  ) {
    return res.render("smash_form", {
      mode: "create",
      record: req.body,
      error: "すべての項目を入力してください。"
    });
  }

  const id = findNextId(smash);

  smash.push({
    id: id,
    name: req.body.name,
    origin: req.body.origin,
    bSpecial: req.body.bSpecial,
    upSpecial: req.body.upSpecial,
    downSpecial: req.body.downSpecial
  });

  res.redirect("/smash");
});

app.get("/smash/edit/:id", (req, res) => {
  const index = findIndexById(smash, req.params.id);
  if (index < 0) return res.status(404).send("キャラクターが見つかりません。");
  res.render("smash_form", { mode: "edit", record: smash[index], error: "" });
});

app.post("/smash/update/:id", (req, res) => {
  const index = findIndexById(smash, req.params.id);

  if (index < 0) {
    return res.status(404).send("キャラクターが見つかりません。");
  }

  if (
    req.body.name == "" ||
    req.body.origin == "" ||
    req.body.bSpecial == "" ||
    req.body.upSpecial == "" ||
    req.body.downSpecial == ""
  ) {
    req.body.id = req.params.id;

    return res.render("smash_form", {
      mode: "edit",
      record: req.body,
      error: "すべての項目を入力してください。"
    });
  }

  smash[index].name = req.body.name;
  smash[index].origin = req.body.origin;
  smash[index].bSpecial = req.body.bSpecial;
  smash[index].upSpecial = req.body.upSpecial;
  smash[index].downSpecial = req.body.downSpecial;

  res.redirect("/smash/" + smash[index].id);
});


app.post("/smash/delete/:id", (req, res) => {
  const index = findIndexById(smash, req.params.id);
  if (index < 0) return res.status(404).send("キャラクターが見つかりません。");
  smash.splice(index, 1);
  res.redirect("/smash");
});

app.get("/smash/:id", (req, res) => {
  const index = findIndexById(smash, req.params.id);
  if (index < 0) return res.status(404).send("キャラクターが見つかりません。");
  res.render("smash_detail", { record: smash[index] });
});

// 筋トレ：一覧、詳細、追加、編集、削除
app.get("/training", (req, res) => {
  res.render("training", { data: training });
});

app.get("/training/create", (req, res) => {
  res.render("training_form", { mode: "create", record: {}, error: "" });
});

app.post("/training", (req, res) => {
  const reps = Number(req.body.reps);
  const sets = Number(req.body.sets);
  if (req.body.name == "" || (req.body.bodyPart != "足" && req.body.bodyPart != "胸" && req.body.bodyPart != "腕" && req.body.bodyPart != "背中") || reps < 1 || reps % 1 != 0 || sets < 1 || sets % 1 != 0) {
    return res.render("training_form", { mode: "create", record: req.body, error: "種目名、部位（足・胸・腕・背中）、1以上の整数の回数とセット数を入力してください。" });
  }
  const id = findNextId(training);
  training.push({ id: id, name: req.body.name, bodyPart: req.body.bodyPart, reps: reps, sets: sets });
  res.redirect("/training");
});

app.get("/training/edit/:id", (req, res) => {
  const index = findIndexById(training, req.params.id);
  if (index < 0) return res.status(404).send("トレーニングが見つかりません。");
  res.render("training_form", { mode: "edit", record: training[index], error: "" });
});

app.post("/training/update/:id", (req, res) => {
  const index = findIndexById(training, req.params.id);
  if (index < 0) return res.status(404).send("トレーニングが見つかりません。");
  const reps = Number(req.body.reps);
  const sets = Number(req.body.sets);
  if (req.body.name == "" || (req.body.bodyPart != "足" && req.body.bodyPart != "胸" && req.body.bodyPart != "腕" && req.body.bodyPart != "背中") || reps < 1 || reps % 1 != 0 || sets < 1 || sets % 1 != 0) {
    req.body.id = req.params.id;
    return res.render("training_form", { mode: "edit", record: req.body, error: "種目名、部位（足・胸・腕・背中）、1以上の整数の回数とセット数を入力してください。" });
  }
  training[index].name = req.body.name;
  training[index].bodyPart = req.body.bodyPart;
  training[index].reps = reps;
  training[index].sets = sets;
  res.redirect("/training/" + training[index].id);
});

app.post("/training/delete/:id", (req, res) => {
  const index = findIndexById(training, req.params.id);
  if (index < 0) return res.status(404).send("トレーニングが見つかりません。");
  training.splice(index, 1);
  res.redirect("/training");
});

app.get("/training/:id", (req, res) => {
  const index = findIndexById(training, req.params.id);
  if (index < 0) return res.status(404).send("トレーニングが見つかりません。");
  res.render("training_detail", { record: training[index] });
});

// 長野県の市：一覧、詳細、追加、編集、削除
app.get("/nagano-cities", (req, res) => {
  res.render("nagano_cities", { data: cities, populationDate: populationDate, populationSource: populationSource });
});

app.get("/nagano-cities/create", (req, res) => {
  res.render("nagano_city_form", { mode: "create", record: {}, error: "", populationDate: populationDate, populationSource: populationSource });
});

app.post("/nagano-cities", (req, res) => {
  const population = Number(req.body.population);
  if (req.body.name == "" || req.body.reading == "" || req.body.landmark == "" || req.body.population == "" || population < 0 || population % 1 != 0) {
    return res.render("nagano_city_form", { mode: "create", record: req.body, error: "市名、読み、名所と0以上の整数の人口を入力してください。", populationDate: populationDate, populationSource: populationSource });
  }
  const id = findNextId(cities);
  cities.push({ id: id, name: req.body.name, reading: req.body.reading, population: population, landmark: req.body.landmark });
  res.redirect("/nagano-cities");
});

app.get("/nagano-cities/edit/:id", (req, res) => {
  const index = findIndexById(cities, req.params.id);
  if (index < 0) return res.status(404).send("市の情報が見つかりません。");
  res.render("nagano_city_form", { mode: "edit", record: cities[index], error: "", populationDate: populationDate, populationSource: populationSource });
});

app.post("/nagano-cities/update/:id", (req, res) => {
  const index = findIndexById(cities, req.params.id);
  if (index < 0) return res.status(404).send("市の情報が見つかりません。");
  const population = Number(req.body.population);
  if (req.body.name == "" || req.body.reading == "" || req.body.landmark == "" || req.body.population == "" || population < 0 || population % 1 != 0) {
    req.body.id = req.params.id;
    return res.render("nagano_city_form", { mode: "edit", record: req.body, error: "市名、読み、名所と0以上の整数の人口を入力してください。", populationDate: populationDate, populationSource: populationSource });
  }
  cities[index].name = req.body.name;
  cities[index].reading = req.body.reading;
  cities[index].population = population;
  cities[index].landmark = req.body.landmark;
  res.redirect("/nagano-cities/" + cities[index].id);
});

app.post("/nagano-cities/delete/:id", (req, res) => {
  const index = findIndexById(cities, req.params.id);
  if (index < 0) return res.status(404).send("市の情報が見つかりません。");
  cities.splice(index, 1);
  res.redirect("/nagano-cities");
});

app.get("/nagano-cities/:id", (req, res) => {
  const index = findIndexById(cities, req.params.id);
  if (index < 0) return res.status(404).send("市の情報が見つかりません。");
  res.render("nagano_city_detail", { record: cities[index], populationDate: populationDate, populationSource: populationSource });
});

app.get("/", (req, res) => {
  res.redirect("/smash");
});

app.use(function(req, res, next) {
  res.status(404).send("ページが見つかりません。");
});

app.listen(8080, () => console.log("Report app listening on port 8080"));
