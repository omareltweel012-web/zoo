export default function AnimatedBackground() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* deep base */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 90% at 50% 0%, #0a0f1e 0%, #05060c 55%, #020308 100%)",
        }}
      />

      {/* aurora blobs */}
      <div
        className="anim-aurora"
        style={{
          position: "absolute",
          top: "-14%",
          right: "-10%",
          width: "70vw",
          height: "70vw",
          maxWidth: "460px",
          maxHeight: "460px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245,197,24,0.30) 0%, rgba(245,197,24,0) 68%)",
          filter: "blur(28px)",
        }}
      />
      <div
        className="anim-aurora"
        style={{
          position: "absolute",
          bottom: "-16%",
          left: "-12%",
          width: "78vw",
          height: "78vw",
          maxWidth: "500px",
          maxHeight: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,74,23,0.24) 0%, rgba(255,74,23,0) 66%)",
          filter: "blur(30px)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="anim-aurora"
        style={{
          position: "absolute",
          top: "34%",
          left: "34%",
          width: "60vw",
          height: "60vw",
          maxWidth: "380px",
          maxHeight: "380px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124,77,255,0.22) 0%, rgba(124,77,255,0) 70%)",
          filter: "blur(32px)",
          animationDelay: "-11s",
        }}
      />

      {/* moving grid */}
      <div
        className="anim-gridpan"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
          maskImage:
            "radial-gradient(120% 80% at 50% 30%, #000 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 80% at 50% 30%, #000 0%, transparent 78%)",
        }}
      />

      {/* floating sparks */}
      {[
        { top: "18%", left: "16%", s: 6, d: "0s", c: "#f5c518" },
        { top: "26%", left: "82%", s: 4, d: "-1.4s", c: "#ff7a45" },
        { top: "62%", left: "12%", s: 5, d: "-2.2s", c: "#7c4dff" },
        { top: "72%", left: "86%", s: 7, d: "-0.8s", c: "#f5c518" },
        { top: "44%", left: "50%", s: 3, d: "-3s", c: "#ffffff" },
      ].map((p, i) => (
        <span
          key={i}
          className="anim-float"
          style={{
            position: "absolute",
            top: p.top,
            left: p.left,
            width: `${p.s}px`,
            height: `${p.s}px`,
            borderRadius: "50%",
            background: p.c,
            boxShadow: `0 0 12px 2px ${p.c}`,
            animationDelay: p.d,
            opacity: 0.8,
          }}
        />
      ))}

      {/* top vignette line */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 160px 40px rgba(0,0,0,0.6)",
        }}
      />
    </div>
  );
}
