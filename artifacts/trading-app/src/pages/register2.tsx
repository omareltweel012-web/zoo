import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, ReceiptText } from "lucide-react";
import AnimatedBackground from "../components/AnimatedBackground";

const row1 = [
  { id: "instapay", label: "instapay" },
  { id: "vodafone", label: "vodafone" },
  { id: "messages", label: "messages" },
];
const row2 = [
  { id: "etslat", label: "etslat" },
  { id: "iphone", label: "iphone" },
  { id: "new", label: "new" },
];

const config: Record<string, { showName: boolean; showRaseed: boolean; showHint: boolean; showSender: boolean; showFees: boolean; singleMessage: boolean }> = {
  instapay: { showName: true,  showRaseed: false, showHint: true,  showSender: false, showFees: false, singleMessage: false },
  vodafone: { showName: false, showRaseed: false, showHint: true,  showSender: false, showFees: false, singleMessage: false },
  messages: { showName: false, showRaseed: false, showHint: false, showSender: false, showFees: false, singleMessage: true  },
  etslat:   { showName: true,  showRaseed: false, showHint: false, showSender: true,  showFees: true,  singleMessage: false },
  iphone:   { showName: false, showRaseed: false, showHint: false, showSender: false, showFees: false, singleMessage: false },
  new:      { showName: false, showRaseed: false, showHint: false, showSender: false, showFees: false, singleMessage: true  },
};

