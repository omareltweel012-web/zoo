import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import {
  Search,
  Home,
  BarChart2,
  RefreshCw,
  Compass,
  Layers,
  Bell,
  Menu,
  Shield,
  Copy,
  TrendingUp,
  Users,
  Wallet,
  Grid,
  ChevronDown,
} from "lucide-react";

interface UserData {
  name: string;
  balance: string;
  transferNumber: string;
  tax: string;
  userId: string;
}

export default function DashboardPage() {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState<"wallet" | "trading">("wallet");
  const [activeBottom, setActiveBottom] = useState("home");
  const [activeFilter, setActiveFilter] = useState("رائج");

  useEffect(() => {
    const stored = localStorage.getItem("userData");
    if (!stored) {
      navigate("/");
      return;
    }
    setUser(JSON.parse(stored));
  }, [navigate]);

  if (!user) return null;

  const balance = parseFloat(user.balance || "0").toFixed(2);

  return (
    <div className="min-h-screen bg-[#0d1117] text-white flex flex-col max-w-md mx-auto relative">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <button className="text-[#8a94a6]"><Bell className="w-5 h-5" /></button>
          <button className="text-[#8a94a6]"><Copy className="w-5 h-5" /></button>
        </div>
        <div className="flex items-center bg-[#161d2e] rounded-full p-1 gap-1">
          <button
            onClick={() => setActiveTab("trading")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === "trading" ? "bg-[#222e47] text-white" : "text-[#8a94a6]"
            }`}
          >
            منصة التداول
          </button>
          <button
            onClick={() => setActiveTab("wallet")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === "wallet" ? "bg-[#222e47] text-white" : "text-[#8a94a6]"
            }`}
          >
            المحفظة
          </button>
        </div>
        <button className="text-[#8a94a6]"><Menu className="w-5 h-5" /></button>
      </div>

      {/* Search */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 bg-[#161d2e] rounded-xl px-3 py-2.5">
          <Search className="w-4 h-4 text-[#8a94a6] shrink-0" />
          <span className="text-[#8a94a6] text-sm flex-1 text-right">الأوراق المالية الرائدة: SNDKon</span>
        </div>
      </div>

      {/* Wallet section */}
      <div className="px-4 pb-4">
        <div className="bg-[#161d2e] rounded-2xl p-4">
          {/* User info */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#4f7ef8]" />
              <span className="text-white font-semibold text-sm">My Wallet</span>
              <ChevronDown className="w-3 h-3 text-[#8a94a6]" />
            </div>
            <div className="text-right">
              <div className="text-xs text-[#8a94a6]">
                اسم المستخدم: <span className="text-[#c0c8d8]">{user.name}</span>
              </div>
              <div className="text-xs text-[#8a94a6]">
                رقم الحساب: <span className="text-[#c0c8d8]">{user.userId}</span>
              </div>
            </div>
          </div>

          {/* Balance + Withdraw */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/withdraw")}
              className="bg-[#f5c518] hover:bg-[#e0b200] text-black font-bold px-5 py-2 rounded-xl text-sm transition-colors shadow">
              سحب الأموال
            </button>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">E£{balance}</div>
              <div className="text-xs text-[#8a94a6] mt-0.5">E£{balance} (0%) ↓</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-4 pb-4">
        <div className="flex justify-between">
          {[
            { icon: <Grid className="w-5 h-5" />, label: "Alpha" },
            { icon: <TrendingUp className="w-5 h-5" />, label: "الأسهم" },
            { icon: <Layers className="w-5 h-5" />, label: "التمويل اللامركزي" },
            { icon: <Users className="w-5 h-5" />, label: "الإحالة" },
            { icon: <Menu className="w-5 h-5" />, label: "المزيد" },
          ].map((item) => (
            <button
              key={item.label}
              className="flex flex-col items-center gap-1.5"
            >
              <div className="w-12 h-12 bg-[#161d2e] rounded-2xl flex items-center justify-center text-[#c0c8d8]">
                {item.icon}
              </div>
              <span className="text-xs text-[#8a94a6] text-center leading-tight" style={{ maxWidth: 52 }}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Promo banner */}
      <div className="px-4 pb-4">
        <div className="bg-[#1a2030] border border-[#2a3550] rounded-2xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-[#f5c518] rounded-full flex items-center justify-center text-xl shrink-0">
            🪙
          </div>
          <div className="text-right flex-1">
            <div className="text-white text-sm font-semibold">
              الموسم 3 من حملة Earn لتعزيز Bitway 😊
            </div>
            <div className="text-[#4f7ef8] text-xs mt-1">انضم الآن ‹</div>
          </div>
        </div>
      </div>

      {/* Cards row */}
      <div className="px-4 pb-4 flex gap-3">
        {/* Football Cup */}
        <div className="flex-1 bg-[#161d2e] rounded-2xl p-3">
          <div className="text-xs text-[#8a94a6] mb-2 font-medium">Football Cup</div>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="text-lg">🇩🇪</div>
              <div className="text-xs text-[#c0c8d8]">GER</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-[#8a94a6]">6-25</div>
              <div className="text-xs font-bold text-white">23:00</div>
              <div className="flex gap-0.5 mt-1 justify-center">
                <span className="w-1 h-1 rounded-full bg-[#4f7ef8]"></span>
                <span className="w-1 h-1 rounded-full bg-[#222e47]"></span>
                <span className="w-1 h-1 rounded-full bg-[#222e47]"></span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg">🇪🇨</div>
              <div className="text-xs text-[#c0c8d8]">ECU</div>
            </div>
          </div>
        </div>

        {/* Trending */}
        <div className="flex-1 bg-[#161d2e] rounded-2xl p-3">
          <div className="text-xs text-[#8a94a6] mb-2 font-medium text-right">الميز الرائحة</div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-white">215</div>
              <div className="text-xs text-green-400">10 أضعاف ↑</div>
            </div>
            <div className="flex -space-x-1 -space-x-reverse">
              <div className="w-7 h-7 rounded-full bg-purple-500 border-2 border-[#161d2e] flex items-center justify-center text-xs">⭐</div>
              <div className="w-7 h-7 rounded-full bg-blue-500 border-2 border-[#161d2e] flex items-center justify-center text-xs">🔷</div>
              <div className="w-7 h-7 rounded-full bg-pink-500 border-2 border-[#161d2e] flex items-center justify-center text-xs">💎</div>
            </div>
          </div>
          <div className="text-xs text-[#8a94a6] mt-1 text-right">خلال 24 ساعة</div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="px-4 pb-2">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {["الأوراق المالية", "العقود الدائمة", "رائج", "الأرصدة", "⭐"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                activeFilter === tab
                  ? "bg-[#4f7ef8] text-white"
                  : "text-[#8a94a6] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Chain filter */}
      <div className="px-4 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#8a94a6]">س 1 ▾</span>
          <div className="flex gap-2">
            {["الكل", "BSC", "Solana", "Ethereum"].map((chain) => (
              <button key={chain} className="text-xs text-[#8a94a6] hover:text-white transition-colors">
                {chain}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mock asset list */}
      <div className="px-4 pb-24 flex flex-col gap-2">
        {[
          { name: "Bitcoin", symbol: "BTC", price: "97,450", change: "+2.4%", up: true },
          { name: "Ethereum", symbol: "ETH", price: "3,820", change: "+1.8%", up: true },
          { name: "Solana", symbol: "SOL", price: "178.5", change: "-0.9%", up: false },
          { name: "BNB", symbol: "BNB", price: "612", change: "+0.5%", up: true },
        ].map((asset) => (
          <div key={asset.symbol} className="bg-[#161d2e] rounded-xl px-4 py-3 flex items-center justify-between">
            <div className={`text-sm font-bold ${asset.up ? "text-green-400" : "text-red-400"}`}>
              {asset.change}
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-white">{asset.name}</div>
              <div className="text-xs text-[#8a94a6]">{asset.symbol} · ${asset.price}</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#222e47] flex items-center justify-center text-base">
              {asset.symbol === "BTC" ? "₿" : asset.symbol === "ETH" ? "Ξ" : asset.symbol[0]}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#111827] border-t border-[#1e2a3a] px-4 py-3">
        <div className="flex justify-around items-center">
          {[
            { id: "home", icon: <Home className="w-5 h-5" />, label: "الرئيسية" },
            { id: "markets", icon: <BarChart2 className="w-5 h-5" />, label: "الأسواق" },
            { id: "trade", icon: <RefreshCw className="w-5 h-5" />, label: "تداول" },
            { id: "discover", icon: <Compass className="w-5 h-5" />, label: "اكتشف" },
            { id: "assets", icon: <Wallet className="w-5 h-5" />, label: "الأصول" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveBottom(item.id)}
              className={`flex flex-col items-center gap-0.5 transition-colors ${
                activeBottom === item.id ? "text-[#4f7ef8]" : "text-[#8a94a6]"
              }`}
            >
              {item.icon}
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
