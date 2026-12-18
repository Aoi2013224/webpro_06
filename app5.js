const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

// POSTで送信されたデータをreq.bodyで受け取る
app.use(express.urlencoded({ extended: true }));

const station = [
  { id: 1, code: "JE01", name: "東京駅" },
  { id: 2, code: "JE05", name: "新浦安駅" },
  { id: 3, code: "JE07", name: "舞浜駅" },
  { id: 4, code: "JE12", name: "新習志野駅" },
  { id: 5, code: "JE13", name: "幕張豊砂駅" },
  { id: 6, code: "JE14", name: "海浜幕張駅" }
];

app.get("/keiyo", (req, res) => {
  res.render("db2", {
    data: station
  });
});

app.get("/keiyo_add", (req, res) => {
  const id = Number(req.query.id);
  const code = req.query.code;
  const name = req.query.name;

  const newdata = {
    id: id,
    code: code,
    name: name
  };

  station.push(newdata);

  res.render("db2", {
    data: station
  });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// 京葉線の駅一覧を表示する
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render("keiyo2", {
    data: station2
  });
});

// 新規登録画面を表示する
app.get("/keiyo2/create", (req, res) => {
  res.sendFile(__dirname + "/public/keiyo2_new.html");
});

// 新しい駅を登録する
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = Number(req.body.passengers);
  const distance = Number(req.body.distance);

  const newdata = {
    id: id,
    code: code,
    name: name,
    change: change,
    passengers: passengers,
    distance: distance
  };

  station2.push(newdata);

  console.log(station2);
  res.redirect("/keiyo2");
});

// 編集画面を表示する
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);
  const detail = station2[number];

  res.render("keiyo2_edit", {
    id: number,
    data: detail
  });
});

// 駅情報を更新する
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);

  station2[number].code = req.body.code;
  station2[number].name = req.body.name;
  station2[number].change = req.body.change;
  station2[number].passengers = Number(req.body.passengers);
  station2[number].distance = Number(req.body.distance);

  console.log(station2);
  res.redirect("/keiyo2");
});

// 駅情報を削除する
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);

  station2.splice(number, 1);

  console.log(station2);
  res.redirect("/keiyo2");
});

// 駅の詳細を表示する
// このルートはcreateやeditよりも後ろに置く
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);
  const detail = station2[number];

  res.render("keiyo2_detail", {
    id: number,
    data: detail
  });
});

const chibaCities = [
  {
    id: 1,
    name: "千葉市",
    reading: "ちばし",
    area: "中央地域"
  },
  {
    id: 2,
    name: "船橋市",
    reading: "ふなばしし",
    area: "葛南地域"
  },
  {
    id: 3,
    name: "市川市",
    reading: "いちかわし",
    area: "葛南地域"
  },
  {
    id: 4,
    name: "松戸市",
    reading: "まつどし",
    area: "東葛飾地域"
  },
  {
    id: 5,
    name: "柏市",
    reading: "かしわし",
    area: "東葛飾地域"
  },
  {
    id: 6,
    name: "成田市",
    reading: "なりたし",
    area: "印旛地域"
  }
];



app.get("/chiba_city_add", (req, res) => {
  const id = Number(req.query.id);
  const name = req.query.name;
  const reading = req.query.reading;
  const area = req.query.area;

  const newCity = {
    id: id,
    name: name,
    reading: reading,
    area: area
  };

  chibaCities.push(newCity);

  res.render("chiba_cities", {
    data: chibaCities
  });
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  const hand = req.query.hand;
  let win = Number(req.query.win);
  let total = Number(req.query.total);

  const num = Math.floor(Math.random() * 3 + 1);

  let cpu = "";
  let judgement = "";

  if (num == 1) {
    cpu = "グー";
  } else if (num == 2) {
    cpu = "チョキ";
  } else if (num == 3) {
    cpu = "パー";
  }

  if (hand == cpu) {
    judgement = "あいこ";
  } else if (
    (hand == "グー" && cpu == "チョキ") ||
    (hand == "チョキ" && cpu == "パー") ||
    (hand == "パー" && cpu == "グー")
  ) {
    judgement = "勝ち";
    win = win + 1;
  } else {
    judgement = "負け";
  }

  total = total + 1;

  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  };

  res.render("janken2", display);
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
