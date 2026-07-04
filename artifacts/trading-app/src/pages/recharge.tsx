import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, Gamepad2, Check } from "lucide-react";
import AnimatedBackground from "../components/AnimatedBackground";

type Pkg = { id: string; label: string; price: number };
type Product = {
  id: string;
  name: string;
  emoji: string;
  accent: string;
  packages: Pkg[];
};

const products: Product[] = [
  {
    id: "pubg",
    name: "PUBG Mobile",
    emoji: "🎮",
    accent: "#f5c518",
    packages: [
      { id: "pubg-60", label: "60 UC", price: 45 },
      { id: "pubg-325", label: "325 UC", price: 230 },
      { id: "pubg-660", label: "660 UC", price: 450 },
      { id: "pubg-1800", label: "1800 UC", price: 1150 },
    ],
  },
  {
    id: "freefire",
    name: "Free Fire",
    emoji: "🔥",
    accent: "#ff7a45",
    packages: [
      { id: "ff-100", label: "100 💎", price: 40 },
      { id: "ff-310", label: "310 💎", price: 120 },
      { id: "ff-520", label: "520 💎", price: 200 },
      { id: "ff-1060", label: "1060 💎", price: 400 },
    ],
  },
  {
    id: "googleplay",
    name: "Google Play",
    emoji: "▶️",
    accent: "#7c4dff",
    packages: [
      { id: "gp-50", label: "بطاقة 50 ج", price: 55 },
      { id: "gp-100", label: "بطاقة 100 ج", price: 108 },
      { id: "gp-200", label: "بطاقة 200 ج", price: 210 },
    ],
  },
  {
    id: "itunes",
    name: "iTunes",
    emoji: "🍎",
    accent: "#22d3ee",
    packages: [
      { id: "it-100", label: "بطاقة 100 ج", price: 110 },
      { id: "it-250", label: "بطاقة 250 ج", price: 265 },
      { id: "it-500", label: "بطاقة 500 ج", price: 520 },
    ],
  },
];

