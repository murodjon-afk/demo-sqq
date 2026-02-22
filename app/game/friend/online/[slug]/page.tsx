'use client';
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";

type Move = 'rock' | 'paper' | 'scissor';
const moves: Move[] = ['rock', 'paper', 'scissor'];

export default function OnlineRoom() {
  const { slug } = useParams();
  const router = useRouter();

  const [isOpponentConnected, setIsOpponentConnected] = useState(false);
  const [p1Move, setP1Move] = useState<Move | null>(null);
  const [p2Move, setP2Move] = useState<Move | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [isPlayerOne, setIsPlayerOne] = useState(true);

  const handleChoice = (move: Move) => {
    if (isShaking || result) return;
    if (isPlayerOne) setP1Move(move);
    else setP2Move(move);
  };

  useEffect(() => {
    if (p1Move && p2Move) {
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
        calculateResult();
      }, 1000);
    }
  }, [p1Move, p2Move]);

  const calculateResult = () => {
    if (p1Move === p2Move) setResult('DRAW');
    else if (
      (p1Move === 'rock' && p2Move === 'scissor') ||
      (p1Move === 'scissor' && p2Move === 'paper') ||
      (p1Move === 'paper' && p2Move === 'rock')
    ) {
      setResult(isPlayerOne ? 'VICTORY' : 'DEFEAT');
    } else {
      setResult(isPlayerOne ? 'DEFEAT' : 'VICTORY');
    }
    setTimeout(() => {
      setP1Move(null);
      setP2Move(null);
      setResult(null);
    }, 3000);
  };

  return (
    <div className="relative h-screen w-full bg-[#050505] flex flex-col font-mono text-white overflow-hidden">
      
      {/* --- АТМОСФЕРНЫЙ ФОН --- */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/bg2.webp" // Используем твой фон
          alt="Arena Background" 
          fill 
          className="object-cover opacity-20 grayscale scale-110"
          priority
        />
        {/* Виньетка и свечение в центре */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        <div 
          className="absolute inset-0 transition-opacity duration-1000 opacity-30"
          style={{ 
            background: `radial-gradient(circle at center, ${result === 'VICTORY' ? '#06b6d4' : result === 'DEFEAT' ? '#ef4444' : '#ffffff10'} 0%, transparent 70%)` 
          }} 
        />
      </div>

      {/* HEADER */}
      <header className="relative z-20 flex justify-between items-center p-6 backdrop-blur-sm bg-black/20 border-b border-white/5">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => router.push('/game/friend')} 
            className="text-[10px] font-black border border-red-500/40 text-red-500 px-4 py-2 hover:bg-red-500 hover:text-white transition-all skew-x-[-10deg]"
          >
            TERMINATE_CONNECTION
          </button>
          <div className="hidden md:block">
            <p className="text-[8px] text-cyan-500 font-bold uppercase tracking-[0.3em]">Encrypted_Room</p>
            <p className="text-sm font-black tracking-widest text-white/80">{slug}</p>
          </div>
        </div>
        
        <button 
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
          }}
          className="px-6 py-2 bg-cyan-500 text-black text-[10px] font-black uppercase hover:bg-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
        >
          Invite_Ally
        </button>
      </header>

      {/* ARENA */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center">
        <div className="flex items-center justify-around w-full max-w-7xl px-10">
          
          {/* PLAYER 1 SLOT */}
          <div className="flex flex-col items-center flex-1">
            <div className={`relative group ${isPlayerOne ? 'z-20' : 'z-10'}`}>
              <div className={`absolute inset-0 border-2 transition-all duration-700 ${p1Move ? 'border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.2)] bg-cyan-500/5' : 'border-white/5 bg-white/5'} skew-x-[-3deg] scale-110`} />
              <div className={`relative w-[24vw] h-[24vw] max-w-[280px] aspect-square transition-transform ${isShaking ? 'animate-hand-shake' : ''}`}>
                <Image 
                  src={`/hands/${(isShaking || result) ? (p1Move || 'rock') : 'rock'}.png`} 
                  alt="P1" fill 
                  className={`object-contain transition-all duration-500 ${p1Move && !result && !isShaking && !isPlayerOne ? 'brightness-0 invert opacity-10 blur-sm' : 'drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]'}`} 
                />
              </div>
              {p1Move && !result && <div className="absolute -top-6 left-0 bg-cyan-500 text-black text-[10px] px-3 py-1 font-black italic">SIGNAL_LOCKED</div>}
            </div>
          </div>

          {/* VS SECTOR */}
          <div className="relative flex flex-col items-center justify-center w-40">
            <div className="absolute inset-0 bg-cyan-500/5 blur-3xl rounded-full" />
            {result ? (
              <div className="text-center animate-in zoom-in duration-500 relative z-10">
                <h2 className={`text-5xl md:text-7xl font-black italic tracking-tighter ${result === 'VICTORY' ? 'text-cyan-400 drop-shadow-[0_0_15px_#22d3ee]' : result === 'DRAW' ? 'text-yellow-400' : 'text-red-600'}`}>
                  {result}
                </h2>
              </div>
            ) : (
              <div className="text-white/5 text-8xl font-black italic select-none">VS</div>
            )}
          </div>

          {/* PLAYER 2 SLOT */}
          <div className="flex flex-col items-center flex-1">
            <div className={`relative ${!isPlayerOne ? 'z-20' : 'z-10'}`}>
              {isOpponentConnected ? (
                <>
                  <div className={`absolute inset-0 border-2 transition-all duration-700 ${p2Move ? 'border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.2)] bg-purple-500/5' : 'border-white/5 bg-white/5'} skew-x-[3deg] scale-110`} />
                  <div className={`relative w-[24vw] h-[24vw] max-w-[280px] aspect-square scale-x-[-1] transition-transform ${isShaking ? 'animate-hand-shake' : ''}`}>
                    <Image 
                      src={`/hands/left-${(isShaking || result) ? (p2Move || 'rock') : 'rock'}.png`} 
                      alt="P2" fill 
                      className={`object-contain transition-all duration-500 ${p2Move && !result && !isShaking && isPlayerOne ? 'brightness-0 invert opacity-10 blur-sm' : 'drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]'}`}
                    />
                  </div>
                  {p2Move && !result && <div className="absolute -top-6 right-0 bg-purple-500 text-black text-[10px] px-3 py-1 font-black italic">SIGNAL_LOCKED</div>}
                </>
              ) : (
                <div className="flex flex-col items-center p-12 border border-white/5 bg-white/5 backdrop-blur-md relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                   <p className="text-[10px] text-white/20 mb-4 tracking-[0.2em]">AWAITING_OPPONENT</p>
                   <div className="w-12 h-12 border-2 border-t-cyan-500 border-white/10 rounded-full animate-spin" />
                   <p className="mt-4 text-xs font-black text-white/40 uppercase">{slug}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* CONTROLS */}
      <footer className="relative z-30 h-40 flex flex-col items-center justify-center bg-black/40 backdrop-blur-md border-t border-white/5">
        {!result && isOpponentConnected ? (
          <div className="flex gap-4 md:gap-8">
            {moves.map((move) => (
              <button
                key={move}
                disabled={!!(isPlayerOne ? p1Move : p2Move)}
                onClick={() => handleChoice(move)}
                className={`group relative w-20 h-20 md:w-24 md:h-24 border-2 transition-all active:scale-95
                  ${(isPlayerOne ? p1Move : p2Move) === move 
                    ? 'border-cyan-500 bg-cyan-500/20' 
                    : 'border-white/10 bg-white/5 hover:border-cyan-500/50 hover:bg-cyan-500/5'
                  } ${(isPlayerOne ? p1Move : p2Move) && (isPlayerOne ? p1Move : p2Move) !== move ? 'opacity-20 grayscale' : ''}`}
              >
                <span className="text-4xl block group-hover:scale-110 transition-transform">{move === 'rock' ? '✊' : move === 'paper' ? '✋' : '✌️'}</span>
                <span className="text-[9px] font-black absolute bottom-2 w-full text-center opacity-40 group-hover:opacity-100 uppercase tracking-tighter">{move}</span>
              </button>
            ))}
          </div>
        ) : result ? (
          <div className="flex flex-col items-center animate-pulse">
            <div className="h-[2px] w-48 bg-white/10 mb-2" />
            <p className="text-[10px] text-white/40 uppercase tracking-[0.5em]">Synchronizing Arena...</p>
          </div>
        ) : (
          <p className="text-[10px] text-white/20 uppercase tracking-[0.5em] animate-pulse">Establishing link with remote user...</p>
        )}
      </footer>

      {/* DEBUG TOGGLES */}
      <div className="absolute bottom-4 left-4 z-50 flex gap-4 opacity-10 hover:opacity-100 transition-opacity">
        <button onClick={() => setIsOpponentConnected(!isOpponentConnected)} className="text-[8px] border border-white/20 px-2 py-1">[TEST_JOIN]</button>
        <button onClick={() => setIsPlayerOne(!isPlayerOne)} className="text-[8px] border border-white/20 px-2 py-1">[IAM_P{isPlayerOne ? '2' : '1'}]</button>
      </div>

      <style jsx>{`
        @keyframes hand-shake {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(4deg); }
          75% { transform: translateY(20px) rotate(-4deg); }
        }
        .animate-hand-shake { animation: hand-shake 0.15s infinite ease-in-out; }
      `}</style>
    </div>
  );
}