import {
  BarChart3, Bitcoin, Blocks, BookOpen, CalendarDays, CandlestickChart, Coins, FlaskConical, Gem, Globe2, Layers, LineChart, Newspaper,
  MessageSquareText, PlugZap, ShieldCheck, Wallet,
} from "lucide-react";

export const MARKET_LINKS = [
  { href: "/markets", label: "Markets overview", desc: "Indian and world indices, sessions and movers", icon: BarChart3 },
  { href: "/stocks", label: "Stocks", desc: "Every NIFTY 50 stock, rising and falling", icon: LineChart },
  { href: "/derivatives", label: "Derivatives", desc: "Underlyings, India VIX, F&O basics", icon: Layers },
  { href: "/commodities", label: "Commodities", desc: "Gold, silver, crude, gas, copper futures", icon: Gem },
  { href: "/global-markets", label: "Global markets", desc: "US, Europe, Asia-Pacific indices", icon: Globe2 },
  { href: "/crypto", label: "Crypto", desc: "Live BTC, ETH, SOL, XRP", icon: Bitcoin },
  { href: "/forex", label: "Forex", desc: "USD/INR and major pairs", icon: Coins },
  { href: "/calendar", label: "Economic calendar", desc: "Rate decisions and data releases this week", icon: CalendarDays },
  { href: "/data-sources", label: "Data sources & status", desc: "Where each number comes from, and its health", icon: ShieldCheck },
];

export const PLATFORM_LINKS = [
  { href: "/platform/strategy-builder", label: "Strategy builder", desc: "Write rules as blocks, in English or JSON", icon: Blocks },
  { href: "/platform/ai-strategy", label: "WaveAI drafts", desc: "Describe an idea; approve the rules it drafts", icon: MessageSquareText },
  { href: "/platform/backtesting", label: "Backtesting", desc: "Real historical bars, Indian charges included", icon: FlaskConical },
  { href: "/platform/paper-trading", label: "Paper trading", desc: "Practise with virtual money at market prices", icon: Wallet },
  { href: "/platform/brokers", label: "Broker link", desc: "See your Angel One account, read-only", icon: PlugZap },
  { href: "/platform/risk-management", label: "Risk controls", desc: "Exits, sizing, two-factor sign-in, audit log", icon: ShieldCheck },
];

export const PRIMARY_NAV: { href: string; label: string; menu?: "markets" | "platform"; wide?: boolean }[] = [
  { href: "/markets", label: "Markets", menu: "markets" },
  { href: "/platform", label: "Platform", menu: "platform" },
  { href: "/news", label: "News" },
  { href: "/learn", label: "Learn" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export const FOOTER: { title: string; links: [string, string][] }[] = [
  { title: "Company", links: [["About TradingWave", "/about"], ["Contact", "/contact"], ["Careers", "/careers"], ["Blog", "/blog"]] },
  { title: "Markets", links: [["Indian stocks", "/stocks"], ["Global markets", "/global-markets"], ["Forex", "/forex"], ["Crypto", "/crypto"], ["Commodities", "/commodities"]] },
  { title: "Platform", links: [["Backtest lab (free)", "/app/backtest"], ["Paper trading (free)", "/app/paper"], ["WaveAI (free)", "/app/waveai"], ["Strategy builder", "/platform/strategy-builder"], ["Broker link", "/platform/brokers"], ["Pricing", "/pricing"]] },
  { title: "Resources", links: [["Learn", "/learn"], ["News", "/news"], ["Economic calendar", "/calendar"], ["Data sources and status", "/data-sources"], ["API documentation", "/developers"], ["FAQ", "/faq"]] },
  { title: "Legal", links: [["Terms", "/legal/terms"], ["Privacy", "/legal/privacy"], ["Risk disclosure", "/legal/risk-disclosure"], ["Regulatory disclosures", "/legal/regulatory"], ["Cookies", "/legal/cookies"]] },
];

export const Icons = { BookOpen, Newspaper, CandlestickChart };
