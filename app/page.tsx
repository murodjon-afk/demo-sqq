'use client';

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col items-center justify-between p-6 sm:p-12 overflow-hidden selection:bg-cyan-500">
      
      {/* 1. Декоративные фоновые элементы (вместо обычной картинки) */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <Image
          src="/bg.webp"
          alt="Background"
          fill
          className="object-cover grayscale"
        />
      </div>
      
      {/* Анимированный градиентный круг на фоне */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[120px] animate-pulse" />

      {/* 2. Header / Logo Section */}
      <div className="relative z-10 w-full flex justify-between items-start">
        <div className="border-l-4 border-cyan-500 pl-4">
          <p className="text-cyan-500 font-mono text-xs tracking-widest uppercase">Version 2.0</p>
          <h2 className="text-white font-black text-xl tracking-tighter">DEMO_GAMES</h2>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-white/40 text-[10px] font-mono leading-none">STAY SHARP / PLAY HARD</p>
        </div>
      </div>

      {/* 3. Central Branding */}
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative">
          <h1 className="text-[12vw] leading-[0.8] font-black italic text-transparent stroke-text tracking-tighter uppercase">
            Battle
          </h1>
          <h1 className="text-[12vw] leading-[0.8] font-black italic text-white tracking-tighter uppercase">
            Arena
          </h1>
          {/* Плашка "Rock Paper Scissors" поверх заголовка */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-black px-4 py-1 skew-x-[-12deg] font-bold text-sm md:text-xl whitespace-nowrap">
            ROCK • PAPER • SCISSORS
          </div>
        </div>
      </div>

      {/* 4. Bottom Section: Mascot and Actions */}
      <div className="relative z-10 w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Маскот слева (на десктопе) */}
        <div className="order-2 md:order-1 relative group">
          <div className="absolute inset-0 bg-cyan-500 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity" />
          <Image
            src="/mascots.png"
            alt="Mascot"
            width={300}
            height={300}
            className="relative z-10 w-48 md:w-64 lg:w-80 object-contain hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]"
          />
        </div>

        {/* Кнопки справа (на десктопе) */}
        <div className="order-1 md:order-2 flex flex-col gap-4 w-full md:w-auto min-w-[300px]">
          <Link href="/game/bot" className="group">
            <div className="relative overflow-hidden bg-white px-8 py-5 flex items-center justify-between transform transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[8px_8px_0px_0px_rgba(6,182,212,1)]">
              <span className="text-black font-black text-xl uppercase italic">Training Mode</span>
              <span className="text-black/30 group-hover:text-cyan-500 transition-colors">VS BOT</span>
            </div>
          </Link>

          <Link href="/game/friend" className="group">
            <div className="relative overflow-hidden border-2 border-white/20 bg-transparent px-8 py-5 flex items-center justify-between transform transition-all duration-300 group-hover:-translate-y-1 group-hover:border-cyan-500 group-hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]">
              <span className="text-white font-black text-xl uppercase italic">Ranked Duel</span>
              <span className="text-white/30 group-hover:text-white transition-colors">VS FRIEND</span>
            </div>
          </Link>

          <p className="text-[10px] text-white/40 font-mono text-center md:text-right mt-2 uppercase tracking-widest">
            © 2024 Design by Muro / Digital Edition
          </p>
        </div>
      </div>

      {/* CSS для контурного текста (можно вынести в глобальный css) */}
      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.3);
        }
      `}</style>
    </main>
  );
}