import { useState, useEffect, useRef, useMemo, ReactNode } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'motion/react';
import { Scan, ShieldCheck, Leaf, Volume2, VolumeX, ArrowDownCircle, Info, ExternalLink, ChevronRight, Activity } from 'lucide-react';

// --- Sound Logic ---
const useAuraSound = () => {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Subtle, luxury ambient hum/pulse
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'); // Placeholder ambient loop
    audio.loop = true;
    audio.volume = 0.15;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(() => console.log("User interaction required for audio"));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  return { isMuted, toggleMute };
};

// --- Scene Components ---

const SceneWrapper = ({ children, title, index }: { children: ReactNode, title: string, index: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  return (
    <section ref={ref} className="relative h-[200vh] w-full flex items-center justify-center snap-start overflow-hidden">
      <motion.div 
        style={{ opacity, scale }}
        className="sticky top-0 h-screen w-full flex items-center justify-center p-4 md:p-12 overflow-hidden"
      >
        {children}
      </motion.div>
      <div className="absolute bottom-10 left-10 z-50 pointer-events-none">
        <motion.div 
           style={{ opacity }}
           className="flex items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.8em] text-gold-dim">0{index + 1}</span>
          <div className="h-[1px] w-12 bg-gold/20" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold-dim font-light">{title}</span>
        </motion.div>
      </div>
    </section>
  );
};

const Scene1Silk = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const silkScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const silkOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.6, 0.3]);

  return (
    <div ref={ref} className="w-full h-full flex items-center justify-center relative bg-obsidian">
      <motion.div 
        style={{ scale: silkScale, opacity: silkOpacity }}
        className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-gold/10 to-transparent pointer-events-none blur-3xl" 
      />
      
      {/* Abstract Silk Folds - Responsive to Scroll */}
      <motion.div 
        style={{ scale: silkScale }}
        className="relative w-[150%] h-[150%] opacity-20 blur-sm"
      >
         <svg viewBox="0 0 1000 1000" className="w-full h-full fill-none stroke-neutral-900 stroke-[4]">
            {[...Array(5)].map((_, i) => (
              <path key={i} d={`M0,${400 + i*50} Q250,${300 + i*100} 500,${400 + i*50} T1000,${400 + i*50}`} />
            ))}
         </svg>
      </motion.div>

      {/* Gold Thread "Stitching" - Scroll Controlled */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-96 h-96 overflow-visible">
          <motion.path
            d="M -50,50 C -25,30 25,70 50,50 S 125,30 150,50"
            fill="transparent"
            stroke="#C5A059"
            strokeWidth="0.5"
            style={{ pathLength }}
            className="drop-shadow-[0_0_12px_rgba(197,160,89,0.9)]"
          />
          <motion.path
            d="M -50,55 C -25,35 25,75 50,55 S 125,35 150,55"
            fill="transparent"
            stroke="#C5A059"
            strokeWidth="0.3"
            style={{ pathLength }}
            transition={{ delay: 0.2 }}
            className="drop-shadow-[0_0_8px_rgba(197,160,89,0.6)] opacity-50"
          />
        </svg>
      </div>

       <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-24 flex flex-col items-center gap-4 text-gold-dim"
      >
        <span className="text-[9px] uppercase tracking-[0.5em] font-light">Scroll To Discover Craft</span>
        <ArrowDownCircle className="w-4 h-4 opacity-50" />
      </motion.div>
    </div>
  );
};

