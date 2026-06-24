import { Stage } from '../types';

export const STAGES: Stage[] = [
  {
    id: 1,
    name: "賢を見る",
    kanbun: "見賢",
    meaning: "賢（けん）を見る（優れた人を見習う）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "見", okurigana: "る", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「見」の下 of 文字から返って読むために、ここにギミックが必要です。" },
      { id: 2, char: "賢", okurigana: "を", level: "地下2階 (B2F)", correctGimmicks: [], hint: "「賢」は返り点なしで、最初にそのまま読みます。" }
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
      { id: 1, char: "不", okurigana: "ず", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「読（レ）」から戻って「ず」と読むために、ここにレ点が必要です。" },
      { id: 2, char: "読", okurigana: "ま", level: "地下2階 (B2F)", correctGimmicks: ["re"], hint: "「読む」という動詞。目的語「書」を読んだ後に、ここに戻ります。" },
      { id: 3, char: "書", okurigana: "を", level: "地下3階 (B3F)", correctGimmicks: [], hint: "「書（本）」は目的語。最初にここから読み進めます。" }
    ],
    correctOrder: [3, 2, 1] // 書 (3) -> 読 (2) -> 不 (1)
  },
  {
    id: 3,
    name: "百聞は一見に如かず",
    kanbun: "百聞不如一見",
    meaning: "百聞（ひゃくぶん）は一見（いっけん）に如（し）かず（百回聞くより一回見る方が勝る）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "百", level: "地下1階 (B1F)", correctGimmicks: [], hint: "主語「百聞」の最初の文字。そのまま上から読みます。" },
      { id: 2, char: "聞", okurigana: "は", level: "地下2階 (B2F)", correctGimmicks: [], hint: "「百聞」の2文字目。そのまま読みます。" },
      { id: 3, char: "不", okurigana: "ず", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「如（ニ）」から返って「ず」と読むため、ここにレ点が必要です。" },
      { id: 4, char: "如", okurigana: "か", level: "地下4階 (B4F)", correctGimmicks: ["ni"], hint: "「如（し）く」は動詞。目的語である「一見」を読んだ後に戻るため、二点が必要です。" },
      { id: 5, char: "一", level: "地下5階 (B5F)", correctGimmicks: [], hint: "「一見」の最初の文字。上から読み進めます。" },
      { id: 6, char: "見", okurigana: "に", level: "地下6階 (B6F)", correctGimmicks: ["ichi"], hint: "「一見」を読み終えたら、動詞「如（二）」に戻るため、ここに一点が必要です。" }
    ],
    correctOrder: [1, 2, 5, 6, 4, 3] // 百 (1) -> 聞 (2) -> 一 (5) -> 見 (6) -> 如 (4) -> 不 (3)
  },
  {
    id: 4,
    name: "先んずれば人を制す",
    kanbun: "先則制人",
    meaning: "先（さき）んずれば則（すなわ）ち人（ひと）を制（せい）す（人より先に行動すれば、相手を圧倒して支配できる）",
    mode: 'kundoku',
    chars: [
      { id: 1, char: "先", okurigana: "んずれば", level: "地下1階 (B1F)", correctGimmicks: [], hint: "「先んずれば」は主語節。そのまま上から読みます。" },
      { id: 2, char: "則", okurigana: "ち", level: "地下2階 (B2F)", correctGimmicks: [], hint: "「則ち（すなわち）」は接続詞。そのまま読みます。" },
      { id: 3, char: "制", okurigana: "す", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「制す（支配する）」は動詞。下の目的語「人」を読んだあとに戻るので、レ点が必要です。" },
      { id: 4, char: "人", okurigana: "を", level: "地下4階 (B4F)", correctGimmicks: [], hint: "「人（ひと）」は目的語。ここを読んでから「制」へ戻ります。" }
    ],
    correctOrder: [1, 2, 4, 3] // 先 (1) -> 則 (2) -> 人 (4) -> 制 (3)
  },
  {
    id: 5,
    name: "読書を好まず",
    kanbun: "不好読書",
    meaning: "読書（どくしょ）を好（この）まず（本を読むことを好まない）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "不", okurigana: "ず", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「好（二）」から戻って「ず」と読むために、ここにレ点が必要です。" },
      { id: 2, char: "好", okurigana: "ま", level: "地下2階 (B2F)", correctGimmicks: ["ni"], hint: "「好む」は動詞。目的句「読書」が読まれた後に戻るので、二点が必要です。" },
      { id: 3, char: "読", level: "地下3階 (B3F)", correctGimmicks: [], hint: "「読書」は上から下へそのまま読み進めるので、ここに返り点は不要です。" },
      { id: 4, char: "書", okurigana: "を", level: "地下4階 (B4F)", correctGimmicks: ["ichi"], hint: "「書」を読んだ後、「好（二）」に戻るため、ここに一点が必要です。" }
    ],
    correctOrder: [3, 4, 2, 1] // 読 (3) -> 書 (4) -> 好 (2) -> 不 (1)
  },
  {
    id: 6,
    name: "温故知新",
    kanbun: "温故知新",
    meaning: "故（ふる）きを温（あたた）めて新（あたら）しきを知（し）る（昔のことを学んで新しい知識を得る）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "温", okurigana: "めて", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「故（ふるき）」を読んだ後に「温（温めて）」に戻るため、ここにレ点が必要です。" },
      { id: 2, char: "故", okurigana: "きを", level: "地下2階 (B2F)", correctGimmicks: [], hint: "「故き」は目的語。最初にここから読み始めます。" },
      { id: 3, char: "知", okurigana: "る", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「新（新しき）」を読んだ後に「知（知る）」に戻るため、ここにレ点が必要です。" },
      { id: 4, char: "新", okurigana: "しきを", level: "地下4階 (B4F)", correctGimmicks: [], hint: "「新しき」は目的語。このセクションで最初に読みます。" }
    ],
    correctOrder: [2, 1, 4, 3] // 故 (2) -> 温 (1) -> 新 (4) -> 知 (3)
  },
  {
    id: 7,
    name: "良薬は口に苦し",
    kanbun: "良薬苦口",
    meaning: "良薬（りょうやく）は口（くち）に苦（にが）し（よい薬は口に苦いが、病気には効く）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "良", level: "地下1階 (B1F)", correctGimmicks: [], hint: "主語「良薬」の最初の文字。そのまま上から読みます。" },
      { id: 2, char: "薬", okurigana: "は", level: "地下2階 (B2F)", correctGimmicks: [], hint: "「良薬」の2文字目。そのまま読みます。" },
      { id: 3, char: "苦", okurigana: "し", level: "地下3階 (B3F)", correctGimmicks: ["re"], hint: "「口に苦し」を「口（補語）に苦（動詞）し」と読み返すため、ここにレ点が必要です。" },
      { id: 4, char: "口", okurigana: "に", level: "地下4階 (B4F)", correctGimmicks: [], hint: "「口（くち）に」を先に読んでから、上の「苦し」に戻ります。" }
    ],
    correctOrder: [1, 2, 4, 3] // 良 (1) -> 薬 (2) -> 口 (4) -> 苦 (3)
  },
  {
    id: 8,
    name: "天を怨まず",
    kanbun: "不怨天",
    meaning: "天（てん）を怨（うら）まず（自分の不遇を天のせいにしない）",
    mode: 'haichi',
    chars: [
      { id: 1, char: "不", okurigana: "ず", level: "地下1階 (B1F)", correctGimmicks: ["re"], hint: "「怨（レ）」から戻って「ず」と読むために、ここにレ点が必要です。" },
      { id: 2, char: "怨", okurigana: "ま", level: "地下2階 (B2F)", correctGimmicks: ["re"], hint: "「怨む」は動詞。目的語「天」を読んだ後に戻るため、ここにレ点が必要です。" },
      { id: 3, char: "天", okurigana: "を", level: "地下3階 (B3F)", correctGimmicks: [], hint: "目的語「天（てん）」は、返り点なしで最初にそのまま読みます。" }
    ],
    correctOrder: [3, 2, 1] // 天 (3) -> 怨 (2) -> 不 (1)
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
