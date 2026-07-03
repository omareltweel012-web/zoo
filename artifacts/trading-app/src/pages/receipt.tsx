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

  if (data.method === "instapay") {
    return (
      <div
        style={{
          minHeight: "100dvh",
          background: "#f4f7fe",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div style={{ position: "relative", width: "100%", maxWidth: "461px" }}>
          <img
            src="/instapay-receipt-bg.jpg"
            alt=""
            style={{ width: "100%", display: "block" }}
            draggable={false}
          />

          {/* Cover + redraw amount */}
          <div
            style={{
              position: "absolute",
              top: "36.5%",
              left: "20%",
              width: "62%",
              height: "8%",
              background: "#f4f7fe",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-start",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#1c1c1c",
                fontWeight: 700,
                fontSize: "min(13vw, 58px)",
                fontFamily: "'Inter','Cairo',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.mablag}
            </span>
            <span
              style={{
                color: "#ff5722",
                fontWeight: 700,
                fontSize: "min(6vw, 27px)",
                fontFamily: "'Inter','Cairo',sans-serif",
                lineHeight: 1,
                marginLeft: "6px",
                marginBottom: "4px",
                whiteSpace: "nowrap",
              }}
            >
              EGP
            </span>
          </div>

          {/* Cover + redraw recipient name */}
          <div
            style={{
              position: "absolute",
              top: "67.5%",
              left: "16%",
              width: "56%",
              height: "3.6%",
              background: "#f4f7fe",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              direction: "rtl",
            }}
          >
            <span
              style={{
                color: "#5a6472",
                fontWeight: 700,
                fontSize: "min(5.2vw, 24px)",
                fontFamily: "'Cairo','Inter',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.name}
            </span>
          </div>

          {/* Cover + redraw recipient number */}
          <div
            style={{
              position: "absolute",
              top: "71.2%",
              left: "16%",
              width: "56%",
              height: "3.4%",
              background: "#f4f7fe",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#5a6472",
                fontWeight: 700,
                fontSize: "min(5vw, 23px)",
                fontFamily: "'Inter','Cairo',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.raqm}
            </span>
          </div>

          {/* Tap anywhere to go back */}
          <button
            onClick={() => navigate("/register2")}
            aria-label="رجوع"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          />
        </div>
      </div>
    );
  }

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
