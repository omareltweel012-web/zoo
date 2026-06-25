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

  const fields = [
    { name: "name", label: "الاسم", placeholder: "محمد أحمد...", type: "text" },
    { name: "balance", label: "الرصيد", placeholder: "0.00", type: "number" },
    { name: "transferNumber", label: "رقم التحويل", placeholder: "TRX-12345", type: "text" },
    { name: "tax", label: "الضريبة", placeholder: "0.00", type: "number" },
    { name: "userId", label: "رقم المستخدم", placeholder: "UID-9876", type: "text" },
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(160deg, #0d1117 60%, #111827 100%)" }}
    >
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-xl"
            style={{
              background: "linear-gradient(135deg, #1a2744 0%, #222e47 100%)",
              border: "1.5px solid #2a3a60",
            }}
          >
            <ShieldCheck className="w-8 h-8" style={{ color: "#4f7ef8" }} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">تسجيل البيانات</h1>
          <p className="text-sm" style={{ color: "#8a94a6" }}>
            قم بإدخال بياناتك للمتابعة بأمان
          </p>
        </div>

        {/* Form card */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: "#161d2e",
            border: "1px solid #222e47",
          }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {fields.map((field) => (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label
                  className="text-sm font-medium text-right"
                  style={{ color: "#c0c8d8" }}
                >
                  {field.label}
                </label>
                <input
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  type={field.type}
                  step={field.type === "number" ? "0.01" : undefined}
                  required={field.name !== "tax"}
                  className="w-full rounded-xl px-4 py-3 text-white text-right outline-none transition-all"
                  style={{
                    background: "#0d1117",
                    border: "1.5px solid #222e47",
                    color: "#e2e8f0",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#4f7ef8";
                    e.target.style.boxShadow = "0 0 0 3px rgba(79,126,248,0.12)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#222e47";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full font-bold text-lg py-4 rounded-2xl mt-1 text-white transition-all"
              style={{
                background: "linear-gradient(135deg, #4f7ef8 0%, #3a6aef 100%)",
                boxShadow: "0 4px 20px rgba(79,126,248,0.35)",
                border: "none",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLButtonElement).style.opacity = "0.9";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLButtonElement).style.opacity = "1";
              }}
            >
              تسجيل
            </button>
          </form>
        </div>

        {/* Bottom dots */}
        <div className="flex justify-center gap-1.5 mt-5">
          <span className="w-2 h-2 rounded-full" style={{ background: "#4f7ef8" }}></span>
          <span className="w-2 h-2 rounded-full" style={{ background: "#222e47" }}></span>
          <span className="w-2 h-2 rounded-full" style={{ background: "#222e47" }}></span>
        </div>
      </div>
    </div>
  );
}
