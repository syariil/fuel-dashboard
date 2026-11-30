// AUTO-GENERATED — Analisis Fuel Site BPSP
// Source: fuel.xlsx stock-out + stock-in (verified 2026-11-30)
// Base week (prev): 2026-11-16 → 2026-11-22 (16–22 Nov)
// Curr week (new):  2026-11-23 → 2026-11-29 (23–29 Nov)
//
// DEFINISI METRIK (konsisten di seluruh file):
//   GROSS  = semua transaksi stock-out (termasuk MPS / KFM)
//   FLEET  = konsumsi unit operasional (exclude MPS, KFM, BPSP, ALKON WT — HUB masuk Support)

export const C = {
  "bg": "#FFFFFF",
  "card": "#FFFFFF",
  "mist": "#F3F7FB",
  "border": "#E2E8F0",
  "navy": "#0D2C44",
  "navyAlt": "#14415F",
  "ink": "#16202A",
  "inkAlt": "#4B5A6B",
  "muted": "#7C8B9B",
  "accent": "#0284C7",
  "accentBright": "#38BDF8",
  "accentSoft": "#E0F2FE",
  "red": "#DC2626",
  "redLight": "#FEE2E2",
  "amber": "#D97706",
  "amberLight": "#FEF3C7",
  "good": "#059669",
  "gold": "#EA580C",
  "violet": "#7C3AED",
  "violetLight": "#EDE9FE"
};

export const COMPANY = "PT Tempopress Mining Indonesia";
export const WEEK_NEW = "23–29 Nov";
export const WEEK_PREV = "16–22 Nov";
export const PERIOD_START = "2026-11-23";
export const PERIOD_END = "2026-11-29";
export const PERIOD_PREV_START = "2026-11-16";
export const PERIOD_PREV_END = "2026-11-22";
export const PERIOD_CURR_START = "2026-11-23";
export const PERIOD_CURR_END = "2026-11-29";

export const FR_THRESHOLD = {
  "DT_NORMAL_MIN": 18,
  "DT_NORMAL_MAX": 24,
  "DT_EFFICIENT": 18,
  "DT_BOROS": 24,
  "EXC_360_NORMAL_MIN": 28,
  "EXC_360_NORMAL_MAX": 32,
  "EXC_215_NORMAL_MIN": 18,
  "EXC_215_NORMAL_MAX": 22
};
export const OPERATIONAL_MODE = [
  {
    "isoDate": "2026-11-16",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-17",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-18",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-19",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-20",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-21",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-22",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-23",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-24",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-25",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-26",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-27",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-28",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-29",
    "mode": "FULL",
    "note": ""
  }
];
export const BPSP_LOAN = {
  "note": "BPSP loan cycle CLOSED (Sep). Tidak ada loan baru di periode ini.",
  "borrowDate": "2026-09-16",
  "borrowQty": 9000,
  "repayments": [
    {
      "date": "2026-09-20",
      "qty": 2000
    },
    {
      "date": "2026-09-21",
      "qty": 2000
    },
    {
      "date": "2026-09-23",
      "qty": 2000
    },
    {
      "date": "2026-09-24",
      "qty": 3000
    }
  ],
  "totalRepay": 9000,
  "repayInBaseWeek": 0,
  "repayInCurrWeek": 0,
  "netBalance": 0
};
export const EXCLUDE_FROM_FLEET = [
  "BPSP",
  "MPS",
  "PT. MPS",
  "PT. KFM",
  "ALKON WT"
];

