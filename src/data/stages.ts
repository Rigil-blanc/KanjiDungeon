import { Stage } from '../types';

export const STAGES: Stage[] = [
  // ----------------------------------------------------
  // 1. 訓読（くんどく）モード ステージ一覧（全8ステージ、ID 1〜8）
  // ----------------------------------------------------
  {
    id: 1,
    name: "賢を見る",
    kanbun: "見賢",
    meaning: "賢（けん）を見る（優れた人を見習う）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "見", okurigana: "る", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "基本のレ点。下の文字「賢」を読んでから一字戻ります。" },
      { id: 2, char: "賢", okurigana: "を", level: "地下2階 (B2F)", correctGimmicks: [], hint: "返り点なし。上からではなく、まずここから読み始めます。" }
    ],
    correctOrder: [2, 1] // 賢 (2) -> 見 (1)
  },
  {
    id: 2,
    name: "書を読まず",
    kanbun: "不読書",
    meaning: "書（しょ）を読（よ）まず（本を読まない）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "不", okurigana: "ず", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「読む」から戻って「ず」と読むために、ここにレ点が必要です。" },
      { id: 2, char: "読", okurigana: "ま", level: "地下2階 (B2F)", correctGimmicks: ["re"], hint: "「書」を読んでから「読む」へ戻るために、ここにレ点が必要です。" },
      { id: 3, char: "書", okurigana: "を", level: "地下3階 (B3F)", correctGimmicks: [], hint: "「書」は返り点なし。最初にここから読み始めます。" }
    ],
    correctOrder: [3, 2, 1] // 書 (3) -> 読 (2) -> 不 (1)
  },
  {
    id: 3,
    name: "先んずれば人を制す",
    kanbun: "先則制人",
    meaning: "先（さき）んずれば則（すなわ）ち人（ひと）を制（せい）す（他人より先に行動すれば相手を圧倒し、支配できる。）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "先", okurigana: "んずれば", level: "地下1階 (B1F)", correctGimmicks: [], hint: "前半は上からそのまま順に読みます。" },
      { id: 2, char: "則", okurigana: "ち", level: "地下2階 (B2F)", correctGimmicks: [], hint: "そのまま順に読みます。" },
      { id: 3, char: "制", okurigana: "す", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "動詞。下の「人」を読んだあとに戻るので、レ点が必要です。" },
      { id: 4, char: "人", okurigana: "を", level: "地下4階 (B4F)", correctGimmicks: [], hint: "「人」は目的語。ここから上の「制す」に戻ります。" }
    ],
    correctOrder: [1, 2, 4, 3] // 先 (1) -> 則 (2) -> 人 (4) -> 制 (3)
  },
  {
    id: 4,
    name: "虎の威を借る狐",
    kanbun: "狐借虎威",
    meaning: "虎（とら）の威（い）を借（か）る狐（きつね）（他人の権勢を笠に着て威張る小者のたとえ。）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "狐", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「借る」から一字戻って「きつね」と読みます。" },
      { id: 2, char: "借", okurigana: "る", level: "地下2階 (B2F)", correctGimmicks: ["ni"], hint: "動詞「借る」。目的句「虎の威を」のあとに戻るので、二点が必要です。" },
      { id: 3, char: "虎", okurigana: "の", level: "地下3階 (B3F)", correctGimmicks: [], hint: "「虎の威」の最初の文字。上から読み進めます。" },
      { id: 4, char: "威", okurigana: "を", level: "地下4階 (B4F)", correctGimmicks: ["ichi"], hint: "「威」を読んだ後、動詞の「借（二）」に戻るので、ここに一点が必要です。" }
    ],
    correctOrder: [3, 4, 2, 1] // 虎 (3) -> 威 (4) -> 借 (2) -> 狐 (1)
  },
  {
    id: 5,
    name: "死生命あり",
    kanbun: "死生命有",
    meaning: "死生（しせい）命（めい）あり（人の生き死には天命によって決まっており、人間の力ではどうにもできない。）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "死", level: "地下1階 (B1F)", correctGimmicks: [], hint: "「死生」の最初の文字。そのまま読みます。" },
      { id: 2, char: "生", okurigana: "は", level: "地下2階 (B2F)", correctGimmicks: [], hint: "「死生」の2文字目。そのまま読みます。" },
      { id: 3, char: "命", okurigana: "あり", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「有」から戻って「命」と読むため、ここにレ点が必要です。" },
      { id: 4, char: "有", level: "地下4階 (B4F)", correctGimmicks: [], hint: "動詞。ここを読んでから「命」に戻ります。" }
    ],
    correctOrder: [1, 2, 4, 3] // 死 (1) -> 生 (2) -> 有 (4) -> 命 (3)
  },
  {
    id: 6,
    name: "百聞は一見に如かず",
    kanbun: "百聞不如一見",
    meaning: "百聞（ひゃくぶん）は一見（いっけん）に如（し）かず（百回聞くよりも、たった一回自分の目で見る方がはるかに理解できる。）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "百", level: "地下1階 (B1F)", correctGimmicks: [], hint: "「百聞」の最初の文字。そのまま上から読みます。" },
      { id: 2, char: "聞", okurigana: "は", level: "地下2階 (B2F)", correctGimmicks: [], hint: "「百聞」の2文字目。そのまま読みます。" },
      { id: 3, char: "不", okurigana: "ず", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「如（ニ）」から戻って否定「ず」と読むため、ここにレ点が必要です。" },
      { id: 4, char: "如", okurigana: "か", level: "地下4階 (B4F)", correctGimmicks: ["ni"], hint: "動詞「如く」。目的句「一見に」を読んだ後に戻るので、二点が必要です。" },
      { id: 5, char: "一", level: "地下5階 (B5F)", correctGimmicks: [], hint: "「一見」の最初の文字。上から読み進めます。" },
      { id: 6, char: "見", okurigana: "に", level: "地下6階 (B6F)", correctGimmicks: ["ichi"], hint: "「見」を読んだ後、動詞「如（二）」に戻るため、ここに一点が必要です。" }
    ],
    correctOrder: [1, 2, 5, 6, 4, 3] // 百 (1) -> 聞 (2) -> 一 (5) -> 見 (6) -> 如 (4) -> 不 (3)
  },
  {
    id: 7,
    name: "蛇足を画く",
    kanbun: "為画蛇添足",
    meaning: "画蛇（がだ）を為（な）して足（あし）を添（そ）う（余計な付け足しをして、かえって全てを台無しにすること。）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "為", okurigana: "して", level: "地下1階 (B1F)", correctGimmicks: ["ni"], hint: "「為す」は動詞。目的句「画蛇を」を読んだ後に戻るので、二点が必要です。" },
      { id: 2, char: "画", level: "地下2階 (B2F)", correctGimmicks: [], hint: "目的句「画蛇」の最初の文字。上から読み進めます。" },
      { id: 3, char: "蛇", okurigana: "を", level: "地下3階 (B3F)", correctGimmicks: ["ichi"], hint: "「蛇」を読んだ後、動詞「為（二）」に戻るので、ここに一点が必要です。" },
      { id: 4, char: "添", okurigana: "う", level: "地下4階 (B4F)", correctGimmicks: ["re"], hint: "動詞。下の「足」を読んだあとに戻るので、レ点が必要です。" },
      { id: 5, char: "足", okurigana: "を", level: "地下5階 (B5F)", correctGimmicks: [], hint: "目的語。ここから上の「添う」に戻ります。" }
    ],
    correctOrder: [2, 3, 1, 5, 4] // 画 (2) -> 蛇 (3) -> 為 (1) -> 足 (5) -> 添 (4)
  },
  {
    id: 8,
    name: "少年老い易く学成り難し",
    kanbun: "少年易老学難成",
    meaning: "少年（しょうねん）老（お）い易（やす）く学（がく）成（な）り難（がた）し（若い時期はあっという間に過ぎ去って老いてしまうが、学問を修めることは非常に難しい。）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "少", level: "地下1階 (B1F)", correctGimmicks: [], hint: "そのまま上から読みます。" },
      { id: 2, char: "年", level: "地下2階 (B2F)", correctGimmicks: [], hint: "そのまま上から読みます。" },
      { id: 3, char: "易", okurigana: "く", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「老」を読んだあとに戻るので、レ点が必要です。" },
      { id: 4, char: "老", okurigana: "い", level: "地下4階 (B4F)", correctGimmicks: [], hint: "ここを読んでから「易く」に戻ります。" },
      { id: 5, char: "学", level: "地下5階 (B5F)", correctGimmicks: [], hint: "そのまま読みます。" },
      { id: 6, char: "難", okurigana: "し", level: "地下6階 (B6F)", correctGimmicks: ["re"], hint: "「成」を読んだあとに戻るので、レ点が必要です。" },
      { id: 7, char: "成", okurigana: "り", level: "地下7階 (B7F)", correctGimmicks: [], hint: "ここを読んでから「難し」に戻ります。" }
    ],
    correctOrder: [1, 2, 4, 3, 5, 7, 6] // 少 (1) -> 年 (2) -> 老 (4) -> 易 (3) -> 学 (5) -> 成 (7) -> 難 (6)
  },

  // ----------------------------------------------------
  // 2. 配置（はいち）モード ステージ一覧（全8ステージ、ID 9〜16）
  // ----------------------------------------------------
  {
    id: 9,
    name: "天を怨まず",
    kanbun: "不怨天",
    meaning: "天（てん）を怨（うら）まず（自分の不遇を天や運命のせいにしない。）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "不", okurigana: "ず", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「怨」から戻って「ず」と読むために、ここにレ点が必要です。" },
      { id: 2, char: "怨", okurigana: "ま", level: "地下2階 (B2F)", correctGimmicks: ["re"], hint: "目的語「天」を読んだ後に戻るので、ここにもレ点が必要です。" },
      { id: 3, char: "天", okurigana: "を", level: "地下3階 (B3F)", correctGimmicks: [], hint: "目的語「天」は、返り点なしで最初にそのまま読みます。" }
    ],
    correctOrder: [3, 2, 1] // 天 (3) -> 怨 (2) -> 不 (1)
  },
  {
    id: 10,
    name: "読書を好まず",
    kanbun: "不好読書",
    meaning: "読書（どくしょ）を好（この）まず（本を読むことを好まない。）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "不", okurigana: "ず", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「好（二）」から戻って「ず」と読むために、ここにレ点が必要です。" },
      { id: 2, char: "好", okurigana: "ま", level: "地下2階 (B2F)", correctGimmicks: ["ni"], hint: "動詞「好む」。目的句「読書」が読まれた後に戻るので、二点が必要です。" },
      { id: 3, char: "読", level: "地下3階 (B3F)", correctGimmicks: [], hint: "「読書」は上から下へそのまま読み進めるので、ここに返り点は不要です。" },
      { id: 4, char: "書", okurigana: "を", level: "地下4階 (B4F)", correctGimmicks: ["ichi"], hint: "「書」を読んだ後、「好（二）」に戻るため、ここに一点が必要です。" }
    ],
    correctOrder: [3, 4, 2, 1] // 読 (3) -> 書 (4) -> 好 (2) -> 不 (1)
  },
  {
    id: 11,
    name: "温故知新",
    kanbun: "温故知新",
    meaning: "故（ふる）きを温（あたた）めて新（あたら）しきを知（し）る（昔のことを学んで新しい知識を得る。）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "温", okurigana: "めて", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「故」を読んだ後に「温」に戻るので、レ点が必要です。" },
      { id: 2, char: "故", okurigana: "きを", level: "地下2階 (B2F)", correctGimmicks: [], hint: "目的語。最初にここから読み始めます。" },
      { id: 3, char: "知", okurigana: "る", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「新」を読んだ後に「知」に戻るので、レ点が必要です。" },
      { id: 4, char: "新", okurigana: "しきを", level: "地下4階 (B4F)", correctGimmicks: [], hint: "目的語。後半のセクションで最初に読みます。" }
    ],
    correctOrder: [2, 1, 4, 3] // 故 (2) -> 温 (1) -> 新 (4) -> 知 (3)
  },
  {
    id: 12,
    name: "良薬は口に苦し",
    kanbun: "良薬苦口",
    meaning: "良薬（りょうやく）は口（くち）に苦（にが）し（よい薬は口に苦いが、病気には効く。）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "良", level: "地下1階 (B1F)", correctGimmicks: [], hint: "主語「良薬」の最初の文字。そのまま読みます。" },
      { id: 2, char: "薬", okurigana: "は", level: "地下2階 (B2F)", correctGimmicks: [], hint: "そのまま読みます。" },
      { id: 3, char: "苦", okurigana: "し", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「口」を先に読んでから上の「苦し」に戻るので、ここにレ点が必要です。" },
      { id: 4, char: "口", okurigana: "に", level: "地下4階 (B4F)", correctGimmicks: [], hint: "ここを読んでから、上の「苦し」に戻ります。" }
    ],
    correctOrder: [1, 2, 4, 3] // 良 (1) -> 薬 (2) -> 口 (4) -> 苦 (3)
  },
  {
    id: 13,
    name: "舟に刻みて剣を求む",
    kanbun: "刻舟求剣",
    meaning: "舟（ふね）に刻（きざ）みて剣（けん）を求（もと）む（時代の変化に気づかず、古い頑なな方法にこだわり続ける愚かさ。）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "刻", okurigana: "みて", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「舟」を読んだ後に「刻」に戻るので、レ点が必要です。" },
      { id: 2, char: "舟", okurigana: "に", level: "地下2階 (B2F)", correctGimmicks: [], hint: "目的語。ここから読み始めます。" },
      { id: 3, char: "求", okurigana: "む", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「剣」を読んだ後に「求」に戻るので、レ点が必要です。" },
      { id: 4, char: "剣", okurigana: "を", level: "地下4階 (B4F)", correctGimmicks: [], hint: "目的語。後半セクションで最初に読みます。" }
    ],
    correctOrder: [2, 1, 4, 3] // 舟 (2) -> 刻 (1) -> 剣 (4) -> 求 (3)
  },
  {
    id: 14,
    name: "学びて時にこれを習う",
    kanbun: "学而時習之",
    meaning: "学（まな）びて時（とき）にこれ（之）を習（なら）う（習ったことを何度も適切な機会に復習すること。※「而」は置き字のため読まない）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "学", okurigana: "びて", level: "地下1階 (B1F)", correctGimmicks: [], hint: "そのまま最初に読みます。" },
      { id: 2, char: "而", level: "地下2階 (B2F)", correctGimmicks: ["okiji_block"], hint: "「而」は置き字（読まない字）です。置き字封鎖ツールで封鎖してください。" },
      { id: 3, char: "時", okurigana: "に", level: "地下3階 (B3F)", correctGimmicks: [], hint: "そのまま読みます。" },
      { id: 4, char: "習", okurigana: "う", level: "地下4階 (B4F)", correctGimmicks: ["re"], hint: "「之」を読んだあとに戻るので、レ点が必要です。" },
      { id: 5, char: "之", okurigana: "を", level: "地下5階 (B5F)", correctGimmicks: [], hint: "ここを読んでから「習う」に戻ります。" }
    ],
    correctOrder: [1, 3, 5, 4] // 学 (1) -> 時 (3) -> 之 (5) -> 習 (4)  (※而 (2) は読まない置き字)
  },
  {
    id: 15,
    name: "過ちて改めざる是を過ちと謂う",
    kanbun: "過而不改是謂過矣",
    meaning: "過（あやま）ちて改（あらた）めざる是（これ）を過（あやま）ちと謂（い）う（間違いを犯しながらも、それを改めようとしないことこそが、本当の「過ち」である。※「画」「矣」は置き字のため読まない）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "過", okurigana: "ちて", level: "地下1階 (B1F)", correctGimmicks: [], hint: "そのまま読みます。" },
      { id: 2, char: "而", level: "地下2階 (B2F)", correctGimmicks: ["okiji_block"], hint: "接続詞「而」は読まない置き字です。封鎖アイテムで閉じてください。" },
      { id: 3, char: "不", okurigana: "ざる", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「改」を読んだ後に戻るので、レ点が必要です。" },
      { id: 4, char: "改", okurigana: "め", level: "地下4階 (B4F)", correctGimmicks: [], hint: "ここを読んでから「不」に戻ります。" },
      { id: 5, char: "是", okurigana: "を", level: "地下5階 (B5F)", correctGimmicks: [], hint: "指示語「是」。そのまま上から読みます。" },
      { id: 6, char: "謂", okurigana: "う", level: "地下6階 (B6F)", correctGimmicks: ["re"], hint: "動詞「謂う」。下の目的語「過」を読んだ後に戻るので、レ点が必要です。" },
      { id: 7, char: "過", okurigana: "ちと", level: "地下7階 (B7F)", correctGimmicks: [], hint: "ここを読んでから「謂う」に戻ります。" },
      { id: 8, char: "矣", level: "地下8階 (B8F)", correctGimmicks: ["okiji_block"], hint: "文末助詞「矣」は読まない置き字です。封鎖アイテムで閉じてください。" }
    ],
    correctOrder: [1, 4, 3, 5, 7, 6] // 過 (1) -> 改 (4) -> 不 (3) -> 是 (5) -> 過 (7) -> 謂 (6) (※而 (2) と矣 (8) は読まない)
  },
  {
    id: 16,
    name: "己の欲せざる所は人に施すこと勿れ",
    kanbun: "己所不欲勿施於人",
    meaning: "己（おのれ）の欲（ほっ）せざる所（ところ）は人（ひと）に施（ほどこ）すこと勿（なか）れ（自分が人からされたくないと思うことは、決して他人に対しても行ってはならない。※「於」は置き字のため読まない）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "己", level: "地下1階 (B1F)", correctGimmicks: [], hint: "主語.そのまま上から読みます。" },
      { id: 2, char: "所", okurigana: "は", level: "地下2階 (B2F)", correctGimmicks: ["re"], hint: "「欲せざる所」の「所」。すぐ下の「不」から戻るため、レ点が必要です。" },
      { id: 3, char: "不", okurigana: "ざる", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「欲」を読んだあとに戻るので、レ点が必要です。" },
      { id: 4, char: "欲", okurigana: "せ", level: "地下4階 (B4F)", correctGimmicks: [], hint: "「欲せざる」の「欲」。そのまま読みます。" },
      { id: 5, char: "勿", okurigana: "れ", level: "地下5階 (B5F)", correctGimmicks: ["re"], hint: "「勿れ」は禁止。すぐ下の「施」を読んだ後に戻るので、レ点が必要です。" },
      { id: 6, char: "施", okurigana: "すこと", level: "地下6階 (B6F)", correctGimmicks: ["ni"], hint: "動詞「施す」。下の「人」を読んだあとに戻るため、二点が必要です。" },
      { id: 7, char: "於", level: "地下7階 (B7F)", correctGimmicks: ["okiji_block"], hint: "前置詞「於」は置き字です。封鎖アイテムで閉じてください。" },
      { id: 8, char: "人", okurigana: "に", level: "地下8階 (B8F)", correctGimmicks: ["ichi"], hint: "「人」を読んだあと上の「施」および「勿」に戻るので、ここに一点が必要です。（※「於」は置き字のため無視されます）" }
    ],
    correctOrder: [1, 4, 3, 2, 8, 6, 5] // 己 (1) -> 欲 (4) -> 不 (3) -> 所 (2) -> 人 (8) -> 施 (6) -> 勿 (5) (※於 (7) は読まない)
  }
];

export const GIMMICK_LIST = [
  { type: 're', label: "レ点", symbol: "レ", color: "text-red-500 border-red-500 bg-red-950/20" },
  { type: 'ichi', label: "一点", symbol: "一", color: "text-blue-500 border-blue-500 bg-blue-950/20" },
  { type: 'ni', label: "二点", symbol: "二", color: "text-green-500 border-green-500 bg-green-950/20" },
  { type: 'san', label: "三点", symbol: "三", color: "text-purple-500 border-purple-500 bg-purple-950/20" },
  { type: 'jyou', label: "上点", symbol: "上", color: "text-amber-500 border-amber-500 bg-amber-950/20" },
  { type: 'ge', label: "下点", symbol: "下", color: "text-pink-500 border-pink-500 bg-pink-950/20" }
] as const;