export default function Register2Page() {
  const [, navigate] = useLocation();
  const [selected, setSelected] = useState<string>("messages");
  const [name,   setName]   = useState("");
  const [sender, setSender] = useState("");
  const [raqm,   setRaqm]   = useState("");
  const [mablag, setMablag] = useState("");
  const [fees,   setFees]   = useState("");
  const [raseed, setRaseed] = useState("");
  const [message, setMessage] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  const { showName, showRaseed, showHint, showSender, showFees, singleMessage } = config[selected];

  function handleSelect(id: string) {
    setSelected(id);
    setName(""); setSender(""); setRaqm(""); setMablag(""); setFees(""); setRaseed(""); setMessage("");
  }

  function handleSubmit() {
    if (singleMessage) {
      if (!message.trim()) return;
    } else if (!raqm.trim() || !mablag.trim()) {
      return;
    }
    localStorage.setItem(
      "register2Data",
      JSON.stringify({ method: selected, name, sender, raqm, mablag, fees, raseed, message })
    );
    navigate("/receipt");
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
    fontSize: "16px",
    fontWeight: 600,
    color: "#ffffff",
    textAlign: "center",
    outline: "none",
    fontFamily: "'Cairo','Inter',sans-serif",
    direction: "rtl",
    boxShadow:
      focused === field ? "0 0 0 4px rgba(245,197,24,0.12)" : "none",
    backdropFilter: "blur(8px)",
    transition: "border 0.15s, box-shadow 0.15s",
  });

  const btnStyle = (isSel: boolean): React.CSSProperties => ({
    padding: "11px 18px",
    borderRadius: "12px",
    border: isSel
      ? "1.5px solid #ff7a45"
      : "1.5px solid rgba(255,255,255,0.10)",
    background: isSel
      ? "linear-gradient(90deg,#ff4a17,#ff7a45)"
      : "rgba(255,255,255,0.05)",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'Inter','Cairo',sans-serif",
    boxShadow: isSel ? "0 0 22px rgba(255,74,23,0.35)" : "none",
    backdropFilter: "blur(6px)",
    transition: "all 0.15s",
  });

  return (
    <div style={{
      position: "relative",
      minHeight: "100dvh",
      background: "#05060c",
      display: "flex",
      flexDirection: "column",
      fontFamily: "'Cairo','Inter',sans-serif",
      overflow: "hidden",
      direction: "rtl",
    }}>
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

      {/* Scrollable content */}
      <div
        className="flex-1 flex flex-col items-center px-6 pb-10"
        style={{ position: "relative", zIndex: 1, overflowY: "auto" }}
      >
        {/* Title block */}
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
            <span
              className="anim-ring"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "22px",
                border: "1px solid rgba(245,197,24,0.5)",
              }}
            />
            <ReceiptText className="w-9 h-9" style={{ color: "#f5c518" }} />
          </div>

          <h1
            className="fade-up anim-shimmer"
            style={{
              fontSize: "27px",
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
            ايصالات التحويل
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
            أدخل البيانات ثم اختر طريقة الدفع
          </p>
        </div>

        {/* Name hint */}
        {showHint && (
          <p
            className="fade-up"
            style={{
              color: "#f5c518",
              fontSize: "15px",
              fontWeight: 700,
              marginBottom: "18px",
              textAlign: "center",
              direction: "rtl",
              animationDelay: "0.18s",
            }}
          >
            مثال للاسم : احمد غ*** ح***
          </p>
        )}

        {/* Fields */}
        <div
          className="fade-up"
          style={{
            width: "100%",
            maxWidth: "360px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            alignItems: "center",
            animationDelay: "0.22s",
          }}
        >
          {singleMessage && (
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              placeholder="اكتب الرسالة"
              rows={5}
              style={{ ...inputStyle("message"), textAlign: "right", resize: "none", lineHeight: 1.7 }}
            />
          )}
          {!singleMessage && showName && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => setFocused("name")}
              onBlur={() => setFocused(null)}
              placeholder="الاسم"
              style={inputStyle("name")}
            />
          )}
          {showSender && (
            <input
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              onFocus={() => setFocused("sender")}
              onBlur={() => setFocused(null)}
              placeholder="رقم المرسل"
              style={inputStyle("sender")}
            />
          )}
          {!singleMessage && (
            <input
              value={raqm}
              onChange={(e) => setRaqm(e.target.value)}
              onFocus={() => setFocused("raqm")}
              onBlur={() => setFocused(null)}
              placeholder="الرقم"
              style={inputStyle("raqm")}
            />
          )}
          {!singleMessage && (
            <input
              value={mablag}
              onChange={(e) => setMablag(e.target.value)}
              onFocus={() => setFocused("mablag")}
              onBlur={() => setFocused(null)}
              placeholder="المبلغ"
              type="number"
              style={inputStyle("mablag")}
            />
          )}
          {showFees && (
            <input
              value={fees}
              onChange={(e) => setFees(e.target.value)}
              onFocus={() => setFocused("fees")}
              onBlur={() => setFocused(null)}
              placeholder="الرسوم"
              type="number"
              style={inputStyle("fees")}
            />
          )}
          {showRaseed && (
            <input
              value={raseed}
              onChange={(e) => setRaseed(e.target.value)}
              onFocus={() => setFocused("raseed")}
              onBlur={() => setFocused(null)}
              placeholder="الرصيد المتبقي"
              type="number"
              style={inputStyle("raseed")}
            />
          )}
        </div>

        {/* Payment buttons — row 1 */}
        <div
          className="fade-up"
          style={{
            marginTop: "26px",
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            direction: "ltr",
            animationDelay: "0.3s",
          }}
        >
          {row1.map((m) => (
            <button key={m.id} onClick={() => handleSelect(m.id)} style={btnStyle(selected === m.id)}>
              {m.label}
            </button>
          ))}
        </div>

        {/* Payment buttons — row 2 */}
        <div
          className="fade-up"
          style={{
            marginTop: "12px",
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            direction: "ltr",
            animationDelay: "0.36s",
          }}
        >
          {row2.map((m) => (
            <button key={m.id} onClick={() => handleSelect(m.id)} style={btnStyle(selected === m.id)}>
              {m.label}
            </button>
          ))}
        </div>

        {/* Register button */}
        <button
          onClick={handleSubmit}
          className="fade-up anim-pulseglow"
          style={{
            marginTop: "42px",
            width: "200px",
            padding: "15px 0",
            borderRadius: "16px",
            border: "none",
            background: "linear-gradient(90deg,#f5c518,#ff9a3d)",
            color: "#05060c",
            fontSize: "17px",
            fontWeight: 800,
            fontFamily: "'Cairo','Inter',sans-serif",
            cursor: "pointer",
            direction: "rtl",
            animationDelay: "0.42s",
          }}
        >
          تسجيل
        </button>
      </div>
    </div>
  );
}
