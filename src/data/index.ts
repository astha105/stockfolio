export type Holding = {
  ticker: string;
  name: string;
  sector: string;
  shares: number;
  invested: number;
  current: number;
  ltp: string;
  changePct: number;
  color: string;
  logoBg: string;
  sparkPoints: [number, number][];
  marketCap: string;
  high52w: string;
  low52w: string;
  pe: string;
  avgVol: string;
  bookVal: string;
};

export type WatchItem = {
  ticker: string;
  name: string;
  sector: string;
  ltp: number;
  changePct: number;
  color: string;
  logoBg: string;
  sparkPoints: [number, number][];
};

export type Mover = {
  ticker: string;
  pct: number;
};

export type IndexData = {
  name: string;
  value: string;
  changePct: number;
};

// ── Holdings ──────────────────────────────────────────────────────────────────

export const HOLDINGS: Holding[] = [
  {
    ticker: 'SW',
    name: 'SWSOLAR',
    sector: 'Solar EPC',
    shares: 150,
    invested: 783000,
    current: 824200,
    ltp: '₹5,494',
    changePct: 5.2,
    color: '#3dd68c',
    logoBg: '#1c2e1a',
    sparkPoints: [[0,20],[9,16],[18,12],[27,14],[36,8],[44,5],[52,3]],
    marketCap: '₹14,840 Cr',
    high52w: '₹6,210',
    low52w: '₹2,980',
    pe: '28.4x',
    avgVol: '4.2L',
    bookVal: '₹182',
  },
  {
    ticker: 'PAY',
    name: 'PAYTM',
    sector: 'Fintech',
    shares: 1200,
    invested: 478000,
    current: 498000,
    ltp: '₹415',
    changePct: 4.1,
    color: '#4aacf0',
    logoBg: '#0d1e2e',
    sparkPoints: [[0,22],[9,18],[18,14],[27,10],[36,8],[44,6],[52,3]],
    marketCap: '₹26,200 Cr',
    high52w: '₹760',
    low52w: '₹310',
    pe: '—',
    avgVol: '32L',
    bookVal: '₹240',
  },
  {
    ticker: 'UNI',
    name: 'UNICOMMERCE',
    sector: 'SaaS / E-comm',
    shares: 600,
    invested: 601000,
    current: 618000,
    ltp: '₹1,030',
    changePct: 2.8,
    color: '#b98ee0',
    logoBg: '#1e1428',
    sparkPoints: [[0,14],[9,12],[18,8],[27,12],[36,10],[44,8],[52,7]],
    marketCap: '₹4,980 Cr',
    high52w: '₹1,210',
    low52w: '₹580',
    pe: '82.4x',
    avgVol: '1.8L',
    bookVal: '₹48',
  },
  {
    ticker: 'SMI',
    name: 'SML ISUZU',
    sector: 'Commercial Vehicles',
    shares: 85,
    invested: 552000,
    current: 544550,
    ltp: '₹6,406',
    changePct: -1.4,
    color: '#f7677a',
    logoBg: '#28200e',
    sparkPoints: [[0,6],[9,8],[18,14],[27,12],[36,16],[44,18],[52,16]],
    marketCap: '₹1,540 Cr',
    high52w: '₹8,480',
    low52w: '₹4,200',
    pe: '14.2x',
    avgVol: '0.6L',
    bookVal: '₹1,840',
  },
  {
    ticker: 'GNS',
    name: 'GANESHA ECO',
    sector: 'rPET / Recycling',
    shares: 400,
    invested: 397000,
    current: 412000,
    ltp: '₹1,030',
    changePct: 3.7,
    color: '#74c96b',
    logoBg: '#112210',
    sparkPoints: [[0,18],[9,14],[18,12],[27,14],[36,9],[44,7],[52,8]],
    marketCap: '₹3,900 Cr',
    high52w: '₹1,180',
    low52w: '₹640',
    pe: '32.1x',
    avgVol: '0.9L',
    bookVal: '₹210',
  },
];

// ── Watchlist ─────────────────────────────────────────────────────────────────

