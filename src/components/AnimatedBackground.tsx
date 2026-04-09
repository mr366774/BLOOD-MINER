import { useMemo } from "react";

const AnimatedBackground = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        w: Math.random() * 7 + 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
        dur: Math.random() * 6 + 4,
        delay: Math.random() * 5,
        hue: Math.random() > 0.5 ? 0 : Math.random() > 0.5 ? 20 : 345,
        light: Math.random() * 20 + 45,
        opacity: Math.random() * 0.5 + 0.3,
      })),
    []
  );

  const sparks = useMemo(
    () =>
      Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        dur: Math.random() * 3 + 2,
        delay: Math.random() * 6,
        size: Math.random() * 4 + 1,
      })),
    []
  );

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Scan lines overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(0 100% 50% / 0.2) 2px, hsl(0 100% 50% / 0.2) 4px)",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 80% 50% / 0.15) 1px, transparent 1px), linear-gradient(90deg, hsl(0 80% 50% / 0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating particles - vivid */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: `${p.w}px`,
            height: `${p.w}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            backgroundColor: `hsl(${p.hue} 100% ${p.light}% / ${p.opacity})`,
            boxShadow: `0 0 ${p.w * 4}px hsl(${p.hue} 100% ${p.light}% / 0.6), 0 0 ${p.w * 8}px hsl(${p.hue} 100% ${p.light}% / 0.3)`,
            animation: `float-particle ${p.dur}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Ember sparks - bright orange/red */}
      {sparks.map((s) => (
        <div
          key={`spark-${s.id}`}
          className="absolute rounded-full"
          style={{
            width: `${s.size}px`,
            height: `${s.size}px`,
            left: `${s.left}%`,
            top: `${s.top}%`,
            backgroundColor: "hsl(25 100% 65%)",
            boxShadow: "0 0 8px hsl(20 100% 60% / 0.9), 0 0 20px hsl(0 100% 50% / 0.5), 0 0 40px hsl(0 100% 40% / 0.2)",
            animation: `ember-rise ${s.dur}s ease-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {/* Large vivid glow orbs */}
      <div className="absolute top-[5%] -left-10 w-[600px] h-[600px] rounded-full blur-[150px] animate-[drift_12s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(circle, hsl(0 100% 50% / 0.25), hsl(350 100% 35% / 0.08), transparent)" }} />
      <div className="absolute bottom-[15%] -right-10 w-[550px] h-[550px] rounded-full blur-[130px] animate-[drift_10s_ease-in-out_infinite_reverse]"
        style={{ background: "radial-gradient(circle, hsl(15 100% 50% / 0.22), hsl(0 80% 40% / 0.08), transparent)" }} />
      <div className="absolute top-[55%] left-[15%] w-[400px] h-[400px] rounded-full blur-[100px] animate-[drift_14s_ease-in-out_infinite_2s]"
        style={{ background: "radial-gradient(circle, hsl(340 100% 45% / 0.2), transparent)" }} />
      <div className="absolute top-[35%] right-[5%] w-[350px] h-[350px] rounded-full blur-[90px] animate-[drift_8s_ease-in-out_infinite_1s]"
        style={{ background: "radial-gradient(circle, hsl(10 100% 55% / 0.18), transparent)" }} />
      <div className="absolute top-[0%] left-[40%] w-[500px] h-[500px] rounded-full blur-[140px] animate-[drift_16s_ease-in-out_infinite_3s]"
        style={{ background: "radial-gradient(circle, hsl(355 100% 40% / 0.2), transparent)" }} />
      <div className="absolute bottom-[5%] left-[30%] w-[300px] h-[300px] rounded-full blur-[80px] animate-[drift_11s_ease-in-out_infinite_2s]"
        style={{ background: "radial-gradient(circle, hsl(25 100% 55% / 0.15), transparent)" }} />

      {/* Bright pulsing center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[200px] animate-[pulse-glow_4s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(circle, hsl(0 100% 50% / 0.12), transparent 60%)" }} />

      {/* Vignette */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 35%, hsl(0 0% 5%) 100%)" }} />
    </div>
  );
};

export default AnimatedBackground;
