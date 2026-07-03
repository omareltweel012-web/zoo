import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface ReceiptData {
  method: string;
  name: string;
  raqm: string;
  mablag: string;
  raseed: string;
}

const toAr = (s: string) =>
  s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)]);

const arMonths = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
];

function VodafoneLogo({ size = 44 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#ffffff",
        border: "1px solid #eee",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: size * 0.78,
          height: size * 0.78,
          borderRadius: "50%",
          background: "#e60000",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "18%",
            left: "28%",
            width: "38%",
            height: "56%",
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
            background: "#ffffff",
            transform: "rotate(18deg)",
          }}
        />
      </div>
    </div>
  );
}

export default function ReceiptPage() {
  const [, navigate] = useLocation();
  const [data, setData] = useState<ReceiptData | null>(null);
  const [txn] = useState(() =>
    Array.from({ length: 11 }, () => Math.floor(Math.random() * 10)).join("")
  );
  const [now] = useState(() => new Date());

  useEffect(() => {
    const stored = localStorage.getItem("register2Data");
    if (!stored) { navigate("/register2"); return; }
    setData(JSON.parse(stored));
  }, [navigate]);

  if (!data) return null;

  const dateStr = `${toAr(String(now.getDate()).padStart(2, "0"))} ${arMonths[now.getMonth()]} ${toAr(String(now.getFullYear()))} ${toAr(String(now.getHours()).padStart(2, "0"))}:${toAr(String(now.getMinutes()).padStart(2, "0"))}`;

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#ebebeb",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Cairo','Inter',sans-serif",
        direction: "rtl",
        padding: "70px 16px 40px",
      }}
      onClick={() => navigate("/register2")}
    >
      {/* Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#ffffff",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "#f4f4f4",
            padding: "16px",
            textAlign: "center",
            borderBottom: "1px solid #eee",
          }}
        >
          <span
            style={{
              color: "#00a651",
              fontSize: "20px",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "22px" }}>✓</span>
            عملية ناجحة!
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "24px 20px 20px" }}>
          {/* Amount */}
          <p
            style={{
              textAlign: "center",
              color: "#e60000",
              fontSize: "42px",
              fontWeight: 900,
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            {toAr(data.mablag)}<span style={{ fontSize: "34px" }}> جنيه</span>
          </p>

          {/* Service fee */}
          <p
            style={{
              textAlign: "center",
              color: "#333",
              fontSize: "18px",
              fontWeight: 700,
              marginTop: "22px",
              marginBottom: "30px",
            }}
          >
            مصاريف الخدمة:٠.٠جنيه
          </p>

          {/* إلي box */}
          <div style={{ position: "relative", marginTop: "10px" }}>
            <div
              style={{
                position: "absolute",
                top: "-16px",
                right: "50%",
                transform: "translateX(50%)",
                background: "#ffffff",
                border: "1.5px solid #ccc",
                borderRadius: "18px",
                padding: "2px 22px",
                fontSize: "17px",
                fontWeight: 800,
                color: "#333",
                zIndex: 2,
              }}
            >
              إلي
            </div>
            <div
              style={{
                border: "1.5px solid #ddd",
                borderRadius: "12px",
                padding: "20px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <span
                style={{
                  color: "#333",
                  fontSize: "17px",
                  fontWeight: 700,
                  direction: "ltr",
                  flex: 1,
                  textAlign: "center",
                }}
              >
                {toAr(data.raqm)}
              </span>
              <VodafoneLogo />
            </div>
          </div>

          {/* Details separator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "36px",
              marginBottom: "20px",
            }}
          >
            <div style={{ flex: 1, borderTop: "1.5px dashed #bbb" }} />
            <span style={{ color: "#333", fontSize: "16px", fontWeight: 800 }}>
              تفاصيل المعاملة
            </span>
            <div style={{ flex: 1, borderTop: "1.5px dashed #bbb" }} />
          </div>

          {/* Rows */}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
            <span style={{ color: "#333", fontSize: "16px", fontWeight: 800 }}>تاريخ العملية</span>
            <span style={{ color: "#333", fontSize: "15px", fontWeight: 600 }}>{dateStr}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
            <span style={{ color: "#333", fontSize: "16px", fontWeight: 800 }}>رقم المعاملة</span>
            <span style={{ color: "#333", fontSize: "15px", fontWeight: 600, direction: "ltr" }}>
              {toAr("00" + txn)}
            </span>
          </div>

          {/* Footer logos */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
              marginTop: "26px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
              <span style={{ color: "#e60000", fontSize: "20px" }}>📱</span>
              <span style={{ color: "#e60000", fontSize: "12px", fontWeight: 800 }}>فودافون كاش</span>
            </div>
            <div style={{ width: "1.5px", height: "38px", background: "#ccc" }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <VodafoneLogo size={30} />
              <span style={{ color: "#e60000", fontSize: "14px", fontWeight: 800 }}>vodafone</span>
            </div>
          </div>
        </div>
      </div>

      {/* Faded text below */}
      <p style={{ color: "#c9c9c9", fontSize: "15px", marginTop: "26px", fontWeight: 600 }}>
        تم الإنشاء
      </p>
    </div>
  );
}
