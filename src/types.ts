export type GameMode = 'kundoku' | 'haichi';

export interface Stage {
  id: number;
  name: string;
  kanbun: string; // 白文 (例: "不読書")
  meaning: string; // 意味・書き下し文
  mode: GameMode;
  chars: {
    id: number; // 1-indexed (上から1, 2, 3...)
    char: string;
    okurigana?: string; // 送り仮名 (例: "る", "ず")
    level: string; // "B1F", "B2F" etc.
    defaultRe?: string; // 訓読モード用のデフォルト返り点
    correctGimmicks: string[]; // 配置モードの正解ギミックリスト (例: ["re", "ichi"])
    hint: string;
  }[];
  correctOrder: number[]; // 読むべき順番のchar idの配列 (例: [3, 2, 1])
}

export type GimmickType = 're' | 'ichi' | 'ni' | 'san' | 'jyou' | 'ge' | 'okiji_block';

export interface GimmickItem {
  type: GimmickType;
  label: string;
  symbol: string;
  color: string;
}

export interface PlayerData {
  clearedStagesKundoku: number[];
  unlockedMaxStageKundoku: number;
  clearedStagesHaichi: number[];
  unlockedMaxStageHaichi: number;
  currentMode: GameMode;
}
