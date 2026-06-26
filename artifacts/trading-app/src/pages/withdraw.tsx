import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, ChevronDown } from "lucide-react";

interface UserData {
  name: string;
  balance: string;
  transferNumber: string;
  tax: string;
  userId: string;
}

const paymentMethods = [
  { name: "Etisalat\nCash", bg: "#4caf50",  text: "#fff",     short: "إتصالات", label: "Etisalat Cash" },
  { name: "WePay",          bg: "#7c3aed",  text: "#fff",     short: "WePay",   label: "We Pay"        },
  { name: "InstaPay",       bg: "#ffffff",  text: "#7c3aed",  short: "انستاباي", label: "Insta Pay", logo: "/instapay-logo.jpg" },
  { name: "Vodafone",       bg: "#e53935",  text: "#fff",     short: "فودافون", label: "Vodafone Cash" },
  { name: "Orange\nMoney",  bg: "#f57c00",  text: "#fff",     short: "أورنج",   label: "Orange Cash"   },
];

export default function WithdrawPage() {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<UserData | null>(null);
  const [amount, setAmount] = useState("");
  const [focused, setFocused] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("userData");
    if (!stored) { navigate("/"); return; }
    setUser(JSON.parse(stored));
  }, [navigate]);

  if (!user) return null;

  const balance = parseFloat(user.balance || "0").toFixed(2);
  const tax     = parseFloat(user.tax     || "0").toFixed(2);

  const infoRows = [
    { label: "اسم المستخدم",  value: user.name   },
    { label: "رقم المستخدم", value: user.userId  },
    { label: "رصيد الحساب",  value: balance      },
    { label: "قيمة الضريبة", value: tax          },
  ];

  function handleConfirm() {
    if (!amount) return;
    localStorage.setItem("withdrawAmount", amount);
    navigate("/withdrawal-fees");
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0d1117", direction: "rtl" }}>

      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-6 pb-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#a0aec0" }} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: "#ffffff" }}>بيانات السحب</h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-2 flex flex-col gap-3 pb-6">

        {/* Info cards */}
        {infoRows.map((row) => (
          <div key={row.label}
            className="flex items-center justify-between px-4 py-3.5 rounded-2xl"
            style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}>
            <span className="font-semibold text-sm" style={{ color: "#ffffff" }}>{row.value}</span>
            <span className="text-sm" style={{ color: "#6b7a99" }}>:{row.label}</span>
          </div>
        ))}

        {/* Payment methods section */}
        <div className="rounded-2xl overflow-hidden mt-1"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}>

          {/* Dropdown label */}
          <div className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: "1px solid #1e2a3a" }}>
            <ChevronDown className="w-4 h-4" style={{ color: "#6b7a99" }} />
            <span className="text-xs font-medium" style={{ color: "#a0aec0" }}>
              محفظة إلكترونية - فودافون كاش - أورنج كاش - اتصالات
            </span>
          </div>

          {/* Method icons */}
          <div className="flex items-center justify-around px-4 py-4"
            style={{ borderBottom: "1px solid #1e2a3a" }}>
            {paymentMethods.map((m, i) => (
              <button key={m.short} onClick={() => setSelectedMethod(i)}
                className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full flex items-center justify-center transition-all overflow-hidden"
                  style={{
                    background: m.bg,
                    border: selectedMethod === i ? "2.5px solid #f5c518" : "2.5px solid transparent",
                    boxShadow: selectedMethod === i ? "0 0 10px rgba(245,197,24,0.4)" : "none",
                  }}>
                  {"logo" in m ? (
                    <img src={(m as typeof m & { logo: string }).logo} alt={m.name}
                      className="w-full h-full object-contain p-1" />
                  ) : (
                    <span className="font-bold text-xs text-center leading-tight whitespace-pre-line"
                      style={{ color: m.text }}>
                      {m.name}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Amount input */}
          <div className="px-4 py-3" style={{ borderBottom: "1px solid #1e2a3a" }}>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="اكتب المبلغ هنا..."
              type="number"
              step="0.01"
              className="w-full rounded-xl px-4 py-3 text-center text-base outline-none transition-all"
              style={{
                background: "#0d1117",
                border: focused ? "1.5px solid #4f7ef8" : "1.5px solid #222e47",
                color: amount ? "#ffffff" : "#6b7a99",
                boxShadow: focused ? "0 0 0 3px rgba(79,126,248,0.10)" : "none",
              }}
            />
          </div>

          {/* Selected method bar */}
          <div className="flex items-center justify-center px-4 py-3 transition-all duration-300"
            style={{ background: paymentMethods[selectedMethod].bg }}>
            <span className="font-bold text-sm tracking-wide transition-all duration-300"
              style={{ color: paymentMethods[selectedMethod].text }}>
              محفظة {paymentMethods[selectedMethod].label}
            </span>
          </div>
        </div>
      </div>

      {/* Confirm button */}
      <div className="flex justify-center pb-8 pt-4 mt-1">
        <button
          onClick={handleConfirm}
          disabled={!amount}
          className="rounded-xl font-bold text-sm transition-all"
          style={{
            background: amount ? "#f5c518" : "#1e2a3a",
            color: amount ? "#0d1117" : "#3a4a6a",
            border: "none",
            boxShadow: amount ? "0 4px 14px rgba(245,197,24,0.25)" : "none",
            cursor: amount ? "pointer" : "not-allowed",
            width: "50%",
            padding: "10px 0",
          }}
        >
          تأكيد
        </button>
      </div>
    </div>
  );
}
