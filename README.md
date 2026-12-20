# THE UME DIGEST（UMEポートフォリオページ）

UME（Naoki Umegatani、AI Urbex Artist）のポートフォリオページ「THE UME DIGEST」のソースバックアップ。
本体はClaude Artifactとして公開・運用中で、このフォルダは**ソースのローカル/GitHubバックアップ**。

作成日: 2026-11-03

---

## 1. 本番の場所

- **公開URL（本番）**: https://n-ume.github.io/ume-digest/ （GitHub Pages、このリポジトリの main を公開）
- 旧Artifact版（https://claude.ai/artifact/JmQGexMSdtqhyryQRSn2NH）は本番ではない。

## 2. 画像

- 画像は `images/` 配下のwebp。軌跡カードの元写真は `H:\マイドライブ\01_Exhibition   展示\` 配下。
- 変換例: `ffmpeg -i 元.jpg -vf "scale=-2:1200" -c:v libwebp -quality 80 images/xxx.webp`

## 3. 更新フロー

1. `index.html` を編集（軌跡は `SHOWS` 配列の先頭に新しい順で追加）
   - 作品ごとのアンカー `#show-<no>`（例: `#show-08`）は `no` から自動生成されるので、追加作業は不要
2. commit → push で GitHub Pages に反映

## 4. ページ内アンカー

`#origin` 契機 / `#thoughts` 理念 / `#shows` 軌跡 / `#show-01`〜 各展示 / `#press` メディア / `#shop` 購入 / `#realurbex` 実踏

## 5. 構成

```
035_P_ume-digest/
├── index.html   # 本体
└── images/      # 画像（webp）
```

## 6. 関連

- サンプル/比較用Artifact: https://claude.ai/artifact/Qez16bUGWt91CEBxERhdYY
- 展示実績の出典: `021_beyond-decay-exhibition`、`027_pop-alive-exhibition`、`project_beyond_decay.md`
- グッズ・物販の既存ショップ: `031_ume-studio-ec-setup`（UME STUDIO／BASE）
