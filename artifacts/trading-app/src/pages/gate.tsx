import { useState } from "react";
import { useLocation } from "wouter";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";

const DEFAULT_OUTER = "OMar01018547595&";

export default function GatePage() {
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit() {
    const correct = localStorage.getItem("appOuterPassword") || DEFAULT_OUTER;
    if (input === correct) {
      setLocation("/change-passcode");
    } else {
      setError(true);
    }
  }

  return (
    <div
      style={{
        minHeight: "100dvh",
        background:
          "linear-gradient(160deg, #0d1117 0%, #1a2340 50%, #0d1117 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 26px",
        direction: "rtl",
        fontFamily: "'Cairo','Inter',sans-serif",
      }}
    >
      <div
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          background: "rgba(79,126,248,0.15)",
          border: "1.5px solid rgba(79,126,248,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "22px",
        }}
      >
        <ShieldCheck style={{ color: "#4f7ef8", width: "32px", height: "32px" }} />
      </div>

      <p style={{ color: "#e5e9f0", fontSize: "20px", fontWeight: 800 }}>
        كلمة سر الدخول
      </p>
      <p
        style={{
          color: "#8a97b1",
          fontSize: "13px",
          marginTop: "6px",
          marginBottom: "26px",
          textAlign: "center",
        }}
      >
        اكتب كلمة السر للمتابعة
      </p>

      <div style={{ position: "relative", width: "100%", maxWidth: "340px" }}>
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (error) setError(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
          type={show ? "text" : "password"}
          placeholder="••••••••"
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.06)",
            border: error
              ? "1.5px solid #ef4444"
              : "1.5px solid rgba(255,255,255,0.14)",
            borderRadius: "14px",
            padding: "16px 48px 16px 16px",
            fontSize: "16px",
            fontWeight: 600,
            color: "#ffffff",
            textAlign: "center",
            outline: "none",
            direction: "ltr",
            backdropFilter: "blur(8px)",
          }}
        />
        <button
          onClick={() => setShow((s) => !s)}
          style={{
            position: "absolute",
            left: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "#8a97b1",
            display: "flex",
          }}
        >
          {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>

      {error && (
        <p
          style={{
            color: "#ef4444",
            fontSize: "13px",
            marginTop: "12px",
            fontWeight: 700,
          }}
        >
          كلمة السر غير صحيحة
        </p>
      )}

      <button
        onClick={handleSubmit}
        style={{
          marginTop: "26px",
          width: "100%",
          maxWidth: "340px",
          padding: "15px 0",
          borderRadius: "14px",
          border: "none",
          background: "linear-gradient(90deg,#4f7ef8,#7c4dff)",
          color: "#ffffff",
          fontSize: "16px",
          fontWeight: 800,
          cursor: "pointer",
        }}
      >
        دخول
      </button>
    </div>
  );
}
