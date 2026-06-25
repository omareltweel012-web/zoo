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
  const [focused, setFocused] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(form));
    navigate("/dashboard");
  }

  const fields = [
    { name: "name",           label: "الاسم",         placeholder: "محمد أحمد...", type: "text"   },
    { name: "balance",        label: "الرصيد",         placeholder: "0.00",         type: "number" },
    { name: "transferNumber", label: "رقم التحويل",    placeholder: "TRX-12345",    type: "text"   },
    { name: "tax",            label: "الضريبة",        placeholder: "0.00",         type: "number" },
    { name: "userId",         label: "رقم المستخدم",  placeholder: "UID-9876",     type: "text"   },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "#0d1117" }}>

      {/* Shield icon — same yellow as dashboard withdraw button */}
      <div className="flex flex-col items-center mb-7">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: "#1c2333", border: "1.5px solid #f5c518" }}>
          <ShieldCheck className="w-8 h-8" style={{ color: "#f5c518" }} />
        </div>
        <h1 className="text-2xl font-bold" style={{ color: "#ffffff" }}>تسجيل البيانات</h1>
        <p className="text-sm mt-1" style={{ color: "#6b7a99" }}>قم بإدخال بياناتك للمتابعة بأمان</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm rounded-2xl p-5"
        style={{ background: "#161d2e", border: "1px solid #1e2a3a" }}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {fields.map((field) => (
            <div key={field.name} className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-right"
                style={{ color: "#a0aec0" }}>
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
                onFocus={() => setFocused(field.name)}
                onBlur={() => setFocused(null)}
                className="w-full rounded-xl px-4 py-3 text-right outline-none transition-all"
                style={{
                  background: "#0d1117",
                  border: focused === field.name
                    ? "1.5px solid #4f7ef8"
                    : "1.5px solid #1e2a3a",
                  color: "#e2e8f0",
                  boxShadow: focused === field.name
                    ? "0 0 0 3px rgba(79,126,248,0.10)"
                    : "none",
                }}
              />
            </div>
          ))}

          {/* Register button — yellow like dashboard */}
          <button
            type="submit"
            className="w-full font-bold text-lg py-3.5 rounded-2xl mt-1 transition-all"
            style={{
              background: "#f5c518",
              color: "#0d1117",
              border: "none",
              boxShadow: "0 4px 18px rgba(245,197,24,0.25)",
            }}
            onMouseOver={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#e0b200"; }}
            onMouseOut={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#f5c518"; }}
          >
            تسجيل
          </button>
        </form>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-1.5 mt-5">
        <span className="w-2 h-2 rounded-full" style={{ background: "#f5c518" }}></span>
        <span className="w-2 h-2 rounded-full" style={{ background: "#1e2a3a" }}></span>
        <span className="w-2 h-2 rounded-full" style={{ background: "#1e2a3a" }}></span>
      </div>
    </div>
  );
}
