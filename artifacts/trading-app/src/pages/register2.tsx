import { useState } from "react";
import { useLocation } from "wouter";

const row1 = [
  { id: "instapay", label: "instapay" },
  { id: "vodafone", label: "vodafone" },
  { id: "messages", label: "messages" },
];
const row2 = [
  { id: "etslat", label: "etslat" },
  { id: "iphone", label: "iphone" },
];

const config: Record<string, { showName: boolean; showRaseed: boolean; showHint: boolean; showSender: boolean; showFees: boolean }> = {
  instapay: { showName: true,  showRaseed: false, showHint: true,  showSender: false, showFees: false },
  vodafone: { showName: false, showRaseed: false, showHint: true,  showSender: false, showFees: false },
  messages: { showName: false, showRaseed: true,  showHint: false, showSender: false, showFees: false },
  etslat:   { showName: true,  showRaseed: false, showHint: false, showSender: true,  showFees: true  },
  iphone:   { showName: false, showRaseed: false, showHint: false, showSender: false, showFees: false },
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

  const { showName, showRaseed, showHint, showSender, showFees } = config[selected];

  function handleSelect(id: string) {
    setSelected(id);
    setName(""); setSender(""); setRaqm(""); setMablag(""); setFees(""); setRaseed("");
  }

  function handleSubmit() {
    if (!raqm.trim() || !mablag.trim()) return;
    localStorage.setItem(
      "register2Data",
      JSON.stringify({ method: selected, name, sender, raqm, mablag, fees, raseed })
    );
    navigate("/receipt");
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "360px",
    background: "#9e9e9e",
    border: "none",
    borderRadius: "10px",
    padding: "16px",
    fontSize: "17px",
    fontWeight: 700,
    color: "#000000",
    textAlign: "center",
    outline: "none",
    fontFamily: "'Cairo','Inter',sans-serif",
    direction: "rtl",
  };

  const btnStyle = (isSel: boolean): React.CSSProperties => ({
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    background: isSel ? "#f44336" : "#9e9e9e",
    color: "#ffffff",
    fontSize: "17px",
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'Inter','Cairo',sans-serif",
    transition: "background 0.15s",
  });

  return (
    <div style={{
      minHeight: "100dvh",
      background: "#000000",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Cairo','Inter',sans-serif",
      padding: "24px",
      gap: "0px",
    }}>

      {/* Name hint */}
      {showHint && (
        <p style={{
          color: "#ffffff",
          fontSize: "18px",
          fontWeight: 700,
          marginBottom: "28px",
          textAlign: "center",
          direction: "rtl",
        }}>
          مثال للاسم : احمد غ*** ح***
        </p>
      )}

      {/* Fields */}
      <div style={{
        width: "100%",
        maxWidth: "360px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        alignItems: "center",
      }}>
        {showName && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="الاسم"
            style={inputStyle}
          />
        )}
        {showSender && (
          <input
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="رقم المرسل"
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
        {showFees && (
          <input
            value={fees}
            onChange={(e) => setFees(e.target.value)}
            placeholder="الرسوم"
            type="number"
            style={inputStyle}
          />
        )}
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

      {/* Payment buttons — row 1 */}
      <div style={{
        marginTop: "28px",
        display: "flex",
        gap: "14px",
        justifyContent: "center",
        direction: "ltr",
      }}>
        {row1.map((m) => (
          <button key={m.id} onClick={() => handleSelect(m.id)} style={btnStyle(selected === m.id)}>
            {m.label}
          </button>
        ))}
      </div>

      {/* Payment buttons — row 2 */}
      <div style={{
        marginTop: "14px",
        display: "flex",
        gap: "14px",
        justifyContent: "center",
        direction: "ltr",
      }}>
        {row2.map((m) => (
          <button key={m.id} onClick={() => handleSelect(m.id)} style={btnStyle(selected === m.id)}>
            {m.label}
          </button>
        ))}
      </div>

      {/* Register button */}
      <button
        onClick={handleSubmit}
        style={{
          marginTop: "60px",
          width: "175px",
          padding: "14px 0",
          borderRadius: "10px",
          border: "none",
          background: "#ff4a17",
          color: "#ffffff",
          fontSize: "18px",
          fontWeight: 700,
          fontFamily: "'Cairo','Inter',sans-serif",
          cursor: "pointer",
          direction: "rtl",
        }}
      >
        تسجيل
      </button>
    </div>
  );
}
