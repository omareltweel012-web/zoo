import { useState } from "react";
import { useLocation } from "wouter";

const methods = [
  { id: "instapay", label: "instapay" },
  { id: "vodafone", label: "vodafone" },
  { id: "messages", label: "messages" },
  { id: "etslat",   label: "etslat"   },
  { id: "iphone",   label: "iphone"   },
];

const config: Record<string, { showName: boolean; showRaseed: boolean; showHint: boolean }> = {
  instapay: { showName: true,  showRaseed: false, showHint: true  },
  vodafone: { showName: false, showRaseed: false, showHint: true  },
  messages: { showName: false, showRaseed: true,  showHint: false },
  etslat:   { showName: false, showRaseed: false, showHint: false },
  iphone:   { showName: false, showRaseed: false, showHint: false },
};

export default function Register2Page() {
  const [, navigate] = useLocation();
  const [selected, setSelected] = useState<string>("messages");
  const [name,   setName]   = useState("");
  const [raqm,   setRaqm]   = useState("");
  const [mablag, setMablag] = useState("");
  const [raseed, setRaseed] = useState("");

  const { showName, showRaseed, showHint } = config[selected];

  function handleSelect(id: string) {
    setSelected(id);
    setName(""); setRaqm(""); setMablag(""); setRaseed("");
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#8a8a8a",
    border: "none",
    borderRadius: "10px",
    padding: "16px",
    fontSize: "16px",
    color: "#ffffff",
    textAlign: "center",
    outline: "none",
    fontFamily: "'Cairo','Inter',sans-serif",
    direction: "rtl",
  };

  return (
    <div style={{
      minHeight: "100dvh",
      background: "#000000",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      direction: "rtl",
      fontFamily: "'Cairo','Inter',sans-serif",
      padding: "0 24px",
      paddingTop: "100px",
      paddingBottom: "40px",
    }}>

      {/* Back button */}
      <button
        onClick={() => navigate("/select")}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          background: "transparent",
          border: "none",
          color: "#888",
          fontSize: "24px",
          cursor: "pointer",
        }}
      >
        ✕
      </button>

      {/* Name hint */}
      {showHint && (
        <p style={{
          color: "#ffffff",
          fontSize: "15px",
          fontWeight: "600",
          marginBottom: "24px",
          textAlign: "center",
          direction: "rtl",
        }}>
          مثال للاسم : احمد غ*** ح***
        </p>
      )}

      {/* Fields */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
        {showName && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="الاسم"
            style={inputStyle}
          />
        )}
        <input
          value={raqm}
          onChange={(e) => setRaqm(e.target.value)}
          placeholder="الرقم"
          style={inputStyle}
        />
        <input
          value={mablag}
          onChange={(e) => setMablag(e.target.value)}
          placeholder="المبلغ"
          type="number"
          style={inputStyle}
        />
        {showRaseed && (
          <input
            value={raseed}
            onChange={(e) => setRaseed(e.target.value)}
            placeholder="الرصيد المتبقي"
            type="number"
            style={inputStyle}
          />
        )}
      </div>

      {/* Payment method buttons */}
      <div style={{
        marginTop: "28px",
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        justifyContent: "flex-start",
        width: "100%",
      }}>
        {methods.map((m) => {
          const isSel = selected === m.id;
          return (
            <button
              key={m.id}
              onClick={() => handleSelect(m.id)}
              style={{
                padding: "10px 18px",
                borderRadius: "8px",
                border: "none",
                background: isSel ? "#e53935" : "#3a3a3a",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                fontFamily: "'Cairo','Inter',sans-serif",
                transition: "background 0.15s",
              }}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {/* Spacer */}
      <div style={{ flex: 1, minHeight: "60px" }} />

      {/* Register button */}
      <button
        style={{
          width: "55%",
          padding: "14px 0",
          borderRadius: "12px",
          border: "none",
          background: "#e53935",
          color: "#ffffff",
          fontSize: "18px",
          fontWeight: "700",
          fontFamily: "'Cairo','Inter',sans-serif",
          cursor: "pointer",
          boxShadow: "0 4px 16px rgba(229,57,53,0.4)",
        }}
      >
        تسجيل
      </button>
    </div>
  );
}
