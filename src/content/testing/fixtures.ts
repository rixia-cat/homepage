import type { ArticleDetail, Scribble } from "@/content/model";

export const memoryArticles: ArticleDetail[] = [
  {
    slug: "welcome-to-rixia-dev",
    title: "rixia.devへようこそ",
    description: "ローカルでUIと閲覧体験を確認するためのサンプル記事です。",
    body: `## このPreviewについて

このページは、Contentfulの認証情報なしで記事の表示を確認するためのローカルFixtureです。短い説明だけでは分かりにくい、長めの段落・複数の見出し・コードブロック・表・画像が並んだときの余白や読み心地を、ひとつの記事でまとめて確認できます。

本文は、情報を急いで伝える場所であると同時に、少し立ち止まって読める場所でもあります。文字の大きさ、行間、段落の間隔のどれかひとつだけを強調するのではなく、読み終わるまでのリズムが自然かどうかを見ながら調整するのが理想です。特に日本語は、行間が狭すぎると密度が高く見え、広すぎると文脈が途切れて見えるため、長文での確認が役に立ちます。

### できること

- 目次の見出し移動とアクティブ状態
- コードブロックのコピーと横スクロール
- 長い段落、インラインコード、外部リンクの読みやすさ
- 前後の記事への移動とページトップへ戻る導線

#### 確認するとよい状態

1. 見出しを選んだとき、固定ヘッダーに隠れずに内容が読める
2. 画面幅が狭くても、タグ・表・コードが本文を押し広げない
3. 長い文章の途中でも、リンクや引用が視線を不必要に奪わない
   - 入れ子のリストも段階が分かる
   - 順番のある補足も読める

> 記事本文の読みやすさを優先し、見出しと段落の間隔を大きめに取っています。
>
> 装飾は内容を区切るために使い、読み手を急かすためには使いません。

#### インライン要素

本文中の \`inline code\`、**強調したい言葉**、*軽い補足*、そして[外部の参考リンク](https://nextjs.org/)が、同じ段落に混ざったときの見え方も確認できます。長いURLや \`veryLongConfigurationValueThatShouldWrapWithoutBreakingTheLayout\` のようなコード片が、スマホ幅で本文の領域をはみ出さないことも大切です。

##### 小さな補足

この見出しは、記事の階層が深くなった場合の見え方を確認するためのものです。本文の流れを止めない程度に、控えめな強さで表示されることを想定しています。

---

## コードとデータの表示

コードは操作の対象になりやすいため、本文とは少し違う面として扱います。ただし、強い色や重い影で目立たせすぎると、記事を読み進める際のリズムを崩してしまいます。コピー操作ができること、横幅のある行を安全に扱えること、コードの前後で余白がつながることを一緒に確認します。

~~~ts
type PreviewCheck = {
  viewport: "mobile" | "desktop";
  isReadable: boolean;
  notes: string[];
};

const preview: PreviewCheck = {
  viewport: "mobile",
  isReadable: true,
  notes: ["本文幅", "行間", "コードの横スクロール"],
};

console.log("こんにちは、rixia.dev", preview);
~~~

| 確認項目 | 小さな画面 | 大きな画面 |
| --- | --- | --- |
| 本文の幅 | 余白を残して一列 | 読みやすい行長を保つ |
| タグ | 横にはみ出さない | 必要に応じて折り返す |
| コード | 横スクロール可能 | 余白を広げすぎない |

![rixia.devの猫ロゴ](/image/logo/prof-cat.svg)

## まとめ

このFixtureは、見た目を完成させるためだけでなく、変更後に迷わず確認できる基準点として置いています。実際の記事ではすべての要素が毎回現れるわけではありませんが、ひとつの長い記事で一通りのパターンを見られると、余白や文字組みを変えたときの影響を把握しやすくなります。

気になる箇所があれば、この記事を基準にして小さく直し、モバイルとデスクトップの両方で確かめていきます。`,
    publishedAt: "2026-07-01T00:00:00.000Z",
    updatedAt: "2026-07-05T00:00:00.000Z",
    leadingImage: {
      url: "/image/logo/prof-cat.svg",
      alt: "rixia.devの猫ロゴ",
      width: 124,
      height: 80,
    },
    tags: [
      { id: "local-preview", label: "Local preview" },
      { id: "frontend", label: "Frontend" },
    ],
  },
  {
    slug: "calm-ui-notes",
    title: "落ち着いて読めるUIの小さなメモ",
    description: "情報の優先順位、余白、控えめな操作フィードバックについてのメモです。",
    body: `## 余白で伝える

強い色や大きな影を増やさなくても、余白と文字の階層が整っていれば画面は読みやすくなります。

### 先に内容を見せる

カードやボタンの装飾は、内容を理解するための補助として使います。

| 要素 | 役割 |
| --- | --- |
| 見出し | 内容を探しやすくする |
| 余白 | 情報のまとまりを作る |
| 色 | 操作できる場所を示す |

---

## キーボードでも迷わない

[ブログ一覧へ戻る](/blog)ような内部リンクも、見た目と操作性をそろえておくと安心です。`,
    publishedAt: "2026-06-18T00:00:00.000Z",
    updatedAt: "2026-06-20T00:00:00.000Z",
    leadingImage: {
      url: "/image/logo/prof-cat.svg",
      alt: "rixia.devの猫ロゴ",
      width: 124,
      height: 80,
    },
    tags: [
      { id: "design", label: "Design" },
      { id: "frontend", label: "Frontend" },
    ],
  },
  {
    slug: "small-kotlin-workflow",
    title: "小さく始めるKotlinの開発フロー",
    description: "変更を小さく保ち、検証を早く回すための個人的な手順です。",
    body: `## 先に確認したいこと

作業を始める前に、変更範囲と確認コマンドを決めておきます。

### 変更後の確認

1. 静的解析
2. 型検査
3. 対象を絞ったテスト

~~~kotlin
fun main() {
  println("small steps")
}
~~~

外部の参考資料は[公式ドキュメント](https://kotlinlang.org/)を確認します。`,
    publishedAt: "2026-05-28T00:00:00.000Z",
    updatedAt: "2026-05-29T00:00:00.000Z",
    leadingImage: null,
    tags: [
      { id: "kotlin", label: "Kotlin" },
      { id: "workflow", label: "Workflow" },
    ],
  },
];

