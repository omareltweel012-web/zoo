import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Lock } from "lucide-react";

const DEFAULT_PASSCODE = "0000";

export default function PasscodePage() {
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (input.length === 4) {
      const stored = localStorage.getItem("appPasscode");
      const correct = stored && /^\d{4}$/.test(stored) ? stored : DEFAULT_PASSCODE;
      if (input === correct) {
        setTimeout(() => setLocation("/select"), 200);
      } else {
        setShake(true);
        setError(true);
        setTimeout(() => {
          setShake(false);
          setError(false);
          setInput("");
        }, 700);
      }
    }
  }, [input, setLocation]);

  const press = (digit: string) => {
    if (input.length < 4) setInput((p) => p + digit);
  };

  const del = () => setInput((p) => p.slice(0, -1));

  const keys = [
    ["1", ""],
    ["2", "ABC"],
    ["3", "DEF"],
    ["4", "GHI"],
    ["5", "JKL"],
    ["6", "MNO"],
    ["7", "PQRS"],
    ["8", "TUV"],
    ["9", "WXYZ"],
  ];

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "linear-gradient(160deg, #0d1117 0%, #1a2340 50%, #0d1117 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: "60px",
        paddingBottom: "40px",
        direction: "ltr",
        fontFamily: "'Cairo', 'Inter', sans-serif",
      }}
    >
      {/* Lock icon */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: "rgba(79,126,248,0.15)",
            border: "1.5px solid rgba(79,126,248,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Lock style={{ color: "#4f7ef8", width: "28px", height: "28px" }} />
        </div>

        {/* Title + dots */}
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#a0aec0", fontSize: "15px", marginBottom: "18px", fontFamily: "'Cairo',sans-serif" }}>
            أدخل كلمة السر
          </p>

          {/* PIN dots */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              animation: shake ? "shake 0.4s ease" : "none",
            }}
          >
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  background: input.length > i
                    ? (error ? "#ef4444" : "#f5c518")
                    : "transparent",
                  border: `2px solid ${error ? "#ef4444" : input.length > i ? "#f5c518" : "rgba(160,174,192,0.5)"}`,
                  transition: "all 0.15s ease",
                }}
              />
            ))}
          </div>
          {error && (
            <p style={{ color: "#ef4444", fontSize: "13px", marginTop: "12px", fontFamily: "'Cairo',sans-serif" }}>
              كلمة السر غير صحيحة
            </p>
          )}
        </div>
      </div>

      {/* Keypad */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", width: "100%", maxWidth: "320px" }}>
        {/* Rows 1-9 */}
        {[0, 1, 2].map((row) => (
          <div key={row} style={{ display: "flex", gap: "24px", justifyContent: "center", width: "100%" }}>
            {keys.slice(row * 3, row * 3 + 3).map(([digit, sub]) => (
              <button
                key={digit}
                onClick={() => press(digit)}
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#ffffff",
                  fontSize: "28px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1px",
                  backdropFilter: "blur(8px)",
                  transition: "background 0.1s",
                }}
                onMouseDown={(e) => (e.currentTarget.style.background = "rgba(79,126,248,0.25)")}
                onMouseUp={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
                onTouchStart={(e) => (e.currentTarget.style.background = "rgba(79,126,248,0.25)")}
                onTouchEnd={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
              >
                <span style={{ lineHeight: 1 }}>{digit}</span>
                {sub && <span style={{ fontSize: "9px", color: "#6b7a99", letterSpacing: "1px" }}>{sub}</span>}
              </button>
            ))}
          </div>
        ))}

        {/* Bottom row: empty | 0 | del */}
        <div style={{ display: "flex", gap: "24px", justifyContent: "center", width: "100%", alignItems: "center" }}>
          {/* Empty */}
          <div style={{ width: "80px", height: "80px" }} />

          {/* 0 */}
          <button
            onClick={() => press("0")}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "rgba(79,126,248,0.2)",
              border: "1px solid rgba(79,126,248,0.35)",
              color: "#ffffff",
              fontSize: "28px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(8px)",
              transition: "background 0.1s",
            }}
            onMouseDown={(e) => (e.currentTarget.style.background = "rgba(79,126,248,0.4)")}
            onMouseUp={(e) => (e.currentTarget.style.background = "rgba(79,126,248,0.2)")}
            onTouchStart={(e) => (e.currentTarget.style.background = "rgba(79,126,248,0.4)")}
            onTouchEnd={(e) => (e.currentTarget.style.background = "rgba(79,126,248,0.2)")}
          >
            0
          </button>

          {/* Delete */}
          <button
            onClick={del}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "transparent",
              border: "none",
              color: "#a0aec0",
              fontSize: "22px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ⌫
          </button>
        </div>
      </div>

      {/* Bottom hint */}
      <p style={{ color: "#3a4a6a", fontSize: "12px", fontFamily: "'Cairo',sans-serif" }}>
        نسيت كلمة السر؟ تواصل مع الدعم
      </p>

      <style>{`
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-10px); }
          40% { transform: translateX(10px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(8px); }
        }
      `}</style>
    </div>
  );
}