const Scene2Ledger = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const cursorX = useTransform(scrollYProgress, [0, 1], ["10%", "90%"]);
  const cursorY = useTransform(scrollYProgress, [0, 0.5, 1], ["20%", "60%", "40%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <div ref={ref} className="w-full h-full flex items-center justify-center bg-obsidian relative p-4">
      <div className="max-w-4xl w-full h-[550px] glass rounded-sm overflow-hidden flex flex-col relative shadow-2xl">
        <header className="h-16 border-b border-aura-border px-8 flex items-center justify-between bg-obsidian/50 backdrop-blur-md z-10">
          <div className="text-gold text-base md:text-lg font-light tracking-[0.5em]">AURA</div>
          <div className="hidden md:flex gap-8 text-[9px] uppercase tracking-widest text-gold-dim">
            <span>Ledger</span>
            <span>Assets</span>
            <span>Timeline</span>
          </div>
        </header>
        
        <main className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-1 p-1 bg-aura-border">
          <motion.div 
            style={{ y: cardY }}
            className="bg-obsidian p-8 flex flex-col gap-6"
          >
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-gold font-medium">Provenance</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="p-4 glass rounded-[1px] border-none bg-white/5 flex items-center justify-between">
                   <div className="space-y-2">
                     <div className="h-2 w-20 bg-gold/20 rounded-full" />
                     <div className="h-1 w-32 bg-white/5 rounded-full" />
                   </div>
                   <ChevronRight className="w-3 h-3 text-gold/30" />
                </div>
              ))}
            </div>
          </motion.div>
          <div className="bg-obsidian md:col-span-2 p-8 relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 p-8 opacity-20">
              <ShieldCheck className="w-24 h-24 text-gold" />
            </div>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="font-serif italic text-3xl md:text-5xl text-gold mb-12"
            >
              Sovereign Asset Ledger
            </motion.h2>
            <div className="space-y-10 flex-1">
               <div className="flex justify-between items-end border-b border-aura-border pb-6">
                  <span className="text-[10px] uppercase tracking-widest text-gold-dim">Verification Node</span>
                  <span className="text-gold font-serif flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                    AURA Chain Alpha
                  </span>
               </div>
               <div className="flex justify-between items-end border-b border-aura-border pb-6">
                  <span className="text-[10px] uppercase tracking-widest text-gold-dim">Asset Valuation</span>
                  <span className="text-gold font-serif text-2xl tracking-tight">$2,450.00</span>
               </div>
            </div>
            <div className="mt-auto flex justify-between items-center text-[8px] uppercase tracking-[0.4em] text-gold-dim/40">
              <span>Last Sync: 2.4s Ago</span>
              <span>Encrypted // End-to-End</span>
            </div>
          </div>
        </main>

        {/* Scroll-Driven Cursor */}
        <motion.div
           style={{ left: cursorX, top: cursorY }}
           className="absolute pointer-events-none z-50 transition-all duration-300 ease-out"
        >
          <div className="w-2 h-2 bg-gold rounded-full shadow-[0_0_20px_#C5A059]" />
          <div className="absolute inset-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 border border-gold/20 rounded-full animate-ping" />
        </motion.div>
      </div>
    </div>
  );
};

