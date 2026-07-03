import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface ReceiptData {
  method: string;
  name: string;
  sender: string;
  raqm: string;
  mablag: string;
  fees: string;
  raseed: string;
}

const AR_MONTHS = [
  "يناير","فبراير","مارس","أبريل","مايو","يونيو",
  "يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر",
];
const toArabicDigits = (s: string) =>
  s.replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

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
  const [dateStrAr] = useState(() => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return toArabicDigits(
      `${now.getDate()} ${AR_MONTHS[now.getMonth()]} ${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`
    );
  });
  const [dateStrEn] = useState(() => {
    const now = new Date();
    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December",
    ];
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (import.meta.env.DEV && params.get("method")) {
      setData({
        method: params.get("method") || "",
        name: params.get("name") || "",
        sender: params.get("sender") || "",
        raqm: params.get("raqm") || "",
        mablag: params.get("mablag") || "",
        fees: params.get("fees") || "",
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

  if (data.method === "etslat") {
    const senderNo = data.sender?.trim() || "01010963679";
    const feesVal = data.fees?.trim() || "1";
    const recipName = data.name?.trim() || "وفدیه ******* ع*** م*** ع*******";
    const totalDeducted = String(
      (parseInt(data.mablag, 10) || 0) + (parseInt(feesVal, 10) || 0)
    );
    return (
      <div
        style={{
          minHeight: "100dvh",
          background: "#f2f2f2",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div style={{ position: "relative", width: "100%", maxWidth: "461px" }}>
          <img
            src="/etslat-receipt-en.jpg"
            alt=""
            style={{ width: "100%", display: "block" }}
            draggable={false}
          />

          {/* Cover + redraw transfer amount (dynamic) */}
          <div
            style={{
              position: "absolute",
              top: "29.6%",
              left: "10%",
              width: "80%",
              height: "4.8%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#0a0a0a",
                fontWeight: 700,
                fontSize: "min(7.2vw, 33px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              EGP
            </span>
            <span
              style={{
                color: "#0d5e62",
                fontWeight: 700,
                fontSize: "min(10.8vw, 50px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.mablag}
            </span>
          </div>

          {/* Cover + redraw "From" number (dynamic) */}
          <div
            style={{
              position: "absolute",
              top: "44.8%",
              left: "18.5%",
              width: "23%",
              height: "2.3%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#181818",
                fontWeight: 700,
                fontSize: "min(3.3vw, 15px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {senderNo}
            </span>
          </div>

          {/* Cover + redraw "To" number (dynamic) */}
          <div
            style={{
              position: "absolute",
              top: "54.6%",
              left: "18.5%",
              width: "23%",
              height: "2.3%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#181818",
                fontWeight: 700,
                fontSize: "min(3.3vw, 15px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {data.raqm}
            </span>
          </div>

          {/* Cover + redraw recipient name (dynamic) */}
          <div
            style={{
              position: "absolute",
              top: "57.1%",
              left: "18.5%",
              width: "44%",
              height: "2.3%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#6b6b6b",
                fontWeight: 500,
                fontSize: "min(3.1vw, 14px)",
                fontFamily: "'Cairo','Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
                direction: "rtl",
              }}
            >
              {recipName}
            </span>
          </div>

          {/* Cover + redraw fees (dynamic) */}
          <div
            style={{
              position: "absolute",
              top: "65%",
              left: "55%",
              width: "35.3%",
              height: "2.25%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#181818",
                fontWeight: 700,
                fontSize: "min(3.15vw, 14.5px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              EGP {feesVal}
            </span>
          </div>

          {/* Cover + redraw total amount deducted (dynamic) */}
          <div
            style={{
              position: "absolute",
              top: "68.9%",
              left: "55%",
              width: "35.3%",
              height: "2.25%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#181818",
                fontWeight: 700,
                fontSize: "min(3.15vw, 14.5px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              EGP {totalDeducted}
            </span>
          </div>

          {/* Cover + redraw transaction date (current) */}
          <div
            style={{
              position: "absolute",
              top: "75.5%",
              left: "40%",
              width: "50.3%",
              height: "2.25%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#181818",
                fontWeight: 700,
                fontSize: "min(3.15vw, 14.5px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {dateStrEn}
            </span>
          </div>

          {/* Cover + redraw transaction ID (random) */}
          <div
            style={{
              position: "absolute",
              top: "79.4%",
              left: "55%",
              width: "35.3%",
              height: "2.25%",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#181818",
                fontWeight: 700,
                fontSize: "min(3.15vw, 14.5px)",
                fontFamily: "'Roboto',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {"0" + refNo.slice(0, 11)}
            </span>
          </div>

          {/* Tap anywhere to go back */}
          <button
            onClick={() => navigate("/register2")}
            aria-label="Back"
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
        <div style={{ position: "relative", width: "100%", maxWidth: "461px" }}>
          <img
            src="/iphone-receipt-bg.jpg"
            alt=""
            style={{ width: "100%", display: "block" }}
            draggable={false}
          />

          {/* Cover + redraw time (current) */}
          <div
            style={{
              position: "absolute",
              top: "2.3%",
              left: "72%",
              width: "17%",
              height: "2.7%",
              background: "#595959",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingRight: "8px",
              boxSizing: "border-box",
              direction: "ltr",
            }}
          >
            <span
              style={{
                color: "#e6e6e6",
                fontWeight: 500,
                fontSize: "min(4.6vw, 21px)",
                fontFamily: "'Roboto','Inter',sans-serif",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {timeStr}
            </span>
          </div>

          {/* Cover + redraw message (dynamic amount + number) */}
          <div
            style={{
              position: "absolute",
              top: "45.2%",
              left: "17%",
              width: "66%",
              height: "15%",
              background: "#595959",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                color: "#f2f2f2",
                fontWeight: 400,
                fontSize: "min(4.6vw, 21px)",
                lineHeight: 1.55,
                textAlign: "center",
                direction: "rtl",
                fontFamily: "'Cairo','Inter',sans-serif",
                margin: 0,
              }}
            >
              تم تحويل{data.mablag}جنيه لرقم{data.raqm}مصاريف الخدمة 1 جنيه . اطلب #9* و 0: المزيد
            </p>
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