export default function RechargePage() {
  const [, navigate] = useLocation();
  const [productId, setProductId] = useState<string>(products[0].id);
  const [pkgId, setPkgId] = useState<string | null>(null);
  const [playerId, setPlayerId] = useState("");
  const [done, setDone] = useState(false);

  const product = products.find((p) => p.id === productId)!;
  const pkg = product.packages.find((p) => p.id === pkgId) || null;

  function handleProduct(id: string) {
    setProductId(id);
    setPkgId(null);
    setDone(false);
  }

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100dvh",
        background: "#05060c",
        display: "flex",
        flexDirection: "column",
        direction: "rtl",
        fontFamily: "'Cairo','Inter',sans-serif",
        overflow: "hidden",
      }}
    >
      <AnimatedBackground />

      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-4"
        style={{ position: "relative", zIndex: 1 }}
      >
        <button
          onClick={() => navigate(-1 as never)}
          className="w-10 h-10 rounded-2xl flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.10)",
            backdropFilter: "blur(6px)",
          }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#cbd5e1" }} />
        </button>
        <div className="w-10" />
      </div>

      {/* Content */}
      <div
        className="flex-1 flex flex-col items-center px-6 pb-10"
        style={{ position: "relative", zIndex: 1, overflowY: "auto" }}
      >
        {/* Title */}
        <div className="flex flex-col items-center text-center mt-2 mb-8">
          <div
            className="fade-up anim-float"
            style={{
              position: "relative",
              width: "76px",
              height: "76px",
              borderRadius: "22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(145deg, rgba(245,197,24,0.18), rgba(124,77,255,0.12))",
              border: "1px solid rgba(245,197,24,0.35)",
              marginBottom: "18px",
            }}
          >
            <span
              className="anim-ring"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "22px",
                border: "1px solid rgba(245,197,24,0.5)",
              }}
            />
            <Gamepad2 className="w-9 h-9" style={{ color: "#f5c518" }} />
          </div>

          <h1
            className="fade-up anim-shimmer"
            style={{
              fontSize: "27px",
              fontWeight: 800,
              lineHeight: 1.3,
              backgroundImage:
                "linear-gradient(90deg,#f5c518,#ffffff,#7c4dff,#f5c518)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            شحن برامج والعاب
          </h1>
          <p
            className="fade-up"
            style={{
              color: "#8a97b1",
              fontSize: "13px",
              marginTop: "8px",
              animationDelay: "0.12s",
            }}
          >
            اختر اللعبة أو البرنامج ثم الباقة
          </p>
        </div>

        {/* Product picker */}
        <div
          className="fade-up"
          style={{
            width: "100%",
            maxWidth: "380px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            animationDelay: "0.2s",
          }}
        >
          {products.map((p) => {
            const isSel = p.id === productId;
            return (
              <button
                key={p.id}
                onClick={() => handleProduct(p.id)}
                className="flex items-center gap-3 rounded-2xl px-4 py-4 transition-all"
                style={{
                  background: isSel
                    ? `linear-gradient(160deg, ${p.accent}22, rgba(255,255,255,0.02))`
                    : "rgba(255,255,255,0.035)",
                  border: isSel
                    ? `1.5px solid ${p.accent}`
                    : "1.5px solid rgba(255,255,255,0.09)",
                  boxShadow: isSel ? `0 0 24px ${p.accent}33` : "none",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "24px" }}>{p.emoji}</span>
                <span
                  style={{
                    color: isSel ? p.accent : "#ffffff",
                    fontSize: "14px",
                    fontWeight: 700,
                  }}
                >
                  {p.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Packages */}
        <div
          style={{
            width: "100%",
            maxWidth: "380px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginTop: "22px",
          }}
        >
          {product.packages.map((p) => {
            const isSel = p.id === pkgId;
            return (
              <button
                key={p.id}
                onClick={() => { setPkgId(p.id); setDone(false); }}
                className="flex items-center justify-between rounded-2xl px-5 py-4 transition-all"
                style={{
                  background: isSel
                    ? `linear-gradient(90deg, ${product.accent}22, rgba(255,255,255,0.02))`
                    : "rgba(255,255,255,0.035)",
                  border: isSel
                    ? `1.5px solid ${product.accent}`
                    : "1.5px solid rgba(255,255,255,0.09)",
                  cursor: "pointer",
                }}
              >
                <span
                  className="flex items-center gap-3"
                  style={{ color: "#ffffff", fontSize: "15px", fontWeight: 700 }}
                >
                  {isSel && (
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: product.accent }}
                    >
                      <Check className="w-3.5 h-3.5" style={{ color: "#05060c" }} />
                    </span>
                  )}
                  {p.label}
                </span>
                <span
                  style={{
                    color: product.accent,
                    fontSize: "15px",
                    fontWeight: 800,
                  }}
                >
                  {p.price} ج
                </span>
              </button>
            );
          })}
        </div>

        {/* Player ID */}
        <input
          value={playerId}
          onChange={(e) => setPlayerId(e.target.value)}
          placeholder="ايدي اللاعب / رقم الحساب"
          style={{
            width: "100%",
            maxWidth: "380px",
            marginTop: "18px",
            background: "rgba(255,255,255,0.05)",
            border: "1.5px solid rgba(255,255,255,0.12)",
            borderRadius: "14px",
            padding: "15px",
            fontSize: "15px",
            fontWeight: 600,
            color: "#ffffff",
            textAlign: "center",
            outline: "none",
            fontFamily: "'Cairo','Inter',sans-serif",
            direction: "rtl",
            backdropFilter: "blur(8px)",
          }}
        />

        {/* Summary + action */}
        <div
          className="rounded-2xl px-5 py-4"
          style={{
            width: "100%",
            maxWidth: "380px",
            marginTop: "18px",
            background: "rgba(255,255,255,0.035)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            className="flex items-center justify-between"
            style={{ color: "#a9b4cc", fontSize: "14px" }}
          >
            <span>الإجمالي</span>
            <span style={{ color: "#ffffff", fontWeight: 800, fontSize: "18px" }}>
              {pkg ? `${pkg.price} ج` : "—"}
            </span>
          </div>
        </div>

        {done && pkg && (
          <div
            className="rounded-2xl px-5 py-3 flex items-center justify-center gap-2"
            style={{
              width: "100%",
              maxWidth: "380px",
              marginTop: "18px",
              background: "rgba(34,211,124,0.12)",
              border: "1px solid rgba(34,211,124,0.4)",
              color: "#4ade80",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            <Check className="w-4 h-4" />
            تم إرسال طلب شحن {pkg.label} بنجاح
          </div>
        )}

        <button
          disabled={!pkg || !playerId.trim()}
          onClick={() => setDone(true)}
          className={pkg && playerId.trim() ? "anim-pulseglow" : ""}
          style={{
            marginTop: "22px",
            width: "220px",
            padding: "15px 0",
            borderRadius: "16px",
            border: "none",
            background:
              pkg && playerId.trim()
                ? "linear-gradient(90deg,#f5c518,#ff9a3d)"
                : "rgba(255,255,255,0.06)",
            color: pkg && playerId.trim() ? "#05060c" : "#4a5568",
            fontSize: "16px",
            fontWeight: 800,
            fontFamily: "'Cairo','Inter',sans-serif",
            cursor: pkg && playerId.trim() ? "pointer" : "not-allowed",
            direction: "rtl",
          }}
        >
          شحن الآن
        </button>
      </div>
    </div>
  );
}
