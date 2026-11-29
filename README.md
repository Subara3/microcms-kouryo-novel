# 校了まで、あと一晩

朝7時に校了する小説のゲラに、赤字を入れる校正ノベルです。台本、登場人物、赤字の問題は microCMS で書いています。

## 遊ぶ

GitHub Pages で遊べます（`docs/` が公開されます）。台詞の中の気になる言葉を押すと、赤ペンで丸が付きます。見落としたまま進むと、最後の奥付けの正誤表に載ります。

## しくみ

| microCMS | ゲームの中の役 |
|---|---|
| 場面（scenes）の「台詞の並び」＝繰り返しフィールド | 台詞、地の文、赤字の問題を好きな順に並べる |
| カスタムフィールド「赤字の問題」 | 誤りの語、正しい形、種類、理由、直したあとの台詞 |
| コンテンツ参照 | 台詞の話し手を登場人物（characters）から選ぶ |
| 下書きと画面プレビュー | 公開する前に、直した場面をそのまま遊んで確かめる |
| レビュー | 編集長のチェック。通った場面だけを公開する |
| Webhook → GitHub Actions | 公開したら `scripts/build.mjs` が公開中の場面だけで `docs/data/story.json` を作り直す |

立ち絵は `docs/chara.js` の SVG です（赤ペン、付箋、明朝体の活字、ゴシック体の活字）。

## 手元で動かす

```bash
cp .env.example .env    # MICROCMS_SERVICE_DOMAIN と、読み取り用の MICROCMS_API_KEY を入れる
node --env-file=.env scripts/build.mjs --drafts   # 下書きも含めて台本を取る
python -m http.server 8000 -d docs
```

microCMS の APIの形は `schema/` に、台本の初稿は `seed/` にあります。

## ライセンス

MIT License
