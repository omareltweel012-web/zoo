import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight } from "lucide-react";

interface UserData {
  name: string;
  balance: string;
  transferNumber: string;
  tax: string;
  userId: string;
}

export default function WithdrawPage() {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<UserData | null>(null);
  const [amount, setAmount] = useState("");
  const [focused, setFocused] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("userData");
    if (!stored) { navigate("/"); return; }
    setUser(JSON.parse(stored));
  }, [navigate]);

  if (!user) return null;

  const balance = parseFloat(user.balance || "0").toFixed(2);
  const tax = parseFloat(user.tax || "0").toFixed(2);

  const infoRows = [
    { label: "اسم المستخدم",   value: user.name },
    { label: "رقم المستخدم",  value: user.userId },
    { label: "رصيد الحساب",   value: `جنيه ${balance}` },
    { label: "قيمة الضريبة",  value: `جنيه مصري ${tax}` },
  ];

  function handleConfirm() {
    if (!amount) return;
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      setAmount("");
    }, 2500);
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#0d1117", direction: "rtl" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-6 pb-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#a0aec0" }} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: "#ffffff" }}>تأكيد السحب</h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-4 flex flex-col gap-4">

        {/* Info cards */}
        {infoRows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between px-4 py-3.5 rounded-2xl"
            style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
          >
            <span className="font-semibold text-sm" style={{ color: "#ffffff" }}>
              {row.value}
            </span>
            <span className="text-sm" style={{ color: "#6b7a99" }}>
              :{row.label}
            </span>
          </div>
        ))}

        {/* Amount input */}
        <div className="mt-2">
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="اكتب المبلغ هنا..."
            type="number"
            step="0.01"
            className="w-full rounded-2xl px-5 py-4 text-center text-base outline-none transition-all"
            style={{
              background: "#161d2e",
              border: focused ? "1.5px solid #4f7ef8" : "1.5px solid #1e2a3a",
              color: amount ? "#ffffff" : "#6b7a99",
              boxShadow: focused ? "0 0 0 3px rgba(79,126,248,0.10)" : "none",
            }}
          />
        </div>
      </div>

      {/* Confirm button */}
      <div className="px-4 pb-10 pt-6">
        {confirmed ? (
          <div
            className="w-full py-4 rounded-2xl text-center font-bold text-base"
            style={{ background: "#1a3a20", color: "#4ade80", border: "1.5px solid #22543d" }}
          >
            ✓ تم إرسال طلب السحب بنجاح
          </div>
        ) : (
          <button
            onClick={handleConfirm}
            disabled={!amount}
            className="w-full py-4 rounded-2xl font-bold text-base transition-all"
            style={{
              background: amount ? "#f5c518" : "#1e2a3a",
              color: amount ? "#0d1117" : "#3a4a6a",
              border: "none",
              boxShadow: amount ? "0 4px 18px rgba(245,197,24,0.25)" : "none",
              cursor: amount ? "pointer" : "not-allowed",
            }}
          >
            تأكيد
          </button>
        )}
      </div>
    </div>
  );
}
