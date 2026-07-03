import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface ReceiptData {
  method: string;
  name: string;
  raqm: string;
  mablag: string;
  raseed: string;
}

export default function ReceiptPage() {
  const [, navigate] = useLocation();
  const [data, setData] = useState<ReceiptData | null>(null);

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

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#000000",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "461px",
        }}
      >
        {/* Original screenshot as the full screen */}
        <img
          src="/receipt-bg-cropped.jpg"
          alt=""
          style={{ width: "100%", display: "block" }}
          draggable={false}
        />

        {/* White cover over original amount + number */}
        <div
          style={{
            position: "absolute",
            top: "47.8%",
            left: "6%",
            width: "88%",
            height: "10%",
            background: "#ffffff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            direction: "rtl",
          }}
        >
          <span
            style={{
              color: "#000000",
              fontWeight: 700,
              fontSize: "min(4.8vw, 22px)",
              fontFamily: "'Cairo','Inter',sans-serif",
              lineHeight: 1.5,
              whiteSpace: "nowrap",
            }}
          >
            تم تحويل{data.mablag}جنيه الى
          </span>
          <span
            style={{
              color: "#000000",
              fontWeight: 700,
              fontSize: "min(4.8vw, 22px)",
              fontFamily: "'Cairo','Inter',sans-serif",
              lineHeight: 1.5,
              direction: "ltr",
              whiteSpace: "nowrap",
            }}
          >
            {data.raqm}
          </span>
        </div>

        {/* Invisible click area over تم button */}
        <button
          onClick={() => navigate("/register2")}
          aria-label="تم"
          style={{
            position: "absolute",
            top: "58.5%",
            left: "10%",
            width: "80%",
            height: "6.9%",
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
        />

        {/* Invisible click area over X close */}
        <button
          onClick={() => navigate("/register2")}
          aria-label="إغلاق"
          style={{
            position: "absolute",
            top: "25.3%",
            left: "9%",
            width: "12%",
            height: "5.6%",
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
        />
      </div>
    </div>
  );
}
