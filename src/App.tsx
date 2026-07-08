import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Layers, 
  Gamepad2, 
  Heart, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  Play, 
  BookMarked, 
  Award,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Trash2,
  Lock,
  FastForward,
  Info,
  HelpCircle,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STAGES, GIMMICK_LIST } from './data/stages';
import { Stage, GimmickType, PlayerData, GameMode } from './types';



// ==========================================
// ゲームデータのインポート
// ==========================================



// 紙吹雪・お祝いきらきらエフェクト (左右のクラッカーから斜めに打ち上がる演出)
const ConfettiEffect = () => {
  const [particles, setParticles] = useState<Array<{
    id: number;
    side: 'left' | 'right';
    startX: string;
    startY: string;
    midX: string;
    midY: string;
    endX: string;
    endY: string;
    size: number;
    color: string;
    delay: number;
    duration: number;
    rotate: number;
  }>>([]);

  useEffect(() => {
    const colors = [
      'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]', 
      'bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]', 
      'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]', 
      'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]', 
      'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]', 
      'bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.8)]', 
      'bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)]'
    ];
    
    const newParticles: typeof particles = [];
    // 左右それぞれ35個ずつ、計70個の紙吹雪を生成
    for (let i = 0; i < 70; i++) {
      const side = i < 35 ? 'left' : 'right';
      // 左側からは右上方向 (-15度〜-75度)、右側からは左上方向 (-105度〜-165度)
      const angle = side === 'left' 
        ? -15 - Math.random() * 60 
        : -105 - Math.random() * 60;
      const rad = (angle * Math.PI) / 180;
      const speed = 45 + Math.random() * 55; // 初速
      
      const startX = side === 'left' ? -5 : 105;
      const startY = 105;
      
      // 斜め打ち上げシミュレーション
      const vx = Math.cos(rad) * speed;
      const vy = Math.sin(rad) * speed;
      
      // 放物線の頂点
      const midX = startX + vx * 0.45;
      const midY = Math.max(5, startY + vy * 0.45); // 打ち上げる高さ
      
      // 最終的に重力で落ちて消える位置
      const endX = midX + vx * 0.55 + (Math.random() * 20 - 10);
      const endY = 120; // 画面最下部より下
      
      newParticles.push({
        id: i,
        side,
        startX: `${startX}%`,
        startY: `${startY}%`,
        midX: `${midX}%`,
        midY: `${midY}%`,
        endX: `${endX}%`,
        endY: `${endY}%`,
        size: Math.random() * 8 + 6, // 6px ~ 14px
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.3, // 発射タイミングの微細なばらつき
        duration: 1.8 + Math.random() * 1.6, // 落下までの秒数
        rotate: Math.random() * 360,
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: p.startX, y: p.startY, scale: 0, opacity: 1, rotate: p.rotate }}
          animate={{
            x: [p.startX, p.midX, p.endX],
            y: [p.startY, p.midY, p.endY],
            scale: [0, 1.2, 1, 0.4],
            opacity: [1, 1, 0.8, 0],
            rotate: [p.rotate, p.rotate + 240, p.rotate + 600]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeOut"
          }}
          className={`absolute rounded-sm ${p.color}`}
          style={{
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  );
};

export default function App() {

  // --- ゲーム進行状態 ---

  const [gameState, setGameState] = useState<'title' | 'select' | 'play'>('title');
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [viewMeaningStage, setViewMeaningStage] = useState<Stage | null>(null); // クリア済ステージの意味を閲覧する用
  const [currentMode, setCurrentMode] = useState<GameMode>('haichi'); // デフォルトは配置
  const [filterMode, setFilterMode] = useState<'kundoku' | 'haichi'>('kundoku');

  // --- セーブデータ (Player Progress) ---
  const [playerData, setPlayerData] = useState<PlayerData>({
    clearedStagesKundoku: [],
    unlockedMaxStageKundoku: 1,
    clearedStagesHaichi: [],
    unlockedMaxStageHaichi: 9,
    currentMode: 'haichi'
  });
  const [isConfirmingReset, setIsConfirmingReset] = useState(false);

  // --- 訓読モードプレイ状態 ---
  const [kPlayerPos, setKPlayerPos] = useState<number | null>(null); // nullは地上
  const [kHistory, setKHistory] = useState<number[]>([]); // 読んだ順の char.id 配列
  const [kLife, setKLife] = useState<number>(3);
  const [kMessage, setKMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' }>({
    text: "地上から出発します。正しい漢字の順番で下層をタッチしてください。",
    type: 'info'
  });
  const [kGameOver, setKGameOver] = useState(false);
  const [kGameClear, setKGameClear] = useState(false);

  // --- 配置モードプレイ状態 ---
  // 各文字(char id)に置かれたギミックの配列
  const [placedGimmicks, setPlacedGimmicks] = useState<Record<number, GimmickType[]>>({});
  const [activeGimmick, setActiveGimmick] = useState<GimmickType | null>(null);
  const [npcPos, setNpcPos] = useState<number | null>(null); // nullは地上, 1, 2, 3... は char id
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationSpeed, setSimulationSpeed] = useState<number>(1); // 1x, 2x, 4x
  const [hLife, setHLife] = useState<number>(3);
  const [hGameOver, setHGameOver] = useState(false);
  const [hGameClear, setHGameClear] = useState(false);
  const [haichiMessage, setHaichiMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' }>({
    text: "インベントリからギミックを選び、文字の左下のスロットに配置してください。",
    type: 'info'
  });
  
  // ドラッグ＆ドロップ用状態
  const [draggingGimmick, setDraggingGimmick] = useState<GimmickType | null>(null);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null); // ホバー中の char id
  const containerRef = useRef<HTMLDivElement>(null);

  // ワープエフェクト用の位置
  const [warpTrigger, setWarpTrigger] = useState<{from: number | null, to: number | null, key: number}>({from: null, to: null, key: 0});

  // 各ギミックの現在配置されている個数
  const getPlacedGimmickCount = (type: GimmickType): number => {
    let count = 0;
    Object.values(placedGimmicks).forEach((list) => {
      count += (list as GimmickType[]).filter(g => g === type).length;
    });
    return count;
  };

  // 各ギミックのステージクリアに必要な個数
  const getRequiredGimmickCount = (type: GimmickType): number => {
    if (!selectedStage) return 0;
    return selectedStage.chars.reduce((acc: number, curr) => {
      const count = curr.correctGimmicks.filter((g: string) => g === type).length;
      return acc + count;
    }, 0);
  };

  // セーブデータのロード
  useEffect(() => {
    const saved = localStorage.getItem('kanbun_dungeon_save_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // 旧データ（clearedStages などの形式）からのマイグレーション
        const migrated: PlayerData = {
          clearedStagesKundoku: parsed.clearedStagesKundoku || (parsed.clearedStages ? parsed.clearedStages.filter((id: number) => {
            const stg = STAGES.find(s => s.id === id);
            return stg?.mode === 'kundoku';
          }) : []),
          unlockedMaxStageKundoku: parsed.unlockedMaxStageKundoku || (parsed.unlockedMaxStage && parsed.unlockedMaxStage <= 8 ? parsed.unlockedMaxStage : 1),
          clearedStagesHaichi: parsed.clearedStagesHaichi || (parsed.clearedStages ? parsed.clearedStages.filter((id: number) => {
            const stg = STAGES.find(s => s.id === id);
            return stg?.mode === 'haichi';
          }) : []),
          unlockedMaxStageHaichi: parsed.unlockedMaxStageHaichi || (parsed.unlockedMaxStage && parsed.unlockedMaxStage >= 9 ? parsed.unlockedMaxStage : 9),
          currentMode: parsed.currentMode || 'haichi'
        };
        setPlayerData(migrated);
        setCurrentMode(migrated.currentMode || 'haichi');
      } catch (e) {
        console.error("Failed to load save data", e);
      }
    }
  }, []);

  // --- ステージ開始・プレイ状態の初期化 ---
  const startStage = (stage: Stage) => {
    setSelectedStage(stage);
    setCurrentMode(stage.mode);
    setGameState('play');

    // 訓読モードの初期化
    if (stage.mode === 'kundoku') {
      setKPlayerPos(null); // 地上スタート
      setKHistory([]);
      setKLife(3);
      setKGameOver(false);
      setKGameClear(false);
      setKMessage({
        text: "地上から出発します。正しい漢字の順番で下層をタッチしてください。",
        type: 'info'
      });
    } 
    // 配置モードの初期化
    else {
      setPlacedGimmicks({});
      setActiveGimmick(null);
      setNpcPos(null); // 地上スタート
      setIsSimulating(false);
      setSimulationSpeed(1);
      setHLife(3);
      setHGameOver(false);
      setHGameClear(false);
      setHaichiMessage({
        text: "インベントリからギミックを選び、文字の左下のスロットに配置してください。",
        type: 'info'
      });
    }

    // ワープエフェクトの初期化
    setWarpTrigger({
      from: null,
      to: null,
      key: Date.now()
    });
  };

  // セーブデータの保存
  const saveProgress = (clearedId: number) => {
    setPlayerData(prev => {
      const mode = selectedStage?.mode || currentMode;
      let nextClearedKundoku = prev.clearedStagesKundoku || [];
      let nextClearedHaichi = prev.clearedStagesHaichi || [];
      let nextUnlockedKundoku = prev.unlockedMaxStageKundoku || 1;
      let nextUnlockedHaichi = prev.unlockedMaxStageHaichi || 9;

      if (mode === 'kundoku') {
        if (!nextClearedKundoku.includes(clearedId)) {
          nextClearedKundoku = [...nextClearedKundoku, clearedId];
        }
        // 訓読ステージ一覧から次のステージを探してアンロック
        const kundokuStages = STAGES.filter(s => s.mode === 'kundoku');
        const idx = kundokuStages.findIndex(s => s.id === clearedId);
        if (idx !== -1 && idx + 1 < kundokuStages.length) {
          const nextStageId = kundokuStages[idx + 1].id;
          nextUnlockedKundoku = Math.max(nextUnlockedKundoku, nextStageId);
        }
      } else {
        if (!nextClearedHaichi.includes(clearedId)) {
          nextClearedHaichi = [...nextClearedHaichi, clearedId];
        }
        // 配置ステージ一覧から次のステージを探してアンロック
        const haichiStages = STAGES.filter(s => s.mode === 'haichi');
        const idx = haichiStages.findIndex(s => s.id === clearedId);
        if (idx !== -1 && idx + 1 < haichiStages.length) {
          const nextStageId = haichiStages[idx + 1].id;
          nextUnlockedHaichi = Math.max(nextUnlockedHaichi, nextStageId);
        }
      }

      const updated: PlayerData = {
        clearedStagesKundoku: nextClearedKundoku,
        unlockedMaxStageKundoku: nextUnlockedKundoku,
        clearedStagesHaichi: nextClearedHaichi,
        unlockedMaxStageHaichi: nextUnlockedHaichi,
        currentMode: currentMode
      };
      
      localStorage.setItem('kanbun_dungeon_save_v1', JSON.stringify(updated));
      return updated;
    });
  };

  // セーブデータのリセット
  const handleResetSave = () => {
    localStorage.removeItem('kanbun_dungeon_save_v1');
    setPlayerData({
      clearedStagesKundoku: [],
      unlockedMaxStageKundoku: 1,
      clearedStagesHaichi: [],
      unlockedMaxStageHaichi: 9,
      currentMode: 'haichi'
    });
    setCurrentMode('haichi');
    setGameState('title');
    setIsConfirmingReset(false);
  };

  // 表示フィルター切り替え
  const handleToggleFilter = () => {
    setFilterMode(prev => prev === 'kundoku' ? 'haichi' : 'kundoku');
  };

  // 1. 訓読モードのロジック
  const handleKundokuStep = (charId: number) => {
    if (kGameOver || kGameClear || !selectedStage) return;

    // 現在のステップインデックス
    const currentStepIndex = kHistory.length;
    const expectedCharId = selectedStage.correctOrder[currentStepIndex];

    // ワープエフェクトのトリガー
    const prevPos = kPlayerPos;
    setWarpTrigger({
      from: prevPos,
      to: charId,
      key: Date.now()
    });

    if (charId === expectedCharId) {
      // 正解：ステップ進行
      const nextHistory = [...kHistory, charId];
      setKHistory(nextHistory);
      setKPlayerPos(charId);

      const charName = selectedStage.chars.find(c => c.id === charId)?.char || "";

      if (nextHistory.length === selectedStage.correctOrder.length) {
        setKGameClear(true);
        setKMessage({
          text: `見事クリア！「${charName}」に到達し、訓読が完成しました！「${selectedStage.meaning}」`,
          type: 'success'
        });
        saveProgress(selectedStage.id);
      } else {
        const nextTargetId = selectedStage.correctOrder[nextHistory.length];
        const nextTargetChar = selectedStage.chars.find(c => c.id === nextTargetId)?.char || "";
        setKMessage({
          text: `正解！「${charName}」へワープ。次は「${nextTargetChar}」を読んでください。`,
          type: 'success'
        });
      }
    } else {
      // 不正解：ライフ減少、差し戻し
      const nextLife = kLife - 1;
      setKLife(nextLife);

      if (nextLife <= 0) {
        setKGameOver(true);
        setKPlayerPos(null);
        setKMessage({
          text: "ライフが尽きました！作戦失敗、ゲームオーバーです。",
          type: 'error'
        });
      } else {
        // 1つ前の正しい階層に戻す
        const lastCorrectCharId = kHistory.length > 0 ? kHistory[kHistory.length - 1] : null;
        setKPlayerPos(lastCorrectCharId);
        setKMessage({
          text: "違います！順番が正しくありません。引き戻されました！",
          type: 'error'
        });
      }
    }
  };

  // 2. 配置モードのロジック
  // ギミック配置の共通ロジック
  const placeGimmick = (charId: number, type: GimmickType) => {
    if (!selectedStage) return;

    // 配置上限チェック
    const placedCount = getPlacedGimmickCount(type);
    const requiredCount = getRequiredGimmickCount(type);
    if (placedCount >= requiredCount) {
      const gimmickLabel = type === 'okiji_block' ? '置き字封鎖' : (GIMMICK_LIST.find(g => g.type === type)?.label || type);
      setHaichiMessage({
        text: `「${gimmickLabel}」はこれ以上配置できません（上限: ${requiredCount}個）`,
        type: 'error'
      });
      return;
    }

    setPlacedGimmicks(prev => {
      const current = prev[charId] || [];
      // 置き字ブロックはスロットに1個のみ、かつ他のギミックと同居不可
      if (type === 'okiji_block') {
        return { ...prev, [charId]: ['okiji_block'] };
      }
      // 通常ギミックの場合、okiji_block があれば上書き
      const filtered = current.filter(g => g !== 'okiji_block');
      return { ...prev, [charId]: [...filtered, type] };
    });

    setHaichiMessage({
      text: "ギミックを配置しました。クリア条件を満たすとシミュレーションを起動できます。",
      type: 'success'
    });
  };

  // ギミック解除
  const removeGimmickFromSlot = (charId: number, index: number) => {
    setPlacedGimmicks(prev => {
      const current = prev[charId] || [];
      const updated = [...current];
      updated.splice(index, 1);
      return { ...prev, [charId]: updated };
    });
    setHaichiMessage({
      text: "ギミックを解除しました。",
      type: 'success'
    });
  };

  // 配置モードのシミュレーション（仲間の移動）
  const runHaichiSimulation = async () => {
    if (!selectedStage || isSimulating) return;

    // 1. 必須ギミックの個数チェック
    let isAllMet = true;
    for (const gim of GIMMICK_LIST) {
      if (getPlacedGimmickCount(gim.type) < getRequiredGimmickCount(gim.type)) {
        isAllMet = false;
      }
    }
    const hasOkiji = selectedStage.chars.some(c => !selectedStage.correctOrder.includes(c.id));
    if (hasOkiji && getPlacedGimmickCount('okiji_block') < getRequiredGimmickCount('okiji_block')) {
      isAllMet = false;
    }

    if (!isAllMet) {
      setHaichiMessage({
        text: "インベントリのギミックをすべて正しいスロットに配置してください！",
        type: 'error'
      });
      return;
    }

    // シミュレーション開始
    setIsSimulating(true);
    setHGameOver(false);
    setHGameClear(false);
    setHaichiMessage({
      text: "シミュレーション出発！仲間がダンジョンを探索します...",
      type: 'success'
    });

    // 順に正しく読めているかチェック
    const steps = selectedStage.correctOrder;
    let success = true;

    for (let i = 0; i < steps.length; i++) {
      const targetCharId = steps[i];
      const targetChar = selectedStage.chars.find(c => c.id === targetCharId);

      // ディレイ（倍速対応）
      const delay = 1000 / simulationSpeed;
      await new Promise(resolve => setTimeout(resolve, delay));

      // 仲間の位置を移動
      setNpcPos(targetCharId);

      // 配置されたギミックが、正しい返り点/置き字と一致しているかチェック
      const placed = placedGimmicks[targetCharId] || [];
      const required = targetChar?.correctGimmicks || [];

      // 配列の要素比較（ソートして比較、レ点や一二点などの一致を確認）
      const isMatch = [...placed].sort().join(',') === [...required].sort().join(',');

      if (!isMatch) {
        success = false;
        setHGameOver(true);
        setIsSimulating(false);
        setHaichiMessage({
          text: `作戦失敗！「${targetChar?.char}」に配置されたギミックが間違っていたため、仲間は正しく読めませんでした！`,
          type: 'error'
        });
        return;
      }
    }

    // すべて正常に進んだ場合
    const delay = 1000 / simulationSpeed;
    await new Promise(resolve => setTimeout(resolve, delay));

    setHGameClear(true);
    setIsSimulating(false);
    setHaichiMessage({
      text: `シミュレーション成功！おめでとうございます！ステージ0${selectedStage.id} クリア！`,
      type: 'success'
    });
    saveProgress(selectedStage.id);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans select-none antialiased">
      {/* ヘッダー */}
      <header className="border-b border-neutral-900 bg-neutral-900/40 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-red-500" />
          <h1 className="text-sm font-serif font-black tracking-wider text-neutral-200">漢文ダンジョン</h1>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <div className="space-y-6">

            {/* ------------ タイトル画面 ------------ */}
            {gameState === 'title' && (
              <div className="max-w-md mx-auto my-12 text-center space-y-8 p-8 border border-neutral-900 bg-neutral-900/20 rounded-3xl backdrop-blur-sm relative overflow-hidden animate-fade-in">
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 shadow-lg">
                    <BookMarked className="w-8 h-8 animate-pulse" />
                  </div>
                  <h2 className="text-4xl font-serif font-black tracking-tight text-neutral-100">
                    漢文ダンジョン
                  </h2>
                  <p className="text-sm text-neutral-400 font-serif leading-relaxed max-w-xs mx-auto">
                    返り点を操り、漢文のダンジョンを攻略せよ。
                  </p>
                </div>

                <div className="space-y-3 pt-4">
                  <button
                    onClick={() => setGameState('select')}
                    className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl transition shadow-lg shadow-red-950/30 hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    ダンジョン探索を開始
                  </button>

                </div>

                {/* 進行状況の表示 */}
                <div className="pt-6 border-t border-neutral-900 text-xs text-neutral-500 flex justify-between items-center">
                  <span>
                    クリア済: {playerData.clearedStagesKundoku.length + playerData.clearedStagesHaichi.length} ステージ
                  </span>
                  <button 
                    onClick={() => setIsConfirmingReset(true)}
                    className="hover:text-red-400 transition flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> データ消去
                  </button>
                </div>
              </div>
            )}

            {/* ------------ ステージセレクト画面 ------------ */}
            {gameState === 'select' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-neutral-100 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-red-500" />
                      ステージ選択
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1 font-serif">
                      挑戦する階層（ステージ）を選択してください。
                    </p>
                  </div>
                  <button
                    onClick={() => setGameState('title')}
                    className="px-4 py-2 border border-neutral-800 hover:bg-neutral-900 text-neutral-400 hover:text-neutral-200 text-xs rounded-xl transition"
                  >
                    ← タイトルへ戻る
                  </button>
                </div>

                {/* モード切り替えタブ */}
                <div className="flex bg-neutral-900/60 border border-neutral-800 p-1 rounded-xl w-fit">
                  <button
                    onClick={() => setFilterMode('kundoku')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 \${
                      filterMode === 'kundoku'
                        ? 'bg-red-950/40 text-red-400 border border-red-900/30 shadow-sm'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    <Gamepad2 className="w-3.5 h-3.5" />
                    訓読モード ({STAGES.filter(s => s.mode === 'kundoku').length} ステージ)
                  </button>
                  <button
                    onClick={() => setFilterMode('haichi')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 \${
                      filterMode === 'haichi'
                        ? 'bg-amber-950/40 text-amber-400 border border-amber-900/30 shadow-sm'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    配置モード ({STAGES.filter(s => s.mode === 'haichi').length} ステージ)
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {STAGES.filter(s => s.mode === filterMode).map((stage) => {
                    const isCleared = filterMode === 'kundoku' 
                      ? playerData.clearedStagesKundoku.includes(stage.id)
                      : playerData.clearedStagesHaichi.includes(stage.id);

                    const isUnlocked = filterMode === 'kundoku'
                      ? (stage.id === 1 || stage.id <= playerData.unlockedMaxStageKundoku)
                      : (stage.id === 9 || stage.id <= playerData.unlockedMaxStageHaichi);

                    return (
                      <button
                        key={stage.id}
                        disabled={!isUnlocked}
                        onClick={() => startStage(stage)}
                        className={`p-5 text-left border rounded-2xl transition-all relative overflow-hidden flex flex-col justify-between min-h-[140px] ${
                          isUnlocked
                            ? isCleared
                              ? 'bg-neutral-900/30 border-green-900/40 hover:border-green-800/60 opacity-85'
                              : 'bg-neutral-900/90 border-amber-500/80 shadow-[0_0_15px_rgba(245,158,11,0.12)] hover:border-amber-400 hover:shadow-[0_0_22px_rgba(245,158,11,0.22)] hover:scale-[1.02]'
                            : 'bg-neutral-950/60 border-neutral-900/40 opacity-30 cursor-not-allowed'
                        }`}
                      >
                        {/* 右上のクリア/ロックバッジ */}
                        <div className="absolute top-4 right-4">
                          {isCleared ? (
                            <span className="text-[10px] font-bold bg-green-950 text-green-400 border border-green-900 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" /> クリア
                            </span>
                          ) : !isUnlocked ? (
                            <span className="text-[10px] font-bold bg-neutral-900 text-neutral-600 border border-neutral-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Lock className="w-3 h-3" /> 未解禁
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold bg-amber-550/25 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full animate-pulse">
                              挑戦可能
                            </span>
                          )}
                        </div>

                        <div>
                          <span className="text-[10px] font-mono text-neutral-500 font-bold uppercase tracking-wider block">
                            STAGE {stage.id < 10 ? `0${stage.id}` : stage.id} • {stage.chars.length}漢字フロア
                          </span>
                          <h4 className={`text-base font-serif font-bold mt-1 ${isUnlocked && !isCleared ? 'text-white' : 'text-neutral-200'}`}>
                            {stage.name}
                          </h4>
                          <p className="text-xs text-neutral-400 font-serif mt-1 max-w-[260px] truncate">
                            意味: {stage.meaning}
                          </p>
                        </div>

                        <div className={`mt-4 flex items-center gap-1 text-[11px] font-bold font-mono group-hover:translate-x-0.5 transition-transform ${isUnlocked && !isCleared ? 'text-amber-400' : 'text-red-500'}`}>
                          {isUnlocked ? (isCleared ? '再挑戦する →' : 'ダンジョンに潜る →') : '封印中 (前ステージをクリアで解放)'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            
            {/* ------------ プレイ画面 ------------ */}
              {gameState === 'play' && selectedStage && (
                <div className="space-y-6">
                  {/* ヘッダー・お題表示 */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neutral-900/40 border border-neutral-800/80 p-4 rounded-2xl relative overflow-hidden">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-red-500 font-mono">STAGE 0{selectedStage.id}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-neutral-700"></div>
                        <span className="text-xs text-neutral-400 font-bold font-serif">
                          {currentMode === 'kundoku' ? '訓読モード（足場を踏む）' : '配置モード（ギミックを置く）'}
                        </span>
                      </div>
                      <h3 className="text-lg font-serif font-bold text-neutral-200 mt-1">
                        {selectedStage.name}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1 font-serif">
                        意味: {selectedStage.meaning}
                      </p>
                    </div>

                    <div className="flex gap-2 shrink-0 w-full md:w-auto">
                      <button
                        onClick={() => setGameState('select')}
                        className="px-4 py-2 border border-neutral-800 bg-neutral-950 hover:bg-neutral-900 text-neutral-400 hover:text-neutral-200 text-xs rounded-xl transition flex items-center gap-1"
                      >
                        ← ステージ選択へ
                      </button>
                    </div>
                  </div>

                  {/* 配置モード用の返り点インベントリ（お題表示の下、ダンジョンの上に表示） */}
                  {currentMode === 'haichi' && (
                    <div className="w-full max-w-md mx-auto p-4 border border-neutral-800 bg-neutral-900/40 rounded-2xl space-y-3 animate-fade-in">
                      <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider text-center">
                        返り点・封鎖インベントリ (クリックして選択し、スロットに配置)
                      </h4>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {/* 通常の返り点 */}
                        {GIMMICK_LIST.map((gim) => {
                          const isSelected = activeGimmick === gim.type;
                          const placedCount = getPlacedGimmickCount(gim.type);
                          const requiredCount = getRequiredGimmickCount(gim.type);

                          if (requiredCount === 0) return null;

                          return (
                            <button
                              key={gim.type}
                              onClick={() => setActiveGimmick(isSelected ? null : gim.type)}
                              className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                                isSelected
                                  ? 'border-amber-400 bg-amber-950/40 text-amber-400 scale-105 shadow-md shadow-amber-900/30'
                                  : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                              }`}
                            >
                              <span className={`px-1.5 py-0.5 rounded border text-[10px] ${gim.color}`}>
                                {gim.symbol}
                              </span>
                              <span>{gim.label}</span>
                              <span className="text-[10px] text-neutral-500">
                                ({placedCount}/{requiredCount})
                              </span>
                            </button>
                          );
                        })}
                        
                        {/* 置き字封鎖アイテム */}
                        {(() => {
                          const hasOkiji = selectedStage.chars.some(c => !selectedStage.correctOrder.includes(c.id));
                          if (!hasOkiji) return null;

                          const isSelected = activeGimmick === 'okiji_block';
                          const placedCount = getPlacedGimmickCount('okiji_block');
                          const requiredCount = getRequiredGimmickCount('okiji_block');

                          if (requiredCount === 0) return null;

                          return (
                            <button
                              onClick={() => setActiveGimmick(isSelected ? null : 'okiji_block')}
                              className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                                isSelected
                                  ? 'border-red-500 bg-red-950/40 text-red-400 scale-105 shadow-md shadow-red-900/30'
                                  : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                              }`}
                            >
                              <span className="px-1.5 py-0.5 rounded border text-[10px] border-red-800 bg-red-950 text-red-400">
                                封
                              </span>
                              <span>置き字封鎖</span>
                              <span className="text-[10px] text-neutral-500">
                                ({placedCount}/{requiredCount})
                              </span>
                            </button>
                          );
                        })()}
                      </div>
                      <p className="text-[10px] text-neutral-500 text-center leading-relaxed">
                        {activeGimmick 
                          ? `現在「${activeGimmick === 'okiji_block' ? '置き字封鎖' : GIMMICK_LIST.find(g => g.type === activeGimmick)?.label}」を選択中。漢字フロアのスロットをタッチして配置します。` 
                          : "配置したい返り点または封鎖アイテムを上のインベントリから選択してください。"}
                      </p>
                    </div>
                  )}

                  {/* ダンジョン本体の描画 */}
                  <div className="relative border border-neutral-800 bg-neutral-950/45 p-6 rounded-2xl overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-[radial-gradient(#1e1e1e_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />
                    
                    <div className="relative z-10 w-full flex flex-col items-center py-6">
                      {/* 地上（スタート地点） */}
                      <div className="relative">
                        <div className="px-6 py-2 border border-neutral-700 bg-neutral-900/90 text-neutral-400 rounded-xl font-mono text-xs shadow-md flex items-center gap-2">
                          <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                          <span>地上 (スタート地点・文字なし)</span>
                        </div>

                        {/* キャラクター位置 (地上待機中) */}
                        {((currentMode === 'kundoku' && kPlayerPos === null) || (currentMode === 'haichi' && npcPos === null)) && (
                          <motion.div 
                            layoutId="character"
                            className="absolute -right-16 top-1/2 -translate-y-1/2 px-2 py-1 bg-red-600 text-white font-extrabold text-[10px] rounded border border-red-500 flex items-center gap-1 shadow-lg shadow-red-950/40"
                          >
                            <span className="animate-bounce">🏃</span>
                            <span>{currentMode === 'kundoku' ? 'あなた' : '仲間'}</span>
                          </motion.div>
                        )}
                      </div>

                      {/* 各フロア階層 of 表示 */}
                      <div className="flex flex-col items-center gap-0 mt-6 w-full max-w-md">
                        <div className="w-0.5 h-6 bg-neutral-800"></div>
                        {selectedStage.chars.map((char, index) => {
                          const charId = char.id;
                          const isVisited = currentMode === 'kundoku' && kHistory.includes(charId);
                          const isCurrent = currentMode === 'kundoku' ? kPlayerPos === charId : npcPos === charId;
                          const slotGimmicks = placedGimmicks[charId] || [];
                          const isHovered = hoveredSlot === charId;
                          
                          // 置き字（読まない漢字）の判定
                          const isOkiji = !selectedStage.correctOrder.includes(charId);

                          return (
                            <React.Fragment key={charId}>
                              <div className="relative flex flex-col items-center">
                                {/* 訓読モードか配置モードかで切り替え */}
                                {currentMode === 'kundoku' ? (
                                  isOkiji ? (
                                    <div
                                      className="w-48 p-4 border border-dashed border-red-950/40 bg-neutral-950/90 text-neutral-600 rounded-2xl flex flex-col items-center justify-center relative select-none"
                                      title="置き字（読まない漢字）のため、このフロアは封鎖されています"
                                    >
                                      <div className="relative mb-1 opacity-25">
                                        <span className="text-4xl font-serif font-black tracking-widest text-neutral-400">
                                          {char.char}
                                        </span>
                                      </div>
                                      <span className="text-[9px] text-red-900 font-bold bg-red-950/30 border border-red-950/50 px-2 py-0.5 rounded-full select-none mb-1">
                                        封鎖（置き字）
                                      </span>
                                      <span className="text-[9px] text-neutral-700 font-mono">
                                        {char.level}
                                      </span>

                                      {/* 置き字用封鎖スロット（左下） */}
                                      <div
                                        onPointerEnter={() => { if (draggingGimmick === 'okiji_block') setHoveredSlot(charId); }}
                                        onPointerLeave={() => { if (hoveredSlot === charId) setHoveredSlot(null); }}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (activeGimmick) {
                                            placeGimmick(charId, activeGimmick);
                                          }
                                        }}
                                        className={`absolute bottom-2 left-2 min-w-14 h-7 border rounded-lg flex items-center gap-1 px-1.5 transition-all cursor-pointer ${
                                          isHovered 
                                            ? 'border-red-500 bg-red-950/40 scale-105 shadow-md shadow-red-900/30'
                                            : slotGimmicks.includes('okiji_block')
                                            ? 'border-red-900/60 bg-red-950/30 text-red-400 font-bold'
                                            : 'border-dashed border-neutral-800 bg-neutral-950 hover:border-neutral-700 hover:bg-neutral-900'
                                        }`}
                                      >
                                        {slotGimmicks.includes('okiji_block') ? (
                                          <span 
                                            onClick={(e) => { e.stopPropagation(); removeGimmickFromSlot(charId, 0); }}
                                            className="text-[10px] font-bold px-1 rounded border border-red-800 bg-red-950 text-red-400 hover:bg-red-900 hover:text-white cursor-pointer transition mx-auto flex items-center gap-0.5"
                                            title="クリックで解除"
                                          >
                                            × 封
                                          </span>
                                        ) : (
                                          <span className="text-[9px] text-neutral-600 font-bold font-mono mx-auto">未封鎖</span>
                                        )}
                                      </div>
                                    </div>
                                  ) : (
                                    <button
                                      onClick={() => handleKundokuStep(charId)}
                                      disabled={kHistory.includes(charId)}
                                      className={`w-48 p-4 border rounded-2xl flex flex-col items-center justify-center relative transition-all duration-300 ${
                                        isVisited
                                          ? 'bg-neutral-950 border-neutral-900 opacity-40 cursor-default'
                                          : isCurrent
                                          ? 'bg-red-950/20 border-red-500 shadow-lg shadow-red-950/30 scale-102 hover:border-red-400'
                                          : 'bg-neutral-900/40 border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900/80 hover:scale-[1.01]'
                                      }`}
                                    >
                                      <div className="relative mb-1">
                                        <span className="text-4xl font-serif font-black tracking-widest text-neutral-200">
                                          {char.char}
                                        </span>
                                        {char.okurigana && (
                                          <span className="absolute -bottom-1 -right-3.5 text-[10px] font-serif text-amber-300 font-bold bg-neutral-950/90 px-0.5 rounded border border-neutral-800/30 select-none">
                                            {char.okurigana}
                                          </span>
                                        )}
                                      </div>
                                      <span className="text-[10px] text-neutral-500 font-mono mt-1.5 flex items-center gap-1">
                                        {char.level}
                                        {char.hint && (
                                          <span className="relative cursor-help ml-1 group/hint">
                                            ❓
                                            <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-neutral-950 text-neutral-400 border border-neutral-800 p-2 rounded text-[10px] opacity-0 group-hover/hint:opacity-100 transition-opacity z-50 shadow-xl leading-relaxed font-sans text-left font-normal">
                                              {char.hint}
                                            </span>
                                          </span>
                                        )}
                                      </span>

                                      {/* 訓読モードの返り点表示（正解通り表示されている状態） */}
                                      <div className="absolute bottom-2 left-3 flex gap-0.5">
                                        {char.correctGimmicks.map((type, i) => (
                                          <span 
                                            key={i} 
                                            className={`text-[11px] font-sans font-bold px-1 rounded border border-neutral-800 bg-neutral-900/80 ${
                                              GIMMICK_LIST.find(g => g.type === type)?.color || 'text-red-500'
                                            }`}
                                          >
                                            {GIMMICK_LIST.find(g => g.type === type)?.symbol}
                                          </span>
                                        ))}
                                      </div>
                                    </button>
                                  )
                                ) : (
                                  // 配置モード：スロット配置対応 of 漢字階層
                                  isOkiji ? (
                                    <div className={`w-48 p-4 border rounded-2xl flex flex-col items-center justify-center relative transition-all duration-300 ${
                                      slotGimmicks.includes('okiji_block')
                                        ? 'bg-red-950/20 border-red-900/60'
                                        : 'bg-neutral-950 border-neutral-900 border-dashed'
                                    }`}>
                                      <div className={`relative mb-1 transition-opacity duration-300 ${slotGimmicks.includes('okiji_block') ? 'opacity-40' : 'opacity-80'}`}>
                                        <span className="text-4xl font-serif font-black tracking-widest text-neutral-400">
                                          {char.char}
                                        </span>
                                      </div>
                                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full select-none mb-1 transition-all duration-300 ${
                                        slotGimmicks.includes('okiji_block')
                                          ? 'text-red-400 bg-red-950/60 border border-red-900/30'
                                          : 'text-neutral-500 bg-neutral-900/40 border border-neutral-800'
                                      }`}>
                                        {slotGimmicks.includes('okiji_block') ? '封鎖（置き字）' : '未封鎖（置き字）'}
                                      </span>
                                      <span className="text-[9px] text-neutral-600 font-mono">
                                        {char.level}
                                      </span>

                                      {/* 置き字用封鎖スロット（左下） */}
                                      <div
                                        onPointerEnter={() => { if (draggingGimmick === 'okiji_block') setHoveredSlot(charId); }}
                                        onPointerLeave={() => { if (hoveredSlot === charId) setHoveredSlot(null); }}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (activeGimmick) {
                                            placeGimmick(charId, activeGimmick);
                                          }
                                        }}
                                        className={`absolute bottom-2 left-2 min-w-14 h-7 border rounded-lg flex items-center gap-1 px-1.5 transition-all cursor-pointer ${
                                          isHovered 
                                            ? 'border-red-500 bg-red-950/40 scale-105 shadow-md shadow-red-900/30'
                                            : slotGimmicks.includes('okiji_block')
                                            ? 'border-red-900/60 bg-red-950/30 text-red-400 font-bold'
                                            : 'border-dashed border-neutral-800 bg-neutral-950 hover:border-neutral-700 hover:bg-neutral-900'
                                        }`}
                                      >
                                        {slotGimmicks.includes('okiji_block') ? (
                                          <span 
                                            onClick={(e) => { e.stopPropagation(); removeGimmickFromSlot(charId, 0); }}
                                            className="text-[10px] font-bold px-1 rounded border border-red-800 bg-red-950 text-red-400 hover:bg-red-900 hover:text-white cursor-pointer transition mx-auto flex items-center gap-0.5"
                                            title="クリックで解除"
                                          >
                                            × 封
                                          </span>
                                        ) : (
                                          <span className="text-[9px] text-neutral-600 font-bold font-mono mx-auto">未封鎖</span>
                                        )}
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="w-48 p-4 border border-neutral-800/80 bg-neutral-900/40 rounded-2xl flex flex-col items-center justify-center relative">
                                      <div className="relative mb-1">
                                        <span className="text-4xl font-serif font-black tracking-widest text-neutral-200">
                                          {char.char}
                                        </span>
                                        {char.okurigana && (
                                          <span className="absolute -bottom-1 -right-3.5 text-[10px] font-serif text-amber-300 font-bold bg-neutral-950/90 px-0.5 rounded border border-neutral-800/30 select-none">
                                            {char.okurigana}
                                          </span>
                                        )}
                                      </div>
                                      <span className="text-[10px] text-neutral-500 font-mono mt-1.5 flex items-center gap-1">
                                        {char.level}
                                      </span>

                                      {/* 返り点ギミックスロット（左下） */}
                                      <div
                                        onPointerEnter={() => { if (draggingGimmick) setHoveredSlot(charId); }}
                                        onPointerLeave={() => { if (hoveredSlot === charId) setHoveredSlot(null); }}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (activeGimmick) {
                                            placeGimmick(charId, activeGimmick);
                                          }
                                        }}
                                        className={`absolute bottom-2 left-2 min-w-14 h-7 border rounded-lg flex items-center gap-1 px-1.5 transition-all cursor-pointer ${
                                          isHovered 
                                            ? 'border-amber-400 bg-amber-950/40 scale-105 shadow-md shadow-amber-900/30'
                                            : slotGimmicks.length > 0
                                            ? 'border-white bg-neutral-900/95 shadow-sm shadow-white/5'
                                            : 'border-dashed border-neutral-300 bg-neutral-900/90 hover:border-white hover:bg-neutral-800'
                                        }`}
                                      >
                                        {slotGimmicks.length === 0 ? (
                                          <span className="text-[9px] text-neutral-300 font-bold font-mono mx-auto">スロット</span>
                                        ) : (
                                          <div className="flex gap-0.5 w-full items-center justify-center">
                                            {slotGimmicks.map((gType, gIndex) => {
                                              const gim = GIMMICK_LIST.find(g => g.type === gType);
                                              return (
                                                <span
                                                  key={gIndex}
                                                  onClick={(e) => { e.stopPropagation(); removeGimmickFromSlot(charId, gIndex); }}
                                                  className={`text-[10px] font-bold px-1 rounded border hover:bg-red-950/20 hover:border-red-500 hover:text-red-400 cursor-pointer transition ${gim?.color || 'text-red-500'}`}
                                                  title="クリックで削除"
                                                >
                                                  {gim?.symbol}
                                                </span>
                                              );
                                            })}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )
                                )}

                                {/* キャラクター位置 (各階層) */}
                                {isCurrent && (
                                  <motion.div 
                                    layoutId="character"
                                    className="absolute -right-16 top-1/2 -translate-y-1/2 px-2 py-1 bg-red-600 text-white font-extrabold text-[10px] rounded border border-red-500 flex items-center gap-1 shadow-lg shadow-red-950/40"
                                  >
                                    <span className="animate-bounce">🏃</span>
                                    <span>{currentMode === 'kundoku' ? 'あなた' : '仲間'}</span>
                                  </motion.div>
                                )}

                                {/* ワープ演出エフェクト (魔法陣を模した同心円) */}
                                <AnimatePresence>
                                  {warpTrigger.to === charId && (
                                    <motion.div
                                      key={warpTrigger.key}
                                      initial={{ scale: 0.4, opacity: 1 }}
                                      animate={{ scale: 1.5, opacity: 0 }}
                                      exit={{ opacity: 0 }}
                                      transition={{ duration: 0.6 }}
                                      className="pointer-events-none absolute inset-0 border-2 border-red-500 rounded-2xl"
                                    />
                                  )}
                                </AnimatePresence>
                              </div>

                              {index !== selectedStage.chars.length - 1 && (
                                <div className="w-0.5 h-6 bg-neutral-800"></div>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                    {/* ドロップ位置を示すためのヘルパープレビュー（ドラッグ中のみ表示） */}
                    {draggingGimmick && (
                      <div 
                        className="pointer-events-none fixed w-12 h-12 rounded-xl bg-amber-500 text-neutral-950 font-serif font-black text-2xl border-2 border-amber-300 flex items-center justify-center z-50 shadow-2xl animate-pulse"
                        style={{
                          left: `${dragPosition.x}px`,
                          top: `${dragPosition.y}px`,
                          transform: 'translate(-50%, -50%)'
                        }}
                      >
                        {draggingGimmick === 'okiji_block' ? '×' : GIMMICK_LIST.find(g => g.type === draggingGimmick)?.symbol}
                      </div>
                    )}

                  {/* ==================== 配置モードの制御シミュレーション操作パネル ==================== */}
                  {currentMode === 'haichi' && (
                    <div className="p-4 border border-neutral-800 bg-neutral-900/30 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
                      <div className="flex items-center gap-4">
                        {/* 1. 出発ボタン（出発後は無効化） */}
                        <button
                          onClick={runHaichiSimulation}
                          disabled={isSimulating || hGameOver || hGameClear}
                          className={`px-6 py-3 bg-red-600 hover:bg-red-500 disabled:bg-neutral-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition ${
                            isSimulating || hGameOver || hGameClear ? 'opacity-40 cursor-not-allowed' : 'hover:scale-[1.02]'
                          }`}
                        >
                          <Play className="w-4 h-4 fill-white" />
                          <span>シミュレーション出発</span>
                        </button>

                        {/* 2. 早送りボタン（出発後にアクティブ化） */}
                        <div className="flex items-center gap-1 bg-neutral-950 border border-neutral-800 p-1 rounded-xl">
                          <span className="text-[10px] text-neutral-500 px-2 font-bold font-mono">倍速:</span>
                          {([1, 2, 4] as const).map((speed) => (
                            <button
                              key={speed}
                              onClick={() => setSimulationSpeed(speed)}
                              disabled={!isSimulating} // 出発後のみ有効化
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono transition ${
                                !isSimulating
                                  ? 'text-neutral-700 cursor-not-allowed'
                                  : simulationSpeed === speed
                                  ? 'bg-amber-950 text-amber-400 border border-amber-900/40'
                                  : 'text-neutral-400 hover:text-neutral-200'
                              }`}
                            >
                              {speed}x
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setPlacedGimmicks({});
                            setNpcPos(null);
                            setHLife(3);
                            setHGameOver(false);
                            setHGameClear(false);
                            setHaichiMessage({
                              text: "インベントリからギミックを選び、文字の左下のスロットに配置してください。",
                              type: 'info'
                            });
                          }}
                          className="px-4 py-2 border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 text-neutral-400 hover:text-neutral-200 text-xs rounded-xl transition"
                        >
                          クリア・やり直し
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ゲームオーバー / クリアオーバーレイ */}
                  {(kGameClear || hGameClear) && (
                    <div className="p-5 bg-green-950/20 border border-green-900/50 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-8 h-8 text-green-400 shrink-0" />
                        <div>
                          <h4 className="text-base font-bold text-green-300">ダンジョン踏破成功！</h4>
                          <p className="text-xs text-green-400/80 leading-relaxed mt-1">
                            おめでとうございます！ 漢文ルールを正確に読み解き、最下階の踏破に成功しました！
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full md:w-auto">
                        <button
                          onClick={() => setViewMeaningStage(selectedStage)}
                          className="w-full sm:w-auto px-4 py-2.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-amber-400 hover:text-amber-300 font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          意味を閲覧する
                        </button>
                        <button
                          onClick={() => {
                            // 次のステージがあればそれを開始、なければ一覧へ
                            const nextStage = STAGES.find(s => s.id === selectedStage.id + 1);
                            if (nextStage) {
                              startStage(nextStage);
                            } else {
                              setGameState('select');
                            }
                          }}
                          className="w-full sm:w-auto px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl text-xs transition"
                        >
                          {STAGES.find(s => s.id === selectedStage.id + 1) ? '次のステージへ' : 'ステージ選択に戻る'}
                        </button>
                      </div>
                    </div>
                  )}

                  {(kGameOver || hGameOver) && (
                    <div className="p-5 bg-red-950/20 border border-red-900/50 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse">
                      <div className="flex items-center gap-3">
                        <XCircle className="w-8 h-8 text-red-500 shrink-0" />
                        <div>
                          <h4 className="text-base font-bold text-red-400">作戦失敗（ゲームオーバー）</h4>
                          <p className="text-xs text-red-400/80 leading-relaxed mt-1">
                            ライフが0になりました。返り点のルールや読み方の配列を再確認し、再度チャレンジしてみましょう！
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 shrink-0 w-full md:w-auto">
                        <button
                          onClick={() => startStage(selectedStage)}
                          className="w-full md:w-auto px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs transition"
                        >
                          このステージをやり直す
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 戻るボタン */}
                  <div className="pt-4 border-t border-neutral-900 flex justify-between">
                    <button
                      onClick={() => setGameState('title')}
                      className="px-4 py-2 border border-neutral-800 text-neutral-500 hover:text-neutral-300 text-xs rounded-xl transition"
                    >
                      メインメニューに戻る
                    </button>
                  </div>

                </div>
              )}

            </div>

        </main>

      {/* 漢文の意味・解説モーダル */}
      <AnimatePresence>
        {viewMeaningStage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* 背景フェードイン＆ぼかし */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewMeaningStage(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
            />
            
            {/* モーダル本体 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl bg-gradient-to-b from-neutral-900 to-neutral-950 border border-amber-900/40 rounded-2xl shadow-2xl p-6 md:p-8 overflow-y-auto max-h-[85vh] z-10"
            >
              {/* 装飾用の和風飾り */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 rounded-t-2xl" />
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 font-bold tracking-widest block uppercase">
                    Stage 0{viewMeaningStage.id} 解読書
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-neutral-100 mt-1 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-amber-500" />
                    {viewMeaningStage.name}
                  </h3>
                </div>
                <button
                  onClick={() => setViewMeaningStage(null)}
                  className="p-1.5 rounded-lg border border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* 1. 白文表示 (和風書物風) */}
                <div className="bg-neutral-950 border border-neutral-850 p-6 rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#1c1c1c_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                  <span className="text-[10px] text-neutral-500 font-serif mb-2 select-none">■ 白文（はくぶん） ■</span>
                  <div className="text-4xl md:text-5xl font-serif font-black tracking-[0.4em] text-amber-200 pl-[0.4em]">
                    {viewMeaningStage.kanbun}
                  </div>
                </div>

                {/* 2. 現代語訳・書き下し文 */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-neutral-400 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-amber-500 rounded" />
                    書き下し文と現代語訳
                  </h4>
                  <div className="bg-neutral-950/40 border border-neutral-850/80 p-4 rounded-xl">
                    <p className="text-base font-serif font-bold text-neutral-200 leading-relaxed">
                      {viewMeaningStage.meaning}
                    </p>
                  </div>
                </div>

                {/* 3. 正しい訓読（読む）の順序 */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-neutral-400 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-amber-500 rounded" />
                    正しい解読順序
                  </h4>
                  <div className="bg-neutral-950/30 border border-neutral-850/60 p-4 rounded-xl flex items-center flex-wrap gap-2 justify-center">
                    {viewMeaningStage.correctOrder.map((charId, index) => {
                      const charObj = viewMeaningStage.chars.find(c => c.id === charId);
                      if (!charObj) return null;
                      return (
                        <React.Fragment key={charId}>
                          <div className="flex flex-col items-center bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 min-w-[3.5rem]">
                            <div className="relative">
                              <span className="text-2xl font-serif font-black text-neutral-100">{charObj.char}</span>
                              {charObj.okurigana && (
                                <span className="absolute -bottom-1 -right-3 text-[10px] text-amber-400 font-bold select-none">{charObj.okurigana}</span>
                              )}
                            </div>
                            <span className="text-[9px] text-neutral-500 font-mono mt-1">B{charObj.id}F</span>
                          </div>
                          {index < viewMeaningStage.correctOrder.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-neutral-600 shrink-0" />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* 4. 各文字の解説・ダンジョンのギミック */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-neutral-400 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-amber-500 rounded" />
                    各階層のギミックと返り点解説
                  </h4>
                  <div className="space-y-3.5">
                    {viewMeaningStage.chars.map((char) => {
                      // 正しい返り点を人間向けの言葉にする
                      const gimmickNames = char.correctGimmicks.map(g => {
                        if (g === 're') return 'レ点';
                        if (g === 'ichi') return '一点';
                        if (g === 'ni') return '二点';
                        if (g === 'san') return '三点';
                        if (g === 'jyo') return '上点';
                        if (g === 'chu') return '中点';
                        if (g === 'ge') return '下点';
                        return g;
                      });

                      return (
                        <div key={char.id} className="bg-neutral-950/60 border border-neutral-850 p-4 rounded-xl flex flex-col md:flex-row md:items-start justify-between gap-3 transition hover:border-neutral-700/60">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 shrink-0 bg-neutral-900 border border-neutral-800 rounded-lg flex items-center justify-center relative">
                              <span className="text-xl font-serif font-black text-neutral-300">{char.char}</span>
                              {char.okurigana && (
                                <span className="absolute -bottom-1 -right-2 text-[9px] text-amber-400 font-bold bg-neutral-950 px-0.5 border border-neutral-800/30 rounded">{char.okurigana}</span>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-bold text-neutral-400">{char.level}</span>
                                {gimmickNames.length > 0 ? (
                                  <span className="text-[10px] bg-red-950/50 text-red-400 border border-red-900/30 px-1.5 py-0.5 rounded font-bold font-serif">
                                    {gimmickNames.join('・')}
                                  </span>
                                ) : (
                                  <span className="text-[10px] bg-neutral-900 text-neutral-500 border border-neutral-800 px-1.5 py-0.5 rounded font-bold font-serif">
                                    返り点なし
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed font-serif">
                                {char.hint || "この階層には返り点ギミックは必要ありません。"}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* フッター */}
              <div className="mt-8 pt-4 border-t border-neutral-800 flex justify-end">
                <button
                  onClick={() => setViewMeaningStage(null)}
                  className="px-6 py-2 bg-amber-600 hover:bg-amber-500 hover:scale-[1.02] text-neutral-950 font-bold rounded-xl text-xs transition"
                >
                  解読書を閉じる
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* セーブデータリセット確認モーダル */}
      <AnimatePresence>
        {isConfirmingReset && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* 背景フェードイン＆ぼかし */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsConfirmingReset(false)}
              className="absolute inset-0 bg-neutral-950/90 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-neutral-900 border border-red-900/60 rounded-2xl shadow-2xl p-6 z-10 flex flex-col items-center text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-red-950/50 border border-red-500/30 flex items-center justify-center text-red-500 animate-pulse">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-neutral-200 font-serif">クリア状況のリセット</h4>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  すべてのステージのクリア履歴と進行状況をリセットし、最初からやり直します。この操作は取り消せません。本当によろしいですか？
                </p>
              </div>
              <div className="flex gap-2 w-full pt-2">
                <button
                  onClick={() => setIsConfirmingReset(false)}
                  className="flex-1 py-2 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 text-xs font-bold rounded-lg transition border border-neutral-700/50"
                >
                  キャンセル
                </button>
                <button
                  onClick={handleResetSave}
                  className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg transition shadow-lg shadow-red-950/50"
                >
                  リセットする
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