const Scene3Vision = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const laserY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const scanOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.1, 0.5, 0.5, 0.1]);

  return (
    <div ref={ref} className="w-full h-full flex flex-col bg-obsidian relative">
      <div className="absolute inset-0">
        <motion.div 
           style={{ opacity: scanOpacity }}
           className="absolute inset-0 bg-radial-[circle_at_50%_40%] from-gold/10 to-transparent" 
        />
      </div>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden max-w-7xl mx-auto w-full border-x border-aura-border">
        {/* Scanning Area */}
        <div className="flex-[2] relative flex items-center justify-center p-12 md:p-24 border-b md:border-b-0 md:border-r border-aura-border overflow-hidden">
          <motion.div 
            style={{ top: laserY }}
            className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent laser-line-glow z-20"
          />
          
          <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             whileInView={{ scale: 1, opacity: 0.3 }}
             className="relative w-full h-full flex items-center justify-center"
          >
            <svg viewBox="0 0 100 150" className="h-full w-auto stroke-gold stroke-[0.4] fill-none drop-shadow-[0_0_20px_rgba(197,160,89,0.2)]">
              <path d="M20,20 L80,20 L85,140 L15,140 Z M35,20 L35,140 M65,20 L65,140 M20,40 L80,40 M20,80 L80,80" />
            </svg>
          </motion.div>

          <div className="absolute top-10 left-10 flex flex-col gap-2">
            <span className="text-[10px] text-gold font-mono tracking-widest bg-gold/10 px-3 py-1 border border-gold/20">BIO-SCAN ACTIVE</span>
            <span className="text-[8px] text-white/30 font-mono tracking-tighter">REF: VICUNA_LP_772</span>
          </div>
        </div>

        {/* Technical Data Area */}
        <div className="flex-1 glass border-none flex flex-col p-8 md:p-12 overflow-hidden">
           <h2 className="text-[11px] uppercase tracking-[0.5em] text-gold mb-16 flex items-center gap-3">
             <Scan className="w-4 h-4" />
             Vision Perception v4.2
           </h2>
           
           <div className="space-y-10 flex-1">
             {[
               { label: "Material Identity", value: "Vicuña / Loro Piana Grade", delay: 0 },
               { label: "Stitch Calibration", value: "24 SPI / Hand-rolled", delay: 0.1 },
               { label: "Provenance Hash", value: "0x882A...F91C", delay: 0.2 },
               { label: "Refraction Index", value: "Pure Spectrum 1.25", delay: 0.3 },
               { label: "Adaptive Fit", value: "Dynamic Conformity", delay: 0.4 }
             ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: item.delay, duration: 0.8 }}
                  className="border-b border-aura-border pb-6 group"
                >
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gold-dim group-hover:text-gold transition-colors">{item.label}</span>
                  <div className="font-serif italic text-gold text-lg md:text-xl mt-1">{item.value}</div>
                </motion.div>
             ))}
           </div>

           <div className="mt-auto pt-10 flex items-center justify-between border-t border-aura-border">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-gold rounded-full animate-ping" />
                <span className="text-[8px] uppercase tracking-[0.2em] font-mono text-gold-dim">Analysis Stream Local</span>
              </div>
              <Activity className="w-4 h-4 text-gold-dim/40" />
           </div>
        </div>
      </div>
    </div>
  );
};

const Scene4Ticker = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const rawValue = useTransform(scrollYProgress, [0, 1], [15.80, 12.10]);
  const [displayValue, setDisplayValue] = useState(15.80);

  useEffect(() => {
    return rawValue.on("change", (v) => setDisplayValue(v));
  }, [rawValue]);

  return (
    <div ref={ref} className="w-full h-full flex flex-col items-center justify-center bg-obsidian text-center p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="glass p-12 md:p-20 rounded-[1px] w-full max-w-xl relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        <div className="flex flex-col items-center gap-2 mb-10">
          <Leaf className="w-6 h-6 text-gold-dim mb-2" />
          <span className="text-[12px] uppercase tracking-[0.6em] text-gold font-light">Asset Utilization Value</span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-gold-dim">Incremental Scroll Optimization</span>
        </div>
        
        <div className="flex items-baseline justify-center gap-1 mb-12">
            <span className="font-serif text-3xl text-gold-dim mr-2">$</span>
            <div className="relative">
              <span className="font-serif text-7xl md:text-9xl text-gold tracking-tighter tabular-nums drop-shadow-[0_0_30px_rgba(197,160,89,0.3)]">
                  {displayValue.toFixed(2)}
              </span>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-8 py-8 border-t border-aura-border mt-6">
           <div className="text-left space-y-1">
              <div className="text-[8px] uppercase tracking-widest text-gold-dim">Current Value</div>
              <div className="text-gold font-serif">$12.10</div>
           </div>
           <div className="text-right space-y-1">
              <div className="text-[8px] uppercase tracking-widest text-gold-dim">Projected Carry</div>
              <div className="text-gold font-serif">50+ Years</div>
           </div>
        </div>

        <div className="mt-8 text-[8px] uppercase tracking-[0.5em] text-gold-dim/40 flex items-center justify-center gap-4">
           <div className="h-[1px] flex-1 bg-gold/10" />
           SCROLL TO ACCRUE VALUE
           <div className="h-[1px] flex-1 bg-gold/10" />
        </div>
      </motion.div>
    </div>
  );
};

