const fs = require('fs');
const path = 'src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

const startKey = '{/* ------------ ステージセレクト画面 ------------ */}';
const endKey = '{/* ------------ プレイ画面 ------------ */}';

const startIdx = content.indexOf(startKey);
const endIdx = content.indexOf(endKey);

console.log('INDICES:', { startIdx, endIdx });

if (startIdx !== -1 && endIdx !== -1 && startIdx < endIdx) {
  const replacement = `{/* ------------ ステージセレクト画面 ------------ */}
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
                    className={\`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 \\\${
                      filterMode === 'kundoku'
                        ? 'bg-red-950/40 text-red-400 border border-red-900/30 shadow-sm'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }\`}
                  >
                    <Gamepad2 className="w-3.5 h-3.5" />
                    訓読モード ({STAGES.filter(s => s.mode === 'kundoku').length} ステージ)
                  </button>
                  <button
                    onClick={() => setFilterMode('haichi')}
                    className={\`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 \\\${
                      filterMode === 'haichi'
                        ? 'bg-amber-950/40 text-amber-400 border border-amber-900/30 shadow-sm'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }\`}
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
                        className={\`p-5 text-left border rounded-2xl transition-all relative overflow-hidden flex flex-col justify-between min-h-[140px] \\\${
                          isUnlocked
                            ? isCleared
                              ? 'bg-neutral-900/30 border-green-900/40 hover:border-green-800/60'
                              : 'bg-neutral-900/40 border-neutral-800/80 hover:border-neutral-600 hover:bg-neutral-900/80 hover:scale-[1.01]'
                            : 'bg-neutral-950/40 border-neutral-900/60 opacity-50 cursor-not-allowed'
                        }\`}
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
                            <span className="text-[10px] font-bold bg-neutral-900 text-neutral-400 border border-neutral-800 px-2 py-0.5 rounded-full">
                              挑戦可能
                            </span>
                          )}
                        </div>

                        <div>
                          <span className="text-[10px] font-mono text-neutral-500 font-bold uppercase tracking-wider block">
                            STAGE 0\${stage.id} • \${stage.chars.length}漢字フロア
                          </span>
                          <h4 className="text-base font-serif font-bold text-neutral-200 mt-1">
                            \${stage.name}
                          </h4>
                          <p className="text-xs text-neutral-400 font-serif mt-1 max-w-[260px] truncate">
                            意味: \${stage.meaning}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-red-500 font-mono group-hover:translate-x-0.5 transition-transform">
                          \${isUnlocked ? '進入を試みる →' : '封印中 (前ステージをクリアで解放)'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            
            `;
            
  content = content.substring(0, startIdx) + replacement + content.substring(endIdx);
  fs.writeFileSync(path, content, 'utf8');
  console.log('RESTORATION_SUCCESSFUL: stage select screen fully restored!');
} else {
  console.log('RESTORATION_FAILED: startKey or endKey not found');
}