export const KPI = {
  "totalWeekGross": 58926.48,
  "totalPrevWeekGross": 57519.74,
  "wowGross": 2.45,
  "totalWeekFleet": 58802.44,
  "totalPrevWeekFleet": 57519.74,
  "wowFleet": 2.23,
  "totalWeekNet": 58802.44,
  "totalPrevWeekNet": 57519.74,
  "wowNet": 2.23,
  "fleetRateGross": 8418.1,
  "fleetRatePrevGross": 8217.1,
  "fleetRateFleet": 8400.3,
  "fleetRatePrevFleet": 8217.1,
  "dtFrHm": 17.43,
  "dtFrKm": 1.126,
  "excFrHm": 19.22,
  "currentStock": 81036.3,
  "runwayDaysLow": 7.7,
  "runwayDaysHigh": 9.6,
  "fullOpsAvg": 8400.3,
  "activeDaysCurr": 7,
  "activeDaysPrev": 7,
  "activeUnitsCurr": 65,
  "activeUnitsPrev": 65,
  "recordsCurr": 306,
  "recordsPrev": 313,
  "estCostIdr": 0,
  "bpspNote": "BPSP loan CLOSED. Gross = as-recorded. Fleet = exclude interco (PT. MPS). HUB masuk Support."
};
export const EXECUTIVE = {
  "headline": "Gross ledger tercatat 58.926 L (+2,4% WoW vs 57.520 L base week) dan konsumsi fleet operasional 58.802 L (+2,2% WoW vs 57.520 L), rata-rata 8.400 L/hari (selisih gross–fleet 124 L inter-company PT. MPS; HUB 200 L masuk Support). Konsumsi Excavator meningkat +18,7% ke 15.238 L sementara Dump Truck stabil di 38.489 L (−0,6%), dengan fluktuasi harian ekstrem antara puncak 17.263 L (23 Nov) dan titik terendah 1.260 L (27 Nov). Efisiensi armada membaik di kedua lini: FR Dump Truck turun ke 17,43 L/HM (dari 18,24 L/HM) dan FR Excavator turun ke 19,22 L/HM (dari 20,09 L/HM). Pasokan 75.010 L dari PT. Central Oil Indonesia Nicon (24–26 Nov) mengangkat stok akhir ke 81.036 L (+16.084 L net change), mengamankan runway ~9,6 hari dengan risiko LOW.",
  "riskLevel": "LOW",
  "keyPoints": [
    "⛽ Stok naik ke 81.036 L (+16.084 L net change) berkat suplai 75.010 L Central Oil Nicon (24–26 Nov); runway ~9,6 hari",
    "📊 Konsumsi fleet stabil +2,2% WoW (58.802 L vs 57.520 L) meski fluktuatif ekstrem (puncak 23 Nov 17.263 L vs 27 Nov 1.260 L)",
    "✅ Efisiensi armada membaik: FR Dump Truck turun ke 17,43 L/HM (vs 18,24 base) & FR Excavator 19,22 L/HM (vs 20,09 base)",
    "⚠️ Catatan anomali: DT-058 short top-up 79,5 L/HM (23 Nov) & FR rendah pada HM_diff lebar (DT-025, DT-015, DT-044, DT-017)"
  ],
  "dtEfficiency": {
    "avg": 17.43,
    "best": {
      "unit": "DT-065",
      "frHm": 15.53
    },
    "worst": {
      "unit": "DT-063",
      "frHm": 20.99
    }
  },
  "costEstimate": {
    "idr": 0,
    "idrText": "—",
    "pricePerL": 0
  }
};
export const DAILY = [
  {
    "date": "16/11",
    "isoDate": "2026-11-16",
    "day": "Sen",
    "dayIdx": 0,
    "week": "prev",
    "prod": 7744.7,
    "mhr": 581.0,
    "supp": 179.6,
    "interco": 0.0,
    "total": 8505.2,
    "fleet": 8505.3,
    "records": 55,
    "units": 45,
    "mode": "FULL"
  },
  {
    "date": "17/11",
    "isoDate": "2026-11-17",
    "day": "Sel",
    "dayIdx": 1,
    "week": "prev",
    "prod": 6726.0,
    "mhr": 913.0,
    "supp": 404.3,
    "interco": 0.0,
    "total": 8043.3,
    "fleet": 8043.3,
    "records": 43,
    "units": 40,
    "mode": "FULL"
  },
  {
    "date": "18/11",
    "isoDate": "2026-11-18",
    "day": "Rab",
    "dayIdx": 2,
    "week": "prev",
    "prod": 3036.1,
    "mhr": 791.3,
    "supp": 266.2,
    "interco": 0.0,
    "total": 4093.6,
    "fleet": 4093.6,
    "records": 24,
    "units": 24,
    "mode": "FULL"
  },
  {
    "date": "19/11",
    "isoDate": "2026-11-19",
    "day": "Kam",
    "dayIdx": 3,
    "week": "prev",
    "prod": 5242.7,
    "mhr": 165.4,
    "supp": 137.5,
    "interco": 0.0,
    "total": 5545.6,
    "fleet": 5545.6,
    "records": 32,
    "units": 32,
    "mode": "FULL"
  },
  {
    "date": "20/11",
    "isoDate": "2026-11-20",
    "day": "Jum",
    "dayIdx": 4,
    "week": "prev",
    "prod": 5501.1,
    "mhr": 547.3,
    "supp": 62.0,
    "interco": 0.0,
    "total": 6110.5,
    "fleet": 6110.4,
    "records": 35,
    "units": 33,
    "mode": "FULL"
  },
  {
    "date": "21/11",
    "isoDate": "2026-11-21",
    "day": "Sab",
    "dayIdx": 5,
    "week": "prev",
    "prod": 8913.5,
    "mhr": 697.1,
    "supp": 324.8,
    "interco": 0.0,
    "total": 9935.4,
    "fleet": 9935.4,
    "records": 51,
    "units": 42,
    "mode": "FULL"
  },
  {
    "date": "22/11",
    "isoDate": "2026-11-22",
    "day": "Min",
    "dayIdx": 6,
    "week": "prev",
    "prod": 14409.8,
    "mhr": 604.7,
    "supp": 271.7,
    "interco": 0.0,
    "total": 15286.1,
    "fleet": 15286.2,
    "records": 73,
    "units": 52,
    "mode": "FULL"
  },
  {
    "date": "23/11",
    "isoDate": "2026-11-23",
    "day": "Sen",
    "dayIdx": 0,
    "week": "curr",
    "prod": 16332.4,
    "mhr": 808.9,
    "supp": 122.1,
    "interco": 0.0,
    "total": 17263.4,
    "fleet": 17263.4,
    "records": 87,
    "units": 54,
    "mode": "FULL"
  },
  {
    "date": "24/11",
    "isoDate": "2026-11-24",
    "day": "Sel",
    "dayIdx": 1,
    "week": "curr",
    "prod": 7726.8,
    "mhr": 155.0,
    "supp": 242.0,
    "interco": 0.0,
    "total": 8123.9,
    "fleet": 8123.8,
    "records": 44,
    "units": 41,
    "mode": "FULL"
  },
  {
    "date": "25/11",
    "isoDate": "2026-11-25",
    "day": "Rab",
    "dayIdx": 2,
    "week": "curr",
    "prod": 5699.5,
    "mhr": 578.5,
    "supp": 0.0,
    "interco": 69.6,
    "total": 6347.5,
    "fleet": 6278.0,
    "records": 29,
    "units": 29,
    "mode": "FULL"
  },
  {
    "date": "26/11",
    "isoDate": "2026-11-26",
    "day": "Kam",
    "dayIdx": 3,
    "week": "curr",
    "prod": 4743.3,
    "mhr": 557.8,
    "supp": 511.2,
    "interco": 54.5,
    "total": 5866.8,
    "fleet": 5812.3,
    "records": 33,
    "units": 31,
    "mode": "FULL"
  },
  {
    "date": "27/11",
    "isoDate": "2026-11-27",
    "day": "Jum",
    "dayIdx": 4,
    "week": "curr",
    "prod": 808.1,
    "mhr": 228.0,
    "supp": 223.4,
    "interco": 0.0,
    "total": 1259.5,
    "fleet": 1259.5,
    "records": 11,
    "units": 11,
    "mode": "FULL"
  },
  {
    "date": "28/11",
    "isoDate": "2026-11-28",
    "day": "Sab",
    "dayIdx": 5,
    "week": "curr",
    "prod": 6622.0,
    "mhr": 680.4,
    "supp": 121.7,
    "interco": 0.0,
    "total": 7424.1,
    "fleet": 7424.1,
    "records": 44,
    "units": 42,
    "mode": "FULL"
  },
  {
    "date": "29/11",
    "isoDate": "2026-11-29",
    "day": "Min",
    "dayIdx": 6,
    "week": "curr",
    "prod": 11794.8,
    "mhr": 524.7,
    "supp": 321.7,
    "interco": 0.0,
    "total": 12641.2,
    "fleet": 12641.2,
    "records": 58,
    "units": 51,
    "mode": "FULL"
  }
];
export const FORECAST = {
  "history": [
    {
      "date": "16/11",
      "isoDate": "2026-11-16",
      "day": "Sen",
      "week": "prev",
      "actual": 8505.2,
      "ma7": 8505.2
    },
    {
      "date": "17/11",
      "isoDate": "2026-11-17",
      "day": "Sel",
      "week": "prev",
      "actual": 8043.3,
      "ma7": 8274.2
    },
    {
      "date": "18/11",
      "isoDate": "2026-11-18",
      "day": "Rab",
      "week": "prev",
      "actual": 4093.6,
      "ma7": 6880.7
    },
    {
      "date": "19/11",
      "isoDate": "2026-11-19",
      "day": "Kam",
      "week": "prev",
      "actual": 5545.6,
      "ma7": 6546.9
    },
    {
      "date": "20/11",
      "isoDate": "2026-11-20",
      "day": "Jum",
      "week": "prev",
      "actual": 6110.5,
      "ma7": 6459.6
    },
    {
      "date": "21/11",
      "isoDate": "2026-11-21",
      "day": "Sab",
      "week": "prev",
      "actual": 9935.4,
      "ma7": 7038.9
    },
    {
      "date": "22/11",
      "isoDate": "2026-11-22",
      "day": "Min",
      "week": "prev",
      "actual": 15286.1,
      "ma7": 8217.1
    },
    {
      "date": "23/11",
      "isoDate": "2026-11-23",
      "day": "Sen",
      "week": "curr",
      "actual": 17263.4,
      "ma7": 9468.3
    },
    {
      "date": "24/11",
      "isoDate": "2026-11-24",
      "day": "Sel",
      "week": "curr",
      "actual": 8123.9,
      "ma7": 9479.8
    },
    {
      "date": "25/11",
      "isoDate": "2026-11-25",
      "day": "Rab",
      "week": "curr",
      "actual": 6347.5,
      "ma7": 9801.8
    },
    {
      "date": "26/11",
      "isoDate": "2026-11-26",
      "day": "Kam",
      "week": "curr",
      "actual": 5866.8,
      "ma7": 9847.7
    },
    {
      "date": "27/11",
      "isoDate": "2026-11-27",
      "day": "Jum",
      "week": "curr",
      "actual": 1259.5,
      "ma7": 9154.7
    },
    {
      "date": "28/11",
      "isoDate": "2026-11-28",
      "day": "Sab",
      "week": "curr",
      "actual": 7424.1,
      "ma7": 8795.9
    },
    {
      "date": "29/11",
      "isoDate": "2026-11-29",
      "day": "Min",
      "week": "curr",
      "actual": 12641.2,
      "ma7": 8418.1
    }
  ],
  "forecast": [
    {
      "date": "30/11",
      "isoDate": "2026-11-30",
      "projected": 8670.8
    },
    {
      "date": "1/12",
      "isoDate": "2026-12-01",
      "projected": 8717.8
    },
    {
      "date": "2/12",
      "isoDate": "2026-12-02",
      "projected": 8764.9
    },
    {
      "date": "3/12",
      "isoDate": "2026-12-03",
      "projected": 8812.0
    },
    {
      "date": "4/12",
      "isoDate": "2026-12-04",
      "projected": 8859.1
    },
    {
      "date": "5/12",
      "isoDate": "2026-12-05",
      "projected": 8906.2
    },
    {
      "date": "6/12",
      "isoDate": "2026-12-06",
      "projected": 8953.3
    }
  ]
};
export const WEEK_COMPARISON = {
  "prev": {
    "label": "16–22 Nov",
    "total": 57519.74,
    "fleet": 57519.74,
    "avgDaily": 8217.1,
    "avgFleetDaily": 8217.1,
    "records": 313,
    "units": 65,
    "activeDays": 7,
    "prod": 51573.9,
    "mhr": 4299.9,
    "supp": 1646.0,
    "interco": 0.0,
    "dtQty": 38739.6,
    "excQty": 12834.3,
    "dtFrHm": 18.24,
    "excFrHm": 20.09,
    "bpspRepay": 0
  },
  "curr": {
    "label": "23–29 Nov",
    "total": 58926.48,
    "fleet": 58802.44,
    "avgDaily": 8418.1,
    "avgFleetDaily": 8400.3,
    "records": 306,
    "units": 65,
    "activeDays": 7,
    "prod": 53726.9,
    "mhr": 3533.4,
    "supp": 1542.2,
    "interco": 124.0,
    "dtQty": 38489.1,
    "excQty": 15237.8,
    "dtFrHm": 17.43,
    "excFrHm": 19.22,
    "bpspRepay": 0
  },
  "deltas": {
    "total": 2.45,
    "fleet": 2.23,
    "avgDaily": 2.45,
    "records": -2.24,
    "units": 0.0,
    "prod": 4.17,
    "mhr": -17.83,
    "supp": -6.31,
    "dtQty": -0.65,
    "excQty": 18.73,
    "dtFrHm": -4.44,
    "excFrHm": -4.33
  }
};
export const DOW_COMPARISON = [
  {
    "day": "Sen",
    "dayIdx": 0,
    "prev": 8505.2,
    "curr": 17263.4,
    "delta": 103.0
  },
  {
    "day": "Sel",
    "dayIdx": 1,
    "prev": 8043.3,
    "curr": 8123.9,
    "delta": 1.0
  },
  {
    "day": "Rab",
    "dayIdx": 2,
    "prev": 4093.6,
    "curr": 6347.5,
    "delta": 55.1
  },
  {
    "day": "Kam",
    "dayIdx": 3,
    "prev": 5545.6,
    "curr": 5866.8,
    "delta": 5.8
  },
  {
    "day": "Jum",
    "dayIdx": 4,
    "prev": 6110.5,
    "curr": 1259.5,
    "delta": -79.4
  },
  {
    "day": "Sab",
    "dayIdx": 5,
    "prev": 9935.4,
    "curr": 7424.1,
    "delta": -25.3
  },
  {
    "day": "Min",
    "dayIdx": 6,
    "prev": 15286.1,
    "curr": 12641.2,
    "delta": -17.3
  }
];
export const DAILY_FLEET_TREND = [
  {
    "date": "16/11",
    "isoDate": "2026-11-16",
    "day": "Sen",
    "week": "prev",
    "dtQty": 6395.7,
    "excQty": 1349.0,
    "dtUnits": 29,
    "excUnits": 10,
    "dtFrHm": 17.08,
    "excFrHm": 18.87
  },
  {
    "date": "17/11",
    "isoDate": "2026-11-17",
    "day": "Sel",
    "week": "prev",
    "dtQty": 4114.0,
    "excQty": 2612.0,
    "dtUnits": 22,
    "excUnits": 10,
    "dtFrHm": 17.59,
    "excFrHm": 22.22
  },
  {
    "date": "18/11",
    "isoDate": "2026-11-18",
    "day": "Rab",
    "week": "prev",
    "dtQty": 2313.8,
    "excQty": 722.3,
    "dtUnits": 11,
    "excUnits": 5,
    "dtFrHm": 18.81,
    "excFrHm": 17.98
  },
  {
    "date": "19/11",
    "isoDate": "2026-11-19",
    "day": "Kam",
    "week": "prev",
    "dtQty": 4621.7,
    "excQty": 621.0,
    "dtUnits": 24,
    "excUnits": 4,
    "dtFrHm": 19.18,
    "excFrHm": 15.81
  },
  {
    "date": "20/11",
    "isoDate": "2026-11-20",
    "day": "Jum",
    "week": "prev",
    "dtQty": 3986.5,
    "excQty": 1514.6,
    "dtUnits": 20,
    "excUnits": 9,
    "dtFrHm": 18.09,
    "excFrHm": 21.13
  },
  {
    "date": "21/11",
    "isoDate": "2026-11-21",
    "day": "Sab",
    "week": "prev",
    "dtQty": 7128.5,
    "excQty": 1785.0,
    "dtUnits": 26,
    "excUnits": 9,
    "dtFrHm": 18.41,
    "excFrHm": 21.17
  },
  {
    "date": "22/11",
    "isoDate": "2026-11-22",
    "day": "Min",
    "week": "prev",
    "dtQty": 10179.3,
    "excQty": 4230.4,
    "dtUnits": 31,
    "excUnits": 13,
    "dtFrHm": 18.73,
    "excFrHm": 19.72
  },
  {
    "date": "23/11",
    "isoDate": "2026-11-23",
    "day": "Sen",
    "week": "curr",
    "dtQty": 12038.4,
    "excQty": 4294.0,
    "dtUnits": 31,
    "excUnits": 14,
    "dtFrHm": 19.32,
    "excFrHm": 20.5
  },
  {
    "date": "24/11",
    "isoDate": "2026-11-24",
    "day": "Sel",
    "week": "curr",
    "dtQty": 4743.8,
    "excQty": 2983.0,
    "dtUnits": 23,
    "excUnits": 13,
    "dtFrHm": 18.48,
    "excFrHm": 19.63
  },
  {
    "date": "25/11",
    "isoDate": "2026-11-25",
    "day": "Rab",
    "week": "curr",
    "dtQty": 3644.5,
    "excQty": 2055.0,
    "dtUnits": 16,
    "excUnits": 9,
    "dtFrHm": 19.13,
    "excFrHm": 17.94
  },
  {
    "date": "26/11",
    "isoDate": "2026-11-26",
    "day": "Kam",
    "week": "curr",
    "dtQty": 3899.4,
    "excQty": 843.9,
    "dtUnits": 17,
    "excUnits": 6,
    "dtFrHm": 17.49,
    "excFrHm": 15.87
  },
  {
    "date": "27/11",
    "isoDate": "2026-11-27",
    "day": "Jum",
    "week": "curr",
    "dtQty": 808.1,
    "excQty": 0.0,
    "dtUnits": 4,
    "excUnits": 0,
    "dtFrHm": 13.98,
    "excFrHm": 0.0
  },
  {
    "date": "28/11",
    "isoDate": "2026-11-28",
    "day": "Sab",
    "week": "curr",
    "dtQty": 4919.0,
    "excQty": 1703.0,
    "dtUnits": 27,
    "excUnits": 9,
    "dtFrHm": 12.95,
    "excFrHm": 19.72
  },
  {
    "date": "29/11",
    "isoDate": "2026-11-29",
    "day": "Min",
    "week": "curr",
    "dtQty": 8435.9,
    "excQty": 3358.9,
    "dtUnits": 30,
    "excUnits": 13,
    "dtFrHm": 17.66,
    "excFrHm": 18.92
  }
];