const Scene5Contrast = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const divider = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const score = useTransform(scrollYProgress, [0, 1], [15, 98.4]);
  const [displayScore, setDisplayScore] = useState(15);

  useEffect(() => {
    return score.on("change", (v) => setDisplayScore(v));
  }, [score]);

  return (
    <div ref={ref} className="w-full h-full flex flex-col bg-obsidian overflow-hidden border-aura-border">
      <div className="flex-1 flex gap-px bg-aura-border relative">
         {/* Split Overlay */}
         <motion.div 
            style={{ width: divider }}
            className="absolute inset-0 bg-obsidian z-10 overflow-hidden border-r border-gold/40 flex flex-col items-center justify-center"
         >
            <div className="min-w-[100vw] h-full flex flex-col items-center justify-center p-20 relative">
               <div className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-gold/15 to-transparent blur-3xl" />
               <h2 className="text-[16px] uppercase tracking-[0.8em] text-gold mb-20 z-20 font-light">Sustainability Spectrum</h2>

               <div className="relative mb-20 z-20">
                  <div className="w-56 h-56 rounded-full border border-gold/30 flex items-center justify-center relative shadow-[0_0_60px_rgba(197,160,89,0.1)]">
                     <motion.div 
                       animate={{ rotate: 360 }}
                       transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                       className="absolute inset-0 border-[1px] border-dashed border-gold/20 rounded-full" 
                     />
                     <span className="font-serif text-7xl text-gold tabular-nums">{displayScore.toFixed(1)}</span>
                  </div>
               </div>

               <div className="w-full space-y-8 max-w-lg z-20">
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.4em]">
                     <span className="text-gold-dim">Circular Ecology</span>
                     <span className="text-gold">Sovereign Grade</span>
                  </div>
                  <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                     <div 
                       style={{ width: `${displayScore}%` }}
                       className="h-full bg-gold shadow-[0_0_15px_#C5A059]"
                     />
                  </div>
                  <div className="grid grid-cols-3 gap-12 pt-4">
                     {['Labor', 'Toxin-Free', 'Carbon'].map(label => (
                        <div key={label} className="text-center space-y-1">
                           <div className="text-[8px] uppercase tracking-widest text-gold-dim">{label}</div>
                           <div className="text-[10px] text-gold">Verified</div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </motion.div>

         {/* Background Era */}
         <div className="absolute inset-0 flex flex-col items-center justify-center grayscale opacity-20 contrast-150 p-20 text-center pointer-events-none">
            <div className="grid grid-cols-6 gap-8 w-full max-w-5xl">
               {[...Array(18)].map((_, i) => (
                  <div key={i} className="aspect-square border border-white/10 flex items-center justify-center text-[10px] text-white/20">WST</div>
               ))}
            </div>
            <div className="mt-20 text-[10px] uppercase tracking-[1.5em] text-white/40">The Legacy of Transient Consumption</div>
         </div>
      </div>
    </div>
  );
};

const FinalFrame = () => {
  return (
    <section className="h-screen w-full flex items-center justify-center bg-obsidian relative snap-start">
      <motion.div
        initial={{ letterSpacing: "2em", opacity: 0, scale: 0.9 }}
        whileInView={{ letterSpacing: "1.2em", opacity: 1, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="text-gold text-5xl md:text-8xl font-extralight text-center tracking-[1.2em] relative"
      >
        AURA
        <div className="absolute inset-0 blur-2xl text-gold/20 pointer-events-none select-none">AURA</div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="absolute bottom-24 flex flex-col items-center gap-6"
      >
        <span className="text-[10px] uppercase tracking-[1em] text-gold font-light">The Sovereign Standard</span>
        <div className="flex items-center gap-8">
           <button className="text-[9px] uppercase tracking-[0.4em] text-gold-dim hover:text-gold transition-colors flex items-center gap-2 group">
             <Info className="w-3 h-3 group-hover:scale-110 transition-transform" />
             Collection
           </button>
           <button className="text-[9px] uppercase tracking-[0.4em] text-gold-dim hover:text-gold transition-colors flex items-center gap-2 group">
             <ExternalLink className="w-3 h-3 group-hover:scale-110 transition-transform" />
             Inquiry
           </button>
        </div>
      </motion.div>

       <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
};

// --- Main Application ---

export default function App() {
  const { isMuted, toggleMute } = useAuraSound();
  const { scrollYProgress } = useScroll();
  const scrollSpring = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-obsidian text-neutral-200">
      {/* HUD & Navigation overlays */}
      <div className="fixed top-12 left-12 z-[100] pointer-events-auto">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-1"
        >
          <div className="text-gold uppercase tracking-[0.6em] text-[11px] font-medium">Aura Collection</div>
          <div className="text-gold-dim uppercase tracking-[0.4em] text-[8px] font-light">Sovereign Standard // S/S 26</div>
        </motion.div>
      </div>

      <div className="fixed top-12 right-12 z-[100] flex items-center gap-8 pointer-events-auto">
        <button 
          onClick={toggleMute}
          className="text-gold-dim hover:text-gold transition-colors flex items-center gap-2 group"
        >
          <span className="text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            {isMuted ? 'Enable Sound' : 'Mute Atmospheric'}
          </span>
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Progress Line HUD */}
      <div className="fixed right-12 top-1/2 -translate-y-1/2 z-[100] flex flex-col items-center gap-6 h-64 pointer-events-none hidden md:flex">
         <div className="text-[9px] uppercase tracking-[0.5em] text-gold-dim rotate-90 mb-8 whitespace-nowrap">Experience Progress</div>
         <div className="flex-1 w-[1px] bg-white/5 relative">
            <motion.div 
              style={{ height: useTransform(scrollSpring, [0, 1], ["0%", "100%"]) }}
              className="absolute top-0 left-0 w-full bg-gold shadow-[0_0_10px_#C5A059]" 
            />
         </div>
         <div className="text-gold font-mono text-[10px]">
           <motion.span>{useTransform(scrollSpring, v => Math.round(v * 100))}</motion.span>%
         </div>
      </div>

      {/* Main Experience - Pure Scroll */}
      <main className="relative z-10">
        <SceneWrapper title="The Foundation of Craft" index={0}>
          <Scene1Silk />
        </SceneWrapper>

        <SceneWrapper title="Digital Sovereignty" index={1}>
          <Scene2Ledger />
        </SceneWrapper>

        <SceneWrapper title="Vision Perception" index={2}>
          <Scene3Vision />
        </SceneWrapper>

        <SceneWrapper title="Value Accrual" index={3}>
          <Scene4Ticker />
        </SceneWrapper>

        <SceneWrapper title="Sustainability Spectrum" index={4}>
          <Scene5Contrast />
        </SceneWrapper>

        <FinalFrame />
      </main>

      {/* Cinematic Master Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[80] overflow-hidden">
        {/* Letterbox / Vignette */}
        <div className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-transparent via-transparent to-obsidian opacity-50 shadow-[inset_0_0_200px_rgba(0,0,0,0.8)]" />
        
        {/* Film grain effect */}
        <div className="absolute inset-0 opacity-[0.03] z-[102]" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
             
        {/* Subtle color grading overlay */}
        <div className="absolute inset-0 bg-gold/2 opacity-10 mix-blend-overlay" />
      </div>

      {/* Global Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 pointer-events-none"
      >
        <motion.div 
          animate={{ y: [0, 8, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="h-12 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent"
        />
        <span className="text-[8px] uppercase tracking-[1em] text-gold-dim ml-4">Scroll to Navigate Ledger</span>
      </motion.div>
    </div>
  );
}
