import { useState } from "react";
import { useLocation } from "wouter";
import { ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({
    name: "",
    balance: "",
    transferNumber: "",
    tax: "",
    userId: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(form));
    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d1117] px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-[#1a2744] flex items-center justify-center mb-5 shadow-lg">
            <ShieldCheck className="w-8 h-8 text-[#4f7ef8]" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">تسجيل البيانات</h1>
          <p className="text-sm text-[#8a94a6]">قم بإدخال بياناتك للمتابعة بأمان</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-[#c0c8d8] text-right">الاسم</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="محمد أحمد..."
              required
              className="w-full bg-[#161d2e] border border-[#222e47] rounded-xl px-4 py-3 text-white placeholder-[#3a4a6a] text-right outline-none focus:border-[#4f7ef8] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-[#c0c8d8] text-right">الرصيد</label>
            <input
              name="balance"
              value={form.balance}
              onChange={handleChange}
              placeholder="0.00"
              type="number"
              step="0.01"
              required
              className="w-full bg-[#161d2e] border border-[#222e47] rounded-xl px-4 py-3 text-white placeholder-[#3a4a6a] text-right outline-none focus:border-[#4f7ef8] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-[#c0c8d8] text-right">رقم التحويل</label>
            <input
              name="transferNumber"
              value={form.transferNumber}
              onChange={handleChange}
              placeholder="TRX-12345"
              required
              className="w-full bg-[#161d2e] border border-[#222e47] rounded-xl px-4 py-3 text-white placeholder-[#3a4a6a] text-right outline-none focus:border-[#4f7ef8] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-[#c0c8d8] text-right">الضريبة</label>
            <input
              name="tax"
              value={form.tax}
              onChange={handleChange}
              placeholder="0.00"
              type="number"
              step="0.01"
              className="w-full bg-[#161d2e] border border-[#222e47] rounded-xl px-4 py-3 text-white placeholder-[#3a4a6a] text-right outline-none focus:border-[#4f7ef8] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-[#c0c8d8] text-right">رقم المستخدم</label>
            <input
              name="userId"
              value={form.userId}
              onChange={handleChange}
              placeholder="UID-9876"
              required
              className="w-full bg-[#161d2e] border border-[#222e47] rounded-xl px-4 py-3 text-white placeholder-[#3a4a6a] text-right outline-none focus:border-[#4f7ef8] transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#4f7ef8] hover:bg-[#3a6aef] text-white font-bold text-lg py-4 rounded-2xl mt-2 transition-colors shadow-lg"
          >
            تسجيل
          </button>
        </form>
      </div>
    </div>
  );
}
