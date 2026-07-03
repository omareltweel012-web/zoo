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

export default function ReceiptPage() {
  const [, navigate] = useLocation();
  const [data, setData] = useState<ReceiptData | null>(null);
  const [txn] = useState(() =>
    "00" + Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join("") + "0"
  );
  const [now] = useState(() => new Date());

  useEffect(() => {
    const stored = localStorage.getItem("register2Data");
    if (!stored) { navigate("/register2"); return; }
    try {
      setData(JSON.parse(stored));
    } catch {
      navigate("/register2");
    }
  }, [navigate]);

  if (!data) return null;

  const dateStr = `${toAr(String(now.getDate()).padStart(2, "0"))} ${arMonths[now.getMonth()]} ${toAr(String(now.getFullYear()))} ${toAr(String(now.getHours()).padStart(2, "0"))}:${toAr(String(now.getMinutes()).padStart(2, "0"))}`;

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Cairo','Inter',sans-serif",
        direction: "rtl",
        padding: "90px 14px 40px",
      }}
      onClick={() => navigate("/register2")}
    >
      {/* Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#ffffff",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0 0 14px rgba(0,0,0,0.10)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            background: "#f7f7f7",
            padding: "16px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#00a651",
              fontSize: "22px",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              direction: "rtl",
            }}
          >
            عملية ناجحة!
            <svg width="26" height="26" viewBox="0 0 26 26">
              <path
                d="M4 14 L10 20 L22 6"
                fill="none"
                stroke="#00a651"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "26px 22px 22px" }}>
          {/* Amount */}
          <p
            style={{
              textAlign: "center",
              color: "#e60000",
              fontSize: "46px",
              fontWeight: 900,
              lineHeight: 1.25,
              margin: 0,
              direction: "rtl",
            }}
          >
            {toAr(data.mablag)}<br />
            <span style={{ fontSize: "40px" }}>جنيه</span>
          </p>

          {/* Service fee */}
          <p
            style={{
              textAlign: "center",
              color: "#404040",
              fontSize: "20px",
              fontWeight: 700,
              marginTop: "30px",
              marginBottom: "42px",
              direction: "rtl",
            }}
          >
            مصاريف الخدمة:٠.٠جنيه
          </p>

          {/* إلي box */}
          <div style={{ position: "relative", marginTop: "14px" }}>
            <div
              style={{
                position: "absolute",
                top: "-18px",
                right: "50%",
                transform: "translateX(50%)",
                background: "#ffffff",
                border: "1.5px solid #c8c8c8",
                borderRadius: "20px",
                padding: "3px 26px",
                fontSize: "18px",
                fontWeight: 800,
                color: "#404040",
                zIndex: 2,
              }}
            >
              إلي
            </div>
            <div
              style={{
                border: "1.5px solid #d5d5d5",
                borderRadius: "14px",
                padding: "24px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <span
                style={{
                  color: "#404040",
                  fontSize: "18px",
                  fontWeight: 700,
                  flex: 1,
                  textAlign: "center",
                  direction: "ltr",
                  unicodeBidi: "plaintext",
                }}
              >
                {toAr(data.raqm)}
              </span>
              <img
                src="/vf-transfer-logo.png"
                alt=""
                style={{ width: "52px", height: "52px", objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Details separator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "48px",
              marginBottom: "26px",
            }}
          >
            <div style={{ flex: 1, borderTop: "1.5px solid #999" }} />
            <span style={{ color: "#404040", fontSize: "17px", fontWeight: 800 }}>
              تفاصيل المعاملة
            </span>
            <div style={{ flex: 1, borderTop: "1.5px solid #999" }} />
          </div>

          {/* Rows */}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px" }}>
            <span style={{ color: "#404040", fontSize: "18px", fontWeight: 800 }}>تاريخ العملية</span>
            <span style={{ color: "#404040", fontSize: "17px", fontWeight: 700 }}>{dateStr}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
            <span style={{ color: "#404040", fontSize: "18px", fontWeight: 800 }}>رقم المعاملة</span>
            <span style={{ color: "#404040", fontSize: "17px", fontWeight: 700, direction: "ltr", unicodeBidi: "plaintext" }}>
              {toAr(txn)}
            </span>
          </div>

          {/* Footer logo */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "20px",
            }}
          >
            <img
              src="/vf-footer.png"
              alt="vodafone cash"
              style={{ width: "230px", objectFit: "contain" }}
            />
          </div>
        </div>
      </div>

      {/* Faded text below */}
      <p style={{ color: "#d8d8d8", fontSize: "16px", marginTop: "30px", fontWeight: 700 }}>
        تم الإنشاء
      </p>
    </div>
  );
}
