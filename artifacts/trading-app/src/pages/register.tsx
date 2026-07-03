import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, Landmark } from "lucide-react";
import AnimatedBackground from "../components/AnimatedBackground";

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
    <div
      style={{
        position: "relative",
        minHeight: "100dvh",
        background: "#05060c",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Cairo','Inter',sans-serif",
        overflow: "hidden",
        direction: "rtl",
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
        <div className="w-10" />
      </div>

      {/* Content */}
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
                "linear-gradient(145deg, rgba(255,122,69,0.18), rgba(124,77,255,0.12))",
              border: "1px solid rgba(255,122,69,0.35)",
              marginBottom: "18px",
            }}
          >
            <span
              className="anim-ring"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "22px",
                border: "1px solid rgba(255,122,69,0.5)",
              }}
            />
            <Landmark className="w-9 h-9" style={{ color: "#ff7a45" }} />
          </div>

          <h1
            className="fade-up anim-shimmer"
            style={{
              fontSize: "27px",
              fontWeight: 800,
              lineHeight: 1.3,
              backgroundImage:
                "linear-gradient(90deg,#ff7a45,#ffffff,#f5c518,#ff7a45)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            الضريبة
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
            قم بإدخال بياناتك للمتابعة بأمان
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="fade-up"
          style={{
            width: "100%",
            maxWidth: "360px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            animationDelay: "0.2s",
          }}
        >
          {fields.map((field) => (
            <div key={field.name} className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium text-right"
                style={{ color: "#a9b4cc" }}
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
                onFocus={() => setFocused(field.name)}
                onBlur={() => setFocused(null)}
                className="w-full rounded-2xl px-4 py-3 text-right outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border:
                    focused === field.name
                      ? "1.5px solid #ff7a45"
                      : "1.5px solid rgba(255,255,255,0.12)",
                  color: "#ffffff",
                  boxShadow:
                    focused === field.name
                      ? "0 0 0 4px rgba(255,122,69,0.12)"
                      : "none",
                  backdropFilter: "blur(8px)",
                }}
              />
            </div>
          ))}

          {/* Register button */}
          <button
            type="submit"
            className="anim-pulseglow w-full font-bold text-lg py-3.5 rounded-2xl mt-2"
            style={{
              background: "linear-gradient(90deg,#f5c518,#ff9a3d)",
              color: "#05060c",
              border: "none",
              cursor: "pointer",
            }}
          >
            تسجيل
          </button>
        </form>

        {/* Dots indicator */}
        <div className="flex justify-center gap-1.5 mt-6">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#ff7a45" }}
          />
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "rgba(255,255,255,0.18)" }}
          />
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "rgba(255,255,255,0.18)" }}
          />
        </div>
      </div>
    </div>
  );
}
