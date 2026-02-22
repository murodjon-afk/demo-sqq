'use client';
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // Импортируем роутер

type Move = 'rock' | 'paper' | 'scissor';
const moves: Move[] = ['rock', 'paper', 'scissor'];

export default function RockPaperScissorsUI() {
  const router = useRouter(); // Инициализируем роутер
  const [playerMove, setPlayerMove] = useState<Move | null>(null);
  const [botMove, setBotMove] = useState<Move | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [score, setScore] = useState({ player: 0, bot: 0 });
  const [showGameOver, setShowGameOver] = useState(false);

  useEffect(() => {
    if (score.player === 10 || score.bot === 10) {
      setShowGameOver(true);
    }
  }, [score]);

  // Логика выхода и полной очистки
  const handleExit = () => {
    localStorage.clear(); // Стираем все данные из хранилища
    setScore({ player: 0, bot: 0 }); // Сбрасываем локальный стейт
    router.push('/'); // Переходим на главную
  };

  const handleMove = (move: Move) => {
    if (isShaking || showGameOver) return;
    setIsShaking(true);
    setResult(null);

    setTimeout(() => {
      const botChoice = moves[Math.floor(Math.random() * 3)];
      setPlayerMove(move);
      setBotMove(botChoice);
      setIsShaking(false);

      if (move === botChoice) {
        setResult('DRAW');
      } else if (
        (move === 'rock' && botChoice === 'scissor') ||
        (move === 'scissor' && botChoice === 'paper') ||
        (move === 'paper' && botChoice === 'rock')
      ) {
        setResult('VICTORY');
        setScore(s => ({ ...s, player: s.player + 1 }));
      } else {
        setResult('DEFEAT');
        setScore(s => ({ ...s, bot: s.bot + 1 }));
      }
    }, 800);
  };

  const resetTotalGame = () => {
    setScore({ player: 0, bot: 0 });
    setPlayerMove(null);
    setBotMove(null);
    setResult(null);
    setShowGameOver(false);
  };

  const getResultColor = () => {
    if (isShaking) return 'rgba(6,182,212,0.15)';
    if (result === 'VICTORY') return 'rgba(6,182,212,0.4)';
    if (result === 'DEFEAT') return 'rgba(239,68,68,0.4)';
    if (result === 'DRAW') return 'rgba(234,179,8,0.4)';
    return 'rgba(6,182,212,0.15)';
  };

  return (
    <div className="relative h-screen w-full bg-[#0a0a0a] flex flex-col font-mono text-white overflow-hidden transition-colors duration-500">
      
      {/* ФОН */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/bg2.webp" alt="Background" fill className="object-cover grayscale opacity-25" priority />
        <div 
          className="absolute inset-0 transition-colors duration-700" 
          style={{ background: `radial-gradient(circle at center, ${getResultColor()} 0%, rgba(10,10,10,1) 80%)` }}
        />
      </div>

      {/* 1. HUD */}
      <header className="relative z-20 flex justify-between items-center p-4 md:p-6 shrink-0">
        <div className="flex items-center gap-4">
          {/* КНОПКА ВЫХОДА */}
          <button 
            onClick={handleExit}
            className="group relative flex items-center justify-center px-3 py-2 border-l-2 border-red-500 bg-red-500/5 hover:bg-red-500/20 transition-all active:scale-90"
          >
            <span className="text-red-500 text-[10px] font-black uppercase tracking-tighter group-hover:tracking-widest transition-all">
              ✕ Exit_Session
            </span>
          </button>

          <div className="border-l-2 border-cyan-500 pl-3">
            <p className="text-cyan-500 text-[10px] tracking-widest uppercase font-bold">Arena_Active</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-16 h-1 bg-white/10 overflow-hidden">
                <div className="h-full bg-cyan-500 transition-all duration-500" style={{ width: `${(score.player / 10) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex bg-black/60 border border-white/10 px-6 py-2 skew-x-[-15deg] backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <div className="text-center">
            <p className="text-[9px] text-cyan-400 font-bold uppercase">Player</p>
            <p className="text-xl font-black">{score.player}</p>
          </div>
          <div className="flex items-center text-white/10 px-4 font-black italic text-xl">VS</div>
          <div className="text-center">
            <p className="text-[9px] text-red-500 font-bold uppercase">AI_Lord</p>
            <p className="text-xl font-black">{score.bot}</p>
          </div>
        </div>
      </header>

      {/* 2. ИГРОВАЯ АРЕНА */}
      <main className="relative z-10 flex-1 flex flex-col justify-center items-center min-h-0 px-4">
        <div className="flex flex-col max-[450px]:gap-6 min-[451px]:flex-row items-center justify-around w-full max-w-5xl">
          
          {/* Игрок */}
          <div className="flex flex-col items-center flex-1">
            <div className="relative">
               <div className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/30 skew-x-[-5deg] scale-110" />
               <div className={`relative w-[28vw] h-[28vw] min-w-[120px] max-w-[220px] aspect-square ${isShaking ? 'animate-hand-shake' : ''}`}>
                 <Image 
                    src={`/hands/${isShaking ? 'rock' : playerMove || 'rock'}.png`} 
                    alt="Player" 
                    fill 
                    className="object-contain drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]" 
                 />
               </div>
            </div>
            <p className="mt-4 text-[9px] text-cyan-500 font-black uppercase tracking-[0.3em] hidden min-[451px]:block opacity-50 text-center">User_Signal</p>
          </div>

          {/* Результат */}
          <div className="flex flex-col items-center justify-center shrink-0 z-20 h-20 min-[451px]:h-auto">
            {result && !isShaking ? (
              <h2 className={`text-5xl md:text-7xl lg:text-8xl font-black italic tracking-tighter animate-in zoom-in duration-300 ${
                result === 'VICTORY' ? 'text-cyan-400 drop-shadow-[0_0_20px_#22d3ee]' : 
                result === 'DEFEAT' ? 'text-red-500 drop-shadow-[0_0_20px_#ef4444]' : 
                'text-yellow-400 drop-shadow-[0_0_20px_#eab308]'
              }`}>
                {result}
              </h2>
            ) : (
              <span className="text-white/5 text-6xl md:text-8xl font-black italic tracking-tighter select-none">VS</span>
            )}
          </div>

          {/* Бот */}
          <div className="flex flex-col items-center flex-1">
            <div className="relative">
               <div className="absolute inset-0 bg-red-500/10 border border-red-500/30 skew-x-[5deg] scale-110" />
               <div className={`relative w-[28vw] h-[28vw] min-w-[120px] max-w-[220px] aspect-square scale-x-[-1] ${isShaking ? 'animate-hand-shake' : ''}`}>
                 <Image 
                    src={`/hands/left-${isShaking ? 'rock' : botMove || 'rock'}.png`} 
                    alt="Bot" 
                    fill 
                    className="object-contain drop-shadow-[0_0_20px_rgba(239,68,68,0.3)]" 
                 />
               </div>
            </div>
            <p className="mt-4 text-[9px] text-red-500 font-black uppercase tracking-[0.3em] hidden min-[451px]:block opacity-50 text-center">AI_Lord_Data</p>
          </div>
        </div>
      </main>

      {/* 3. УПРАВЛЕНИЕ */}
      <footer className="relative z-20 w-full max-w-xl mx-auto p-6 md:pb-12 shrink-0">
        <div className="grid grid-cols-3 gap-4">
          {moves.map((move) => (
            <button
              key={move}
              disabled={isShaking || showGameOver}
              onClick={() => handleMove(move)}
              className="group relative bg-black/60 border border-white/10 py-4 transition-all active:scale-95 overflow-hidden backdrop-blur-md"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <span className="text-3xl md:text-4xl block mb-1">{move === 'rock' ? '✊' : move === 'paper' ? '✋' : '✌️'}</span>
              <span className="text-[10px] font-black uppercase text-white/40 tracking-tighter group-hover:text-cyan-400 transition-colors">{move}</span>
            </button>
          ))}
        </div>
      </footer>

      {/* 4. MODAL */}
      {showGameOver && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-2xl animate-in fade-in">
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative w-full max-w-md bg-[#0f0f0f] border-2 border-white/10 p-10 text-center skew-x-[-2deg]">
            <h2 className={`text-5xl font-black italic mb-4 ${score.player === 10 ? 'text-cyan-400' : 'text-red-500'}`}>
              {score.player === 10 ? 'DOMINATION' : 'TERMINATED'}
            </h2>
            <button 
                onClick={resetTotalGame} 
                className="w-full py-4 bg-white text-black font-black uppercase italic tracking-widest hover:bg-cyan-500 hover:text-white transition-all active:scale-95"
            >
              Restart Protocol
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes hand-shake {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-15px) rotate(2deg); }
          75% { transform: translateY(15px) rotate(-2deg); }
        }
        .animate-hand-shake { 
          animation: hand-shake 0.15s infinite ease-in-out;
          will-change: transform;
        }
      `}</style>
    </div>
  );
}