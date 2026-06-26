import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, AlertCircle } from "lucide-react";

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
      <div className="flex items-center justify-between px-4 pt-6 pb-2">
        <button
          onClick={() => navigate("/withdraw")}
          className="w-9 h-9 flex items-center justify-center rounded-xl"
          style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#a0aec0" }} />
        </button>
        <h1 className="text-xl font-bold text-white">رسوم السحب</h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-8 flex flex-col items-center">

        {/* Alert icon */}
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ background: "#161d2e", border: "1.5px solid #1e2a3a" }}>
          <AlertCircle className="w-10 h-10" style={{ color: "#ef4444" }} />
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-white mb-3 text-center">جاري معالجة الطلب</h2>

        {/* Description */}
        <p className="text-sm text-center leading-relaxed mb-8"
          style={{ color: "#6b7a99", maxWidth: 320 }}>
          جاري العمل على طلب سحب مبلغ{" "}
          <span className="text-white font-semibold">{withdrawAmount} ج.م</span>{" "}
          الخاص بكم. لقد وصلنا إلى المرحلة النهائية من إجراءات التحقق الفني المطلوبة
          لتنشيط المحفظة. يرجى المتابعة معنا لإنهاء الخطوات الأخيرة وضمان إتمام
          التحويل بنجاح.
        </p>

        {/* Info card */}
        <div className="w-full rounded-2xl overflow-hidden"
          style={{ border: "1px solid #1e2a3a" }}>
          <div className="flex items-center justify-between px-4 py-4"
            style={{ background: "#161d2e", borderBottom: "1px solid #1e2a3a" }}>
            <span className="text-white text-sm">{user.transferNumber}</span>
            <span className="font-bold text-sm" style={{ color: "#a0aec0" }}>رقم التحويل</span>
          </div>
          <div className="flex items-center justify-between px-4 py-4"
            style={{ background: "#161d2e" }}>
            <span className="text-white text-sm">{tax} EGP</span>
            <span className="font-bold text-sm" style={{ color: "#a0aec0" }}>قيمة الضريبة</span>
          </div>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="px-4 pb-8 pt-6 flex flex-col gap-3">
        {done ? (
          <div className="w-full py-4 rounded-2xl text-center font-bold text-base"
            style={{ background: "#1a3a20", color: "#4ade80", border: "1.5px solid #22543d" }}>
            ✓ تم تأكيد السحب بنجاح
          </div>
        ) : (
          <button
            onClick={handleConfirm}
            className="w-full py-4 rounded-2xl font-bold text-base text-white transition-all"
            style={{
              background: "linear-gradient(135deg, #4f7ef8 0%, #3a6aef 100%)",
              border: "none",
              boxShadow: "0 4px 18px rgba(79,126,248,0.30)",
            }}
          >
            تأكيد السحب
          </button>
        )}

        <button
          onClick={() => navigate("/withdraw")}
          className="text-center text-sm font-medium transition-colors"
          style={{ color: "#6b7a99" }}
        >
          رجوع
        </button>
      </div>
    </div>
  );
}
