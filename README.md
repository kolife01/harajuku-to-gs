# 原宿駅・明治神宮前駅から G’s 東京校へ

駅のホームから受付までを、歩く人の目線で予習できる非公式の3Dシミュレーターです。インストールや位置情報は不要です。

[**ブラウザで歩く**](https://kolife-harajuku.pages.dev/)　・　[**図解で見る制作の流れ**](https://kolife-harajuku.pages.dev/making)　・　[**G’s 公式アクセス案内**](https://g-s.dev/contents/access_tokyo/)

[![原宿駅の山手線ホームを再現した3D画面](og.jpg)](https://kolife-harajuku.pages.dev/)

## 出発地点を選ぶ

| 出発地点 | この案内で通る場所 |
| --- | --- |
| [JR原宿駅 1番線・内回り](https://kolife-harajuku.pages.dev/) | 8号車付近から2階へ。上がって右に曲がり、左の通路へ |
| [JR原宿駅 2番線・外回り](https://kolife-harajuku.pages.dev/?platform=2) | 8号車付近から2階に上がり、通路を直進 |
| [明治神宮前〈原宿〉駅 千代田線](https://kolife-harajuku.pages.dev/?from=chiyoda) | 地下3階の2号車付近から「代々木公園方面改札」の階段へ |
| [明治神宮前〈原宿〉駅 副都心線](https://kolife-harajuku.pages.dev/?from=fukutoshin) | 10両なら4号車、8両なら3号車付近から地下4階へ。改札を出ずに連絡通路を進み、千代田線ホーム経由で地下1階へ |

**JR** は表参道改札から東口を出て右へ。交差点で左の横断歩道を渡り、続いて右の横断歩道を渡ります。

**東京メトロ** は代々木公園方面改札を出た先、地下1階の[スターバックスの手前](https://kolife-harajuku.pages.dev/?from=chiyoda&at=coffee)を左へ。店を右に見ながら進み、突き当たりを左に曲がると1番出口の階段です。上がって地上に出たら右へ進みます。横断歩道は渡りません。

| 改札の先にある緑の看板 | 地上に出て右手のタイル壁 |
| --- | --- |
| ![地下1階の店舗](art/step-metro-coffee.jpg) | ![1番出口から右手に見える看板](art/step-metro-surface.jpg) |

**建物に入ったら** 丸いゲートを通り、ロゴの手前を左へ。階段を1フロア下りてインターホンで **011** を呼び出します。入館後は左の廊下からガラス扉を通り、金縁の鏡のある階段を下ります。[正面の木の板](https://kolife-harajuku.pages.dev/?at=campus)の前を左へ曲がると校舎の入口です。

| 階段の正面 | 左に曲がった先 | 入って左手の受付 |
| --- | --- | --- |
| ![G’s CREDO](art/step-credo.jpg) | ![ガラス扉と青いサイン](art/step-studio.jpg) | ![受付](art/step-desk.jpg) |

## 使い方

- **自動案内** を押すと、信号待ちや呼び出しを含めて受付まで進みます。もう一度押すと一時停止します。速度ボタンで0.75〜2倍に切り替えられます。
- **自分で歩く** 場合は画面左のスティックか WASD を使います。前進を続けると進路に沿って曲がります。ドラッグで周囲を見回し、方位ボタンか C キーで進行方向を向き直せます。
- **ルート** で駅や路線を切り替えたり、見たい地点に移動したりできます。手動の呼び出しでは 011 を入力してください。インターホンは練習用で、実際の発信や録音は行いません。
- **操作方法と設定** で歩行者や矢印、視点の揺れ、画質、読み上げを調整できます。受付への到着後、または設定の「校舎内を見学する」から、入口・受付・サイン・ラウンジ・教室・演台の6地点を見回せます。
- WebGL 2 が動作しない場合は、同じ3D空間から書き出した静止画の道順を表示します。読み上げは端末の対応状況に依存します。

## 作り方

過去の東京駅編から山手線車両と一人称で歩く仕組みを、渋谷編から人物の歩行表現や街路の素材を活用しました。今回のホーム、地下の乗り換え通路、交差点、建物、校舎はコードで組み立てています。提供された16枚の写真は、壁と扉の位置、照明、看板、書棚、家具などを読み取る参考にしました。元写真や外部サイトの写真・動画は同梱していません。

| 実装 | 役割 |
| --- | --- |
| [route.js](src/route.js) と [metro-route.js](src/metro-route.js) | 通過点と高さ、階段、曲がり角の丸み、歩ける幅、案内の順序。ミニマップと矢印もこの経路を参照 |
| [walk.js](src/walk.js) | 一人称移動、視線の追従、信号、店舗や木の板への視線、呼び出しと扉の状態 |
| [rail](src/rail)・[metro](src/metro)・[street.js](src/street.js) | 山手線、地下鉄、駅前の道路。看板の文字や案内記号は Canvas 2D で作り、3D空間に配置 |
| [olympia.js](src/olympia.js)・[campus.js](src/campus.js)・[studio.js](src/studio.js) | コープオリンピア、丸いゲート、2つの階段、校舎内 |
| [world.js](src/world.js)・[render.js](src/render.js)・[surface.js](src/surface.js) | Three.js と WebGL 2。反復部材の一括描画、床・金属の反射、材質、明るさと画質の調整 |
| [life](src/life)・[audio.js](src/audio.js) | 歩行者と車、信号、Web Audio による合成音、任意の日本語読み上げ |

## ローカルで動かす

Node.js 22 と npm を使用します。

```sh
npm ci
npm run dev
```

[ローカル版](http://127.0.0.1:5329/) を開きます。`PORT` を指定するとポートを変更できます。

```sh
npm test
npm run build
```

- `dist/` が静的サイトの公開用ファイルです。`preview/Harajuku-to-Gs.html` は素材を埋め込んだ単体HTML、`preview/Harajuku-Making.html` は図解版です。
- 経路の確認には `npm test` を使えます。ブラウザでの追加確認は Google Chrome をインストールした環境でビルド後に `npm run check` を実行します。
- 静止画の再生成は開発サーバーを既定ポートで起動してから別ターミナルで `node tools/stills.mjs` を実行し、改めてビルドします。録画は Chrome と FFmpeg のある環境で `npm run film` または `npm run film -- --second` を使います。
- Cloudflare Pages には `dist/` のみを直接デプロイします。公開サイトのURLを変える場合は `index.html` と `making.html` のリンクと共有用メタデータも更新してください。

## 資料と再現範囲

- JR は [JR東日本 原宿駅](https://www.jreast.co.jp/estation/stations/1256.html)、[JREメディア](https://media.jreast.co.jp/articles/6504)、[階段と乗車位置](https://wadattsu261.com/content/harajuku-yamanotehome-info/)、[駅周辺の写真案内](https://harao.tokyo/blog-jing/p52065) を参照しました。
- 地下鉄は [東京メトロ構内図](https://www.tokyometro.jp/station/yardmap_img/figure_yardmap_meiji-jingumae_all.jpg)、[駅の店舗](https://www.tokyometro.jp/station/meiji-jingumae/shop/index.html)、[スターバックス店舗案内](https://store.starbucks.co.jp/detail-873/)、[千代田線の階段経路](https://walkingnavi.com/station/text_map.php?area=1&lang=ja&rno=2377)、[乗り換えの写真案内](https://1rankup.jp/mj-m.html)、[実際の乗り換え・改札・1番出口の映像](https://www.youtube.com/watch?v=oPSo1mt1OGo&t=332s) を参照しました。
- 地上から建物内は [G’s 東京校のアクセス案内](https://g-s.dev/contents/access_tokyo/)、[JUNCTION harajuku](https://junction-harajuku.jp/)、現地の参考写真と説明をもとに構成しました。
- 現地を実測したモデルではありません。通路や階段の寸法・段数、ホーム上の細部、周囲の建物や広告、交通と信号のタイミング、設備・内装には近似や演出が含まれます。出入口の工事、営業時間、利用可否などはリアルタイムに反映されません。階段を使う経路です。現地では標識・信号・係員の案内に従ってください。

## 素材

- [Three.js r180](https://github.com/mrdoob/three.js/blob/r180/LICENSE) の MIT ライセンスはビルド時にHTMLへ収録しています。
- [Poly Haven](https://polyhaven.com/license) の CC0 素材を縮小・圧縮して使用。空は [Kloofendal 48d](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)、建材と路面は [Concrete Floor](https://polyhaven.com/a/concrete_floor)、[Concrete Floor Worn 001](https://polyhaven.com/a/concrete_floor_worn_001)、[Corrugated Iron](https://polyhaven.com/a/corrugated_iron)、[Gravel Stones](https://polyhaven.com/a/gravel_stones)、[Rusty Metal 04](https://polyhaven.com/a/rusty_metal_04)、[Worn Asphalt](https://polyhaven.com/a/worn_asphalt)、[Concrete Pavement](https://polyhaven.com/a/concrete_pavement)、[Bark Brown 02](https://polyhaven.com/a/bark_brown_02)。
- 人物は Innerscene が CC0 で提供する [Turning to Look Back](https://www.innerscene.com/tools/library/3d-parts/turning-to-look-back-3d-person-standing-bcd17ae0)、[Making a Phone Call](https://www.innerscene.com/tools/library/3d-parts/making-a-phone-call-3d-person-everyday-tasks-46c2a107)、[One Hand on Hip](https://www.innerscene.com/tools/library/3d-parts/one-hand-on-hip-3d-person-standing-7d13068a)、[Morgan](https://www.innerscene.com/tools/library/3d-parts/morgan-3d-person-woman-casual-with-phone-bdd9af61)、[Daniel](https://www.innerscene.com/tools/library/3d-parts/daniel-3d-person-standing-casual-f788af5a)、[Riley](https://www.innerscene.com/tools/library/3d-parts/riley-3d-person-woman-standing-8d40398f)、[Relaxed Stance](https://www.innerscene.com/tools/library/3d-parts/relaxed-stance-3d-person-standing-139755ea)、[Weight on One Leg](https://www.innerscene.com/tools/library/3d-parts/weight-on-one-leg-3d-person-standing-1319d901)、[Seated Sideways](https://www.innerscene.com/tools/library/3d-parts/seated-sideways-3d-person-resting-e080bd31) を使用。Blender で頂点を整理し、色を焼き付けて圧縮した。
- 街並みの窓・店先・広告には過去作で画像生成した素材も使っています。店名・施設名は道案内の目印です。鉄道会社、学校、店舗の公式サービスではありません。
