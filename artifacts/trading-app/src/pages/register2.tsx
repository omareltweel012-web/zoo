import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight } from "lucide-react";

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

const fieldStyle = {
  width: "100%",
  borderRadius: "12px",
  padding: "14px 16px",
  textAlign: "center" as const,
  fontSize: "15px",
  outline: "none",
  background: "#161d2e",
  border: "1.5px solid #1e2a3a",
  color: "#6b7a99",
  fontFamily: "'Cairo','Inter',sans-serif",
  transition: "border 0.15s",
};

export default function Register2Page() {
  const [, navigate] = useLocation();
  const [selected, setSelected] = useState<string>("messages");
  const [name,   setName]   = useState("");
  const [raqm,   setRaqm]   = useState("");
  const [mablag, setMablag] = useState("");
  const [raseed, setRaseed] = useState("");

  const { showName, showRaseed, showHint } = config[selected];

  const canSubmit = raqm.trim() !== "" && mablag.trim() !== "" &&
    (!showName || name.trim() !== "");

  function handleSelect(id: string) {
    setSelected(id);
    setName("");
    setRaqm("");
    setMablag("");
    setRaseed("");
  }

  return (
    <div style={{
      minHeight: "100dvh",
      background: "#0d1117",
      display: "flex",
      flexDirection: "column",
      direction: "rtl",
      fontFamily: "'Cairo','Inter',sans-serif",
    }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4"
        style={{ borderBottom: "1px solid #1e2a3a" }}>
        <button onClick={() => navigate("/select")}
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}>
          <ChevronRight className="w-5 h-5" style={{ color: "#a0aec0" }} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: "#ffffff" }}>تسجيل جديد</h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-5 pt-8 pb-8 gap-5">

        {/* Name hint */}
        {showHint && (
          <p style={{
            color: "#ffffff",
            fontSize: "14px",
            textAlign: "center",
            fontWeight: "600",
            letterSpacing: "0.5px",
          }}>
            مثال للاسم : احمد غ*** ح***
          </p>
        )}

        {/* Dynamic fields */}
        <div className="flex flex-col gap-4">
          {showName && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="الاسم"
              style={{ ...fieldStyle, color: name ? "#ffffff" : "#6b7a99" }}
            />
          )}
          <input
            value={raqm}
            onChange={(e) => setRaqm(e.target.value)}
            placeholder="الرقم"
            style={{ ...fieldStyle, color: raqm ? "#ffffff" : "#6b7a99" }}
          />
          <input
            value={mablag}
            onChange={(e) => setMablag(e.target.value)}
            placeholder="المبلغ"
            type="number"
            style={{ ...fieldStyle, color: mablag ? "#ffffff" : "#6b7a99" }}
          />
          {showRaseed && (
            <input
              value={raseed}
              onChange={(e) => setRaseed(e.target.value)}
              placeholder="الرصيد المتبقي"
              type="number"
              style={{ ...fieldStyle, color: raseed ? "#ffffff" : "#6b7a99" }}
            />
          )}
        </div>

        {/* Payment method buttons */}
        <div className="flex flex-wrap gap-3 justify-center pt-1">
          {methods.map((m) => {
            const isSel = selected === m.id;
            return (
              <button key={m.id} onClick={() => handleSelect(m.id)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: isSel ? "2px solid #f5c518" : "1.5px solid #1e2a3a",
                  background: isSel ? "rgba(245,197,24,0.12)" : "#161d2e",
                  color: isSel ? "#f5c518" : "#a0aec0",
                  fontFamily: "'Cairo','Inter',sans-serif",
                  fontSize: "13px",
                  fontWeight: isSel ? "700" : "500",
                  cursor: "pointer",
                  boxShadow: isSel ? "0 0 12px rgba(245,197,24,0.2)" : "none",
                  transition: "all 0.15s",
                }}>
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1" />

        {/* Submit button */}
        <button
          disabled={!canSubmit}
          style={{
            width: "100%",
            padding: "15px 0",
            borderRadius: "14px",
            border: "none",
            background: canSubmit
              ? "linear-gradient(135deg,#f5c518,#e6a800)"
              : "#1e2a3a",
            color: canSubmit ? "#0d1117" : "#3a4a6a",
            fontSize: "17px",
            fontWeight: "700",
            fontFamily: "'Cairo','Inter',sans-serif",
            cursor: canSubmit ? "pointer" : "not-allowed",
            boxShadow: canSubmit ? "0 4px 18px rgba(245,197,24,0.3)" : "none",
            transition: "all 0.2s",
          }}>
          تسجيل
        </button>
      </div>
    </div>
  );
}
