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

  const [refNo] = useState(() =>
    Array.from({ length: 12 }, () => Math.floor(Math.random() * 10)).join("")
  );
  const [dateStr] = useState(() => {
    const now = new Date();
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    let h = now.getHours();
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${pad(h)}:${pad(now.getMinutes())} ${ampm}`;
  });
  const [timeStr] = useState(() => {
    const now = new Date();
    let h = now.getHours();
    h = h % 12 || 12;
    return `${h}:${String(now.getMinutes()).padStart(2, "0")}`;
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (import.meta.env.DEV && params.get("method")) {
      setData({
        method: params.get("method") || "",
        name: params.get("name") || "",
        raqm: params.get("raqm") || "",
        mablag: params.get("mablag") || "",
        raseed: params.get("raseed") || "",
      });
      return;
    }
    const stored = localStorage.getItem("register2Data");
    if (!stored) { navigate("/register2"); return; }
    try {
      setData(JSON.parse(stored));
    } catch {
      navigate("/register2");
    }
  }, [navigate]);

  if (!data) return null;

  if (data.method === "iphone") {
    return (
      <div
        style={{
          minHeight: "100dvh",
          background: "#595959",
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
            minHeight: "100dvh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Status bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 22px 0",
              color: "#e9e9e9",
              fontSize: "17px",
              fontWeight: 500,
              fontFamily: "'Roboto','Inter',sans-serif",
              direction: "ltr",
            }}
          >
            {/* Battery + signal (left) */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {/* battery */}
              <div
                style={{
                  width: "24px",
                  height: "13px",
                  border: "1.5px solid #cfcfcf",
                  borderRadius: "3px",
                  padding: "1.5px",
                  position: "relative",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ width: "20%", height: "100%", background: "#cfcfcf", borderRadius: "1px" }} />
                <div
                  style={{
                    position: "absolute",
                    right: "-3px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "2px",
                    height: "5px",
                    background: "#cfcfcf",
                    borderRadius: "0 1px 1px 0",
                  }}
                />
              </div>
              {/* signal bars */}
              <div style={{ display: "flex", alignItems: "flex-end", gap: "2px" }}>
                {[6, 9, 12, 15].map((h) => (
                  <div key={h} style={{ width: "3px", height: `${h}px`, background: "#cfcfcf", borderRadius: "1px" }} />
                ))}
              </div>
            </div>
            {/* Time (right) */}
            <span>{timeStr}</span>
          </div>

          {/* Message text (centered) */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 40px",
            }}
          >
            <p
              style={{
                color: "#ffffff",
                fontSize: "18px",
                fontWeight: 400,
                lineHeight: 1.9,
                textAlign: "center",
                direction: "rtl",
                fontFamily: "'Cairo','Inter',sans-serif",
                margin: 0,
              }}
            >
              تم تحويل{data.mablag}جنيه لرقم{data.raqm}مصاريف الخدمة 1 جنيه . اطلب #9* و 0: المزيد
            </p>
          </div>

          {/* Bottom buttons */}
          <div style={{ display: "flex", gap: "0px", padding: "0", direction: "ltr" }}>
            <button
              onClick={() => navigate("/register2")}
              style={{
                flex: 1,
                background: "#000000",
                color: "#ffffff",
                border: "none",
                padding: "24px 0",
                fontSize: "20px",
                fontWeight: 700,
                fontFamily: "'Cairo','Inter',sans-serif",
                cursor: "pointer",
              }}
            >
              رد
            </button>
            <button
              onClick={() => navigate("/register2")}
              style={{
                flex: 1,
                background: "#ffffff",
                color: "#000000",
                border: "none",
                padding: "24px 0",
                fontSize: "20px",
                fontWeight: 700,
                fontFamily: "'Cairo','Inter',sans-serif",
                cursor: "pointer",
              }}
            >
              استبعاد
            </button>
          </div>
        </div>
      </div>
    );
  }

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
              top: "33%",
              left: "25%",
              width: "62%",
              height: "12.5%",
              paddingBottom: "24px",
              boxSizing: "border-box",
              background: "#f4f7fe",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-start",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#0a0a0a",
                fontWeight: 400,
                fontSize: "min(12.2vw, 56px)",
                fontFamily: "'Roboto','Inter',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.mablag}
            </span>
            <span
              style={{
                color: "#f4511e",
                fontWeight: 500,
                fontSize: "min(7vw, 32px)",
                fontFamily: "'Roboto','Inter',sans-serif",
                lineHeight: 1,
                marginLeft: "8px",
                marginBottom: "6px",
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
              top: "68.3%",
              left: "20%",
              width: "52%",
              height: "4%",
              background: "#f4f7fe",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              direction: "rtl",
            }}
          >
            <span
              style={{
                color: "#7c828c",
                fontWeight: 500,
                fontSize: "min(5.2vw, 24px)",
                fontFamily: "'Cairo','Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.name}
            </span>
          </div>

          {/* Cover original recipient number area */}
          <div
            style={{
              position: "absolute",
              top: "72.3%",
              left: "20%",
              width: "52%",
              height: "4%",
              background: "#f4f7fe",
            }}
          />
          {/* Recipient number — only top sliver visible (clipped) like original */}
          <div
            style={{
              position: "absolute",
              top: "72.7%",
              left: "20%",
              width: "52%",
              height: "1.1%",
              overflow: "hidden",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "flex-start",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#7c828c",
                fontWeight: 500,
                fontSize: "min(5.2vw, 24px)",
                fontFamily: "'Roboto','Inter',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.raqm}
            </span>
          </div>

          {/* Cover + redraw Reference number (random) */}
          <div
            style={{
              position: "absolute",
              top: "75.4%",
              left: "52%",
              width: "44%",
              height: "3%",
              background: "#f4f7fe",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingRight: "13px",
              boxSizing: "border-box",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#2e333b",
                fontWeight: 500,
                fontSize: "min(4.2vw, 19px)",
                fontFamily: "'Roboto','Inter',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {refNo}
            </span>
          </div>

          {/* Cover + redraw Date + time (current) */}
          <div
            style={{
              position: "absolute",
              top: "80.4%",
              left: "42%",
              width: "54%",
              height: "3%",
              background: "#f4f7fe",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingRight: "13px",
              boxSizing: "border-box",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#2e333b",
                fontWeight: 500,
                fontSize: "min(4.2vw, 19px)",
                fontFamily: "'Roboto','Inter',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {dateStr}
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
