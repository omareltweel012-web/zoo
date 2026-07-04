import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, KeyRound, Check } from "lucide-react";
import AnimatedBackground from "../components/AnimatedBackground";

const DEFAULT_PASSCODE = "0000";

export default function ChangePasscodePage() {
  const [, navigate] = useLocation();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  function onlyDigits(v: string) {
    return v.replace(/\D/g, "").slice(0, 4);
  }

  function handleSave() {
    setDone(false);
    const saved = localStorage.getItem("appPasscode") || DEFAULT_PASSCODE;
    if (current !== saved) {
      setError("كلمة السر الحالية غير صحيحة");
      return;
    }
    if (next.length !== 4) {
      setError("كلمة السر الجديدة لازم تكون 4 أرقام");
      return;
    }
    if (next !== confirm) {
      setError("تأكيد كلمة السر مش مطابق");
      return;
    }
    localStorage.setItem("appPasscode", next);
    setError(null);
    setDone(true);
    setCurrent("");
    setNext("");
    setConfirm("");
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    maxWidth: "360px",
    background: "rgba(255,255,255,0.05)",
    border:
      focused === field
        ? "1.5px solid #f5c518"
        : "1.5px solid rgba(255,255,255,0.12)",
    borderRadius: "14px",
    padding: "15px",
    fontSize: "22px",
    fontWeight: 700,
    letterSpacing: "8px",
    color: "#ffffff",
    textAlign: "center",
    outline: "none",
    fontFamily: "'Inter','Cairo',sans-serif",
    direction: "ltr",
    boxShadow: focused === field ? "0 0 0 4px rgba(245,197,24,0.12)" : "none",
    backdropFilter: "blur(8px)",
  });

  const labelStyle: React.CSSProperties = {
    color: "#a9b4cc",
    fontSize: "13px",
    fontWeight: 700,
    alignSelf: "flex-start",
    marginBottom: "-4px",
    marginRight: "4px",
  };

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
                "linear-gradient(145deg, rgba(245,197,24,0.18), rgba(255,74,23,0.12))",
              border: "1px solid rgba(245,197,24,0.35)",
              marginBottom: "18px",
            }}
          >
            <KeyRound className="w-9 h-9" style={{ color: "#f5c518" }} />
          </div>

          <h1
            className="fade-up anim-shimmer"
            style={{
              fontSize: "26px",
              fontWeight: 800,
              lineHeight: 1.3,
              backgroundImage:
                "linear-gradient(90deg,#f5c518,#ffffff,#ff7a45,#f5c518)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            تغيير كلمة السر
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
            كلمة سر الدخول للتطبيق (4 أرقام)
          </p>
        </div>

        <div
          className="fade-up"
          style={{
            width: "100%",
            maxWidth: "360px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            alignItems: "center",
            animationDelay: "0.2s",
          }}
        >
          <span style={labelStyle}>كلمة السر الحالية</span>
          <input
            value={current}
            onChange={(e) => setCurrent(onlyDigits(e.target.value))}
            onFocus={() => setFocused("current")}
            onBlur={() => setFocused(null)}
            inputMode="numeric"
            placeholder="••••"
            style={inputStyle("current")}
          />

          <span style={labelStyle}>كلمة السر الجديدة</span>
          <input
            value={next}
            onChange={(e) => setNext(onlyDigits(e.target.value))}
            onFocus={() => setFocused("next")}
            onBlur={() => setFocused(null)}
            inputMode="numeric"
            placeholder="••••"
            style={inputStyle("next")}
          />

          <span style={labelStyle}>تأكيد كلمة السر الجديدة</span>
          <input
            value={confirm}
            onChange={(e) => setConfirm(onlyDigits(e.target.value))}
            onFocus={() => setFocused("confirm")}
            onBlur={() => setFocused(null)}
            inputMode="numeric"
            placeholder="••••"
            style={inputStyle("confirm")}
          />
        </div>

        {error && (
          <p
            style={{
              color: "#ef4444",
              fontSize: "13px",
              fontWeight: 700,
              marginTop: "16px",
              textAlign: "center",
            }}
          >
            {error}
          </p>
        )}

        {done && (
          <div
            className="rounded-2xl px-5 py-3 flex items-center justify-center gap-2"
            style={{
              width: "100%",
              maxWidth: "360px",
              marginTop: "16px",
              background: "rgba(34,211,124,0.12)",
              border: "1px solid rgba(34,211,124,0.4)",
              color: "#4ade80",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            <Check className="w-4 h-4" />
            تم تغيير كلمة السر بنجاح
          </div>
        )}

        <button
          onClick={handleSave}
          className="fade-up anim-pulseglow"
          style={{
            marginTop: "26px",
            width: "220px",
            padding: "15px 0",
            borderRadius: "16px",
            border: "none",
            background: "linear-gradient(90deg,#f5c518,#ff9a3d)",
            color: "#05060c",
            fontSize: "16px",
            fontWeight: 800,
            fontFamily: "'Cairo','Inter',sans-serif",
            cursor: "pointer",
            direction: "rtl",
            animationDelay: "0.3s",
          }}
        >
          حفظ
        </button>
      </div>
    </div>
  );
}
