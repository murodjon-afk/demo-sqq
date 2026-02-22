'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function OnlineMenu() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roomCode, setRoomCode] = useState("");
  const router = useRouter();

  const createRoom = () => {
    const randomSlug = Math.random().toString(36).substring(2, 9);
    router.push(`/game/friend/online/${randomSlug}`);
  };

  const joinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomCode.trim()) {
      router.push(`/online/${roomCode.trim()}`);
    }
  };

  return (
    // Теперь контейнер занимает ровно 100% высоты экрана
    <div className="relative w-full h-screen min-h-screen flex flex-col items-center justify-center bg-[#050505] font-mono text-white overflow-hidden">
      
      {/* ФОНОВЫЕ ЭФФЕКТЫ */}
      <div className="absolute inset-0 z-0">
        {/* Затемненное изображение или сетка */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-red-500/5" />
        
        {/* Анимированные плавающие линии */}
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent animate-scanline" />
        <div className="absolute bottom-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500/20 to-transparent animate-scanline-delayed" />
      </div>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center">
        
        {/* Декоративный HUD элемент сверху */}
        <div className="mb-4 flex items-center gap-4 opacity-40">
          <span className="text-[10px] tracking-[0.3em]">SYSTEM_STATUS: ONLINE</span>
          <div className="w-20 h-[1px] bg-white/20" />
          <span className="text-[10px] tracking-[0.3em]">REGION: GLOBAL_NET</span>
        </div>

        {/* ЗАГОЛОВОК */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-none">
            Multiplayer <br />
            <span className="text-cyan-500 drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]">Hub_Protocol</span>
          </h1>
          <p className="mt-4 text-white/30 text-[10px] md:text-xs tracking-[0.5em] uppercase">
            Select your synchronization method
          </p>
        </div>

        {/* КАРТОЧКИ ВЫБОРА */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          
          {/* СОЗДАТЬ */}
          <button 
            onClick={createRoom}
            className="group relative h-64 flex flex-col justify-end p-8 border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10 hover:border-cyan-500 transition-all duration-500 skew-x-[-2deg] overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            <div className="absolute -top-10 -right-10 text-9xl font-black text-cyan-500/5 group-hover:text-cyan-500/10 transition-colors">01</div>
            
            <p className="text-3xl font-black italic uppercase text-cyan-400 mb-2">Create_Host</p>
            <p className="text-[10px] text-white/40 uppercase leading-relaxed max-w-[200px]">
              Инициализировать новую сессию и получить уникальный код доступа для напарника.
            </p>
          </button>

          {/* ВОЙТИ */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative h-64 flex flex-col justify-end p-8 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all duration-500 skew-x-[2deg] overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            <div className="absolute -top-10 -right-10 text-9xl font-black text-white/5 group-hover:text-white/10 transition-colors">02</div>

            <p className="text-3xl font-black italic uppercase text-white mb-2">Join_Link</p>
            <p className="text-[10px] text-white/40 uppercase leading-relaxed max-w-[200px]">
              Синхронизироваться с существующей ареной через ввод идентификатора.
            </p>
          </button>
        </div>
      </div>

      {/* МОДАЛЬНОЕ ОКНО */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-2xl bg-black/90 animate-in fade-in duration-300">
          <div className="relative w-full max-w-sm bg-[#0a0a0a] border border-cyan-500 p-8 shadow-[0_0_50px_rgba(6,182,212,0.2)] skew-x-[-2deg]">
            <h3 className="text-xl font-black italic text-cyan-500 uppercase mb-6">Enter_Access_Key</h3>
            
            <form onSubmit={joinRoom}>
              <input 
                autoFocus
                className="w-full bg-black border border-white/10 p-4 text-cyan-400 font-mono text-2xl focus:outline-none focus:border-cyan-500 mb-6 tracking-[0.3em] text-center"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                placeholder="--- ---"
              />
              <div className="flex flex-col gap-3">
                <button type="submit" className="w-full bg-cyan-500 text-black font-black py-4 uppercase italic hover:bg-cyan-400 transition-all">
                  Connect_Link
                </button>
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)} 
                  className="w-full py-2 text-white/20 text-[10px] font-bold uppercase hover:text-white/60 transition-colors"
                >
                  Abort_Connection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ТЕХНИЧЕСКИЙ ПОДВАЛ */}
      <footer className="absolute bottom-6 w-full px-10 flex justify-between items-center opacity-20 pointer-events-none">
        <span className="text-[8px] uppercase tracking-widest text-white">Encrypted_Channel: AES-256</span>
        <span className="text-[8px] uppercase tracking-widest text-white">© 2024 Neon_Arena_Multiplayer</span>
      </footer>

      <style jsx>{`
        @keyframes scanline {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
        .animate-scanline {
          animation: scanline 8s linear infinite;
        }
        .animate-scanline-delayed {
          animation: scanline 8s linear infinite 4s;
        }
      `}</style>
    </div>
  );
}