import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, Copy, Check } from "lucide-react";

interface UserData {
  name: string;
  balance: string;
  transferNumber: string;
  tax: string;
  userId: string;
}

export default function WithdrawalFeesPage() {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<UserData | null>(null);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("userData");
    if (!stored) { navigate("/"); return; }
    setUser(JSON.parse(stored));
  }, [navigate]);

  const withdrawAmount = localStorage.getItem("withdrawAmount") || "0";

  if (!user) return null;

  const tax = parseFloat(user.tax || "0").toFixed(2);

  function handleConfirm() {
    setDone(true);
    setTimeout(() => navigate("/dashboard"), 2500);
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0d1117", direction: "rtl" }}>

      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-6 pb-4"
        style={{ borderBottom: "1px solid #1e2a3a" }}>
        <button
          onClick={() => navigate("/withdraw")}
          className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#a0aec0" }} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: "#ffffff" }}>تأكيد السحب</h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-10 flex flex-col items-center">

        {/* Yellow alert icon — matches app accent */}
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{
            background: "#1c1a0e",
            border: "2px solid #f5c518",
            boxShadow: "0 0 24px rgba(245,197,24,0.15)",
          }}>
          <span style={{ color: "#f5c518", fontSize: 32, fontWeight: 900, lineHeight: 1 }}>!</span>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold mb-5 text-center" style={{ color: "#ffffff" }}>
          جاري معالجة الطلب
        </h2>

        {/* Description block */}
        <div className="w-full mb-8 flex flex-col gap-3">
          {/* Line 1 */}
          <div className="rounded-xl px-4 py-3 text-center"
            style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}>
            <span style={{ color: "#a0aec0", fontSize: 14 }}>لإتمام سحب مبلغ </span>
            <span style={{ color: "#f5c518", fontWeight: 700, fontSize: 15 }}>{withdrawAmount} ج.م</span>
          </div>

          {/* Line 2 */}
          <div className="rounded-xl px-4 py-3 text-center"
            style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}>
            <span style={{ color: "#a0aec0", fontSize: 14 }}>برجاء </span>
            <span style={{ color: "#4f7ef8", fontWeight: 700, fontSize: 14 }}>دفع الضريبة أولاً</span>
            <span style={{ color: "#a0aec0", fontSize: 14 }}> لتأكيد عملية السحب</span>
          </div>

          {/* Warning line */}
          <div className="rounded-xl px-4 py-3 text-center flex items-start gap-2"
            style={{ background: "#1c1208", border: "1px solid #f5c51840" }}>
            <span style={{ color: "#f5c518", fontSize: 16, marginTop: 1 }}>⚠️</span>
            <span style={{ color: "#c9a227", fontSize: 13, lineHeight: 1.6, textAlign: "right" }}>
              <span style={{ color: "#f5c518", fontWeight: 700 }}>تنبيه: </span>
              لن يصل مبلغ السحب إذا لم يتم دفع الضريبة المطلوبة
            </span>
          </div>
        </div>

        {/* Info card */}
        <div className="w-full rounded-2xl overflow-hidden"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}>
          {/* Transfer number row */}
          <div className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: "1px solid #1e2a3a" }}>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(user!.transferNumber);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="flex items-center justify-center w-7 h-7 rounded-lg transition-all"
                style={{ background: copied ? "#1a3a20" : "#222e47", border: `1px solid ${copied ? "#22543d" : "#2a3a60"}` }}
                title="نسخ رقم التحويل"
              >
                {copied
                  ? <Check className="w-3.5 h-3.5" style={{ color: "#4ade80" }} />
                  : <Copy className="w-3.5 h-3.5" style={{ color: "#4f7ef8" }} />}
              </button>
              <span className="text-sm font-semibold" style={{ color: "#4f7ef8" }}>
                {user.transferNumber}
              </span>
            </div>
            <span className="text-sm font-bold" style={{ color: "#a0aec0" }}>رقم التحويل</span>
          </div>
          {/* Tax row */}
          <div className="flex items-center justify-between px-5 py-4">
            <span className="text-sm font-semibold" style={{ color: "#ffffff" }}>
              {tax} EGP
            </span>
            <span className="text-sm font-bold" style={{ color: "#a0aec0" }}>قيمة الضريبة</span>
          </div>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="px-4 pb-10 pt-6 flex flex-col gap-3">
        {done ? (
          <div className="w-full py-4 rounded-2xl text-center font-bold text-base"
            style={{ background: "#1a3a20", color: "#4ade80", border: "1.5px solid #22543d" }}>
            ✓ تم تأكيد السحب بنجاح
          </div>
        ) : (
          <button
            onClick={handleConfirm}
            className="w-full py-4 rounded-2xl font-bold text-base transition-all"
            style={{
              background: "#f5c518",
              color: "#0d1117",
              border: "none",
              boxShadow: "0 4px 18px rgba(245,197,24,0.25)",
            }}
            onMouseOver={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#e0b200"; }}
            onMouseOut={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#f5c518"; }}
          >
            تأكيد السحب
          </button>
        )}

        <button
          onClick={() => navigate("/withdraw")}
          className="text-center text-sm font-medium py-2 transition-colors"
          style={{ color: "#6b7a99" }}
          onMouseOver={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#a0aec0"; }}
          onMouseOut={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#6b7a99"; }}
        >
          رجوع
        </button>
      </div>
    </div>
  );
}
