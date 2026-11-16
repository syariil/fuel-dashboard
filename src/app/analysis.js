// AUTO-GENERATED — Analisis Fuel Site BPSP
// Source: fuel.xlsx stock-out + stock-in (verified 2026-11-16)
// Base week (prev): 2026-11-02 → 2026-11-08 (2–8 Nov)
// Curr week (new):  2026-11-09 → 2026-11-15 (9–15 Nov)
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
export const WEEK_NEW = "9–15 Nov";
export const WEEK_PREV = "2–8 Nov";
export const PERIOD_START = "2026-11-09";
export const PERIOD_END = "2026-11-15";
export const PERIOD_PREV_START = "2026-11-02";
export const PERIOD_PREV_END = "2026-11-08";
export const PERIOD_CURR_START = "2026-11-09";
export const PERIOD_CURR_END = "2026-11-15";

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
    "isoDate": "2026-11-02",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-03",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-04",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-05",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-06",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-07",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-08",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-09",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-10",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-11",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-12",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-13",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-14",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-15",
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
  "totalWeekGross": 47987.67,
  "totalPrevWeekGross": 67764.66,
  "wowGross": -29.18,
  "totalWeekFleet": 47925.54,
  "totalPrevWeekFleet": 67664.23,
  "wowFleet": -29.17,
  "totalWeekNet": 47925.54,
  "totalPrevWeekNet": 67664.23,
  "wowNet": -29.17,
  "fleetRateGross": 6855.4,
  "fleetRatePrevGross": 9680.7,
  "fleetRateFleet": 6846.5,
  "fleetRatePrevFleet": 9666.3,
  "dtFrHm": 16.74,
  "dtFrKm": 1.168,
  "excFrHm": 18.17,
  "currentStock": 122472.52,
  "runwayDaysLow": 14.3,
  "runwayDaysHigh": 17.9,
  "fullOpsAvg": 6846.5,
  "activeDaysCurr": 7,
  "activeDaysPrev": 7,
  "activeUnitsCurr": 65,
  "activeUnitsPrev": 68,
  "recordsCurr": 268,
  "recordsPrev": 369,
  "estCostIdr": 0,
  "bpspNote": "BPSP loan CLOSED. Gross = as-recorded. Fleet = exclude interco (PT. MPS). HUB masuk Support."
};
export const EXECUTIVE = {
  "headline": "Gross ledger tercatat 47.988 L (−29,2% WoW vs 67.765 L base week) dan konsumsi fleet operasional 47.926 L (−29,2% WoW vs 67.664 L), rata-rata 6.847 L/hari pada 7 hari FULL-ops (selisih gross–fleet hanya 62 L inter-company PT. MPS; tanpa transaksi HUB). Penurunan volume terjadi pada Dump Truck 30.295 L (−28,8%) dan Excavator 12.369 L (−38,4%), terutama akibat rendahnya aktivitas awal minggu pada 9–10 Nov (4.333 L & 3.328 L) sebelum kembali normal di pertengahan minggu. Efisiensi armada kembali membaik: Fuel Ratio Dump Truck turun ke 16,74 L/HM (dari 18,02 L/HM) dan Excavator turun ke 18,17 L/HM (dari 20,58 L/HM). Buffer stok melonjak ke 122.473 L (+78.012 L net change) berkat pasokan ganda 126.000 L dari PT. Rebetsya Alta Mandiri (75.000 L) dan PT. Central Oil Indonesia Nicon (51.000 L), mengamankan runway >17 hari.",
  "riskLevel": "LOW",
  "keyPoints": [
    "⛽ Stok melonjak ke 122.473 L (+78.012 L net change) berkat suplai ganda 126.000 L (Rebetsya Alta Mandiri & Central Oil Nicon); runway >17 hari",
    "📉 Konsumsi fleet turun −29,2% WoW (47.926 L vs 67.664 L) dipicu aktivitas rendah awal minggu (9–10 Nov: 4.333 & 3.328 L)",
    "✅ Efisiensi armada membaik signifikan: FR Dump Truck 16,74 L/HM (vs 18,02 base) dan FR Excavator 18,17 L/HM (vs 20,58)",
    "🛠️ Catatan unit: MHL-001 first refuel (27,5 L, 15 Nov), EXC-001 HM ERROR (11 Nov), dan 65 unit aktif beroperasi"
  ],
  "dtEfficiency": {
    "avg": 16.74,
    "best": {
      "unit": "DT-065",
      "frHm": 15.36
    },
    "worst": {
      "unit": "DT-030",
      "frHm": 20.16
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
    "date": "2/11",
    "isoDate": "2026-11-02",
    "day": "Sen",
    "dayIdx": 0,
    "week": "prev",
    "prod": 9536.3,
    "mhr": 630.4,
    "supp": 215.2,
    "interco": 0.0,
    "total": 10382.0,
    "fleet": 10381.9,
    "records": 61,
    "units": 48,
    "mode": "FULL"
  },
  {
    "date": "3/11",
    "isoDate": "2026-11-03",
    "day": "Sel",
    "dayIdx": 1,
    "week": "prev",
    "prod": 10038.2,
    "mhr": 468.6,
    "supp": 179.8,
    "interco": 0.0,
    "total": 10686.5,
    "fleet": 10686.6,
    "records": 58,
    "units": 45,
    "mode": "FULL"
  },
  {
    "date": "4/11",
    "isoDate": "2026-11-04",
    "day": "Rab",
    "dayIdx": 2,
    "week": "prev",
    "prod": 10533.3,
    "mhr": 458.5,
    "supp": 364.6,
    "interco": 40.0,
    "total": 11396.4,
    "fleet": 11356.4,
    "records": 66,
    "units": 53,
    "mode": "FULL"
  },
  {
    "date": "5/11",
    "isoDate": "2026-11-05",
    "day": "Kam",
    "dayIdx": 3,
    "week": "prev",
    "prod": 8934.3,
    "mhr": 888.6,
    "supp": 149.2,
    "interco": 0.0,
    "total": 9972.1,
    "fleet": 9972.1,
    "records": 54,
    "units": 46,
    "mode": "FULL"
  },
  {
    "date": "6/11",
    "isoDate": "2026-11-06",
    "day": "Jum",
    "dayIdx": 4,
    "week": "prev",
    "prod": 7999.7,
    "mhr": 162.5,
    "supp": 70.0,
    "interco": 0.0,
    "total": 8232.3,
    "fleet": 8232.2,
    "records": 37,
    "units": 35,
    "mode": "FULL"
  },
  {
    "date": "7/11",
    "isoDate": "2026-11-07",
    "day": "Sab",
    "dayIdx": 5,
    "week": "prev",
    "prod": 7165.1,
    "mhr": 680.5,
    "supp": 309.7,
    "interco": 0.0,
    "total": 8155.3,
    "fleet": 8155.3,
    "records": 46,
    "units": 44,
    "mode": "FULL"
  },
  {
    "date": "8/11",
    "isoDate": "2026-11-08",
    "day": "Min",
    "dayIdx": 6,
    "week": "prev",
    "prod": 8456.4,
    "mhr": 368.6,
    "supp": 54.5,
    "interco": 60.4,
    "total": 8940.0,
    "fleet": 8879.5,
    "records": 47,
    "units": 42,
    "mode": "FULL"
  },
  {
    "date": "9/11",
    "isoDate": "2026-11-09",
    "day": "Sen",
    "dayIdx": 0,
    "week": "curr",
    "prod": 3430.2,
    "mhr": 553.2,
    "supp": 349.6,
    "interco": 0.0,
    "total": 4333.0,
    "fleet": 4333.0,
    "records": 33,
    "units": 32,
    "mode": "FULL"
  },
  {
    "date": "10/11",
    "isoDate": "2026-11-10",
    "day": "Sel",
    "dayIdx": 1,
    "week": "curr",
    "prod": 2945.3,
    "mhr": 346.7,
    "supp": 35.8,
    "interco": 0.0,
    "total": 3327.8,
    "fleet": 3327.8,
    "records": 26,
    "units": 25,
    "mode": "FULL"
  },
  {
    "date": "11/11",
    "isoDate": "2026-11-11",
    "day": "Rab",
    "dayIdx": 2,
    "week": "curr",
    "prod": 7206.8,
    "mhr": 818.1,
    "supp": 110.8,
    "interco": 0.0,
    "total": 8135.7,
    "fleet": 8135.7,
    "records": 43,
    "units": 40,
    "mode": "FULL"
  },
  {
    "date": "12/11",
    "isoDate": "2026-11-12",
    "day": "Kam",
    "dayIdx": 3,
    "week": "curr",
    "prod": 8583.9,
    "mhr": 607.5,
    "supp": 134.0,
    "interco": 0.0,
    "total": 9325.4,
    "fleet": 9325.4,
    "records": 43,
    "units": 42,
    "mode": "FULL"
  },
  {
    "date": "13/11",
    "isoDate": "2026-11-13",
    "day": "Jum",
    "dayIdx": 4,
    "week": "curr",
    "prod": 8565.7,
    "mhr": 602.2,
    "supp": 345.7,
    "interco": 0.0,
    "total": 9513.6,
    "fleet": 9513.6,
    "records": 46,
    "units": 44,
    "mode": "FULL"
  },
  {
    "date": "14/11",
    "isoDate": "2026-11-14",
    "day": "Sab",
    "dayIdx": 5,
    "week": "curr",
    "prod": 5337.2,
    "mhr": 631.6,
    "supp": 0.0,
    "interco": 62.1,
    "total": 6031.0,
    "fleet": 5968.8,
    "records": 42,
    "units": 34,
    "mode": "FULL"
  },
  {
    "date": "15/11",
    "isoDate": "2026-11-15",
    "day": "Min",
    "dayIdx": 6,
    "week": "curr",
    "prod": 6595.1,
    "mhr": 607.5,
    "supp": 118.5,
    "interco": 0.0,
    "total": 7321.1,
    "fleet": 7321.1,
    "records": 35,
    "units": 35,
    "mode": "FULL"
  }
];
export const FORECAST = {
  "history": [
    {
      "date": "2/11",
      "isoDate": "2026-11-02",
      "day": "Sen",
      "week": "prev",
      "actual": 10382.0,
      "ma7": 10382.0
    },
    {
      "date": "3/11",
      "isoDate": "2026-11-03",
      "day": "Sel",
      "week": "prev",
      "actual": 10686.5,
      "ma7": 10534.2
    },
    {
      "date": "4/11",
      "isoDate": "2026-11-04",
      "day": "Rab",
      "week": "prev",
      "actual": 11396.4,
      "ma7": 10821.6
    },
    {
      "date": "5/11",
      "isoDate": "2026-11-05",
      "day": "Kam",
      "week": "prev",
      "actual": 9972.1,
      "ma7": 10609.2
    },
    {
      "date": "6/11",
      "isoDate": "2026-11-06",
      "day": "Jum",
      "week": "prev",
      "actual": 8232.3,
      "ma7": 10133.9
    },
    {
      "date": "7/11",
      "isoDate": "2026-11-07",
      "day": "Sab",
      "week": "prev",
      "actual": 8155.3,
      "ma7": 9804.1
    },
    {
      "date": "8/11",
      "isoDate": "2026-11-08",
      "day": "Min",
      "week": "prev",
      "actual": 8940.0,
      "ma7": 9680.7
    },
    {
      "date": "9/11",
      "isoDate": "2026-11-09",
      "day": "Sen",
      "week": "curr",
      "actual": 4333.0,
      "ma7": 8816.5
    },
    {
      "date": "10/11",
      "isoDate": "2026-11-10",
      "day": "Sel",
      "week": "curr",
      "actual": 3327.8,
      "ma7": 7765.3
    },
    {
      "date": "11/11",
      "isoDate": "2026-11-11",
      "day": "Rab",
      "week": "curr",
      "actual": 8135.7,
      "ma7": 7299.5
    },
    {
      "date": "12/11",
      "isoDate": "2026-11-12",
      "day": "Kam",
      "week": "curr",
      "actual": 9325.4,
      "ma7": 7207.1
    },
    {
      "date": "13/11",
      "isoDate": "2026-11-13",
      "day": "Jum",
      "week": "curr",
      "actual": 9513.6,
      "ma7": 7390.1
    },
    {
      "date": "14/11",
      "isoDate": "2026-11-14",
      "day": "Sab",
      "week": "curr",
      "actual": 6031.0,
      "ma7": 7086.6
    },
    {
      "date": "15/11",
      "isoDate": "2026-11-15",
      "day": "Min",
      "week": "curr",
      "actual": 7321.1,
      "ma7": 6855.4
    }
  ],
  "forecast": [
    {
      "date": "16/11",
      "isoDate": "2026-11-16",
      "projected": 8000.0
    },
    {
      "date": "17/11",
      "isoDate": "2026-11-17",
      "projected": 8000.0
    },
    {
      "date": "18/11",
      "isoDate": "2026-11-18",
      "projected": 8000.0
    },
    {
      "date": "19/11",
      "isoDate": "2026-11-19",
      "projected": 8000.0
    },
    {
      "date": "20/11",
      "isoDate": "2026-11-20",
      "projected": 8000.0
    },
    {
      "date": "21/11",
      "isoDate": "2026-11-21",
      "projected": 8000.0
    },
    {
      "date": "22/11",
      "isoDate": "2026-11-22",
      "projected": 8000.0
    }
  ]
};
export const WEEK_COMPARISON = {
  "prev": {
    "label": "2–8 Nov",
    "total": 67764.66,
    "fleet": 67664.23,
    "avgDaily": 9680.7,
    "avgFleetDaily": 9666.3,
    "records": 369,
    "units": 68,
    "activeDays": 7,
    "prod": 62663.4,
    "mhr": 3657.7,
    "supp": 1343.2,
    "interco": 100.4,
    "dtQty": 42570.2,
    "excQty": 20093.1,
    "dtFrHm": 18.02,
    "excFrHm": 20.58,
    "bpspRepay": 0
  },
  "curr": {
    "label": "9–15 Nov",
    "total": 47987.67,
    "fleet": 47925.54,
    "avgDaily": 6855.4,
    "avgFleetDaily": 6846.5,
    "records": 268,
    "units": 65,
    "activeDays": 7,
    "prod": 42664.2,
    "mhr": 4166.8,
    "supp": 1094.6,
    "interco": 62.1,
    "dtQty": 30294.8,
    "excQty": 12369.4,
    "dtFrHm": 16.74,
    "excFrHm": 18.17,
    "bpspRepay": 0
  },
  "deltas": {
    "total": -29.18,
    "fleet": -29.17,
    "avgDaily": -29.18,
    "records": -27.37,
    "units": -4.41,
    "prod": -31.92,
    "mhr": 13.92,
    "supp": -18.51,
    "dtQty": -28.84,
    "excQty": -38.44,
    "dtFrHm": -7.1,
    "excFrHm": -11.71
  }
};
export const DOW_COMPARISON = [
  {
    "day": "Sen",
    "dayIdx": 0,
    "prev": 10382.0,
    "curr": 4333.0,
    "delta": -58.3
  },
  {
    "day": "Sel",
    "dayIdx": 1,
    "prev": 10686.5,
    "curr": 3327.8,
    "delta": -68.9
  },
  {
    "day": "Rab",
    "dayIdx": 2,
    "prev": 11396.4,
    "curr": 8135.7,
    "delta": -28.6
  },
  {
    "day": "Kam",
    "dayIdx": 3,
    "prev": 9972.1,
    "curr": 9325.4,
    "delta": -6.5
  },
  {
    "day": "Jum",
    "dayIdx": 4,
    "prev": 8232.3,
    "curr": 9513.6,
    "delta": 15.6
  },
  {
    "day": "Sab",
    "dayIdx": 5,
    "prev": 8155.3,
    "curr": 6031.0,
    "delta": -26.0
  },
  {
    "day": "Min",
    "dayIdx": 6,
    "prev": 8940.0,
    "curr": 7321.1,
    "delta": -18.1
  }
];
export const DAILY_FLEET_TREND = [
  {
    "date": "2/11",
    "isoDate": "2026-11-02",
    "day": "Sen",
    "week": "prev",
    "dtQty": 6308.3,
    "excQty": 3228.0,
    "dtUnits": 27,
    "excUnits": 13,
    "dtFrHm": 16.54,
    "excFrHm": 19.73
  },
  {
    "date": "3/11",
    "isoDate": "2026-11-03",
    "day": "Sel",
    "week": "prev",
    "dtQty": 6160.2,
    "excQty": 3878.0,
    "dtUnits": 25,
    "excUnits": 13,
    "dtFrHm": 16.52,
    "excFrHm": 20.56
  },
  {
    "date": "4/11",
    "isoDate": "2026-11-04",
    "day": "Rab",
    "week": "prev",
    "dtQty": 7714.3,
    "excQty": 2819.0,
    "dtUnits": 29,
    "excUnits": 14,
    "dtFrHm": 19.04,
    "excFrHm": 22.57
  },
  {
    "date": "5/11",
    "isoDate": "2026-11-05",
    "day": "Kam",
    "week": "prev",
    "dtQty": 5716.0,
    "excQty": 3218.3,
    "dtUnits": 25,
    "excUnits": 12,
    "dtFrHm": 18.58,
    "excFrHm": 21.76
  },
  {
    "date": "6/11",
    "isoDate": "2026-11-06",
    "day": "Jum",
    "week": "prev",
    "dtQty": 6526.4,
    "excQty": 1473.3,
    "dtUnits": 26,
    "excUnits": 6,
    "dtFrHm": 19.69,
    "excFrHm": 20.93
  },
  {
    "date": "7/11",
    "isoDate": "2026-11-07",
    "day": "Sab",
    "week": "prev",
    "dtQty": 4668.6,
    "excQty": 2496.5,
    "dtUnits": 22,
    "excUnits": 13,
    "dtFrHm": 18.99,
    "excFrHm": 19.22
  },
  {
    "date": "8/11",
    "isoDate": "2026-11-08",
    "day": "Min",
    "week": "prev",
    "dtQty": 5476.4,
    "excQty": 2980.0,
    "dtUnits": 27,
    "excUnits": 12,
    "dtFrHm": 17.2,
    "excFrHm": 19.71
  },
  {
    "date": "9/11",
    "isoDate": "2026-11-09",
    "day": "Sen",
    "week": "curr",
    "dtQty": 2036.2,
    "excQty": 1394.0,
    "dtUnits": 13,
    "excUnits": 11,
    "dtFrHm": 16.51,
    "excFrHm": 16.82
  },
  {
    "date": "10/11",
    "isoDate": "2026-11-10",
    "day": "Sel",
    "week": "curr",
    "dtQty": 2166.3,
    "excQty": 779.0,
    "dtUnits": 15,
    "excUnits": 7,
    "dtFrHm": 16.39,
    "excFrHm": 17.93
  },
  {
    "date": "11/11",
    "isoDate": "2026-11-11",
    "day": "Rab",
    "week": "curr",
    "dtQty": 5466.8,
    "excQty": 1740.0,
    "dtUnits": 23,
    "excUnits": 9,
    "dtFrHm": 16.12,
    "excFrHm": 18.67
  },
  {
    "date": "12/11",
    "isoDate": "2026-11-12",
    "day": "Kam",
    "week": "curr",
    "dtQty": 6320.8,
    "excQty": 2263.1,
    "dtUnits": 26,
    "excUnits": 10,
    "dtFrHm": 17.27,
    "excFrHm": 19.23
  },
  {
    "date": "13/11",
    "isoDate": "2026-11-13",
    "day": "Jum",
    "week": "curr",
    "dtQty": 5561.7,
    "excQty": 3004.0,
    "dtUnits": 22,
    "excUnits": 12,
    "dtFrHm": 16.45,
    "excFrHm": 16.3
  },
  {
    "date": "14/11",
    "isoDate": "2026-11-14",
    "day": "Sab",
    "week": "curr",
    "dtQty": 4870.2,
    "excQty": 467.0,
    "dtUnits": 26,
    "excUnits": 3,
    "dtFrHm": 15.62,
    "excFrHm": 22.63
  },
  {
    "date": "15/11",
    "isoDate": "2026-11-15",
    "day": "Min",
    "week": "curr",
    "dtQty": 3872.8,
    "excQty": 2722.3,
    "dtUnits": 18,
    "excUnits": 10,
    "dtFrHm": 19.45,
    "excFrHm": 19.66
  }
];

export const DT_DAILY_MATRIX = {
  "units": [
    "DT-024",
    "DT-063",
    "DT-075",
    "DT-030",
    "DT-029",
    "DT-073",
    "DT-058",
    "DT-070",
    "DT-069",
    "DT-076",
    "DT-071",
    "DT-026",
    "DT-027",
    "DT-078",
    "DT-064"
  ],
  "dates": [
    "9/11",
    "10/11",
    "11/11",
    "12/11",
    "13/11",
    "14/11",
    "15/11"
  ],
  "rows": [
    {
      "unit": "DT-024",
      "total": 1417.0,
      "values": [
        {
          "date": "9/11",
          "qty": 130.6
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 315.5
        },
        {
          "date": "12/11",
          "qty": 256.4
        },
        {
          "date": "13/11",
          "qty": 334.8
        },
        {
          "date": "14/11",
          "qty": 122.8
        },
        {
          "date": "15/11",
          "qty": 257.2
        }
      ]
    },
    {
      "unit": "DT-063",
      "total": 1409.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 225.9
        },
        {
          "date": "11/11",
          "qty": 223.8
        },
        {
          "date": "12/11",
          "qty": 238.4
        },
        {
          "date": "13/11",
          "qty": 391.0
        },
        {
          "date": "14/11",
          "qty": 93.4
        },
        {
          "date": "15/11",
          "qty": 236.0
        }
      ]
    },
    {
      "unit": "DT-075",
      "total": 1381.0,
      "values": [
        {
          "date": "9/11",
          "qty": 151.9
        },
        {
          "date": "10/11",
          "qty": 108.2
        },
        {
          "date": "11/11",
          "qty": 192.1
        },
        {
          "date": "12/11",
          "qty": 269.6
        },
        {
          "date": "13/11",
          "qty": 306.2
        },
        {
          "date": "14/11",
          "qty": 171.2
        },
        {
          "date": "15/11",
          "qty": 182.0
        }
      ]
    },
    {
      "unit": "DT-030",
      "total": 1371.0,
      "values": [
        {
          "date": "9/11",
          "qty": 240.8
        },
        {
          "date": "10/11",
          "qty": 101.1
        },
        {
          "date": "11/11",
          "qty": 0.0
        },
        {
          "date": "12/11",
          "qty": 346.2
        },
        {
          "date": "13/11",
          "qty": 0.0
        },
        {
          "date": "14/11",
          "qty": 393.0
        },
        {
          "date": "15/11",
          "qty": 290.0
        }
      ]
    },
    {
      "unit": "DT-029",
      "total": 1363.0,
      "values": [
        {
          "date": "9/11",
          "qty": 132.4
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 259.1
        },
        {
          "date": "12/11",
          "qty": 256.3
        },
        {
          "date": "13/11",
          "qty": 235.3
        },
        {
          "date": "14/11",
          "qty": 242.0
        },
        {
          "date": "15/11",
          "qty": 237.9
        }
      ]
    },
    {
      "unit": "DT-073",
      "total": 1333.0,
      "values": [
        {
          "date": "9/11",
          "qty": 134.8
        },
        {
          "date": "10/11",
          "qty": 85.9
        },
        {
          "date": "11/11",
          "qty": 227.7
        },
        {
          "date": "12/11",
          "qty": 279.9
        },
        {
          "date": "13/11",
          "qty": 249.8
        },
        {
          "date": "14/11",
          "qty": 167.5
        },
        {
          "date": "15/11",
          "qty": 187.8
        }
      ]
    },
    {
      "unit": "DT-058",
      "total": 1246.0,
      "values": [
        {
          "date": "9/11",
          "qty": 111.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 250.0
        },
        {
          "date": "12/11",
          "qty": 233.6
        },
        {
          "date": "13/11",
          "qty": 282.3
        },
        {
          "date": "14/11",
          "qty": 156.4
        },
        {
          "date": "15/11",
          "qty": 213.0
        }
      ]
    },
    {
      "unit": "DT-070",
      "total": 1201.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 157.1
        },
        {
          "date": "11/11",
          "qty": 195.7
        },
        {
          "date": "12/11",
          "qty": 216.0
        },
        {
          "date": "13/11",
          "qty": 220.8
        },
        {
          "date": "14/11",
          "qty": 236.5
        },
        {
          "date": "15/11",
          "qty": 175.0
        }
      ]
    },
    {
      "unit": "DT-069",
      "total": 1164.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 169.8
        },
        {
          "date": "11/11",
          "qty": 222.1
        },
        {
          "date": "12/11",
          "qty": 259.1
        },
        {
          "date": "13/11",
          "qty": 165.6
        },
        {
          "date": "14/11",
          "qty": 174.5
        },
        {
          "date": "15/11",
          "qty": 173.2
        }
      ]
    },
    {
      "unit": "DT-076",
      "total": 1153.0,
      "values": [
        {
          "date": "9/11",
          "qty": 102.9
        },
        {
          "date": "10/11",
          "qty": 89.6
        },
        {
          "date": "11/11",
          "qty": 204.1
        },
        {
          "date": "12/11",
          "qty": 246.7
        },
        {
          "date": "13/11",
          "qty": 279.9
        },
        {
          "date": "14/11",
          "qty": 229.7
        },
        {
          "date": "15/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-071",
      "total": 1104.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 163.4
        },
        {
          "date": "11/11",
          "qty": 224.8
        },
        {
          "date": "12/11",
          "qty": 0.0
        },
        {
          "date": "13/11",
          "qty": 266.2
        },
        {
          "date": "14/11",
          "qty": 229.1
        },
        {
          "date": "15/11",
          "qty": 221.0
        }
      ]
    },
    {
      "unit": "DT-026",
      "total": 1101.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 319.1
        },
        {
          "date": "12/11",
          "qty": 0.0
        },
        {
          "date": "13/11",
          "qty": 308.2
        },
        {
          "date": "14/11",
          "qty": 221.5
        },
        {
          "date": "15/11",
          "qty": 252.4
        }
      ]
    },
    {
      "unit": "DT-027",
      "total": 1088.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 326.0
        },
        {
          "date": "12/11",
          "qty": 247.3
        },
        {
          "date": "13/11",
          "qty": 0.0
        },
        {
          "date": "14/11",
          "qty": 284.9
        },
        {
          "date": "15/11",
          "qty": 229.9
        }
      ]
    },
    {
      "unit": "DT-078",
      "total": 1051.0,
      "values": [
        {
          "date": "9/11",
          "qty": 143.7
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 250.2
        },
        {
          "date": "12/11",
          "qty": 232.4
        },
        {
          "date": "13/11",
          "qty": 248.8
        },
        {
          "date": "14/11",
          "qty": 176.2
        },
        {
          "date": "15/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-064",
      "total": 1032.0,
      "values": [
        {
          "date": "9/11",
          "qty": 101.7
        },
        {
          "date": "10/11",
          "qty": 107.0
        },
        {
          "date": "11/11",
          "qty": 167.5
        },
        {
          "date": "12/11",
          "qty": 175.9
        },
        {
          "date": "13/11",
          "qty": 181.8
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 298.3
        }
      ]
    }
  ],
  "maxQty": 393.0,
  "daysBack": 7
};
export const EXC_DAILY_MATRIX = {
  "units": [
    "EXC-026",
    "EXC-014",
    "EXC-028",
    "EXC-031",
    "EXC-024",
    "EXC-023",
    "EXC-032",
    "EXC-022",
    "EXC-012",
    "EXC-001",
    "EXC-027",
    "EXC-030",
    "EXC-006",
    "EXC-025",
    "EXC-029"
  ],
  "dates": [
    "9/11",
    "10/11",
    "11/11",
    "12/11",
    "13/11",
    "14/11",
    "15/11"
  ],
  "rows": [
    {
      "unit": "EXC-026",
      "total": 2104.0,
      "values": [
        {
          "date": "9/11",
          "qty": 274.0
        },
        {
          "date": "10/11",
          "qty": 158.0
        },
        {
          "date": "11/11",
          "qty": 262.0
        },
        {
          "date": "12/11",
          "qty": 448.0
        },
        {
          "date": "13/11",
          "qty": 295.0
        },
        {
          "date": "14/11",
          "qty": 203.0
        },
        {
          "date": "15/11",
          "qty": 464.0
        }
      ]
    },
    {
      "unit": "EXC-014",
      "total": 2092.0,
      "values": [
        {
          "date": "9/11",
          "qty": 172.0
        },
        {
          "date": "10/11",
          "qty": 193.0
        },
        {
          "date": "11/11",
          "qty": 259.0
        },
        {
          "date": "12/11",
          "qty": 431.0
        },
        {
          "date": "13/11",
          "qty": 351.0
        },
        {
          "date": "14/11",
          "qty": 157.0
        },
        {
          "date": "15/11",
          "qty": 529.0
        }
      ]
    },
    {
      "unit": "EXC-028",
      "total": 1244.0,
      "values": [
        {
          "date": "9/11",
          "qty": 135.0
        },
        {
          "date": "10/11",
          "qty": 74.0
        },
        {
          "date": "11/11",
          "qty": 227.0
        },
        {
          "date": "12/11",
          "qty": 255.0
        },
        {
          "date": "13/11",
          "qty": 177.0
        },
        {
          "date": "14/11",
          "qty": 107.0
        },
        {
          "date": "15/11",
          "qty": 269.0
        }
      ]
    },
    {
      "unit": "EXC-031",
      "total": 940.0,
      "values": [
        {
          "date": "9/11",
          "qty": 91.0
        },
        {
          "date": "10/11",
          "qty": 136.0
        },
        {
          "date": "11/11",
          "qty": 164.0
        },
        {
          "date": "12/11",
          "qty": 114.0
        },
        {
          "date": "13/11",
          "qty": 216.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 219.0
        }
      ]
    },
    {
      "unit": "EXC-024",
      "total": 850.0,
      "values": [
        {
          "date": "9/11",
          "qty": 85.0
        },
        {
          "date": "10/11",
          "qty": 79.0
        },
        {
          "date": "11/11",
          "qty": 170.0
        },
        {
          "date": "12/11",
          "qty": 121.0
        },
        {
          "date": "13/11",
          "qty": 222.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 173.0
        }
      ]
    },
    {
      "unit": "EXC-023",
      "total": 810.0,
      "values": [
        {
          "date": "9/11",
          "qty": 96.0
        },
        {
          "date": "10/11",
          "qty": 64.0
        },
        {
          "date": "11/11",
          "qty": 167.0
        },
        {
          "date": "12/11",
          "qty": 0.0
        },
        {
          "date": "13/11",
          "qty": 244.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 239.0
        }
      ]
    },
    {
      "unit": "EXC-032",
      "total": 790.0,
      "values": [
        {
          "date": "9/11",
          "qty": 77.0
        },
        {
          "date": "10/11",
          "qty": 75.0
        },
        {
          "date": "11/11",
          "qty": 0.0
        },
        {
          "date": "12/11",
          "qty": 224.0
        },
        {
          "date": "13/11",
          "qty": 195.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 219.0
        }
      ]
    },
    {
      "unit": "EXC-022",
      "total": 777.0,
      "values": [
        {
          "date": "9/11",
          "qty": 144.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 152.0
        },
        {
          "date": "12/11",
          "qty": 196.1
        },
        {
          "date": "13/11",
          "qty": 0.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 285.3
        }
      ]
    },
    {
      "unit": "EXC-012",
      "total": 603.0,
      "values": [
        {
          "date": "9/11",
          "qty": 135.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 0.0
        },
        {
          "date": "12/11",
          "qty": 232.0
        },
        {
          "date": "13/11",
          "qty": 0.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 236.0
        }
      ]
    },
    {
      "unit": "EXC-001",
      "total": 496.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 143.0
        },
        {
          "date": "12/11",
          "qty": 104.0
        },
        {
          "date": "13/11",
          "qty": 160.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 89.0
        }
      ]
    },
    {
      "unit": "EXC-027",
      "total": 485.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 0.0
        },
        {
          "date": "12/11",
          "qty": 0.0
        },
        {
          "date": "13/11",
          "qty": 485.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-030",
      "total": 423.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 196.0
        },
        {
          "date": "12/11",
          "qty": 0.0
        },
        {
          "date": "13/11",
          "qty": 227.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-006",
      "total": 339.0,
      "values": [
        {
          "date": "9/11",
          "qty": 0.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 0.0
        },
        {
          "date": "12/11",
          "qty": 0.0
        },
        {
          "date": "13/11",
          "qty": 339.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-025",
      "total": 298.0,
      "values": [
        {
          "date": "9/11",
          "qty": 67.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 0.0
        },
        {
          "date": "12/11",
          "qty": 138.0
        },
        {
          "date": "13/11",
          "qty": 93.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-029",
      "total": 118.0,
      "values": [
        {
          "date": "9/11",
          "qty": 118.0
        },
        {
          "date": "10/11",
          "qty": 0.0
        },
        {
          "date": "11/11",
          "qty": 0.0
        },
        {
          "date": "12/11",
          "qty": 0.0
        },
        {
          "date": "13/11",
          "qty": 0.0
        },
        {
          "date": "14/11",
          "qty": 0.0
        },
        {
          "date": "15/11",
          "qty": 0.0
        }
      ]
    }
  ],
  "maxQty": 529.0,
  "daysBack": 7
};
export const DT_SCORECARD = [
  {
    "unit": "DT-024",
    "frHm": 17.12,
    "frKm": 1.15,
    "fuel": 1417.0,
    "records": 7,
    "hmTotal": 82.8,
    "kmTotal": 1232.0,
    "firstRefuel": false,
    "percentile": 55.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-063",
    "frHm": 18.91,
    "frKm": 1.18,
    "fuel": 1409.0,
    "records": 9,
    "hmTotal": 74.5,
    "kmTotal": 1190.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-075",
    "frHm": 18.27,
    "frKm": 1.18,
    "fuel": 1381.0,
    "records": 7,
    "hmTotal": 75.6,
    "kmTotal": 1166.0,
    "firstRefuel": false,
    "percentile": 87.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-030",
    "frHm": 20.16,
    "frKm": 1.21,
    "fuel": 1371.0,
    "records": 6,
    "hmTotal": 68.0,
    "kmTotal": 1137.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-029",
    "frHm": 17.45,
    "frKm": 1.21,
    "fuel": 1363.0,
    "records": 7,
    "hmTotal": 78.1,
    "kmTotal": 1124.0,
    "firstRefuel": false,
    "percentile": 65.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-073",
    "frHm": 17.48,
    "frKm": 1.1,
    "fuel": 1333.0,
    "records": 7,
    "hmTotal": 76.3,
    "kmTotal": 1214.0,
    "firstRefuel": false,
    "percentile": 71.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-058",
    "frHm": 17.73,
    "frKm": 1.03,
    "fuel": 1246.0,
    "records": 6,
    "hmTotal": 70.3,
    "kmTotal": 1209.0,
    "firstRefuel": false,
    "percentile": 74.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-070",
    "frHm": 17.38,
    "frKm": 1.11,
    "fuel": 1201.0,
    "records": 6,
    "hmTotal": 69.1,
    "kmTotal": 1081.0,
    "firstRefuel": false,
    "percentile": 61.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-069",
    "frHm": 17.46,
    "frKm": 1.19,
    "fuel": 1164.0,
    "records": 6,
    "hmTotal": 66.7,
    "kmTotal": 982.0,
    "firstRefuel": false,
    "percentile": 68.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-076",
    "frHm": 17.96,
    "frKm": 1.12,
    "fuel": 1153.0,
    "records": 7,
    "hmTotal": 64.2,
    "kmTotal": 1030.0,
    "firstRefuel": false,
    "percentile": 84.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-071",
    "frHm": 13.62,
    "frKm": 0.88,
    "fuel": 1104.0,
    "records": 6,
    "hmTotal": 81.1,
    "kmTotal": 1250.0,
    "firstRefuel": false,
    "percentile": 16.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-026",
    "frHm": 17.02,
    "frKm": 1.13,
    "fuel": 1101.0,
    "records": 5,
    "hmTotal": 64.7,
    "kmTotal": 974.0,
    "firstRefuel": false,
    "percentile": 52.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-027",
    "frHm": 16.95,
    "frKm": 1.21,
    "fuel": 1088.0,
    "records": 5,
    "hmTotal": 64.2,
    "kmTotal": 901.0,
    "firstRefuel": false,
    "percentile": 45.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-078",
    "frHm": 17.82,
    "frKm": 1.16,
    "fuel": 1051.0,
    "records": 5,
    "hmTotal": 59.0,
    "kmTotal": 910.0,
    "firstRefuel": false,
    "percentile": 81.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-064",
    "frHm": 18.43,
    "frKm": 1.19,
    "fuel": 1032.0,
    "records": 6,
    "hmTotal": 56.0,
    "kmTotal": 866.0,
    "firstRefuel": false,
    "percentile": 90.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-065",
    "frHm": 15.36,
    "frKm": 1.11,
    "fuel": 1014.0,
    "records": 5,
    "hmTotal": 66.0,
    "kmTotal": 915.0,
    "firstRefuel": false,
    "percentile": 23.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-074",
    "frHm": 19.83,
    "frKm": 1.21,
    "fuel": 1009.0,
    "records": 5,
    "hmTotal": 50.9,
    "kmTotal": 832.0,
    "firstRefuel": false,
    "percentile": 97.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-066",
    "frHm": 16.19,
    "frKm": 3.54,
    "fuel": 959.0,
    "records": 4,
    "hmTotal": 59.2,
    "kmTotal": 271.0,
    "firstRefuel": false,
    "percentile": 39.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-077",
    "frHm": 16.08,
    "frKm": 1.13,
    "fuel": 946.0,
    "records": 5,
    "hmTotal": 58.8,
    "kmTotal": 834.0,
    "firstRefuel": false,
    "percentile": 35.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-060",
    "frHm": 16.23,
    "frKm": 1.32,
    "fuel": 904.0,
    "records": 5,
    "hmTotal": 55.7,
    "kmTotal": 687.0,
    "firstRefuel": false,
    "percentile": 42.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-028",
    "frHm": 17.36,
    "frKm": 1.19,
    "fuel": 903.0,
    "records": 5,
    "hmTotal": 52.0,
    "kmTotal": 756.0,
    "firstRefuel": false,
    "percentile": 58.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-072",
    "frHm": 15.78,
    "frKm": 1.11,
    "fuel": 820.0,
    "records": 4,
    "hmTotal": 52.0,
    "kmTotal": 739.0,
    "firstRefuel": false,
    "percentile": 29.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-062",
    "frHm": 15.44,
    "frKm": 1.19,
    "fuel": 774.0,
    "records": 4,
    "hmTotal": 50.1,
    "kmTotal": 651.0,
    "firstRefuel": false,
    "percentile": 26.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-068",
    "frHm": 15.81,
    "frKm": 1.23,
    "fuel": 770.0,
    "records": 4,
    "hmTotal": 48.7,
    "kmTotal": 624.0,
    "firstRefuel": false,
    "percentile": 32.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-019",
    "frHm": 12.98,
    "frKm": 0.9,
    "fuel": 730.0,
    "records": 4,
    "hmTotal": 56.2,
    "kmTotal": 811.0,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-023",
    "frHm": 15.27,
    "frKm": 1.25,
    "fuel": 681.0,
    "records": 3,
    "hmTotal": 44.6,
    "kmTotal": 544.0,
    "firstRefuel": false,
    "percentile": 19.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-022",
    "frHm": 17.0,
    "frKm": 1.19,
    "fuel": 622.0,
    "records": 4,
    "hmTotal": 36.6,
    "kmTotal": 522.0,
    "firstRefuel": false,
    "percentile": 48.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-067",
    "frHm": 17.81,
    "frKm": 1.16,
    "fuel": 589.0,
    "records": 3,
    "hmTotal": 33.1,
    "kmTotal": 507.0,
    "firstRefuel": false,
    "percentile": 77.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-044",
    "frHm": 10.98,
    "frKm": 1.06,
    "fuel": 528.0,
    "records": 2,
    "hmTotal": 48.1,
    "kmTotal": 497.0,
    "firstRefuel": false,
    "percentile": 3.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-025",
    "frHm": 13.56,
    "frKm": 1.19,
    "fuel": 369.0,
    "records": 2,
    "hmTotal": 27.2,
    "kmTotal": 310.0,
    "firstRefuel": false,
    "percentile": 13.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-008",
    "frHm": 13.26,
    "frKm": 1.55,
    "fuel": 260.0,
    "records": 1,
    "hmTotal": 19.6,
    "kmTotal": 168.0,
    "firstRefuel": false,
    "percentile": 10.0,
    "quartile": "Q1 (Efisien)"
  }
];
export const EXC_SCORECARD = [
  {
    "unit": "EXC-026",
    "model": "SY365H",
    "frHm": 28.75,
    "frKm": 0,
    "fuel": 2104.0,
    "records": 7,
    "hmTotal": 73.2,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-014",
    "model": "SY365H",
    "frHm": 27.47,
    "frKm": 0,
    "fuel": 2092.0,
    "records": 7,
    "hmTotal": 76.2,
    "firstRefuel": false,
    "percentile": 87.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-028",
    "model": "SY215C",
    "frHm": 15.31,
    "frKm": 0,
    "fuel": 1244.0,
    "records": 7,
    "hmTotal": 81.3,
    "firstRefuel": false,
    "percentile": 47.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-031",
    "model": "SY215C",
    "frHm": 16.03,
    "frKm": 0,
    "fuel": 940.0,
    "records": 6,
    "hmTotal": 58.6,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-024",
    "model": "SY215C",
    "frHm": 14.6,
    "frKm": 0,
    "fuel": 850.0,
    "records": 6,
    "hmTotal": 58.2,
    "firstRefuel": false,
    "percentile": 33.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-023",
    "model": "SY215C",
    "frHm": 14.37,
    "frKm": 0,
    "fuel": 810.0,
    "records": 5,
    "hmTotal": 56.4,
    "firstRefuel": false,
    "percentile": 20.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-032",
    "model": "SY215C",
    "frHm": 14.38,
    "frKm": 0,
    "fuel": 790.0,
    "records": 5,
    "hmTotal": 54.9,
    "firstRefuel": false,
    "percentile": 27.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-022",
    "model": "SY215C",
    "frHm": 18.35,
    "frKm": 0,
    "fuel": 777.0,
    "records": 4,
    "hmTotal": 42.4,
    "firstRefuel": false,
    "percentile": 73.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-012",
    "model": "SY215C",
    "frHm": 18.32,
    "frKm": 0,
    "fuel": 603.0,
    "records": 3,
    "hmTotal": 32.9,
    "firstRefuel": false,
    "percentile": 67.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-001",
    "model": "XE215C",
    "frHm": 12.19,
    "frKm": 0,
    "fuel": 496.0,
    "records": 4,
    "hmTotal": 40.7,
    "firstRefuel": false,
    "percentile": 13.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-027",
    "model": "SY365H",
    "frHm": 22.38,
    "frKm": 0,
    "fuel": 485.0,
    "records": 1,
    "hmTotal": 21.7,
    "firstRefuel": false,
    "percentile": 80.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-030",
    "model": "SY215C",
    "frHm": 16.28,
    "frKm": 0,
    "fuel": 423.0,
    "records": 2,
    "hmTotal": 26.0,
    "firstRefuel": false,
    "percentile": 60.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-006",
    "model": "XE215C",
    "frHm": 10.06,
    "frKm": 0,
    "fuel": 339.0,
    "records": 1,
    "hmTotal": 33.7,
    "firstRefuel": false,
    "percentile": 7.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-025",
    "model": "SY215C",
    "frHm": 14.62,
    "frKm": 0,
    "fuel": 298.0,
    "records": 3,
    "hmTotal": 20.4,
    "firstRefuel": false,
    "percentile": 40.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-029",
    "model": "SY365H",
    "frHm": 28.37,
    "frKm": 0,
    "fuel": 118.0,
    "records": 1,
    "hmTotal": 4.2,
    "firstRefuel": false,
    "percentile": 93.0,
    "quartile": "Q4 (Boros)"
  }
];

export const CATEGORY_BREAKDOWN = [
  {
    "cat": "Production",
    "qty": 42664.2,
    "records": 217,
    "units": 46,
    "frHm": 17.1,
    "avgPerRec": 196.6,
    "subBreakdown": [
      {
        "jenis": "DUMP TRUCK",
        "qty": 30294.8,
        "units": 31
      },
      {
        "jenis": "EXCAVATOR",
        "qty": 12369.4,
        "units": 15
      }
    ]
  },
  {
    "cat": "MHR",
    "qty": 4166.8,
    "records": 29,
    "units": 7,
    "frHm": 14.1,
    "avgPerRec": 143.7,
    "subBreakdown": [
      {
        "jenis": "MOTOR GRADER",
        "qty": 2577.0,
        "units": 2
      },
      {
        "jenis": "COMPACTOR",
        "qty": 720.4,
        "units": 2
      },
      {
        "jenis": "WHEEL LOADER",
        "qty": 491.2,
        "units": 1
      },
      {
        "jenis": "WATER TRUCK",
        "qty": 378.2,
        "units": 2
      }
    ]
  },
  {
    "cat": "Support",
    "qty": 1094.6,
    "records": 21,
    "units": 12,
    "frHm": 4.7,
    "avgPerRec": 52.1,
    "subBreakdown": [
      {
        "jenis": "TOYOTA HILUX",
        "qty": 556.1,
        "units": 5
      },
      {
        "jenis": "FUEL TRUCK",
        "qty": 204.9,
        "units": 1
      },
      {
        "jenis": "MANHOUL",
        "qty": 188.6,
        "units": 2
      },
      {
        "jenis": "TOWER LAMP",
        "qty": 145.0,
        "units": 4
      }
    ]
  }
];
export const LOCATION_BREAKDOWN = [
  {
    "location": "Fuel Station",
    "qty": 34835.7,
    "records": 193,
    "units": 47,
    "avgPerRec": 180.5,
    "catMix": {
      "Interco": 62.1,
      "MHR": 3047.8,
      "Production": 30776.2,
      "Support": 949.6
    }
  },
  {
    "location": "ETO",
    "qty": 6853.0,
    "records": 35,
    "units": 9,
    "avgPerRec": 195.8,
    "catMix": {
      "MHR": 806.0,
      "Production": 5936.0,
      "Support": 111.0
    }
  },
  {
    "location": "Jetty",
    "qty": 3403.0,
    "records": 23,
    "units": 5,
    "avgPerRec": 148.0,
    "catMix": {
      "Production": 3390.0,
      "Support": 13.0
    }
  },
  {
    "location": "EFO",
    "qty": 2344.0,
    "records": 15,
    "units": 8,
    "avgPerRec": 156.3,
    "catMix": {
      "MHR": 100.0,
      "Production": 2223.0,
      "Support": 21.0
    }
  },
  {
    "location": "Mess TMI",
    "qty": 552.0,
    "records": 2,
    "units": 2,
    "avgPerRec": 276.0,
    "catMix": {
      "MHR": 213.0,
      "Production": 339.0
    }
  }
];
export const SHIFT_ANALYSIS = [
  {
    "shift": "DS",
    "qty": 46478.2,
    "records": 255,
    "units": 65,
    "avgPerRec": 182.3
  },
  {
    "shift": "NS",
    "qty": 1509.5,
    "records": 13,
    "units": 13,
    "avgPerRec": 116.1
  }
];
export const OPERATORS = [
  {
    "operator": "Gunianto",
    "refuels": 7,
    "qty": 2092.0,
    "avgPerRec": 298.9,
    "units": 1
  },
  {
    "operator": "WAHYUDI DIRGANTARA",
    "refuels": 9,
    "qty": 1471.2,
    "avgPerRec": 163.5,
    "units": 1
  },
  {
    "operator": "Rizaldi Saputra",
    "refuels": 5,
    "qty": 1310.2,
    "avgPerRec": 262.0,
    "units": 2
  },
  {
    "operator": "Zulkifli Mayang",
    "refuels": 7,
    "qty": 1244.5,
    "avgPerRec": 177.8,
    "units": 2
  },
  {
    "operator": "Jendri Lape",
    "refuels": 6,
    "qty": 1201.0,
    "avgPerRec": 200.2,
    "units": 1
  },
  {
    "operator": "Indra Amir",
    "refuels": 6,
    "qty": 1164.3,
    "avgPerRec": 194.0,
    "units": 1
  },
  {
    "operator": "Rizal Aditya Hadi",
    "refuels": 6,
    "qty": 1160.1,
    "avgPerRec": 193.4,
    "units": 1
  },
  {
    "operator": "Dandi Basiruhun",
    "refuels": 4,
    "qty": 1142.0,
    "avgPerRec": 285.5,
    "units": 1
  },
  {
    "operator": "ANDRI KALA' LEMBANG",
    "refuels": 6,
    "qty": 1104.5,
    "avgPerRec": 184.1,
    "units": 1
  },
  {
    "operator": "I Kadek Widi Ardana",
    "refuels": 7,
    "qty": 1079.1,
    "avgPerRec": 154.2,
    "units": 1
  }
];
export const ANOMALIES = [
  {
    "id": "ANO-01",
    "type": "STOCK",
    "unit": "STOCK SITE BPSP",
    "date": "9–15 Nov",
    "issue": "Buffer stok site melonjak +78.012 L: pasokan gabungan 126.000 L (Rebetsya Alta Mandiri 75.000 L & Central Oil Nicon 51.000 L) mengangkat stok EOD dari 44.460 L menjadi 122.473 L pada 15 Nov (runway >17 hari @ konsumsi aktual).",
    "severity": "GOOD",
    "status": "CLOSED"
  },
  {
    "id": "ANO-02",
    "type": "VENDOR",
    "unit": "REBETSYA & CENTRAL OIL",
    "date": "9–14 Nov",
    "issue": "Diversifikasi vendor aktif: PT. Rebetsya Alta Mandiri memasok 75.000 L (5 rit: 9–13 Nov) dan PT. Central Oil Indonesia Nicon 51.000 L (3 rit: 12–14 Nov). Kekurangan 14 L pada 13 Nov telah diganti tuntas pada 14 Nov (9.014 L).",
    "severity": "GOOD",
    "status": "CLOSED"
  },
  {
    "id": "ANO-03",
    "type": "OPERASI",
    "unit": "FLEET SITE BPSP",
    "date": "9–15 Nov",
    "issue": "Deselerasi konsumsi tajam di awal minggu: 9 Nov (4.333 L) dan 10 Nov (3.328 L) turun signifikan sebelum pulih ke 8.136–9.514 L/hari (11–13 Nov). Total konsumsi fleet turun −29,2% WoW (47.926 L vs 67.664 L).",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-04",
    "type": "UNIT",
    "unit": "EXC-001",
    "date": "11 Nov",
    "issue": "Unit Excavator EXC-001 mencatat remark 'HM ERROR' pada pengisian 11 Nov (143,0 L di ETO, HM_diff 10,3 jam, FR 13,88 L/HM).",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-05",
    "type": "UNIT",
    "unit": "MHL-001",
    "date": "15 Nov",
    "issue": "Unit Manhoul MHL-001 mencatat 'FIRST REFUELING' pada 15 Nov sebesar 27,52 L di Fuel Station.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-06",
    "type": "UNIT",
    "unit": "DT-077 / DT-071 / DT-060 / DT-019",
    "date": "12–14 Nov",
    "issue": "Anomali FR rendah DT (< 12 L/HM): DT-077 (7,28 L/HM, 14 Nov), DT-071 (8,14 L/HM, 13 Nov), DT-060 (9,18 L/HM, 14 Nov), DT-019 (9,23 L/HM, 12 Nov), DT-044 (10,04 L/HM, 13 Nov), DT-063 (10,27 L/HM, 14 Nov). Perlu verifikasi partial top-up vs HM.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-07",
    "type": "INTERCO",
    "unit": "PT. MPS",
    "date": "14 Nov",
    "issue": "1 transaksi inter-company PT. MPS sebesar 62,13 L pada 14 Nov untuk unit MPS LV 001 di Fuel Station (sudah di-exclude dari metrik fleet). Tidak ada transaksi HUB minggu ini (0 L).",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-08",
    "type": "DATA",
    "unit": "TOYOTA HILUX (LV)",
    "date": "9–15 Nov",
    "issue": "14 transaksi HM_diff <= 0 terutama kendaraan LV/Support yang menggunakan odometer (KM). Tidak ada anomali integritas data.",
    "severity": "INFO",
    "status": "CLOSED"
  }
];
export const DATA_QUALITY = {
  "totalRecords": 268,
  "missingHM": 0,
  "missingKM": 0,
  "zeroOrNegHM": 14,
  "hmOver50": 2,
  "zeroOrNegKM": 94,
  "missingOperator": 0,
  "missingLocation": 0,
  "bulkRows": 0,
  "remarkFilled": 268,
  "completePct": 99.8
};
export const STOCK_SUMMARY = {
  "startStock": 44460.19,
  "endStock": 122472.52,
  "minStock": 70127.19,
  "minStockDate": "9/11",
  "totalInRecorded": 126000.0,
  "totalInCurrWeekRecorded": 126000.0,
  "totalOutGross": 47987.67,
  "bpspLoanIn": 0,
  "bpspRepayOutPrev": 0,
  "bpspRepayOutCurr": 0,
  "totalInVendorOnly": 126000.0,
  "totalInCurrWeekVendorOnly": 126000.0,
  "totalOutFleetNet": 47925.54,
  "netChange": 78012.33,
  "netChangeFleet": 78074.46,
  "stockInEvents": [
    {
      "date": "9/11",
      "qty": 30000.0,
      "type": "vendor",
      "vendor": "PT. REBETSYA ALTA MANDIRI",
      "remarks": "DONE"
    },
    {
      "date": "10/11",
      "qty": 15000.0,
      "type": "vendor",
      "vendor": "PT. REBETSYA ALTA MANDIRI",
      "remarks": "DONE"
    },
    {
      "date": "11/11",
      "qty": 10000.0,
      "type": "vendor",
      "vendor": "PT. REBETSYA ALTA MANDIRI",
      "remarks": "DONE"
    },
    {
      "date": "12/11",
      "qty": 10000.0,
      "type": "vendor",
      "vendor": "PT. REBETSYA ALTA MANDIRI",
      "remarks": "DONE"
    },
    {
      "date": "12/11",
      "qty": 16000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    },
    {
      "date": "13/11",
      "qty": 10000.0,
      "type": "vendor",
      "vendor": "PT. REBETSYA ALTA MANDIRI",
      "remarks": "DONE"
    },
    {
      "date": "13/11",
      "qty": 25986.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "KURANG 14 LITER"
    },
    {
      "date": "14/11",
      "qty": 9014.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE. GANTI KURANG TANGGAL 13"
    }
  ],
  "bpspEvents": []
};
export const STOCK_DATA = [
  {
    "date": "2/11",
    "lastStock": 48807.88
  },
  {
    "date": "3/11",
    "lastStock": 52156.35
  },
  {
    "date": "4/11",
    "lastStock": 48759.98
  },
  {
    "date": "5/11",
    "lastStock": 61782.86
  },
  {
    "date": "6/11",
    "lastStock": 61555.53
  },
  {
    "date": "7/11",
    "lastStock": 53400.21
  },
  {
    "date": "8/11",
    "lastStock": 44460.19
  },
  {
    "date": "9/11",
    "lastStock": 70127.19
  },
  {
    "date": "10/11",
    "lastStock": 81799.4
  },
  {
    "date": "11/11",
    "lastStock": 83663.68
  },
  {
    "date": "12/11",
    "lastStock": 100338.24
  },
  {
    "date": "13/11",
    "lastStock": 126810.61
  },
  {
    "date": "14/11",
    "lastStock": 129793.64
  },
  {
    "date": "15/11",
    "lastStock": 122472.52
  }
];
export const VENDORS = [
  {
    "vendor": "PT. REBETSYA ALTA MANDIRI",
    "deliveries": 5,
    "totalQty": 75000.0,
    "avgQty": 15000.0,
    "remarks": [
      "DONE"
    ]
  },
  {
    "vendor": "PT. CENTRAL OIL INDONESIA NICON",
    "deliveries": 3,
    "totalQty": 51000.0,
    "avgQty": 17000.0,
    "remarks": [
      "DONE",
      "KURANG 14 LITER",
      "DONE. GANTI KURANG TANGGAL 13"
    ]
  }
];
export const INTER_COMPANY = {
  "note": "Entry PT. MPS (62,13 L) pada 14 Nov dicatat sebagai inter-company transfer dan di-exclude dari metrik fleet. Tidak ada transaksi HUB minggu ini.",
  "events": [
    {
      "date": "2026-11-14",
      "unit": "PT. MPS",
      "qty": 62.13,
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
