import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight } from "lucide-react";

const methods = [
  { id: "instapay",  label: "instapay"  },
  { id: "vodafone",  label: "vodafone"  },
  { id: "messages",  label: "messages"  },
  { id: "etslat",    label: "etslat"    },
  { id: "iphone",    label: "iphone"    },
];

export default function Register2Page() {
  const [, navigate] = useLocation();
  const [raqm, setRaqm]         = useState("");
  const [mablag, setMablag]     = useState("");
  const [raseed, setRaseed]     = useState("");
  const [selected, setSelected] = useState<string>("messages");

  function handleSubmit() {
    // placeholder — will be wired later
  }

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#0d1117",
        display: "flex",
        flexDirection: "column",
        direction: "rtl",
        fontFamily: "'Cairo', 'Inter', sans-serif",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-4"
        style={{ borderBottom: "1px solid #1e2a3a" }}
      >
        <button
          onClick={() => navigate("/select")}
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#a0aec0" }} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: "#ffffff" }}>
          تسجيل جديد
        </h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-5 pt-10 pb-8 gap-5">

        {/* Input fields */}
        <div className="flex flex-col gap-4">
          {/* الرقم */}
          <input
            value={raqm}
            onChange={(e) => setRaqm(e.target.value)}
            placeholder="الرقم"
            className="w-full rounded-xl px-4 py-4 text-center text-base outline-none"
            style={{
              background: "#161d2e",
              border: "1.5px solid #1e2a3a",
              color: raqm ? "#ffffff" : "#6b7a99",
              fontSize: "15px",
            }}
          />

          {/* المبلغ */}
          <input
            value={mablag}
            onChange={(e) => setMablag(e.target.value)}
            placeholder="المبلغ"
            type="number"
            className="w-full rounded-xl px-4 py-4 text-center text-base outline-none"
            style={{
              background: "#161d2e",
              border: "1.5px solid #1e2a3a",
              color: mablag ? "#ffffff" : "#6b7a99",
              fontSize: "15px",
            }}
          />

          {/* الرصيد المتبقي */}
          <input
            value={raseed}
            onChange={(e) => setRaseed(e.target.value)}
            placeholder="الرصيد المتبقي"
            type="number"
            className="w-full rounded-xl px-4 py-4 text-center text-base outline-none"
            style={{
              background: "#161d2e",
              border: "1.5px solid #1e2a3a",
              color: raseed ? "#ffffff" : "#6b7a99",
              fontSize: "15px",
            }}
          />
        </div>

        {/* Payment method buttons */}
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          {methods.map((m) => {
            const isSelected = selected === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelected(m.id)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: isSelected
                    ? "2px solid #f5c518"
                    : "1.5px solid #1e2a3a",
                  background: isSelected
                    ? "rgba(245,197,24,0.12)"
                    : "#161d2e",
                  color: isSelected ? "#f5c518" : "#a0aec0",
                  fontFamily: "'Cairo','Inter',sans-serif",
                  fontSize: "13px",
                  fontWeight: isSelected ? "700" : "500",
                  cursor: "pointer",
                  boxShadow: isSelected
                    ? "0 0 12px rgba(245,197,24,0.2)"
                    : "none",
                  transition: "all 0.15s",
                }}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1" />

        {/* Register button */}
        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "15px 0",
            borderRadius: "14px",
            border: "none",
            background: raqm && mablag
              ? "linear-gradient(135deg,#f5c518,#e6a800)"
              : "#1e2a3a",
            color: raqm && mablag ? "#0d1117" : "#3a4a6a",
            fontSize: "17px",
            fontWeight: "700",
            fontFamily: "'Cairo','Inter',sans-serif",
            cursor: raqm && mablag ? "pointer" : "not-allowed",
            boxShadow: raqm && mablag
              ? "0 4px 18px rgba(245,197,24,0.3)"
              : "none",
            transition: "all 0.2s",
          }}
        >
          تسجيل
        </button>
      </div>
    </div>
  );
}
