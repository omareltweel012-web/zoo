import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, ReceiptText, Landmark, Gamepad2, KeyRound } from "lucide-react";
import AnimatedBackground from "../components/AnimatedBackground";

const services = [
  {
    id: 0,
    title: "ايصالات التحويل",
    desc: "إنشاء إيصالات التحويل",
    Icon: ReceiptText,
    route: "/register2",
    accent: "#f5c518",
    glow: "rgba(245,197,24,0.28)",
  },
  {
    id: 1,
    title: "الضريبة",
    desc: "إدارة بيانات الضريبة",
    Icon: Landmark,
    route: "/register",
    accent: "#ff7a45",
    glow: "rgba(255,122,69,0.28)",
  },
  {
    id: 2,
    title: "شحن برامج والعاب",
    desc: "شحن الألعاب والبرامج",
    Icon: Gamepad2,
    route: "/recharge",
    accent: "#7c4dff",
    glow: "rgba(124,77,255,0.28)",
  },
];

export default function SelectPage() {
  const [, navigate] = useLocation();
  const [selected, setSelected] = useState<number | null>(null);

  function handleConfirm() {
    const svc = services.find((s) => s.id === selected);
    if (svc) navigate(svc.route);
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
        fontFamily: "'Cairo', 'Inter', sans-serif",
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
        <button
          onClick={() => navigate("/change-passcode")}
          className="w-10 h-10 rounded-2xl flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.10)",
            backdropFilter: "blur(6px)",
          }}
        >
          <KeyRound className="w-5 h-5" style={{ color: "#f5c518" }} />
        </button>
      </div>

      {/* Content */}
      <div
        className="flex-1 flex flex-col px-5 pb-7"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Hero title */}
        <div className="flex flex-col items-center text-center mt-6 mb-9">
          <div
            className="fade-up anim-float"
            style={{
              position: "relative",
              width: "88px",
              height: "88px",
              borderRadius: "26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(145deg, rgba(245,197,24,0.18), rgba(124,77,255,0.12))",
              border: "1px solid rgba(245,197,24,0.35)",
              marginBottom: "22px",
            }}
          >
            <span
              className="anim-ring"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "26px",
                border: "1px solid rgba(245,197,24,0.5)",
              }}
            />
            <ReceiptText className="w-10 h-10" style={{ color: "#f5c518" }} />
          </div>

          <h1
            className="fade-up anim-shimmer"
            style={{
              fontSize: "30px",
              fontWeight: 800,
              lineHeight: 1.3,
              backgroundImage:
                "linear-gradient(90deg,#f5c518,#ffffff,#ff7a45,#f5c518)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              animationDelay: "0.05s",
            }}
          >
            اختر الخدمة
          </h1>
          <p
            className="fade-up"
            style={{
              color: "#8a97b1",
              fontSize: "14px",
              marginTop: "8px",
              animationDelay: "0.15s",
            }}
          >
            اختر الخدمة التي تريد الوصول إليها
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-2 gap-4">
          {services.map((svc, i) => {
            const isSel = selected === svc.id;
            const { Icon } = svc;
            return (
              <button
                key={svc.id}
                onClick={() => setSelected(svc.id)}
                className="fade-up flex flex-col items-center justify-center gap-4 rounded-3xl py-9 px-3 transition-all"
                style={{
                  position: "relative",
                  background: isSel
                    ? `linear-gradient(160deg, ${svc.glow}, rgba(255,255,255,0.02))`
                    : "rgba(255,255,255,0.035)",
                  border: isSel
                    ? `1.5px solid ${svc.accent}`
                    : "1.5px solid rgba(255,255,255,0.09)",
                  boxShadow: isSel
                    ? `0 0 36px ${svc.glow}, inset 0 0 24px rgba(255,255,255,0.03)`
                    : "0 10px 30px rgba(0,0,0,0.4)",
                  backdropFilter: "blur(10px)",
                  cursor: "pointer",
                  animationDelay: `${0.25 + i * 0.1}s`,
                  transform: isSel ? "translateY(-4px)" : "none",
                }}
              >
                <div
                  className={isSel ? "anim-float" : ""}
                  style={{
                    position: "relative",
                    width: "60px",
                    height: "60px",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: isSel
                      ? `${svc.accent}22`
                      : "rgba(255,255,255,0.05)",
                    border: `1px solid ${isSel ? svc.accent + "66" : "rgba(255,255,255,0.08)"}`,
                  }}
                >
                  <Icon
                    className="w-8 h-8"
                    style={{ color: isSel ? svc.accent : "#c7d0e0" }}
                  />
                </div>
                <p
                  className="font-bold"
                  style={{
                    color: isSel ? svc.accent : "#ffffff",
                    fontSize: "16px",
                    textAlign: "center",
                  }}
                >
                  {svc.title}
                </p>
                <p
                  style={{
                    color: "#8a97b1",
                    fontSize: "12px",
                    textAlign: "center",
                    marginTop: "-6px",
                  }}
                >
                  {svc.desc}
                </p>

                {isSel && (
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: svc.accent,
                      boxShadow: `0 0 14px ${svc.glow}`,
                    }}
                  >
                    <span
                      style={{
                        color: "#05060c",
                        fontSize: "13px",
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Info strip */}
        <div
          className="fade-up rounded-2xl px-4 py-4 mt-6"
          style={{
            background: "rgba(255,255,255,0.035)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(8px)",
            animationDelay: "0.45s",
          }}
        >
          <p
            style={{
              color: "#a9b4cc",
              fontSize: "13px",
              textAlign: "center",
              lineHeight: 1.8,
            }}
          >
            {selected === null
              ? "اختر إحدى الخدمات المتاحة للمتابعة"
              : selected === 0
              ? "ستنتقل إلى شاشة إنشاء إيصالات التحويل"
              : selected === 1
              ? "ستنتقل إلى شاشة بيانات الضريبة"
              : "ستنتقل إلى شاشة شحن البرامج والألعاب"}
          </p>
        </div>

        <div className="flex-1" />

        {/* Confirm button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={handleConfirm}
            disabled={selected === null}
            className={selected !== null ? "anim-pulseglow" : ""}
            style={{
              background:
                selected !== null
                  ? "linear-gradient(90deg,#f5c518,#ff9a3d)"
                  : "rgba(255,255,255,0.06)",
              color: selected !== null ? "#05060c" : "#4a5568",
              border: "none",
              borderRadius: "16px",
              cursor: selected !== null ? "pointer" : "not-allowed",
              width: "70%",
              padding: "15px 0",
              fontSize: "16px",
              fontWeight: 800,
              letterSpacing: "0.3px",
            }}
          >
            تأكيد
          </button>
        </div>
      </div>
    </div>
  );
}