export const WATCHLIST: WatchItem[] = [
  {
    ticker: 'JUP',  name: 'JUPITER HOSP',  sector: 'Healthcare · NSE',
    ltp: 1482, changePct: 2.4, color: '#4aacf0', logoBg: '#0d1e2e',
    sparkPoints: [[0,16],[9,14],[18,10],[27,12],[36,8],[44,6],[52,4]],
  },
  {
    ticker: 'CEN',  name: 'CEINSYS',        sector: 'Tech · NSE SME',
    ltp: 584,  changePct: 1.9, color: '#e89c40', logoBg: '#251a10',
    sparkPoints: [[0,12],[9,10],[18,14],[27,10],[36,8],[44,9],[52,6]],
  },
  {
    ticker: 'VIK',  name: 'VIKRAM SOLAR',   sector: 'Renewable · Unlisted',
    ltp: 340,  changePct: -0.8, color: '#74c96b', logoBg: '#122212',
    sparkPoints: [[0,8],[9,10],[18,8],[27,12],[36,14],[44,12],[52,14]],
  },
  {
    ticker: 'ESB',  name: 'ESAB INDIA',     sector: 'Capital Goods · NSE',
    ltp: 6248, changePct: 3.8, color: '#b98ee0', logoBg: '#1e1428',
    sparkPoints: [[0,18],[9,14],[18,10],[27,8],[36,6],[44,4],[52,4]],
  },
  {
    ticker: 'NPL',  name: 'NEPHROPLUS',     sector: 'Healthcare · Unlisted',
    ltp: 128,  changePct: 1.2, color: '#4aacf0', logoBg: '#0d1e2e',
    sparkPoints: [[0,14],[9,16],[18,12],[27,10],[36,12],[44,8],[52,6]],
  },
  {
    ticker: 'ADR',  name: 'ADOR WELDING',   sector: 'Industrials · NSE',
    ltp: 2140, changePct: 0.6, color: '#d4a843', logoBg: '#2a2010',
    sparkPoints: [[0,16],[9,14],[18,16],[27,12],[36,10],[44,12],[52,10]],
  },
  {
    ticker: 'MED',  name: 'MEDANTA',        sector: 'Healthcare · NSE',
    ltp: 1124, changePct: 3.2, color: '#3dd68c', logoBg: '#1c2e1a',
    sparkPoints: [[0,18],[9,14],[18,12],[27,10],[36,8],[44,6],[52,4]],
  },
];

// ── Market Indices ─────────────────────────────────────────────────────────────

export const INDICES: IndexData[] = [
  { name: 'NIFTY 50',  value: '24,832', changePct: 0.84  },
  { name: 'SENSEX',    value: '81,245', changePct: 0.72  },
  { name: 'NIFTY SC',  value: '14,102', changePct: -0.31 },
  { name: 'NIFTY BANK',value: '52,480', changePct: 1.10  },
];

export const GAINERS: Mover[] = [
  { ticker: 'WAAREE',   pct: 7.4 },
  { ticker: 'SWSOLAR',  pct: 5.2 },
  { ticker: 'PAYTM',    pct: 4.1 },
  { ticker: 'ESAB',     pct: 3.8 },
  { ticker: 'MEDANTA',  pct: 3.2 },
];

export const LOSERS: Mover[] = [
  { ticker: 'SML',      pct: -3.8 },
  { ticker: 'SPICEJET', pct: -2.9 },
  { ticker: 'YATRA',    pct: -2.1 },
  { ticker: 'ORIANA',   pct: -1.8 },
];

export const MOST_ACTIVE: Mover[] = [
  { ticker: 'RELIANCE', pct: 82 },
  { ticker: 'HDFC',     pct: 64 },
  { ticker: 'INFY',     pct: 50 },
];

// ── Allocation ─────────────────────────────────────────────────────────────────

export const ALLOCATION = [
  { label: 'Renewable', pct: 32, color: '#d4a843' },
  { label: 'Fintech',   pct: 19, color: '#4aacf0' },
  { label: 'Healthcare',pct: 14, color: '#3dd68c' },
  { label: 'Tech',      pct: 14, color: '#b98ee0' },
  { label: 'Others',    pct: 21, color: '#6274a0' },
];
