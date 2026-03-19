import VideoScrollEngine from "@/components/VideoScrollEngine";

export default function Home() {
  return (
    <main className="bg-black text-white selection:bg-neutral-800 selection:text-white pb-32">
      {/* Sections 1-3 */}
      <VideoScrollEngine videoSrc="/videos/dominion.mp4">
        <div className="text-center mix-blend-difference pt-64">
          <h2 className="text-xs md:text-sm tracking-[0.5em] uppercase opacity-60 mb-8 font-light">Variant 01</h2>
          <h1 className="text-6xl md:text-[10rem] font-bold tracking-tighter uppercase mb-4 leading-none">Dominion</h1>
          <p className="text-lg md:text-2xl tracking-[0.2em] uppercase opacity-80 font-light">Command without chaos</p>
        </div>
      </VideoScrollEngine>

      <VideoScrollEngine videoSrc="/videos/equilibrium.mp4">
        <div className="text-center mix-blend-difference pt-64">
          <h2 className="text-xs md:text-sm tracking-[0.5em] uppercase opacity-60 mb-8 font-light">Variant 02</h2>
          <h1 className="text-6xl md:text-[10rem] font-bold tracking-tighter uppercase mb-4 leading-none">Equilibrium</h1>
          <p className="text-lg md:text-2xl tracking-[0.2em] uppercase opacity-80 font-light">Perfect balance</p>
        </div>
      </VideoScrollEngine>

      <VideoScrollEngine videoSrc="/videos/clarity.mp4">
        <div className="text-center mix-blend-difference pt-64">
          <h2 className="text-xs md:text-sm tracking-[0.5em] uppercase opacity-60 mb-8 font-light">Variant 03</h2>
          <h1 className="text-6xl md:text-[10rem] font-bold tracking-tighter uppercase mb-4 leading-none">Clarity</h1>
          <p className="text-lg md:text-2xl tracking-[0.2em] uppercase opacity-80 font-light">Nothing excess</p>
        </div>
      </VideoScrollEngine>

      {/* Section 4: Philosophy */}
      <section className="min-h-screen flex items-center justify-center bg-black relative px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-7xl font-light tracking-wide uppercase leading-[1.2]">
            <span className="opacity-50 block mb-4">Energy is not consumed.</span>
            <span className="font-semibold block">It is regulated.</span>
          </h2>
        </div>
      </section>

      {/* Section 5: Dual Form */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-black relative py-32 border-t border-neutral-900 border-b">
        <div className="text-center mb-24">
          <h2 className="text-sm tracking-[0.5em] uppercase opacity-50 mb-4">The Dual Form</h2>
          <p className="text-2xl font-light italic">Engineered for the moment.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 md:gap-32 items-center justify-center w-full px-4 max-w-6xl">
          <div className="flex flex-col items-center w-full md:w-1/2 aspect-[3/4] bg-neutral-900 rounded-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60" />
            <div className="absolute bottom-12 left-0 w-full text-center z-20">
              <h3 className="text-3xl font-bold tracking-widest uppercase mb-2">Can</h3>
              <p className="text-sm opacity-50 tracking-widest uppercase">For the active</p>
            </div>
            {/* Visual element simulating the can */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-64 bg-zinc-400 rounded-xl shadow-2xl bg-gradient-to-tr from-zinc-800 via-zinc-400 to-zinc-900" />
            </div>
          </div>
          <div className="flex flex-col items-center w-full md:w-1/2 aspect-[3/4] bg-neutral-900 rounded-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60" />
            <div className="absolute bottom-12 left-0 w-full text-center z-20">
              <h3 className="text-3xl font-bold tracking-widest uppercase mb-2">Glass</h3>
              <p className="text-sm opacity-50 tracking-widest uppercase">For the executive</p>
            </div>
            {/* Visual element simulating the glass bottle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-72 bg-neutral-800 rounded-b-xl rounded-t-3xl shadow-2xl border border-neutral-700 bg-gradient-to-br from-neutral-600 via-neutral-900 to-black backdrop-blur-md opacity-90" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Craftsmanship */}
      <section className="min-h-[150vh] bg-black relative py-32">
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
          {/* Abstract Macro Visual Setup */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-black to-black opacity-40"></div>
          <div className="z-10 text-center max-w-4xl px-4">
            <h2 className="text-xs md:text-sm tracking-[0.5em] uppercase opacity-50 mb-12 font-light">Craftsmanship</h2>
            <p className="text-3xl md:text-6xl font-light leading-snug tracking-tighter mix-blend-difference text-white">
              Sourced from the precipice of nature. <br/>
              Refined with molecular precision. <br/>
              <span className="font-semibold italic mt-8 block opacity-80">The pinnacle of formula.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Section 7: Final Statement */}
      <section className="min-h-screen flex items-center justify-center bg-white text-black text-center px-4 relative">
        <div className="absolute inset-0 bg-black opacity-0 hover:opacity-100 transition-opacity duration-1000 mix-blend-difference pointer-events-none" />
        <div className="max-w-4xl">
          <h2 className="text-5xl md:text-[8rem] font-bold tracking-tighter uppercase leading-[0.9] mb-8 relative z-10">
            Not for everyone.
          </h2>
          <p className="text-xl md:text-3xl tracking-wide uppercase font-light relative z-10 mt-12">
            For those who control time.
          </p>
        </div>
      </section>

      {/* Section 8: Ending */}
      <footer className="h-screen bg-black flex flex-col items-center justify-center relative border-t border-neutral-900">
        <div className="text-center mb-32">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-8">Rolex Energy</h2>
          <p className="text-lg tracking-[0.5em] uppercase opacity-50 line-through">Coming Soon</p>
          <p className="text-2xl tracking-[0.5em] uppercase mt-4 text-emerald-500 font-semibold shadow-emerald-500">Private Release</p>
        </div>
        <div className="absolute bottom-12 text-xs tracking-[0.2em] uppercase opacity-30">
          © {new Date().getFullYear()} Rolex Energy Authority. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