export const DT_DAILY_MATRIX = {
  "units": [
    "DT-076",
    "DT-028",
    "DT-069",
    "DT-063",
    "DT-029",
    "DT-027",
    "DT-071",
    "DT-019",
    "DT-058",
    "DT-030",
    "DT-078",
    "DT-073",
    "DT-072",
    "DT-070",
    "DT-075"
  ],
  "dates": [
    "23/11",
    "24/11",
    "25/11",
    "26/11",
    "27/11",
    "28/11",
    "29/11"
  ],
  "rows": [
    {
      "unit": "DT-076",
      "total": 1668.0,
      "values": [
        {
          "date": "23/11",
          "qty": 466.9
        },
        {
          "date": "24/11",
          "qty": 287.8
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 300.4
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 215.5
        },
        {
          "date": "29/11",
          "qty": 397.7
        }
      ]
    },
    {
      "unit": "DT-028",
      "total": 1583.0,
      "values": [
        {
          "date": "23/11",
          "qty": 458.8
        },
        {
          "date": "24/11",
          "qty": 267.0
        },
        {
          "date": "25/11",
          "qty": 266.5
        },
        {
          "date": "26/11",
          "qty": 144.2
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 166.0
        },
        {
          "date": "29/11",
          "qty": 281.0
        }
      ]
    },
    {
      "unit": "DT-069",
      "total": 1552.0,
      "values": [
        {
          "date": "23/11",
          "qty": 437.6
        },
        {
          "date": "24/11",
          "qty": 200.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 425.7
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 164.4
        },
        {
          "date": "29/11",
          "qty": 324.4
        }
      ]
    },
    {
      "unit": "DT-063",
      "total": 1516.0,
      "values": [
        {
          "date": "23/11",
          "qty": 485.8
        },
        {
          "date": "24/11",
          "qty": 80.1
        },
        {
          "date": "25/11",
          "qty": 273.9
        },
        {
          "date": "26/11",
          "qty": 160.4
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 149.0
        },
        {
          "date": "29/11",
          "qty": 366.6
        }
      ]
    },
    {
      "unit": "DT-029",
      "total": 1497.0,
      "values": [
        {
          "date": "23/11",
          "qty": 449.9
        },
        {
          "date": "24/11",
          "qty": 282.1
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 292.9
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 169.8
        },
        {
          "date": "29/11",
          "qty": 302.7
        }
      ]
    },
    {
      "unit": "DT-027",
      "total": 1425.0,
      "values": [
        {
          "date": "23/11",
          "qty": 425.7
        },
        {
          "date": "24/11",
          "qty": 184.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 288.7
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 260.1
        },
        {
          "date": "29/11",
          "qty": 266.8
        }
      ]
    },
    {
      "unit": "DT-071",
      "total": 1407.0,
      "values": [
        {
          "date": "23/11",
          "qty": 492.1
        },
        {
          "date": "24/11",
          "qty": 168.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 286.9
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 167.5
        },
        {
          "date": "29/11",
          "qty": 292.1
        }
      ]
    },
    {
      "unit": "DT-019",
      "total": 1404.0,
      "values": [
        {
          "date": "23/11",
          "qty": 521.7
        },
        {
          "date": "24/11",
          "qty": 238.0
        },
        {
          "date": "25/11",
          "qty": 159.4
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 139.7
        },
        {
          "date": "29/11",
          "qty": 345.4
        }
      ]
    },
    {
      "unit": "DT-058",
      "total": 1401.0,
      "values": [
        {
          "date": "23/11",
          "qty": 327.6
        },
        {
          "date": "24/11",
          "qty": 200.0
        },
        {
          "date": "25/11",
          "qty": 255.0
        },
        {
          "date": "26/11",
          "qty": 187.3
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 167.4
        },
        {
          "date": "29/11",
          "qty": 264.0
        }
      ]
    },
    {
      "unit": "DT-030",
      "total": 1395.0,
      "values": [
        {
          "date": "23/11",
          "qty": 463.1
        },
        {
          "date": "24/11",
          "qty": 210.0
        },
        {
          "date": "25/11",
          "qty": 204.4
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 220.0
        },
        {
          "date": "29/11",
          "qty": 297.3
        }
      ]
    },
    {
      "unit": "DT-078",
      "total": 1395.0,
      "values": [
        {
          "date": "23/11",
          "qty": 405.0
        },
        {
          "date": "24/11",
          "qty": 241.0
        },
        {
          "date": "25/11",
          "qty": 219.6
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 227.7
        },
        {
          "date": "29/11",
          "qty": 301.2
        }
      ]
    },
    {
      "unit": "DT-073",
      "total": 1393.0,
      "values": [
        {
          "date": "23/11",
          "qty": 376.0
        },
        {
          "date": "24/11",
          "qty": 199.3
        },
        {
          "date": "25/11",
          "qty": 250.1
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 147.9
        },
        {
          "date": "28/11",
          "qty": 105.3
        },
        {
          "date": "29/11",
          "qty": 314.1
        }
      ]
    },
    {
      "unit": "DT-072",
      "total": 1387.0,
      "values": [
        {
          "date": "23/11",
          "qty": 408.9
        },
        {
          "date": "24/11",
          "qty": 232.4
        },
        {
          "date": "25/11",
          "qty": 251.6
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 241.1
        },
        {
          "date": "29/11",
          "qty": 252.9
        }
      ]
    },
    {
      "unit": "DT-070",
      "total": 1380.0,
      "values": [
        {
          "date": "23/11",
          "qty": 394.3
        },
        {
          "date": "24/11",
          "qty": 149.0
        },
        {
          "date": "25/11",
          "qty": 199.6
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 254.8
        },
        {
          "date": "29/11",
          "qty": 382.5
        }
      ]
    },
    {
      "unit": "DT-075",
      "total": 1347.0,
      "values": [
        {
          "date": "23/11",
          "qty": 403.5
        },
        {
          "date": "24/11",
          "qty": 191.0
        },
        {
          "date": "25/11",
          "qty": 246.7
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 279.6
        },
        {
          "date": "29/11",
          "qty": 226.7
        }
      ]
    }
  ],
  "maxQty": 522.0,
  "daysBack": 7
};
export const EXC_DAILY_MATRIX = {
  "units": [
    "EXC-026",
    "EXC-014",
    "EXC-027",
    "EXC-028",
    "EXC-023",
    "EXC-024",
    "EXC-032",
    "EXC-031",
    "EXC-029",
    "EXC-030",
    "EXC-025",
    "EXC-012",
    "EXC-001",
    "EXC-022"
  ],
  "dates": [
    "23/11",
    "24/11",
    "25/11",
    "26/11",
    "27/11",
    "28/11",
    "29/11"
  ],
  "rows": [
    {
      "unit": "EXC-026",
      "total": 2500.0,
      "values": [
        {
          "date": "23/11",
          "qty": 673.0
        },
        {
          "date": "24/11",
          "qty": 448.0
        },
        {
          "date": "25/11",
          "qty": 458.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 386.0
        },
        {
          "date": "29/11",
          "qty": 535.0
        }
      ]
    },
    {
      "unit": "EXC-014",
      "total": 2335.0,
      "values": [
        {
          "date": "23/11",
          "qty": 691.0
        },
        {
          "date": "24/11",
          "qty": 353.0
        },
        {
          "date": "25/11",
          "qty": 419.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 370.0
        },
        {
          "date": "29/11",
          "qty": 502.0
        }
      ]
    },
    {
      "unit": "EXC-027",
      "total": 1455.0,
      "values": [
        {
          "date": "23/11",
          "qty": 411.0
        },
        {
          "date": "24/11",
          "qty": 351.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 280.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 174.0
        },
        {
          "date": "29/11",
          "qty": 239.0
        }
      ]
    },
    {
      "unit": "EXC-028",
      "total": 1288.0,
      "values": [
        {
          "date": "23/11",
          "qty": 334.0
        },
        {
          "date": "24/11",
          "qty": 244.0
        },
        {
          "date": "25/11",
          "qty": 216.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 246.0
        },
        {
          "date": "29/11",
          "qty": 248.0
        }
      ]
    },
    {
      "unit": "EXC-023",
      "total": 1190.0,
      "values": [
        {
          "date": "23/11",
          "qty": 267.0
        },
        {
          "date": "24/11",
          "qty": 246.0
        },
        {
          "date": "25/11",
          "qty": 246.0
        },
        {
          "date": "26/11",
          "qty": 105.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 77.0
        },
        {
          "date": "29/11",
          "qty": 249.0
        }
      ]
    },
    {
      "unit": "EXC-024",
      "total": 1150.0,
      "values": [
        {
          "date": "23/11",
          "qty": 366.0
        },
        {
          "date": "24/11",
          "qty": 109.0
        },
        {
          "date": "25/11",
          "qty": 206.0
        },
        {
          "date": "26/11",
          "qty": 124.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 105.0
        },
        {
          "date": "29/11",
          "qty": 240.0
        }
      ]
    },
    {
      "unit": "EXC-032",
      "total": 960.0,
      "values": [
        {
          "date": "23/11",
          "qty": 270.0
        },
        {
          "date": "24/11",
          "qty": 225.0
        },
        {
          "date": "25/11",
          "qty": 130.0
        },
        {
          "date": "26/11",
          "qty": 102.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 87.0
        },
        {
          "date": "29/11",
          "qty": 146.0
        }
      ]
    },
    {
      "unit": "EXC-031",
      "total": 901.0,
      "values": [
        {
          "date": "23/11",
          "qty": 214.0
        },
        {
          "date": "24/11",
          "qty": 136.0
        },
        {
          "date": "25/11",
          "qty": 167.0
        },
        {
          "date": "26/11",
          "qty": 136.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 0.0
        },
        {
          "date": "29/11",
          "qty": 248.0
        }
      ]
    },
    {
      "unit": "EXC-029",
      "total": 818.0,
      "values": [
        {
          "date": "23/11",
          "qty": 341.0
        },
        {
          "date": "24/11",
          "qty": 200.0
        },
        {
          "date": "25/11",
          "qty": 107.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 170.0
        },
        {
          "date": "29/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-030",
      "total": 800.0,
      "values": [
        {
          "date": "23/11",
          "qty": 195.0
        },
        {
          "date": "24/11",
          "qty": 161.0
        },
        {
          "date": "25/11",
          "qty": 106.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 88.0
        },
        {
          "date": "29/11",
          "qty": 250.0
        }
      ]
    },
    {
      "unit": "EXC-025",
      "total": 568.0,
      "values": [
        {
          "date": "23/11",
          "qty": 63.0
        },
        {
          "date": "24/11",
          "qty": 210.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 96.9
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 0.0
        },
        {
          "date": "29/11",
          "qty": 197.9
        }
      ]
    },
    {
      "unit": "EXC-012",
      "total": 477.0,
      "values": [
        {
          "date": "23/11",
          "qty": 180.0
        },
        {
          "date": "24/11",
          "qty": 150.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 0.0
        },
        {
          "date": "29/11",
          "qty": 147.0
        }
      ]
    },
    {
      "unit": "EXC-001",
      "total": 411.0,
      "values": [
        {
          "date": "23/11",
          "qty": 146.0
        },
        {
          "date": "24/11",
          "qty": 0.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 0.0
        },
        {
          "date": "29/11",
          "qty": 265.0
        }
      ]
    },
    {
      "unit": "EXC-022",
      "total": 385.0,
      "values": [
        {
          "date": "23/11",
          "qty": 143.0
        },
        {
          "date": "24/11",
          "qty": 150.0
        },
        {
          "date": "25/11",
          "qty": 0.0
        },
        {
          "date": "26/11",
          "qty": 0.0
        },
        {
          "date": "27/11",
          "qty": 0.0
        },
        {
          "date": "28/11",
          "qty": 0.0
        },
        {
          "date": "29/11",
          "qty": 92.0
        }
      ]
    }
  ],
  "maxQty": 691.0,
  "daysBack": 7
};
export const DT_SCORECARD = [
  {
    "unit": "DT-076",
    "frHm": 20.0,
    "frKm": 1.11,
    "fuel": 1668.0,
    "records": 8,
    "hmTotal": 83.4,
    "kmTotal": 1502.0,
    "firstRefuel": false,
    "percentile": 91.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-028",
    "frHm": 19.5,
    "frKm": 1.14,
    "fuel": 1583.0,
    "records": 7,
    "hmTotal": 81.2,
    "kmTotal": 1385.0,
    "firstRefuel": false,
    "percentile": 82.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-069",
    "frHm": 19.62,
    "frKm": 1.06,
    "fuel": 1552.0,
    "records": 7,
    "hmTotal": 79.1,
    "kmTotal": 1462.0,
    "firstRefuel": false,
    "percentile": 85.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-063",
    "frHm": 20.99,
    "frKm": 1.13,
    "fuel": 1516.0,
    "records": 8,
    "hmTotal": 72.2,
    "kmTotal": 1337.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-029",
    "frHm": 18.58,
    "frKm": 1.18,
    "fuel": 1497.0,
    "records": 7,
    "hmTotal": 80.6,
    "kmTotal": 1274.0,
    "firstRefuel": false,
    "percentile": 70.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-027",
    "frHm": 19.13,
    "frKm": 1.14,
    "fuel": 1425.0,
    "records": 6,
    "hmTotal": 74.5,
    "kmTotal": 1249.0,
    "firstRefuel": false,
    "percentile": 79.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-071",
    "frHm": 18.03,
    "frKm": 1.12,
    "fuel": 1407.0,
    "records": 7,
    "hmTotal": 78.0,
    "kmTotal": 1251.0,
    "firstRefuel": false,
    "percentile": 58.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-019",
    "frHm": 18.14,
    "frKm": 1.14,
    "fuel": 1404.0,
    "records": 7,
    "hmTotal": 77.4,
    "kmTotal": 1228.0,
    "firstRefuel": false,
    "percentile": 61.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-058",
    "frHm": 18.68,
    "frKm": 1.05,
    "fuel": 1401.0,
    "records": 7,
    "hmTotal": 75.0,
    "kmTotal": 1336.0,
    "firstRefuel": false,
    "percentile": 73.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-030",
    "frHm": 18.38,
    "frKm": 1.1,
    "fuel": 1395.0,
    "records": 6,
    "hmTotal": 75.9,
    "kmTotal": 1273.0,
    "firstRefuel": false,
    "percentile": 67.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-078",
    "frHm": 17.81,
    "frKm": 1.14,
    "fuel": 1395.0,
    "records": 7,
    "hmTotal": 78.3,
    "kmTotal": 1219.0,
    "firstRefuel": false,
    "percentile": 45.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-073",
    "frHm": 17.97,
    "frKm": 1.06,
    "fuel": 1393.0,
    "records": 8,
    "hmTotal": 77.5,
    "kmTotal": 1313.0,
    "firstRefuel": false,
    "percentile": 55.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-072",
    "frHm": 17.58,
    "frKm": 1.06,
    "fuel": 1387.0,
    "records": 7,
    "hmTotal": 78.9,
    "kmTotal": 1305.0,
    "firstRefuel": false,
    "percentile": 33.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-070",
    "frHm": 16.67,
    "frKm": 0.86,
    "fuel": 1380.0,
    "records": 7,
    "hmTotal": 82.8,
    "kmTotal": 1596.0,
    "firstRefuel": false,
    "percentile": 24.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-075",
    "frHm": 19.08,
    "frKm": 1.15,
    "fuel": 1347.0,
    "records": 7,
    "hmTotal": 70.6,
    "kmTotal": 1167.0,
    "firstRefuel": false,
    "percentile": 76.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-064",
    "frHm": 20.03,
    "frKm": 1.13,
    "fuel": 1346.0,
    "records": 7,
    "hmTotal": 67.2,
    "kmTotal": 1196.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-062",
    "frHm": 17.66,
    "frKm": 1.1,
    "fuel": 1318.0,
    "records": 6,
    "hmTotal": 74.6,
    "kmTotal": 1193.0,
    "firstRefuel": false,
    "percentile": 39.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-022",
    "frHm": 15.95,
    "frKm": 1.15,
    "fuel": 1313.0,
    "records": 7,
    "hmTotal": 82.3,
    "kmTotal": 1137.0,
    "firstRefuel": false,
    "percentile": 21.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-077",
    "frHm": 18.19,
    "frKm": 1.08,
    "fuel": 1306.0,
    "records": 6,
    "hmTotal": 71.8,
    "kmTotal": 1207.0,
    "firstRefuel": false,
    "percentile": 64.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-023",
    "frHm": 17.84,
    "frKm": 1.16,
    "fuel": 1288.0,
    "records": 6,
    "hmTotal": 72.2,
    "kmTotal": 1112.0,
    "firstRefuel": false,
    "percentile": 48.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-066",
    "frHm": 17.81,
    "frKm": 2.77,
    "fuel": 1218.0,
    "records": 5,
    "hmTotal": 68.4,
    "kmTotal": 440.0,
    "firstRefuel": false,
    "percentile": 45.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-060",
    "frHm": 16.7,
    "frKm": 1.17,
    "fuel": 1202.0,
    "records": 6,
    "hmTotal": 72.0,
    "kmTotal": 1029.0,
    "firstRefuel": false,
    "percentile": 27.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-026",
    "frHm": 17.19,
    "frKm": 1.09,
    "fuel": 1100.0,
    "records": 5,
    "hmTotal": 64.0,
    "kmTotal": 1010.0,
    "firstRefuel": false,
    "percentile": 30.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-065",
    "frHm": 15.53,
    "frKm": 0.94,
    "fuel": 1056.0,
    "records": 5,
    "hmTotal": 68.0,
    "kmTotal": 1123.0,
    "firstRefuel": false,
    "percentile": 15.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-068",
    "frHm": 15.78,
    "frKm": 1.19,
    "fuel": 974.0,
    "records": 5,
    "hmTotal": 61.7,
    "kmTotal": 820.0,
    "firstRefuel": false,
    "percentile": 18.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-061",
    "frHm": 17.9,
    "frKm": 1.33,
    "fuel": 832.0,
    "records": 4,
    "hmTotal": 46.5,
    "kmTotal": 628.0,
    "firstRefuel": false,
    "percentile": 52.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-025",
    "frHm": 12.88,
    "frKm": 0.83,
    "fuel": 805.0,
    "records": 4,
    "hmTotal": 62.5,
    "kmTotal": 972.0,
    "firstRefuel": false,
    "percentile": 12.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-074",
    "frHm": 17.64,
    "frKm": 1.18,
    "fuel": 790.0,
    "records": 5,
    "hmTotal": 44.8,
    "kmTotal": 672.0,
    "firstRefuel": false,
    "percentile": 36.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-067",
    "frHm": 19.68,
    "frKm": 1.18,
    "fuel": 738.0,
    "records": 4,
    "hmTotal": 37.5,
    "kmTotal": 625.0,
    "firstRefuel": false,
    "percentile": 88.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-017",
    "frHm": 9.4,
    "frKm": 1.52,
    "fuel": 547.0,
    "records": 2,
    "hmTotal": 58.2,
    "kmTotal": 361.0,
    "firstRefuel": false,
    "percentile": 9.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-024",
    "frHm": 20.52,
    "frKm": 1.06,
    "fuel": 345.0,
    "records": 2,
    "hmTotal": 16.8,
    "kmTotal": 326.0,
    "firstRefuel": false,
    "percentile": 97.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-044",
    "frHm": 8.17,
    "frKm": 1.46,
    "fuel": 296.0,
    "records": 1,
    "hmTotal": 36.3,
    "kmTotal": 203.0,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-015",
    "frHm": 6.86,
    "frKm": 1.17,
    "fuel": 264.0,
    "records": 1,
    "hmTotal": 38.5,
    "kmTotal": 226.0,
    "firstRefuel": false,
    "percentile": 3.0,
    "quartile": "Q1 (Efisien)"
  }
];
export const EXC_SCORECARD = [
  {
    "unit": "EXC-026",
    "model": "SY365H",
    "frHm": 32.37,
    "frKm": 0,
    "fuel": 2500.0,
    "records": 6,
    "hmTotal": 77.2,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-014",
    "model": "SY365H",
    "frHm": 29.63,
    "frKm": 0,
    "fuel": 2335.0,
    "records": 6,
    "hmTotal": 78.8,
    "firstRefuel": false,
    "percentile": 93.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-027",
    "model": "SY365H",
    "frHm": 20.11,
    "frKm": 0,
    "fuel": 1455.0,
    "records": 5,
    "hmTotal": 72.3,
    "firstRefuel": false,
    "percentile": 79.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-028",
    "model": "SY215C",
    "frHm": 15.4,
    "frKm": 0,
    "fuel": 1288.0,
    "records": 6,
    "hmTotal": 83.6,
    "firstRefuel": false,
    "percentile": 36.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-023",
    "model": "SY215C",
    "frHm": 16.68,
    "frKm": 0,
    "fuel": 1190.0,
    "records": 6,
    "hmTotal": 71.3,
    "firstRefuel": false,
    "percentile": 64.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-024",
    "model": "SY215C",
    "frHm": 14.99,
    "frKm": 0,
    "fuel": 1150.0,
    "records": 7,
    "hmTotal": 76.7,
    "firstRefuel": false,
    "percentile": 29.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-032",
    "model": "SY215C",
    "frHm": 15.98,
    "frKm": 0,
    "fuel": 960.0,
    "records": 6,
    "hmTotal": 60.1,
    "firstRefuel": false,
    "percentile": 57.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-031",
    "model": "SY215C",
    "frHm": 13.48,
    "frKm": 0,
    "fuel": 901.0,
    "records": 6,
    "hmTotal": 66.8,
    "firstRefuel": false,
    "percentile": 7.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-029",
    "model": "SY365H",
    "frHm": 22.96,
    "frKm": 0,
    "fuel": 818.0,
    "records": 4,
    "hmTotal": 35.6,
    "firstRefuel": false,
    "percentile": 86.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-030",
    "model": "SY215C",
    "frHm": 15.96,
    "frKm": 0,
    "fuel": 800.0,
    "records": 5,
    "hmTotal": 50.1,
    "firstRefuel": false,
    "percentile": 50.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-025",
    "model": "SY215C",
    "frHm": 14.72,
    "frKm": 0,
    "fuel": 568.0,
    "records": 5,
    "hmTotal": 38.6,
    "firstRefuel": false,
    "percentile": 21.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-012",
    "model": "SY215C",
    "frHm": 15.65,
    "frKm": 0,
    "fuel": 477.0,
    "records": 3,
    "hmTotal": 30.5,
    "firstRefuel": false,
    "percentile": 43.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-001",
    "model": "XE215C",
    "frHm": 13.89,
    "frKm": 0,
    "fuel": 411.0,
    "records": 2,
    "hmTotal": 29.6,
    "firstRefuel": false,
    "percentile": 14.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-022",
    "model": "SY215C",
    "frHm": 17.83,
    "frKm": 0,
    "fuel": 385.0,
    "records": 3,
    "hmTotal": 21.6,
    "firstRefuel": false,
    "percentile": 71.0,
    "quartile": "Q3"
  }
];

export const CATEGORY_BREAKDOWN = [
  {
    "cat": "Production",
    "qty": 53726.9,
    "records": 257,
    "units": 47,
    "frHm": 17.9,
    "avgPerRec": 209.1,
    "subBreakdown": [
      {
        "jenis": "DUMP TRUCK",
        "qty": 38489.1,
        "units": 33
      },
      {
        "jenis": "EXCAVATOR",
        "qty": 15237.8,
        "units": 14
      }
    ]
  },
  {
    "cat": "MHR",
    "qty": 3533.4,
    "records": 21,
    "units": 7,
    "frHm": 12.1,
    "avgPerRec": 168.3,
    "subBreakdown": [
      {
        "jenis": "MOTOR GRADER",
        "qty": 2005.8,
        "units": 2
      },
      {
        "jenis": "WATER TRUCK",
        "qty": 551.7,
        "units": 2
      },
      {
        "jenis": "COMPACTOR",
        "qty": 505.2,
        "units": 2
      },
      {
        "jenis": "WHEEL LOADER",
        "qty": 470.7,
        "units": 1
      }
    ]
  },
  {
    "cat": "Support",
    "qty": 1542.2,
    "records": 26,
    "units": 11,
    "frHm": 3.4,
    "avgPerRec": 59.3,
    "subBreakdown": [
      {
        "jenis": "TOYOTA HILUX",
        "qty": 762.2,
        "units": 4
      },
      {
        "jenis": "FUEL TRUCK",
        "qty": 311.4,
        "units": 1
      },
      {
        "jenis": "HUB",
        "qty": 199.5,
        "units": 1
      },
      {
        "jenis": "TOWER LAMP",
        "qty": 125.0,
        "units": 3
      },
      {
        "jenis": "GENSET",
        "qty": 100.0,
        "units": 1
      },
      {
        "jenis": "MANHOUL",
        "qty": 44.0,
        "units": 1
      }
    ]
  }
];
export const LOCATION_BREAKDOWN = [
  {
    "location": "Fuel Station",
    "qty": 42977.5,
    "records": 227,
    "units": 50,
    "avgPerRec": 189.3,
    "catMix": {
      "Interco": 124.0,
      "MHR": 3067.4,
      "Production": 38468.9,
      "Support": 1317.2
    }
  },
  {
    "location": "ETO",
    "qty": 6786.0,
    "records": 22,
    "units": 6,
    "avgPerRec": 308.5,
    "catMix": {
      "MHR": 179.0,
      "Production": 6534.0,
      "Support": 73.0
    }
  },
  {
    "location": "Jetty",
    "qty": 4932.0,
    "records": 32,
    "units": 7,
    "avgPerRec": 154.1,
    "catMix": {
      "MHR": 148.0,
      "Production": 4763.0,
      "Support": 21.0
    }
  },
  {
    "location": "EFO",
    "qty": 3306.0,
    "records": 20,
    "units": 7,
    "avgPerRec": 165.3,
    "catMix": {
      "Production": 3275.0,
      "Support": 31.0
    }
  },
  {
    "location": "Mess TMI",
    "qty": 925.0,
    "records": 5,
    "units": 5,
    "avgPerRec": 185.0,
    "catMix": {
      "MHR": 139.0,
      "Production": 686.0,
      "Support": 100.0
    }
  }
];
export const SHIFT_ANALYSIS = [
  {
    "shift": "DS",
    "qty": 56512.1,
    "records": 293,
    "units": 66,
    "avgPerRec": 192.9
  },
  {
    "shift": "NS",
    "qty": 2414.4,
    "records": 13,
    "units": 11,
    "avgPerRec": 185.7
  }
];
export const OPERATORS = [
  {
    "operator": "Yakobus",
    "refuels": 4,
    "qty": 1579.0,
    "avgPerRec": 394.8,
    "units": 1
  },
  {
    "operator": "Yudin Sappogo",
    "refuels": 4,
    "qty": 1463.0,
    "avgPerRec": 365.8,
    "units": 1
  },
  {
    "operator": "Rifnaldi",
    "refuels": 6,
    "qty": 1317.8,
    "avgPerRec": 219.6,
    "units": 1
  },
  {
    "operator": "Fendi Saputra",
    "refuels": 7,
    "qty": 1306.0,
    "avgPerRec": 186.6,
    "units": 1
  },
  {
    "operator": "HENDRA PRASETYO LIHAWA",
    "refuels": 6,
    "qty": 1302.4,
    "avgPerRec": 217.1,
    "units": 1
  },
  {
    "operator": "AHMAD QAIZAR MUHAMMAD",
    "refuels": 6,
    "qty": 1194.6,
    "avgPerRec": 199.1,
    "units": 1
  },
  {
    "operator": "Rahman Hidayat",
    "refuels": 6,
    "qty": 1190.0,
    "avgPerRec": 198.3,
    "units": 1
  },
  {
    "operator": "Carles Molimoy",
    "refuels": 5,
    "qty": 1158.5,
    "avgPerRec": 231.7,
    "units": 1
  },
  {
    "operator": "I Kadek Widi Ardana",
    "refuels": 6,
    "qty": 1149.1,
    "avgPerRec": 191.5,
    "units": 1
  },
  {
    "operator": "Samsul Yanto",
    "refuels": 6,
    "qty": 1137.3,
    "avgPerRec": 189.5,
    "units": 1
  }
];
export const ANOMALIES = [
  {
    "id": "ANO-01",
    "type": "STOCK",
    "unit": "STOCK SITE BPSP",
    "date": "23–29 Nov",
    "issue": "Buffer stok pulih kuat: setelah sempat menyentuh 47.689 L pada 23 Nov akibat puncak konsumsi 17.263 L, pasokan 75.010 L dari PT. Central Oil Indonesia Nicon (24–26 Nov) menaikkan stok akhir ke 81.036 L (+16.084 L net change, runway ~9,6 hari).",
    "severity": "GOOD",
    "status": "CLOSED"
  },
  {
    "id": "ANO-02",
    "type": "VENDOR",
    "unit": "PT. CENTRAL OIL INDONESIA NICON",
    "date": "24–26 Nov",
    "issue": "Suplai 75.010 L dalam 3 rit (24 Nov: 17.985 L kurang 15 L; 25 Nov: 27.982 L kurang 18 L; 26 Nov: 29.043 L ganti kekurangan 24 & 25 Nov). Seluruh selisih volume telah diselesaikan.",
    "severity": "GOOD",
    "status": "CLOSED"
  },
  {
    "id": "ANO-03",
    "type": "OPERASI",
    "unit": "FLEET SITE BPSP",
    "date": "23 & 27 Nov",
    "issue": "Rentang konsumsi harian sangat ekstrem: puncak 17.263 L pada Senin 23 Nov (87 refuel, 54 unit) lalu anjlok ke 1.260 L pada Jumat 27 Nov (hanya 11 refuel, 11 unit) sebelum rebound ke 12.641 L pada Minggu 29 Nov.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-04",
    "type": "UNIT",
    "unit": "DT-058",
    "date": "23 Nov",
    "issue": "Outlier short-interval top-up: DT-058 mengisi 127,19 L dengan HM_diff hanya 1,6 jam (FR 79,49 L/HM) pada 23 Nov di Fuel Station.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-05",
    "type": "UNIT",
    "unit": "DT-025 / DT-015 / DT-044 / DT-017",
    "date": "23–29 Nov",
    "issue": "Anomali FR rendah DT (< 12 L/HM) dengan HM_diff lebar: DT-025 (5,35 L/HM, 27,0 jam, 28 Nov), DT-015 (6,86 L/HM, 38,5 jam, 29 Nov), DT-044 (8,17 L/HM, 36,3 jam, 26 Nov), DT-017 (9,29 & 9,56 L/HM). Indikasi missed-refuel atau partial top-up.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-06",
    "type": "INTERCO",
    "unit": "PT. MPS",
    "date": "25–26 Nov",
    "issue": "2 transaksi inter-company PT. MPS total 124,04 L (25 Nov: 69,59 L LV 001; 26 Nov: 54,45 L LV 002) di Fuel Station (sudah di-exclude dari metrik fleet). Unit HUB mencatat 199,51 L (29 Nov) masuk kategori Support.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-07",
    "type": "DATA",
    "unit": "TOYOTA HILUX (LV) & SUPPORT",
    "date": "23–29 Nov",
    "issue": "18 transaksi HM_diff <= 0 terutama kendaraan LV/Support yang menggunakan odometer (KM). Tidak ada anomali integritas data.",
    "severity": "INFO",
    "status": "CLOSED"
  }
];
export const DATA_QUALITY = {
  "totalRecords": 306,
  "missingHM": 0,
  "missingKM": 0,
  "zeroOrNegHM": 18,
  "hmOver50": 2,
  "zeroOrNegKM": 96,
  "missingOperator": 0,
  "missingLocation": 0,
  "bulkRows": 0,
  "remarkFilled": 306,
  "completePct": 99.8
};
export const STOCK_SUMMARY = {
  "startStock": 64952.78,
  "endStock": 81036.3,
  "minStock": 47689.36,
  "minStockDate": "23/11",
  "totalInRecorded": 75010.0,
  "totalInCurrWeekRecorded": 75010.0,
  "totalOutGross": 58926.48,
  "bpspLoanIn": 0,
  "bpspRepayOutPrev": 0,
  "bpspRepayOutCurr": 0,
  "totalInVendorOnly": 75010.0,
  "totalInCurrWeekVendorOnly": 75010.0,
  "totalOutFleetNet": 58802.44,
  "netChange": 16083.52,
  "netChangeFleet": 16207.56,
  "stockInEvents": [
    {
      "date": "24/11",
      "qty": 17985.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "KURANG 15 LITER"
    },
    {
      "date": "25/11",
      "qty": 27982.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "KURANG 18 LITER"
    },
    {
      "date": "26/11",
      "qty": 29043.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE, KEKURANGAN SUDAH DIGANTI DARI TANGGAL 25 dan 24 nov"
    }
  ],
  "bpspEvents": []
};
export const STOCK_DATA = [
  {
    "date": "16/11",
    "lastStock": 113967.28
  },
  {
    "date": "17/11",
    "lastStock": 105923.97
  },
  {
    "date": "18/11",
    "lastStock": 101830.4
  },
  {
    "date": "19/11",
    "lastStock": 96284.76
  },
  {
    "date": "20/11",
    "lastStock": 90174.29
  },
  {
    "date": "21/11",
    "lastStock": 80238.92
  },
  {
    "date": "22/11",
    "lastStock": 64952.78
  },
  {
    "date": "23/11",
    "lastStock": 47689.36
  },
  {
    "date": "24/11",
    "lastStock": 57550.51
  },
  {
    "date": "25/11",
    "lastStock": 79184.97
  },
  {
    "date": "26/11",
    "lastStock": 102361.18
  },
  {
    "date": "27/11",
    "lastStock": 101101.66
  },
  {
    "date": "28/11",
    "lastStock": 93677.55
  },
  {
    "date": "29/11",
    "lastStock": 81036.3
  }
];
export const VENDORS = [
  {
    "vendor": "PT. CENTRAL OIL INDONESIA NICON",
    "deliveries": 3,
    "totalQty": 75010.0,
    "avgQty": 25003.3,
    "remarks": [
      "KURANG 15 LITER",
      "KURANG 18 LITER",
      "DONE, KEKURANGAN SUDAH DIGANTI DARI TANGGAL 25 dan 24 nov"
    ]
  }
];
export const INTER_COMPANY = {
  "note": "Entry PT. MPS (124,04 L) pada 25 & 26 Nov dicatat sebagai inter-company transfer dan di-exclude dari metrik fleet. Transaksi HUB (199,51 L pada 29 Nov) masuk kategori Support operasional.",
  "events": [
    {
      "date": "2026-11-25",
      "unit": "PT. MPS",
      "qty": 69.59,
      "direction": "OUT",
      "type": "SITE_TRANSFER",
      "note": "Refuel MPS"
    },
    {
      "date": "2026-11-26",
      "unit": "PT. MPS",
      "qty": 54.45,
      "direction": "OUT",
      "type": "SITE_TRANSFER",
      "note": "Refuel MPS"
    }
  ]
};
export const LOCATION_COLORS = [
  C.accent,
  C.gold,
  C.good,
  C.amber,
  C.muted,
  C.violet,
];