export const memoryScribbles: Scribble[] = [
  {
    id: "local-scribble-1",
    title: "ローカルプレビュー",
    body: "Contentfulの認証情報なしでも、レイアウトとテーマを確認できます。",
    createdAt: "2026-07-01T00:00:00.000Z",
    updatedAt: "2026-07-05T00:00:00.000Z",
  },
  {
    id: "local-scribble-2",
    title: "Keepみたいなカード",
    body: "文章量が違っても、カードが途中で切れずに自然に積まれると読みやすい。短いメモと少し長めの記録が混ざっていても、視線を迷わせないレイアウトにしたい。",
    createdAt: "2026-06-30T00:00:00.000Z",
    updatedAt: "2026-07-04T00:00:00.000Z",
  },
  {
    id: "local-scribble-3",
    title: "今日の気づき",
    body: "余白は情報の間を静かに整えてくれる。",
    createdAt: "2026-06-28T00:00:00.000Z",
    updatedAt: "2026-07-03T00:00:00.000Z",
  },
  {
    id: "local-scribble-4",
    title: "読み終えたあと",
    body: "記事の末尾には、次に読む記事と一覧への帰り道があると安心する。操作を増やしすぎず、必要な道だけを残す。",
    createdAt: "2026-06-25T00:00:00.000Z",
    updatedAt: "2026-07-02T00:00:00.000Z",
  },
  {
    id: "local-scribble-5",
    title: "猫の区切り線",
    body: "昔からのモチーフは、少しずつ整えながら残していきたい。",
    createdAt: "2026-06-20T00:00:00.000Z",
    updatedAt: "2026-07-01T00:00:00.000Z",
  },
  {
    id: "local-scribble-6",
    title: "メモの置き場所",
    body: "完成していない考えも、いったん置いておける場所があると次の作業が軽くなる。",
    createdAt: "2026-06-18T00:00:00.000Z",
    updatedAt: "2026-06-30T00:00:00.000Z",
  },
];
