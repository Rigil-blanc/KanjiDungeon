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
// 仕様書マークダウンのテキストコンテンツ
// ==========================================
const specs = {
  readme: {
    title: "1. 漢文ダンジョン 概要",
    subtitle: "OVERVIEW & CONCEPT",
    badge: "基本情報",
    content: (
      <div className="space-y-6">
        <div className="p-5 border border-amber-900/30 rounded-xl bg-amber-950/10 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-amber-200 flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-amber-400" />
            ゲームコンセプト
          </h3>
          <p className="text-sm leading-relaxed text-neutral-300">
            本作は、難解に思われがちな漢文の「返り点」や「訓読（読む順番）」のルールを、ダンジョンの階層を攻略するパズルアクションに落とし込んだ**漢文読解パズルダンジョンRPG**です。
          </p>
          <p className="text-sm leading-relaxed text-neutral-300 mt-2">
            プレイヤーは「文字が書かれた階層」を進みながら、返り点に隠されたロジックを直感的・視覚的に学ぶことができます。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-neutral-800 rounded-xl bg-neutral-900/50">
            <h4 className="text-sm font-bold text-neutral-200 mb-2 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-red-600 rounded"></span>
              対象プラットフォーム
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              PC / スマートフォン / タブレットのブラウザに対応。インストール不要で、いつでもどこでも漢文の学習・パズルに挑戦できます。
            </p>
          </div>
          <div className="p-4 border border-neutral-800 rounded-xl bg-neutral-900/50">
            <h4 className="text-sm font-bold text-neutral-200 mb-2 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-red-600 rounded"></span>
              極限のシンプル操作
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              キーボード入力や複雑なスワイプは一切不要。すべての操作が「クリック」または「画面タッチ」だけでスムーズに進行します。
            </p>
          </div>
        </div>

        <div className="border border-neutral-800 rounded-xl overflow-hidden bg-neutral-900/30">
          <div className="px-4 py-3 bg-neutral-900/80 border-b border-neutral-800 flex justify-between items-center">
            <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider">PROJECT SPECT SHEET</span>
            <span className="px-2 py-0.5 text-[10px] bg-red-950 text-red-400 border border-red-900 rounded font-mono">SPEC v1.2</span>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex justify-between items-center text-xs py-2 border-b border-neutral-800/50">
              <span className="text-neutral-400">ゲームタイトル</span>
              <span className="font-semibold text-neutral-200 font-serif">漢文ダンジョン</span>
            </div>
            <div className="flex justify-between items-center text-xs py-2 border-b border-neutral-800/50">
              <span className="text-neutral-400">ジャンル</span>
              <span className="font-semibold text-neutral-200">漢文読解パズルダンジョンRPG</span>
            </div>
            <div className="flex justify-between items-center text-xs py-2 border-b border-neutral-800/50">
              <span className="text-neutral-400">操作方法</span>
              <span className="font-semibold text-neutral-200">マウスクリック / タッチ操作のみ</span>
            </div>
            <div className="flex justify-between items-center text-xs py-2">
              <span className="text-neutral-400">初期ライフ（各モード）</span>
              <span className="font-semibold text-red-400 flex items-center gap-1">
                <Heart className="w-3 h-3 fill-red-500 text-red-500" /> 3
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  },
  structure: {
    title: "2. ステージ & 操作仕様",
    subtitle: "STAGE & CONTROLS",
    badge: "システム設計",
    content: (
      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-base font-bold text-neutral-200 flex items-center gap-2">
            <span className="p-1 bg-neutral-800 text-neutral-300 rounded text-xs font-mono">01</span>
            マウスクリック / タッチ完結操作
          </h3>
          <p className="text-sm text-neutral-300 leading-relaxed">
            ゲーム内のあらゆるコマンド決定、ステージ進捗はタップ（クリック）のみで行われます。これにより、パズル（漢文ルール）の熟考にプレイヤーの脳内リソースを最大限に割くことができます。
          </p>

          <div className="overflow-x-auto rounded-xl border border-neutral-800">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-neutral-900 text-neutral-400 border-b border-neutral-800">
                  <th className="p-3 font-medium">対象エレメント</th>
                  <th className="p-3 font-medium">アクション</th>
                  <th className="p-3 font-medium">ゲーム内のフィードバック</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60 text-neutral-300">
                <tr className="hover:bg-neutral-900/20">
                  <td className="p-3 font-semibold text-amber-200 font-serif">漢字階層（足場）</td>
                  <td className="p-3">クリック / タッチ</td>
                  <td className="p-3 text-neutral-400">キャラクターがその階層への移動を試みる（訓読モード）</td>
                </tr>
                <tr className="hover:bg-neutral-900/20">
                  <td className="p-3 font-semibold text-amber-200 font-serif">返り点ギミック</td>
                  <td className="p-3">ドラッグ開始</td>
                  <td className="p-3 text-neutral-400">インベントリから返り点（レ点など）を掴んで移動させる</td>
                </tr>
                <tr className="hover:bg-neutral-900/20">
                  <td className="p-3 font-semibold text-amber-200 font-serif">配置用スロット</td>
                  <td className="p-3">ドラッグホバー / ドロップ</td>
                  <td className="p-3 text-neutral-400">ドラッグ中のギミックをスロット付近に近づけるとピタッと吸い付く（配置モード）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-neutral-800/60">
          <h3 className="text-base font-bold text-neutral-200 flex items-center gap-2">
            <span className="p-1 bg-neutral-800 text-neutral-300 rounded text-xs font-mono">02</span>
            縦長階層ステージ構造（降下型）
          </h3>
          <p className="text-sm text-neutral-300 leading-relaxed font-serif">
            1ステージは「地上から地下」へと潜りながら連なる縦長の階層構造となっています。漢字はB1Fから順に配置され、最上部の「地上」は文字が配置されない純粋なスタート地点となります。
          </p>

          <div className="flex flex-col items-center py-6 bg-neutral-900/40 rounded-xl border border-neutral-800 relative overflow-hidden">
            <div className="absolute top-2 left-2 px-2 py-0.5 text-[9px] bg-neutral-900 text-neutral-400 rounded font-mono">縦長ダンジョン構造モデル</div>
            
            {/* 地上 */}
            <div className="w-56 p-2 border border-dashed border-neutral-700 bg-neutral-950/60 rounded-lg flex justify-between items-center mb-2">
              <span className="text-xs text-neutral-500 font-mono">地上 (スタート地点・文字なし)</span>
              <span className="text-xs font-bold text-amber-400 font-sans border border-amber-900/40 bg-amber-950/30 px-2 py-0.5 rounded">START</span>
            </div>
            
            <div className="w-0.5 h-4 bg-neutral-700"></div>

            {/* B1F */}
            <div className="w-56 p-3 border border-neutral-700 bg-neutral-950/80 rounded-lg shadow-md flex justify-between items-center mb-2">
              <span className="text-xs text-neutral-500 font-mono">地下1階 (B1F)</span>
              <span className="text-xl font-serif font-bold text-neutral-100 bg-neutral-900 px-3 py-1 rounded border border-neutral-800 relative">
                見
                <span className="absolute bottom-0 left-[-4px] text-[10px] text-red-500 font-semibold font-sans">レ</span>
              </span>
            </div>

            <div className="w-0.5 h-4 bg-neutral-700"></div>

            {/* B2F */}
            <div className="w-56 p-3 border border-neutral-700 bg-neutral-950/80 rounded-lg shadow-md flex justify-between items-center">
              <span className="text-xs text-neutral-500 font-mono">地下2階 (B2F)</span>
              <span className="text-xl font-serif font-bold text-neutral-100 bg-neutral-900 px-3 py-1 rounded border border-neutral-800">賢</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-neutral-800/60">
          <h3 className="text-base font-bold text-neutral-200 flex items-center gap-2">
            <span className="p-1 bg-neutral-800 text-neutral-300 rounded text-xs font-mono">03</span>
            移動演出（ワープ移動）
          </h3>
          <p className="text-sm text-neutral-300 leading-relaxed font-serif">
            キャラクターは各階層間を歩いて上り下りするのではなく、**エフェクトを伴うワープ（瞬間移動）**によって移動します。
            これにより、テンポの良さと視覚的な魔法感を両立させ、爽快なプレイ感を提供します。
          </p>
        </div>
      </div>
    )
  },
  modes: {
    title: "3. ゲームモード & 判定仕様",
    subtitle: "GAME PLAY MODES & SYSTEM",
    badge: "ゲームモード",
    content: (
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-neutral-800">
            <div className="p-1.5 bg-red-950 text-red-400 rounded-lg">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-neutral-100">
              1. 訓読（くんどく）モード
            </h3>
          </div>
          
          <p className="text-sm text-neutral-300 leading-relaxed">
            すでに返り点（レ点、一二点など）が振られている漢文ステージを、**正しい順番で階層をタッチして攻略していく**モードです。
          </p>

          <div className="p-4 border border-amber-900/20 bg-amber-950/10 rounded-xl space-y-2 text-xs text-amber-300">
            <p className="font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              訓読モードの難度向上仕様（白文解読）
            </p>
            <p className="text-neutral-300 leading-relaxed">
              プレイ中、お題の「書き下し文」は**完全に非表示**になります。
              プレイヤーは代わりに画面上に表示される「白文（解読対象の漢文）」と、各階層の返り点・送り仮名のみを頼りに、自力で正しい読み順（＝足場を踏む順番）を導き出す必要があります。これによりパズル性・ゲーム性が大幅に向上します。
            </p>
          </div>

          <div className="p-4 border border-neutral-800 bg-neutral-900/20 rounded-xl space-y-3 text-xs text-neutral-400">
            <p className="text-neutral-200 font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              ステップごとの正誤判定システム
            </p>
            <p>
              ステージごとに、返り点ルールから導き出される正しい訓読順序の配列（例: `[3, 2, 1]`）を内部的に定義します。
            </p>
            <p>
              プレイヤーが階層をタッチするたびに、その階層が「正解配列の現在のステップ」と合致しているかを判定。
              合致すればその階層にエフェクト付きでワープ移動し、次のステップへ進みます。
            </p>
            <p>
              間違った場合、ライフが1減少し、キャラクターは**1つ前の正しい階層（差し戻し位置）へワープで強制的に引き戻されます。**
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-neutral-800/60">
          <div className="flex items-center gap-2 pb-2 border-b border-neutral-800">
            <div className="p-1.5 bg-amber-950 text-amber-400 rounded-lg">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-neutral-100">
              2. 配置（はいち）モード
            </h3>
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed">
            あらかじめ目標の「書き下し文」が提示されます。白文（返り点のない漢文）に対して、**正しい訓読順になるように「返り点ギミック」を置いて、自動で進む仲間を導く**パズル性の高いモードです。
          </p>

          <div className="p-4 border border-amber-900/20 bg-amber-950/10 rounded-xl space-y-2 text-xs text-amber-300">
            <p className="font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              左右クラッカー演出＆漢文解説（意味閲覧）機能
            </p>
            <p className="text-neutral-300 leading-relaxed">
              **左右クラッカー紙吹雪エフェクト**: 訓読または配置モードで見事ステージクリアを達成すると、ダンジョン左右下角からクラッカーのように彩り豊かな紙吹雪がハラハラと舞い散る、爽快かつ華やかな演出が実行されます。
            </p>
            <p className="text-neutral-300 leading-relaxed">
              **クリア済漢文の解説書（意味閲覧）**: 一度クリアしたステージは、ステージ選択画面やクリア時にいつでも「意味・書き下し文を見る」ボタンから詳細な解読書（解説モーダル）を開くことができます。和風で厳かなダイアログ内に白文、現代語訳、正しい読む順序、各文字ごとの詳細な返り点ロジックと解説が記されており、学習効率を高めます。
            </p>
          </div>

          <div className="p-4 border border-neutral-800 bg-neutral-900/20 rounded-xl space-y-4 text-xs text-neutral-400">
            <div>
              <p className="text-neutral-200 font-semibold flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                ドラッグ＆スナップ（吸い付き機能）
              </p>
              <p>
                ギミックをドラッグしているマウス/指が階層の左下のスロット判定領域に触れると、マグネットのように自動で中心に吸い付くアニメーションが走り、快適な操作性を実現します。
              </p>
            </div>

            <div>
              <p className="text-neutral-200 font-semibold flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                重ね置きのルール（異種重ね置き・同種不可）
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>**同種ギミックの重ね置き不可**: 同一スロットに同じギミックを2つ配置することはできません（例：「レ点」の二重置きは不可）。</li>
                <li>**異種ギミックの重ね置き可能**: 「レ点」と「一二点/上下点」の重ね置きは可能です（例：一レ点など、漢文文法の複合表現を再現可能）。</li>
              </ul>
            </div>

            <div>
              <p className="text-neutral-200 font-semibold flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                シミュレーション制御と早送り機能
              </p>
              <p>
                「出発」ボタンを押すと、失敗するかクリアするまでは再度出発を押せないようロックされます。
                出発後は「早送りボタン（スピード切り替え）」がアクティブになり、最大4倍速で手早くシミュレーションを終わらせて結果を確認できます。
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  system: {
    title: "4. システム & セーブデータ",
    subtitle: "SYSTEM & PLAYER DATA",
    badge: "進行システム",
    content: (
      <div className="space-y-6">
        <div className="p-5 border border-neutral-800 rounded-xl bg-neutral-900/20 space-y-3">
          <h3 className="text-sm font-bold text-neutral-200 flex items-center gap-2">
            タイトル画面の3つのコアボタン
          </h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            プレイヤーの利便性とスムーズなゲーム開始のため、タイトル画面には以下の3ボタンを配置します。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="p-3 border border-neutral-800 bg-neutral-950 rounded-lg">
              <span className="text-xs font-bold text-red-400 block mb-1">① 最新ステージへ直行</span>
              <span className="text-[11px] text-neutral-500">
                現在挑戦できる最新の未クリアステージにワンタップで直接遷移してゲームを開始します。
              </span>
            </div>
            <div className="p-3 border border-neutral-800 bg-neutral-950 rounded-lg">
              <span className="text-xs font-bold text-blue-400 block mb-1">② ステージ選択</span>
              <span className="text-[11px] text-neutral-500">
                ステージセレクトへ遷移。クリア済みは再プレイ可能で、未クリアステージとは視覚的に明暗で区別されます。
              </span>
            </div>
            <div className="p-3 border border-neutral-800 bg-neutral-950 rounded-lg">
              <span className="text-xs font-bold text-green-400 block mb-1">③ モード切り替え</span>
              <span className="text-[11px] text-neutral-500">
                「訓読モード」と「配置モード」を切り替え、すべてのステージに対して異なる遊び方を提供します。
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 border border-neutral-800 rounded-xl bg-neutral-900/20 space-y-3">
          <h3 className="text-sm font-bold text-neutral-200 flex items-center gap-2">
            オートセーブ機能
          </h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            ステージをクリアした瞬間、進行度が自動的にブラウザの `localStorage` に保存されます。ブラウザを閉じても、いつでもクリア状態や解禁状態から再開可能です。
          </p>
        </div>
      </div>
    )
  }
};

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
  const [activeTab, setActiveTab] = useState<'game' | 'readme' | 'structure' | 'modes' | 'system'>('game');

  // --- ゲーム進行状態 ---
  const [gameState, setGameState] = useState<'title' | 'select' | 'play'>('title');
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [viewMeaningStage, setViewMeaningStage] = useState<Stage | null>(null); // クリア済ステージの意味を閲覧する用
  const [currentMode, setCurrentMode] = useState<GameMode>('haichi'); // デフォルトは配置
  const [filterMode, setFilterMode] = useState<'kundoku' | 'haichi'>('kundoku');

  // --- セーブデータ (Player Progress) ---
  const [playerData, setPlayerData] = useState<PlayerData>({
    clearedStages: [],
    unlockedMaxStage: 1,
    currentMode: 'haichi'
  });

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
    return Object.values(placedGimmicks).reduce((acc, curr) => {
      return acc + curr.filter(g => g === type).length;
    }, 0);
  };

  // 各ギミックのステージクリアに必要な個数
  const getRequiredGimmickCount = (type: GimmickType): number => {
    if (!selectedStage) return 0;
    return selectedStage.chars.reduce((acc, curr) => {
      return acc + (curr.correctGimmicks.filter(g => g === type).length || 0);
    }, 0);
  };

  // セーブデータのロード
  useEffect(() => {
    const saved = localStorage.getItem('kanbun_dungeon_save_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as PlayerData;
        setPlayerData(parsed);
        setCurrentMode(parsed.currentMode || 'haichi');
      } catch (e) {
        console.error("Failed to load save data", e);
      }
    }
  }, []);

  // セーブデータの保存
  const saveProgress = (clearedId: number) => {
    setPlayerData(prev => {
      const nextCleared = prev.clearedStages.includes(clearedId) 
        ? prev.clearedStages 
        : [...prev.clearedStages, clearedId];
      
      const nextUnlocked = Math.max(prev.unlockedMaxStage, clearedId + 1);
      const updated: PlayerData = {
        clearedStages: nextCleared,
        unlockedMaxStage: nextUnlocked,
        currentMode: currentMode
      };
      
      localStorage.setItem('kanbun_dungeon_save_v1', JSON.stringify(updated));
      return updated;
    });
  };

  // セーブデータのリセット
  const handleResetSave = () => {
    if (window.confirm("セーブデータをリセットして最初からやり直しますか？")) {
      localStorage.removeItem('kanbun_dungeon_save_v1');
      setPlayerData({
        clearedStages: [],
        unlockedMaxStage: 1,
        currentMode: 'haichi'
      });
      setCurrentMode('haichi');
      setGameState('title');
    }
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
  // ドラッグイベントハンドラー
  const handleDragStart = (e: React.PointerEvent, type: GimmickType) => {
    if (isSimulating || hGameOver || hGameClear) return;

    // 配置上限チェック
    const placedCount = getPlacedGimmickCount(type);
    const requiredCount = getRequiredGimmickCount(type);
    if (placedCount >= requiredCount) {
      setHaichiMessage({
        text: `「${GIMMICK_LIST.find(g => g.type === type)?.symbol}」はこれ以上配置できません！（上限: ${requiredCount}個）`,
        type: 'error'
      });
      return;
    }

    setDraggingGimmick(type);
    
    // 初期ドラッグ位置の計算
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setDragPosition({
        x: e.clientX - rect.left - 20,
        y: e.clientY - rect.top - 20
      });
    }
  };

  const handleDragMove = (e: React.PointerEvent) => {
    if (!draggingGimmick) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setDragPosition({
        x: e.clientX - rect.left - 20,
        y: e.clientY - rect.top - 20
      });
    }
  };

  const handleDragEnd = () => {
    if (!draggingGimmick) return;

    if (hoveredSlot !== null) {
      // 配置上限チェック (念のため)
      const placedCount = getPlacedGimmickCount(draggingGimmick);
      const requiredCount = getRequiredGimmickCount(draggingGimmick);
      if (placedCount >= requiredCount) {
        setHaichiMessage({
          text: `「${GIMMICK_LIST.find(g => g.type === draggingGimmick)?.symbol}」はこれ以上配置できません！（上限: ${requiredCount}個）`,
          type: 'error'
        });
        setDraggingGimmick(null);
        setHoveredSlot(null);
        return;
      }

      // 配置ロジック
      const charId = hoveredSlot;
      const current = placedGimmicks[charId] || [];

      // 重ね置きチェック
      if (current.includes(draggingGimmick)) {
        setHaichiMessage({
          text: "同じギミックの二重置きはできません！",
          type: 'error'
        });
      } else if (draggingGimmick === 're') {
        // レ点は何にでも重ねられる
        setPlacedGimmicks(prev => ({
          ...prev,
          [charId]: [...(prev[charId] || []), 're']
        }));
        setHaichiMessage({
          text: `「レ点」を配置しました。`,
          type: 'success'
        });
      } else {
        // レ点以外（一二点、上下点など）を置く場合
        // すでにレ点以外がある場合は上書き・追加不可
        const hasNonRe = current.some(g => g !== 're');
        if (hasNonRe) {
          setHaichiMessage({
            text: "一二点や上下点などを重ねることはできません！",
            type: 'error'
          });
        } else {
          setPlacedGimmicks(prev => ({
            ...prev,
            [charId]: [...(prev[charId] || []), draggingGimmick]
          }));
          setHaichiMessage({
            text: `${GIMMICK_LIST.find(g => g.type === draggingGimmick)?.label}を配置しました。`,
            type: 'success'
          });
        }
      }
    }

    setDraggingGimmick(null);
    setHoveredSlot(null);
  };

  // スロットからギミックを削除する
  const removeGimmickFromSlot = (charId: number, index: number) => {
    if (isSimulating || hGameOver || hGameClear) return;
    setPlacedGimmicks(prev => {
      const current = prev[charId] || [];
      const updated = current.filter((_, i) => i !== index);
      return {
        ...prev,
        [charId]: updated
      };
    });
    setHaichiMessage({
      text: "ギミックを取り外しました。",
      type: 'info'
    });
  };

  // 配置シミュレーションの出発
  const runHaichiSimulation = async () => {
    if (!selectedStage || isSimulating || hGameOver || hGameClear) return;
    
    setIsSimulating(true);
    setNpcPos(null);
    setHaichiMessage({ text: "仲間が地上から出発しました！自動移動中...", type: 'info' });

    const correctOrder = selectedStage.correctOrder;
    const simulatedSteps: number[] = [];
    let currentNpcPos: number | null = null;

    // プレイヤーが配置したギミックの検証をステップ順に行います
    // 実際に配置したギミックから、正解の読み順が構築できているかを検証
    let isCorrectLayout = true;
    
    // 各文字に置かれたギミックが正解と一致するか判定
    for (const char of selectedStage.chars) {
      const placed = placedGimmicks[char.id] || [];
      const correct = char.correctGimmicks;
      
      // ソートして比較（順不同、ただし中身が一致しているか）
      const placedSorted = [...placed].sort();
      const correctSorted = [...correct].sort();
      
      if (placedSorted.join(',') !== correctSorted.join(',')) {
        isCorrectLayout = false;
      }
    }

    const runSpeed = 1000 / simulationSpeed;

    // シミュレーション実行：順番に進みます
    for (let i = 0; i < correctOrder.length; i++) {
      await new Promise(resolve => setTimeout(resolve, runSpeed));
      
      // 次の目的地
      const nextDest = isCorrectLayout ? correctOrder[i] : (i + 1); // 失敗時は上から順（1, 2, 3...）に直進して失敗する仕様
      
      setWarpTrigger({
        from: currentNpcPos,
        to: nextDest,
        key: Date.now()
      });
      currentNpcPos = nextDest;
      setNpcPos(nextDest);

      const charName = selectedStage.chars.find(c => c.id === nextDest)?.char || "";
      setHaichiMessage({
        text: `仲間が「${charName}」へワープしました。`,
        type: 'info'
      });
    }

    await new Promise(resolve => setTimeout(resolve, runSpeed));

    if (isCorrectLayout) {
      setHGameClear(true);
      setHaichiMessage({
        text: `お見事！ 仲間が「${selectedStage.meaning}」の正しい順番で進みクリアしました！`,
        type: 'success'
      });
      saveProgress(selectedStage.id);
    } else {
      const nextLife = hLife - 1;
      setHLife(nextLife);
      setNpcPos(null);

      if (nextLife <= 0) {
        setHGameOver(true);
        setHaichiMessage({
          text: "作戦失敗！ライフが尽きました。スロットを見直してリトライしてください。",
          type: 'error'
        });
      } else {
        setHaichiMessage({
          text: `順序が違います！正しい書き下し文「${selectedStage.meaning}」になりませんでした。ライフ減少！`,
          type: 'error'
        });
      }
    }
    
    setIsSimulating(false);
  };

  // 各プレイのリセット
  const startStage = (stage: Stage) => {
    setSelectedStage(stage);
    setGameState('play');
    setCurrentMode(stage.mode); // ステージの固有モードにロック
    
    // 訓読リセット
    setKPlayerPos(null);
    setKHistory([]);
    setKLife(3);
    setKGameOver(false);
    setKGameClear(false);
    setKMessage({
      text: "地上から出発します。正しい漢字の順番で下層をタッチしてください。",
      type: 'info'
    });

    // 配置リセット
    setPlacedGimmicks({});
    setActiveGimmick(null);
    setNpcPos(null);
    setIsSimulating(false);
    setSimulationSpeed(1);
    setHLife(3);
    setHGameOver(false);
    setHGameClear(false);
    setHaichiMessage({
      text: "インベントリからギミックを選び、文字の左下のスロットに配置してください。",
      type: 'info'
    });
  };

  const handleDirectPlayLatest = () => {
    // 挑める最新ステージを探す
    const latestStage = STAGES.find(s => s.id === playerData.unlockedMaxStage) || STAGES[STAGES.length - 1];
    startStage(latestStage);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans select-none antialiased">
      {/* ヘッダー */}
      <header className="border-b border-neutral-900 bg-neutral-900/40 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 shadow-lg shadow-red-950/20">
            <BookMarked className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-neutral-100 flex items-center gap-2">
              漢文ダンジョン
              <span className="text-xs px-2.5 py-0.5 bg-red-950 text-red-400 font-semibold rounded border border-red-900/40 font-mono">
                PROTOTYPE v1.2
              </span>
            </h1>
            <p className="text-xs text-neutral-400 font-serif">Kanbun Dungeon Game Prototyping Stage</p>
          </div>
        </div>

        {/* タブ切り替え */}
        <div className="flex bg-neutral-900 border border-neutral-800 p-0.5 rounded-lg text-xs font-semibold">
          <button 
            onClick={() => setActiveTab('game')}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition ${activeTab === 'game' ? 'bg-red-950/40 text-red-400 border border-red-900/30' : 'text-neutral-400 hover:text-neutral-200'}`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            ゲームを遊ぶ
          </button>
          <button 
            onClick={() => setActiveTab('readme')}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition ${activeTab !== 'game' ? 'bg-neutral-800 text-neutral-200' : 'text-neutral-400 hover:text-neutral-200'}`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            仕様書を見る
          </button>
        </div>
      </header>

      {/* メインエリア */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto">
        
        {/* 左サイドバー：仕様書閲覧時のみ表示、またはゲームプレイ中もサイドバーで仕様書選択 */}
        {activeTab !== 'game' && (
          <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-neutral-900 p-4 space-y-2 shrink-0 bg-neutral-950">
            <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-3 py-1">
              仕様書セクション
            </div>
            <nav className="space-y-1">
              {(['readme', 'structure', 'modes', 'system'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between transition-all ${
                    activeTab === tab
                      ? 'bg-red-950/40 text-red-400 border border-red-900/40'
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {tab === 'readme' && <BookOpen className="w-4 h-4" />}
                    {tab === 'structure' && <Layers className="w-4 h-4" />}
                    {tab === 'modes' && <Gamepad2 className="w-4 h-4" />}
                    {tab === 'system' && <Award className="w-4 h-4" />}
                    <span>
                      {tab === 'readme' && '01. 総合概要'}
                      {tab === 'structure' && '02. ステージ & 操作'}
                      {tab === 'modes' && '03. モード & 判定'}
                      {tab === 'system' && '04. 進行 & 保存'}
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              ))}
            </nav>

            <div className="pt-6 border-t border-neutral-900 mt-6 space-y-3">
              <button
                onClick={() => setActiveTab('game')}
                className="w-full py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Play className="w-4 h-4" />
                ゲーム画面に戻る
              </button>
              <button
                onClick={handleResetSave}
                className="w-full py-1.5 border border-neutral-800 text-neutral-500 hover:text-red-400 hover:border-red-950 rounded-lg text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                セーブデータを削除
              </button>
            </div>
          </aside>
        )}

        {/* メイン領域 */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-4xl bg-neutral-950">
          
          {/* ==========================================
              仕様書ドキュメントビューア
          ========================================== */}
          {activeTab !== 'game' && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-red-400 bg-red-950/50 border border-red-900/40 rounded-full">
                    {specs[activeTab as keyof typeof specs].badge}
                  </span>
                  <h2 className="text-2xl font-serif font-bold text-neutral-100 tracking-tight mt-1">
                    {specs[activeTab as keyof typeof specs].title}
                  </h2>
                  <p className="text-xs text-neutral-500 tracking-widest uppercase font-mono">
                    {specs[activeTab as keyof typeof specs].subtitle}
                  </p>
                </div>
              </div>

              <div className="h-px bg-neutral-900"></div>

              <div className="text-neutral-300 leading-relaxed space-y-4">
                {specs[activeTab as keyof typeof specs].content}
              </div>

              <div className="pt-8 border-t border-neutral-900/80 mt-12 flex justify-between items-center text-xs text-neutral-500 font-mono">
                <span>KANBUN DUNGEON SPEC v1.2</span>
                <span>CONFIDENTIAL DESIGN SHEET</span>
              </div>
            </div>
          )}

          {/* ==========================================
              ゲーム画面（プロトタイプ本体）
          ========================================== */}
          {activeTab === 'game' && (
            <div className="space-y-6">
              
              {/* ------------ タイトル画面 ------------ */}
              {gameState === 'title' && (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-8">
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-red-500 tracking-widest uppercase bg-red-950/30 border border-red-900/30 px-3 py-1 rounded-full">
                      漢文読解パズルダンジョンRPG
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-neutral-100 mt-2">
                      漢文ダンジョン
                    </h2>
                    <p className="text-xs text-neutral-400 font-serif max-w-md mx-auto">
                      返り点に隠されたロジックを見極め、ワープ移動を繰り返して、縦長ダンジョンの踏破を目指せ。
                    </p>
                  </div>

                  {/* 現在の進行状態の簡易ステータス */}
                  <div className="flex items-center gap-4 bg-neutral-900/40 border border-neutral-800/80 px-4 py-2.5 rounded-xl text-xs">
                    <span className="text-neutral-500">最高解禁階層:</span>
                    <span className="font-bold text-amber-400 font-serif">ステージ {playerData.unlockedMaxStage}</span>
                    <div className="w-px h-3.5 bg-neutral-800"></div>
                    <span className="text-neutral-500">クリア済:</span>
                    <span className="font-bold text-green-400 font-serif">{playerData.clearedStages.length} / {STAGES.length}</span>
                  </div>

                  {/* 3つの主要ボタン (仕様指示通り) */}
                  <div className="w-full max-w-sm flex flex-col gap-3">
                    {/* 1. 現在挑める最新ステージに直で行けるボタン */}
                    <button
                      onClick={handleDirectPlayLatest}
                      className="group w-full py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-950/50 hover:scale-[1.02]"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>最新ステージへ進む</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* 2. ステージセレクト */}
                    <button
                      onClick={() => setGameState('select')}
                      className="w-full py-3.5 border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 text-neutral-200 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition hover:border-neutral-700"
                    >
                      <Layers className="w-4 h-4" />
                      <span>ステージ選択画面</span>
                    </button>

                    {/* 3. モードフィルターボタン */}
                    <div className="border border-neutral-800 bg-neutral-900/30 p-2.5 rounded-xl flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[11px] px-1 text-neutral-400">
                        <span>表示するゲームモード</span>
                        <span className="font-bold text-amber-500">
                          {filterMode === 'kundoku' ? '訓読モード（手動踏破）' : '配置モード（パズル設置）'}
                        </span>
                      </div>
                      <button
                        onClick={handleToggleFilter}
                        className="w-full py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold rounded-lg text-xs flex items-center justify-center gap-2 transition"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>モードを切り替える</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-[10px] text-neutral-600">
                    開発環境: localStorageによる自動セーブ機能が有効です
                  </div>
                </div>
              )}

              {/* ------------ ステージ選択画面 ------------ */}
              {gameState === 'select' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-neutral-100">ステージ選択</h3>
                      <p className="text-xs text-neutral-500">挑戦する階層を選んでください</p>
                    </div>
                    <button
                      onClick={() => setGameState('title')}
                      className="px-3 py-1.5 border border-neutral-800 text-neutral-400 hover:text-neutral-200 rounded-lg text-xs transition"
                    >
                      タイトルに戻る
                    </button>
                  </div>

                  {/* ステージセレクト内のフィルターコントロールタブ */}
                  <div className="flex bg-neutral-900 border border-neutral-800 p-0.5 rounded-lg text-xs font-semibold max-w-sm">
                    <button
                      onClick={() => setFilterMode('kundoku')}
                      className={`flex-1 py-1.5 rounded-md transition ${filterMode === 'kundoku' ? 'bg-red-950/40 text-red-400 border border-red-900/30' : 'text-neutral-400 hover:text-neutral-200'}`}
                    >
                      訓読モード ({STAGES.filter(s => s.mode === 'kundoku').length})
                    </button>
                    <button
                      onClick={() => setFilterMode('haichi')}
                      className={`flex-1 py-1.5 rounded-md transition ${filterMode === 'haichi' ? 'bg-red-950/40 text-red-400 border border-red-900/30' : 'text-neutral-400 hover:text-neutral-200'}`}
                    >
                      配置モード ({STAGES.filter(s => s.mode === 'haichi').length})
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {STAGES.filter(stage => stage.mode === filterMode).map((stage) => {
                      const isCleared = playerData.clearedStages.includes(stage.id);
                      const isUnlocked = stage.id <= playerData.unlockedMaxStage;

                      return (
                        <div
                          key={stage.id}
                          className={`relative border rounded-xl p-5 flex flex-col justify-between transition-all ${
                            isCleared
                              ? 'border-neutral-800 bg-neutral-950/40 text-neutral-400 opacity-60' // 既クリアは仕様通り少し暗く表示
                              : isUnlocked
                              ? 'border-red-900/60 bg-neutral-900/80 text-neutral-100 hover:border-red-500 shadow-lg' // 挑戦中(未クリア)は明るく
                              : 'border-neutral-900 bg-neutral-950/20 text-neutral-600 cursor-not-allowed' // 未解禁はロック
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-mono text-neutral-500 font-bold">STAGE 0{stage.id}</span>
                              <div className="flex gap-1.5 items-center">
                                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold border ${
                                  stage.mode === 'kundoku' 
                                    ? 'bg-red-950/60 text-red-400 border-red-900/40' 
                                    : 'bg-amber-950/60 text-amber-400 border-amber-900/40'
                                }`}>
                                  {stage.mode === 'kundoku' ? '訓読' : '配置'}
                                </span>
                                {isCleared && (
                                  <span className="text-[9px] bg-green-950 text-green-400 border border-green-900/30 px-1.5 py-0.5 rounded font-bold font-mono">
                                    CLEARED
                                  </span>
                                )}
                              </div>
                              {!isUnlocked && (
                                <Lock className="w-3.5 h-3.5 text-neutral-700" />
                              )}
                            </div>

                            <h4 className="text-base font-bold font-serif text-neutral-200">{stage.name}</h4>
                            <span className="text-2xl font-serif font-black block tracking-widest text-neutral-300">
                              {stage.kanbun}
                            </span>
                            <p className="text-xs text-neutral-500 italic mt-1 font-serif line-clamp-2">
                              {stage.meaning}
                            </p>
                          </div>

                          <div className="pt-4 mt-4 border-t border-neutral-800/60">
                            {isUnlocked ? (
                              <div className="space-y-2">
                                <button
                                  onClick={() => startStage(stage)}
                                  className={`w-full py-2 rounded-lg text-xs font-bold transition ${
                                    isCleared 
                                      ? 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300' 
                                      : 'bg-red-600 hover:bg-red-500 text-white'
                                  }`}
                                >
                                  {isCleared ? '再プレイする' : '潜入開始'}
                                </button>
                                {isCleared && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setViewMeaningStage(stage);
                                    }}
                                    className="w-full py-1.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-amber-400 hover:text-amber-300 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5"
                                  >
                                    <BookOpen className="w-3.5 h-3.5" />
                                    意味・書き下し文を見る
                                  </button>
                                )}
                              </div>
                            ) : (
                              <div className="w-full py-2 bg-neutral-950 text-neutral-700 text-xs text-center font-bold border border-neutral-900 rounded-lg">
                                ロック中
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ------------ ステージプレイ画面 ------------ */}
              {gameState === 'play' && selectedStage && (
                <div className="space-y-6" ref={containerRef} onPointerMove={handleDragMove} onPointerUp={handleDragEnd}>
                  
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
                        {currentMode === 'kundoku' ? (
                          <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
                            <span>解読対象（白文）:</span>
                            <span className="tracking-widest text-2xl font-serif font-black text-amber-200 bg-neutral-950 px-3 py-1 rounded-lg border border-neutral-800 inline-block">
                              {selectedStage.kanbun}
                            </span>
                          </div>
                        ) : (
                          <>お題: 「{selectedStage.meaning}」</>
                        )}
                      </h3>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => setGameState('select')}
                        className="px-3 py-1.5 border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 text-neutral-300 text-xs rounded-lg transition"
                      >
                        ステージ選択へ
                      </button>
                    </div>
                  </div>

                  {/* ライフ、状況ログ、クリア・オーバー、シミュレーション用ボタン類 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* ライフ表示 */}
                    <div className="border border-neutral-800 bg-neutral-900/20 p-4 rounded-xl flex flex-col justify-between">
                      <span className="text-xs text-neutral-500 block uppercase font-mono font-bold">ダンジョンライフ</span>
                      <div className="flex items-center gap-1.5 mt-2">
                        {[1, 2, 3].map((heartNum) => {
                          const val = currentMode === 'kundoku' ? kLife : hLife;
                          return (
                            <Heart
                              key={heartNum}
                              className={`w-6 h-6 transition-transform duration-300 ${
                                heartNum <= val
                                  ? 'text-red-500 fill-red-500 scale-110 animate-pulse'
                                  : 'text-neutral-800 fill-neutral-900 scale-90'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* アクション指示メッセージ */}
                    <div className="md:col-span-2 border border-neutral-800 bg-neutral-900/20 p-4 rounded-xl flex flex-col justify-between">
                      <span className="text-xs text-neutral-500 block uppercase font-mono font-bold">戦況メッセージ</span>
                      <p className={`text-xs leading-relaxed mt-2 font-serif ${
                        (currentMode === 'kundoku' ? kMessage.type : haichiMessage.type) === 'success' ? 'text-green-400 font-bold' :
                        (currentMode === 'kundoku' ? kMessage.type : haichiMessage.type) === 'error' ? 'text-red-400 font-bold' : 'text-neutral-300'
                      }`}>
                        {currentMode === 'kundoku' ? kMessage.text : haichiMessage.text}
                      </p>
                    </div>
                  </div>

                  {/* ==================== プレイエリア本体 ==================== */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                    
                    {/* 左側: 配置用ギミックインベントリ（配置モードのみ表示） */}
                    {currentMode === 'haichi' && (
                      <div className="md:col-span-3 border border-neutral-800 bg-neutral-900/20 rounded-xl p-4 flex flex-col gap-3">
                        <div>
                          <span className="text-xs text-neutral-400 block font-bold">返り点インベントリ</span>
                          <span className="text-[10px] text-emerald-500 block font-medium mt-0.5">※このステージのクリアに必要な返り点のみを過不足なく用意しています。</span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                          {(() => {
                            const requiredGimmicks = selectedStage
                              ? Array.from(new Set(selectedStage.chars.flatMap(c => c.correctGimmicks)))
                              : [];
                            const stageGimmicks = GIMMICK_LIST.filter(gimmick => requiredGimmicks.includes(gimmick.type));
                            return stageGimmicks.map((gimmick) => {
                              const placed = getPlacedGimmickCount(gimmick.type);
                              const required = getRequiredGimmickCount(gimmick.type);
                              const isMax = placed >= required;
                              return (
                                <div
                                  key={gimmick.type}
                                  onPointerDown={(e) => !isMax && handleDragStart(e, gimmick.type)}
                                  className={`p-2 border rounded-xl flex items-center justify-between transition-all ${
                                    isMax 
                                      ? 'opacity-40 cursor-not-allowed border-neutral-800 bg-neutral-950/20' 
                                      : 'cursor-grab active:cursor-grabbing hover:border-neutral-600 ' + gimmick.color
                                  } ${
                                    isSimulating || hGameOver || hGameClear ? 'opacity-40 cursor-not-allowed' : ''
                                  }`}
                                >
                                  <div className="flex flex-col items-start">
                                    <span className="text-xs font-bold">{gimmick.label}</span>
                                    <span className={`text-[9px] font-mono mt-0.5 font-bold ${isMax ? 'text-red-400' : 'text-emerald-400'}`}>
                                      配置数: {placed} / {required}
                                    </span>
                                  </div>
                                  <span className="text-sm font-serif font-black bg-neutral-900/80 px-1.5 py-0.5 border border-neutral-800 rounded">
                                    {gimmick.symbol}
                                  </span>
                                </div>
                              );
                            });
                          })()}
                        </div>

                        <div className="p-3 bg-neutral-900/40 rounded-lg border border-neutral-800/50 mt-auto">
                          <span className="text-[10px] text-neutral-400 font-semibold block flex items-center gap-1">
                            <Info className="w-3 h-3 text-amber-500 shrink-0" />
                            重ね置き仕様
                          </span>
                          <p className="text-[9px] text-neutral-500 leading-relaxed mt-1">
                            ・レ点の二重置きは不可。<br />
                            ・レ点と「一二点」「上下点」の重ね置きは可能です（例：一レなど）。
                          </p>
                        </div>
                      </div>
                    )}

                    {/* 中央: ダンジョン縦長スクロール表示 (降下型) */}
                    <div className={`${currentMode === 'haichi' ? 'md:col-span-9' : 'md:col-span-12'} border border-neutral-800 bg-neutral-950 rounded-2xl p-6 flex flex-col items-center justify-center relative min-h-[400px]`}>
                      
                      {/* 背景グリッド演出 */}
                      <div className="absolute inset-0 bg-[radial-gradient(#1c1c1c_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>

                      {/* 踏破成功エフェクト */}
                      {(kGameClear || hGameClear) && <ConfettiEffect />}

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

                        <div className="w-0.5 h-6 bg-neutral-800"></div>

                        {/* 各階層の表示 */}
                        {selectedStage.chars.map((char, index) => {
                          const charId = char.id;
                          const isCurrent = currentMode === 'kundoku' ? kPlayerPos === charId : npcPos === charId;
                          const isVisited = currentMode === 'kundoku' && kHistory.includes(charId);

                          // 配置モード用の配置済みギミック
                          const slotGimmicks = placedGimmicks[charId] || [];

                          // スロット判定エリアがドラッグ中のマウスにホバーされているか
                          const isHovered = hoveredSlot === charId;

                          return (
                            <React.Fragment key={charId}>
                              <div className="relative flex items-center">
                                
                                {/* 訓読モード：階層タップボタン */}
                                {currentMode === 'kundoku' ? (
                                  <button
                                    onClick={() => handleKundokuStep(charId)}
                                    disabled={kGameOver || kGameClear}
                                    className={`w-48 p-4 border rounded-2xl flex flex-col items-center justify-center relative transition-all duration-300 ${
                                      isCurrent
                                        ? 'bg-red-950/60 border-red-500 ring-2 ring-red-500/30'
                                        : isVisited
                                        ? 'bg-neutral-900/90 border-neutral-800 text-neutral-400'
                                        : 'bg-neutral-900/40 border-neutral-800/80 hover:border-neutral-600 hover:bg-neutral-900/60'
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
                                        <span className="group relative cursor-help">
                                          <HelpCircle className="w-3 h-3 text-neutral-600" />
                                          <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-neutral-950 text-neutral-400 border border-neutral-800 p-2 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity z-50 shadow-xl leading-relaxed">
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
                                ) : (
                                  // 配置モード：スロット配置対応の漢字階層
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
                                      className={`absolute bottom-2 left-2 min-w-14 h-7 border rounded-lg flex items-center gap-1 px-1.5 transition-all ${
                                        isHovered 
                                          ? 'border-amber-400 bg-amber-950/40 scale-105 shadow-md shadow-amber-900/30' // マグネットスナップ吸い付きのホバー状態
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
                                                onClick={() => removeGimmickFromSlot(charId, gIndex)}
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

                      {/* ドロップ位置を示すためのヘルパープレビュー（ドラッグ中のみ表示） */}
                      {draggingGimmick && (
                        <div 
                          className="pointer-events-none absolute border border-amber-400/80 bg-amber-950/50 text-amber-200 text-xs font-bold px-2 py-1.5 rounded-lg flex items-center gap-1 z-50 shadow-xl"
                          style={{
                            left: `${dragPosition.x}px`,
                            top: `${dragPosition.y}px`,
                          }}
                        >
                          <span>{GIMMICK_LIST.find(g => g.type === draggingGimmick)?.symbol}</span>
                          <span className="text-[9px] text-neutral-400 font-normal">配置中</span>
                        </div>
                      )}
                    </div>
                  </div>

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
          )}

        </main>
      </div>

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
    </div>
  );
}
