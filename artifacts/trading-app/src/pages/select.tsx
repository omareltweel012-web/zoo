import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, Wallet, Plus } from "lucide-react";

export default function SelectPage() {
  const [, navigate] = useLocation();
  const [selected, setSelected] = useState<number | null>(null);

  function handleConfirm() {
    if (selected === 0) navigate("/register");
    if (selected === 1) navigate("/register2");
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
          onClick={() => navigate(-1 as never)}
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#a0aec0" }} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: "#ffffff" }}>
          اختر الخدمة
        </h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-4 pt-8 pb-6 gap-6">
        {/* Subtitle */}
        <p style={{ color: "#6b7a99", fontSize: "14px", textAlign: "center" }}>
          اختر الخدمة التي تريد الوصول إليها
        </p>

        {/* Two cards row */}
        <div className="flex gap-4">
          {/* Card 1 — existing app */}
          <button
            onClick={() => setSelected(0)}
            className="flex-1 flex flex-col items-center justify-center gap-3 rounded-2xl py-8 transition-all"
            style={{
              background: selected === 0 ? "rgba(245,197,24,0.08)" : "#161d2e",
              border: selected === 0
                ? "2px solid #f5c518"
                : "2px solid #1e2a3a",
              boxShadow: selected === 0
                ? "0 0 18px rgba(245,197,24,0.15)"
                : "none",
              cursor: "pointer",
            }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: selected === 0
                  ? "rgba(245,197,24,0.15)"
                  : "rgba(79,126,248,0.12)",
              }}
            >
              <Wallet
                className="w-7 h-7"
                style={{ color: selected === 0 ? "#f5c518" : "#4f7ef8" }}
              />
            </div>
            <div style={{ textAlign: "center" }}>
              <p
                className="font-bold text-sm"
                style={{ color: selected === 0 ? "#f5c518" : "#ffffff" }}
              >
                المحفظة
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: "#6b7a99" }}
              >
                السحب والإيداع
              </p>
            </div>
            {selected === 0 && (
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: "#f5c518" }}
              >
                <span style={{ color: "#0d1117", fontSize: "11px", fontWeight: "bold" }}>✓</span>
              </div>
            )}
          </button>

          {/* Card 2 — placeholder */}
          <button
            onClick={() => setSelected(1)}
            className="flex-1 flex flex-col items-center justify-center gap-3 rounded-2xl py-8 transition-all"
            style={{
              background: selected === 1 ? "rgba(245,197,24,0.08)" : "#161d2e",
              border: selected === 1
                ? "2px solid #f5c518"
                : "2px solid #1e2a3a",
              boxShadow: selected === 1
                ? "0 0 18px rgba(245,197,24,0.15)"
                : "none",
              cursor: "pointer",
            }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: selected === 1
                  ? "rgba(245,197,24,0.15)"
                  : "rgba(79,126,248,0.12)",
              }}
            >
              <Plus
                className="w-7 h-7"
                style={{ color: selected === 1 ? "#f5c518" : "#4f7ef8" }}
              />
            </div>
            <div style={{ textAlign: "center" }}>
              <p
                className="font-bold text-sm"
                style={{ color: selected === 1 ? "#f5c518" : "#ffffff" }}
              >
                قريباً
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: "#6b7a99" }}
              >
                خدمة جديدة
              </p>
            </div>
            {selected === 1 && (
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: "#f5c518" }}
              >
                <span style={{ color: "#0d1117", fontSize: "11px", fontWeight: "bold" }}>✓</span>
              </div>
            )}
          </button>
        </div>

        {/* Info card */}
        <div
          className="rounded-2xl px-4 py-4"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
        >
          <p style={{ color: "#a0aec0", fontSize: "13px", textAlign: "center", lineHeight: "1.7" }}>
            {selected === null
              ? "اختر إحدى الخدمات المتاحة للمتابعة"
              : selected === 0
              ? "ستنتقل إلى شاشة الدخول للمحفظة"
              : "هذه الخدمة ستكون متاحة قريباً"}
          </p>
        </div>

        <div className="flex-1" />

        {/* Confirm button */}
        <div className="flex justify-center">
          <button
            onClick={handleConfirm}
            disabled={selected === null}
            className="rounded-xl font-bold text-sm transition-all"
            style={{
              background: selected !== null ? "#f5c518" : "#1e2a3a",
              color: selected !== null ? "#0d1117" : "#3a4a6a",
              border: "none",
              boxShadow:
                selected !== null
                  ? "0 4px 14px rgba(245,197,24,0.25)"
                  : "none",
              cursor: selected !== null ? "pointer" : "not-allowed",
              width: "50%",
              padding: "12px 0",
            }}
          >
            تأكيد
          </button>
        </div>
      </div>
    </div>
  );
}
