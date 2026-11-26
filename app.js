
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// JSON形式のリクエストを受け取る設定
app.use(express.json());

// 料理データ
const meals = [
  // 和食
  { name: "唐揚げ定食", genre: "japanese", description: "サクサクの唐揚げとご飯の定番定食！" },
  { name: "カツ丼", genre: "japanese", description: "揚げたてのカツを卵でとじた一品!" },
  { name: "焼き魚定食", genre: "japanese", description: "香ばしく焼いた魚を楽しめる定食!" },
  { name: "親子丼", genre: "japanese", description: "鶏肉と卵の優しい味わい!" },
  { name: "天ぷら定食", genre: "japanese", description: "サクサクの天ぷらを楽しもう！" },
  { name: "生姜焼き定食", genre: "japanese", description: "甘辛いタレがご飯によく合う！" },
  { name: "うどん", genre: "japanese", description: "つるっと食べられる温かい麺料理!" },
  { name: "お寿司", genre: "japanese", description: "新鮮なネタを楽しめる日本料理!" },
  { name: "牛丼", genre: "japanese", description: "甘辛く煮た牛肉をご飯にのせた定番料理!" },
  { name: "肉じゃが", genre: "japanese", description: "じゃがいもと肉を甘辛く煮込んだ家庭料理!" },
  { name: "味噌ラーメン", genre: "japanese", description: "コクのある味噌スープが特徴の麺料理!" },
  { name: "そば", genre: "japanese", description: "風味豊かなそばを楽しめる日本料理!" },

  // 洋食
  { name: "ハンバーグ", genre: "western", description: "肉汁たっぷりの人気料理！" },
  { name: "オムライス", genre: "western", description: "ふわふわ卵とケチャップライス!" },
  { name: "ナポリタン", genre: "western", description: "ケチャップ味の懐かしいパスタ!" },
  { name: "カレーライス", genre: "western", description: "スパイスの香りが食欲をそそる！" },
  { name: "グラタン", genre: "western", description: "チーズがとろける熱々の料理!" },
  { name: "ドリア", genre: "western", description: "ホワイトソースとご飯の組み合わせ!" },
  { name: "ハヤシライス", genre: "western", description: "コクのあるデミグラスソースが特徴!" },
  { name: "ミートソースパスタ", genre: "western", description: "ひき肉たっぷりの定番パスタ!" },
  { name: "チキン南蛮", genre: "western", description: "甘酢とタルタルソースがよく合う鶏料理!" },
  { name: "ビーフシチュー", genre: "western", description: "牛肉と野菜をじっくり煮込んだ料理!" },
  { name: "ピザ", genre: "western", description: "チーズや具材をのせて焼いた人気料理!" },
  { name: "クリームパスタ", genre: "western", description: "濃厚なクリームソースを楽しめるパスタ!" },

  // 中華
  { name: "麻婆豆腐", genre: "chinese", description: "ピリ辛のソースが豆腐によく合う！" },
  { name: "チャーハン", genre: "chinese", description: "香ばしく炒めたご飯料理!" },
  { name: "餃子定食", genre: "chinese", description: "焼き餃子とご飯の組み合わせ!" },
  { name: "酢豚", genre: "chinese", description: "甘酸っぱいタレが特徴の中華料理!" },
  { name: "青椒肉絲", genre: "chinese", description: "ピーマンと細切り肉の炒め物!" },
  { name: "回鍋肉", genre: "chinese", description: "キャベツと豚肉の味噌炒め!" },
  { name: "天津飯", genre: "chinese", description: "ふんわり卵にあんをかけた料理!" },
  { name: "担々麺", genre: "chinese", description: "ゴマの風味と辛さが楽しめる麺料理!" },
  { name: "小籠包", genre: "chinese", description: "肉汁たっぷりの具を薄い皮で包んだ料理!" },
  { name: "油淋鶏", genre: "chinese", description: "香味ダレをかけたジューシーな鶏料理!" },
  { name: "エビチリ", genre: "chinese", description: "エビをピリ辛のチリソースで炒めた料理!" },
  { name: "五目あんかけ焼きそば", genre: "chinese", description: "野菜や肉の入ったあんを麺にかけた料理!" }
];


// publicフォルダのファイルを公開する
app.use(express.static(path.join(__dirname, "public")));

// 料理をランダムに抽選するAPI
app.get("/api/roulette", (req, res) => {
  const genre = req.query.genre;

  // ジャンルに応じて料理を絞り込む
  const filteredMeals =
    genre && genre !== "all"
      ? meals.filter((meal) => meal.genre === genre)
      : meals;

  // 該当する料理がない場合
  if (filteredMeals.length === 0) {
    return res.status(404).json({
      message: "該当する料理がありません。"
    });
  }
  // 抽選対象の料理からランダムに1つ選ぶ
  const randomIndex = Math.floor(Math.random() * filteredMeals.length);
  const selectedMeal = filteredMeals[randomIndex];

  // 抽選結果を返す
  res.json(selectedMeal);
});

// サーバーを起動
app.listen(PORT, () => {
  console.log(`サーバーが起動しました：http://localhost:${PORT}`);
});
