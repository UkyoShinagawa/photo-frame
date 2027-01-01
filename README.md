# 写真コラージュと縁つけ

iPhoneの写真を1〜9枚選び、コラージュ（3×3まで）や縁つけをして保存するWebアプリです。写真は端末の中だけで加工し、外部へは送りません。

- 公開先: https://ukyoshinagawa.github.io/photo-frame/
- iPhoneでの使い方: Safariで開き、共有ボタンから「ホーム画面に追加」

## ファイル

| ファイル | 役割 |
|---|---|
| `index.html` | アプリ本体（見た目・動きをすべて含む） |
| `sw.js` | 電波がなくても開けるようにする |
| `manifest.webmanifest`、`icon-*.png` | ホーム画面の名前とアイコン |

`main` に入れた変更は、数分で公開先に反映されます。

## 直すときの注意

- お気に入りと設定は端末の `localStorage`（`photo-frame-v1`、`photo-frame-favorites-v1`）に残ります。形を変えるときは、前の形も読めるようにしてください。
- iPhoneでは、隠したファイル選択欄をコードから `click()` すると写真が届かないことがあります。選択欄は直接押す形のままにしてください。
- iPhoneの写真選択メニューは、選択欄の大きさから変形して出ます。空の枠の選択欄を枠いっぱいに広げると、大きな四角が一瞬見えます。
- iOS 26以降のホーム画面アプリは、上端に固定した無地の帯（`#top-edge`）がないと上の段がぼやけます。消さないでください。

フォントは [LINE Seed JP](https://fonts.google.com/specimen/LINE+Seed+JP)（SIL Open Font License 1.1）を Google Fonts から読み込んでいます。
