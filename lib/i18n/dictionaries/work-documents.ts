// 本文のひとかたまり
export type DocumentPart =
  | { kind: "text"; lines: string[] }                            // 文章。1要素が1行
  | { kind: "list"; items: string[] }                            // 箇条書き
  | { kind: "colors"; items: { code: string; name: string }[] }; // 色見本

// 小見出しと、その下の本文
export type DocumentTopic = {
  label: string;
  parts: DocumentPart[];
};

export type WorkDocument = {
  name: string; // タブに出す名前
  topics: DocumentTopic[];
};

// 作品の制作資料。タブの並び順に定義する
export const workDocuments: WorkDocument[] = [
  {
    name: "プロジェクト概要",
    topics: [
      {
        label: "制作物",
        parts: [
          { kind: "text", lines: ["架空ゲーム『ECLIPSE: GHOST AWAKENING』発売後公式サイト"] },
        ],
      },
      {
        label: "コンセプト、目的",
        parts: [
          {
            kind: "text",
            lines: [
              "発売後もプレイヤーが安心して利用できる「公式情報ハブ」を構築する。",
              "シリーズファンにはアップデートやイベントなどの最新情報を正確かつ分かりやすく届け、",
              "新規ユーザーには世界観やゲーム内容を魅力的に伝え、継続的なプレイと購入につなげる。",
            ],
          },
          { kind: "text", lines: ["ユーザーが30秒以内に"] },
          {
            kind: "list",
            items: [
              "世界観が理解できる",
              "アクションゲームだと分かる",
              "最新NEWSを確認できる",
              "購入ページへ行ける",
            ],
          },
        ],
      },
      {
        label: "メインターゲット",
        parts: [
          { kind: "text", lines: ["20〜40代のアクションゲームファン・シリーズ経験者"] },
          {
            kind: "list",
            items: [
              "最新アップデートを確認したい",
              "DLC情報を知りたい",
              "世界観やキャラクター設定を深掘りしたい",
            ],
          },
        ],
      },
      {
        label: "サブターゲット",
        parts: [
          { kind: "text", lines: ["10〜20代の新規ユーザー"] },
          {
            kind: "list",
            items: [
              "実況動画やSNS、セールをきっかけに興味を持った",
              "「どんなゲームなのか」を短時間で理解したい",
              "購入判断につながる情報が欲しい",
            ],
          },
        ],
      },
    ],
  },
  {
    name: "ゲーム概要",
    topics: [
      {
        label: "ジャンル",
        parts: [
          {
            kind: "text",
            lines: [
              "SFアクションアドベンチャー",
              "圧倒的なスピード感のアクションと、重厚なストーリーが融合したシングルプレイアクションアドベンチャー",
            ],
          },
        ],
      },
      {
        label: "プラットフォーム",
        parts: [
          { kind: "text", lines: ["Nintendo Switch / Nintendo Switch 2 / PS5 / Xbox Series X|S / Steam"] },
        ],
      },
      {
        label: "世界観",
        parts: [
          { kind: "text", lines: ["テーマ：「存在を証明するものは何か」"] },
          {
            kind: "text",
            lines: [
              "人体の機械化が一般化した近未来。",
              "義体技術と人工知能は人類の生活に深く浸透し、人間は身体の一部、あるいはそのすべてを機械へ置き換えることさえ珍しくなくなっていた。",
              "都市には人間とアンドロイドが共存し、高度な都市AIによって交通、医療、治安、行政までもが管理されている。",
              "アンドロイドはどれほど人間に近い外見や感情表現を持っていても、法的には「道具」。",
            ],
          },
          {
            kind: "text",
            lines: [
              "ある日、世界中のネットワーク上で原因不明の現象が発生。人類の膨大な記憶・感情データから、偶発的に生まれた新たなデジタル生命体「Ghost」が出現する。",
            ],
          },
          {
            kind: "text",
            lines: [
              "Ghostはプログラムでもウイルスでもない。誰かの記憶や感情の断片が結びつき、人格を持った存在として目覚めた。",
              "彼らは肉体を持たないため、アンドロイドに同期・侵入し、身体を宿り木として生きることを選ぶ。",
            ],
          },
          {
            kind: "text",
            lines: [
              "Ghostと融合したアンドロイドは感情や個性に目覚めるが、人類はこれを「Ghost汚染」と恐れ、社会秩序を脅かす存在として隔離・回収されるようになる。",
            ],
          },
          {
            kind: "text",
            lines: [
              "主人公（プレイヤー）はC.S.B.特殊犯罪捜査部の捜査官として、Ghostが関係する事件を担当する。",
              "戦いを重ねるごとに、人間とアンドロイド、そしてGhostの境界は曖昧になっていく。プレイヤーは「解決すべき事件とは何なのか」という、答えのない問いに向き合うことになる。",
            ],
          },
        ],
      },
    ],
  },
  {
    name: "サイト概要",
    topics: [
      {
        label: "ページ構成",
        parts: [
          {
            kind: "list",
            items: [
              "TOPページ（HERO / NEWS / SYSTEM / MOVIE / ABOUT / CHARACTERS / PRODUCTS）",
              "製品ページ",
              "404・エラー画面",
            ],
          },
        ],
      },
      {
        label: "多言語対応",
        parts: [
          { kind: "text", lines: ["13言語、16の地域設定に対応。"] },
          {
            kind: "list",
            items: [
              "言語のないURLは、ブラウザの言語に合わせた言語のページへ自動で振り分ける",
              "アラビア語は、文を右から左へ組む",
            ],
          },
        ],
      },
      {
        label: "レスポンシブ",
        parts: [
          {
            kind: "list",
            items: [
              "スマホ基準で、761px以上はPC表示",
              "文字や余白は画面幅に比例させる",
            ],
          },
        ],
      },
      {
        label: "表示速度",
        parts: [
          {
            kind: "list",
            items: [
              "和文などのフォントは、ビルド前に使用文字だけのフォントを自動作成",
              "画像は対応ブラウザにAVIF / WebPで配信",
            ],
          },
        ],
      },
      {
        label: "アクセシビリティ",
        parts: [
          {
            kind: "list",
            items: [
              "OSで「動きを減らす」を設定している場合は、アニメーションを止める",
              "メニューやビューアーは、Escapeキーでも閉じられる",
              "画像の代替テキストも、言語ごとに翻訳している",
            ],
          },
        ],
      },
      {
        label: "検索・SNS対応",
        parts: [
          {
            kind: "list",
            items: [
              "ページごとに、正規URLと各言語版のURLを検索エンジンへ伝える",
              "SNSの共有カード（OGP）、サイトマップ、robots.txt、言語別のWebアプリマニフェストを用意",
            ],
          },
        ],
      },
    ],
  },
  {
    name: "デザインコンセプト",
    topics: [
      {
        label: "テーマ",
        parts: [
          { kind: "list", items: ["デジタル", "近未来", "スピーディー"] },
        ],
      },
      {
        label: "配色",
        parts: [
          {
            kind: "colors",
            items: [
              { code: "#F5F5F5", name: "白" },
              { code: "#252736", name: "黒" },
              { code: "#C6FF33", name: "ライム" },
              { code: "#7F3CEE", name: "紫" },
            ],
          },
          {
            kind: "text",
            lines: [
              "紫＝ゴースト 不気味な色",
              "ライム＝自然界で少ない色、デジタルなイメージ",
            ],
          },
        ],
      },
    ],
  },
];
