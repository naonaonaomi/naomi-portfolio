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
              "シリーズファンにはアップデートやイベントなどの最新情報を正確かつ分かりやすく届け、新規ユーザーには世界観やゲーム内容を魅力的に伝え、継続的なプレイと購入につなげる。",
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
      {
        label: "What is ECLIPSE?",
        parts: [
          {
            kind: "text",
            lines: [
              "C.S.B.特殊犯罪捜査部の捜査官として、Ghostが関与する事件を追う。",
              "現場に残された証拠を集め、記憶を辿り、容疑者を追跡する。",
              "その先で待ち受けるのは、単なる犯罪事件ではない。",
            ],
          },
        ],
      },
      {
        label: "難易度",
        parts: [
          {
            kind: "list",
            items: [
              "Casual – ストーリーをじっくり楽しみたいプレイヤー向け",
              "Normal – 本作の世界をバランスよく体験できる標準難易度",
              "Hard – 敵の攻撃を見極める、高度なアクションが求められる",
              "Nightmare – 一瞬の判断ミスも許されない、シリーズ経験者向け最高難易度",
            ],
          },
          { kind: "text", lines: ["初心者からハードコアアクションファンまで、それぞれのスタイルに合わせて楽しめる設計。"] },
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
              { code: "#7F3CEE", name: "差し色紫" },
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
