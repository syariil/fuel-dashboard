// AUTO-GENERATED — Analisis Fuel Site BPSP
// Source: fuel.xlsx stock-out + stock-in (verified 2026-11-23)
// Base week (prev): 2026-11-09 → 2026-11-15 (9–15 Nov)
// Curr week (new):  2026-11-16 → 2026-11-22 (16–22 Nov)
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
export const WEEK_NEW = "16–22 Nov";
export const WEEK_PREV = "9–15 Nov";
export const PERIOD_START = "2026-11-16";
export const PERIOD_END = "2026-11-22";
export const PERIOD_PREV_START = "2026-11-09";
export const PERIOD_PREV_END = "2026-11-15";
export const PERIOD_CURR_START = "2026-11-16";
export const PERIOD_CURR_END = "2026-11-22";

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
  },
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
  "totalWeekGross": 57519.74,
  "totalPrevWeekGross": 47987.67,
  "wowGross": 19.86,
  "totalWeekFleet": 57519.74,
  "totalPrevWeekFleet": 47925.54,
  "wowFleet": 20.02,
  "totalWeekNet": 57519.74,
  "totalPrevWeekNet": 47925.54,
  "wowNet": 20.02,
  "fleetRateGross": 8217.1,
  "fleetRatePrevGross": 6855.4,
  "fleetRateFleet": 8217.1,
  "fleetRatePrevFleet": 6846.5,
  "dtFrHm": 18.34,
  "dtFrKm": 1.176,
  "excFrHm": 20.09,
  "currentStock": 64952.78,
  "runwayDaysLow": 6.3,
  "runwayDaysHigh": 7.9,
  "fullOpsAvg": 8217.1,
  "activeDaysCurr": 7,
  "activeDaysPrev": 7,
  "activeUnitsCurr": 66,
  "activeUnitsPrev": 65,
  "recordsCurr": 313,
  "recordsPrev": 268,
  "estCostIdr": 0,
  "bpspNote": "BPSP loan CLOSED. Gross = as-recorded. Fleet = exclude interco (PT. MPS). HUB masuk Support."
};
export const EXECUTIVE = {
  "headline": "Konsumsi gross ledger dan fleet operasional identik di 57.520 L (+19,9% gross / +20,0% fleet WoW vs 47.926 L base week; rata-rata 8.217 L/hari, inter-company 0 L, HUB 215 L masuk Support). Rebound volume dipimpin lonjakan Dump Truck 38.740 L (+27,9%) sementara Excavator naik moderat ke 12.834 L (+3,8%), dengan pola harian sempat turun ke 4.094 L (18 Nov) sebelum melesat ke puncak 15.286 L pada 22 Nov. Seiring peningkatan beban hauling, Fuel Ratio kembali ke rentang normal: DT 18,34 L/HM (dari 16,74 L/HM) dan EXC 20,09 L/HM (dari 18,17 L/HM). Tanpa pengiriman stock-in (0 L) sepanjang minggu, stok akhir turun −57.520 L dari 122.473 L ke 64.953 L — masih di atas ROP 45.000 L (runway ~7,9 hari rata-rata), namun perlu penjadwalan ulang pengiriman jika laju akhir pekan berlanjut.",
  "riskLevel": "MEDIUM",
  "keyPoints": [
    "📈 Konsumsi fleet rebound +20,0% WoW (57.520 L vs 47.926 L), memuncak di 15.286 L pada 22 Nov (73 refuel, 52 unit)",
    "⛽ Stok turun ke 64.953 L (−57.520 L, tanpa stock-in); runway ~7,9 hari @ rata-rata aktual, masih di atas ROP 45.000 L",
    "⚙️ FR kembali ke rentang normal: Dump Truck 18,34 L/HM (vs 16,74 base) & Excavator 20,09 L/HM (vs 18,17 base)",
    "🆕 3 unit FIRST REFUELING: WHL-003 (188,8 L, 18 Nov), MHL-001 (48,9 L, 19 Nov), & DT-012 (192,9 L, 22 Nov)"
  ],
  "dtEfficiency": {
    "avg": 18.34,
    "best": {
      "unit": "DT-072",
      "frHm": 16.63
    },
    "worst": {
      "unit": "DT-028",
      "frHm": 20.36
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
    "date": "9/11",
    "isoDate": "2026-11-09",
    "day": "Sen",
    "dayIdx": 0,
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
    "prod": 6595.1,
    "mhr": 607.5,
    "supp": 118.5,
    "interco": 0.0,
    "total": 7321.1,
    "fleet": 7321.1,
    "records": 35,
    "units": 35,
    "mode": "FULL"
  },
  {
    "date": "16/11",
    "isoDate": "2026-11-16",
    "day": "Sen",
    "dayIdx": 0,
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "prod": 14409.8,
    "mhr": 604.7,
    "supp": 271.7,
    "interco": 0.0,
    "total": 15286.1,
    "fleet": 15286.2,
    "records": 73,
    "units": 52,
    "mode": "FULL"
  }
];
export const FORECAST = {
  "history": [
    {
      "date": "9/11",
      "isoDate": "2026-11-09",
      "day": "Sen",
      "week": "prev",
      "actual": 4333.0,
      "ma7": 4333.0
    },
    {
      "date": "10/11",
      "isoDate": "2026-11-10",
      "day": "Sel",
      "week": "prev",
      "actual": 3327.8,
      "ma7": 3830.4
    },
    {
      "date": "11/11",
      "isoDate": "2026-11-11",
      "day": "Rab",
      "week": "prev",
      "actual": 8135.7,
      "ma7": 5265.5
    },
    {
      "date": "12/11",
      "isoDate": "2026-11-12",
      "day": "Kam",
      "week": "prev",
      "actual": 9325.4,
      "ma7": 6280.5
    },
    {
      "date": "13/11",
      "isoDate": "2026-11-13",
      "day": "Jum",
      "week": "prev",
      "actual": 9513.6,
      "ma7": 6927.1
    },
    {
      "date": "14/11",
      "isoDate": "2026-11-14",
      "day": "Sab",
      "week": "prev",
      "actual": 6031.0,
      "ma7": 6777.8
    },
    {
      "date": "15/11",
      "isoDate": "2026-11-15",
      "day": "Min",
      "week": "prev",
      "actual": 7321.1,
      "ma7": 6855.4
    },
    {
      "date": "16/11",
      "isoDate": "2026-11-16",
      "day": "Sen",
      "week": "curr",
      "actual": 8505.2,
      "ma7": 7451.4
    },
    {
      "date": "17/11",
      "isoDate": "2026-11-17",
      "day": "Sel",
      "week": "curr",
      "actual": 8043.3,
      "ma7": 8125.0
    },
    {
      "date": "18/11",
      "isoDate": "2026-11-18",
      "day": "Rab",
      "week": "curr",
      "actual": 4093.6,
      "ma7": 7547.6
    },
    {
      "date": "19/11",
      "isoDate": "2026-11-19",
      "day": "Kam",
      "week": "curr",
      "actual": 5545.6,
      "ma7": 7007.6
    },
    {
      "date": "20/11",
      "isoDate": "2026-11-20",
      "day": "Jum",
      "week": "curr",
      "actual": 6110.5,
      "ma7": 6521.5
    },
    {
      "date": "21/11",
      "isoDate": "2026-11-21",
      "day": "Sab",
      "week": "curr",
      "actual": 9935.4,
      "ma7": 7079.2
    },
    {
      "date": "22/11",
      "isoDate": "2026-11-22",
      "day": "Min",
      "week": "curr",
      "actual": 15286.1,
      "ma7": 8217.1
    }
  ],
  "forecast": [
    {
      "date": "23/11",
      "isoDate": "2026-11-23",
      "projected": 10017.2
    },
    {
      "date": "24/11",
      "isoDate": "2026-11-24",
      "projected": 10348.0
    },
    {
      "date": "25/11",
      "isoDate": "2026-11-25",
      "projected": 10678.7
    },
    {
      "date": "26/11",
      "isoDate": "2026-11-26",
      "projected": 11009.5
    },
    {
      "date": "27/11",
      "isoDate": "2026-11-27",
      "projected": 11340.3
    },
    {
      "date": "28/11",
      "isoDate": "2026-11-28",
      "projected": 11671.1
    },
    {
      "date": "29/11",
      "isoDate": "2026-11-29",
      "projected": 12001.9
    }
  ]
};
export const WEEK_COMPARISON = {
  "prev": {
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
  "curr": {
    "label": "16–22 Nov",
    "total": 57519.74,
    "fleet": 57519.74,
    "avgDaily": 8217.1,
    "avgFleetDaily": 8217.1,
    "records": 313,
    "units": 66,
    "activeDays": 7,
    "prod": 51573.9,
    "mhr": 4299.9,
    "supp": 1646.0,
    "interco": 0.0,
    "dtQty": 38739.6,
    "excQty": 12834.3,
    "dtFrHm": 18.34,
    "excFrHm": 20.09,
    "bpspRepay": 0
  },
  "deltas": {
    "total": 19.86,
    "fleet": 20.02,
    "avgDaily": 19.86,
    "records": 16.79,
    "units": 1.54,
    "prod": 20.88,
    "mhr": 3.19,
    "supp": 50.37,
    "dtQty": 27.88,
    "excQty": 3.76,
    "dtFrHm": 9.56,
    "excFrHm": 10.57
  }
};
export const DOW_COMPARISON = [
  {
    "day": "Sen",
    "dayIdx": 0,
    "prev": 4333.0,
    "curr": 8505.2,
    "delta": 96.3
  },
  {
    "day": "Sel",
    "dayIdx": 1,
    "prev": 3327.8,
    "curr": 8043.3,
    "delta": 141.7
  },
  {
    "day": "Rab",
    "dayIdx": 2,
    "prev": 8135.7,
    "curr": 4093.6,
    "delta": -49.7
  },
  {
    "day": "Kam",
    "dayIdx": 3,
    "prev": 9325.4,
    "curr": 5545.6,
    "delta": -40.5
  },
  {
    "day": "Jum",
    "dayIdx": 4,
    "prev": 9513.6,
    "curr": 6110.5,
    "delta": -35.8
  },
  {
    "day": "Sab",
    "dayIdx": 5,
    "prev": 6031.0,
    "curr": 9935.4,
    "delta": 64.7
  },
  {
    "day": "Min",
    "dayIdx": 6,
    "prev": 7321.1,
    "curr": 15286.1,
    "delta": 108.8
  }
];
export const DAILY_FLEET_TREND = [
  {
    "date": "9/11",
    "isoDate": "2026-11-09",
    "day": "Sen",
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
    "dtQty": 3872.8,
    "excQty": 2722.3,
    "dtUnits": 18,
    "excUnits": 10,
    "dtFrHm": 19.45,
    "excFrHm": 19.66
  },
  {
    "date": "16/11",
    "isoDate": "2026-11-16",
    "day": "Sen",
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "dtQty": 10179.3,
    "excQty": 4230.4,
    "dtUnits": 31,
    "excUnits": 13,
    "dtFrHm": 19.11,
    "excFrHm": 19.72
  }
];

export const DT_DAILY_MATRIX = {
  "units": [
    "DT-076",
    "DT-077",
    "DT-065",
    "DT-069",
    "DT-078",
    "DT-027",
    "DT-063",
    "DT-075",
    "DT-023",
    "DT-073",
    "DT-068",
    "DT-030",
    "DT-066",
    "DT-070",
    "DT-026"
  ],
  "dates": [
    "16/11",
    "17/11",
    "18/11",
    "19/11",
    "20/11",
    "21/11",
    "22/11"
  ],
  "rows": [
    {
      "unit": "DT-076",
      "total": 1705.0,
      "values": [
        {
          "date": "16/11",
          "qty": 431.4
        },
        {
          "date": "17/11",
          "qty": 133.9
        },
        {
          "date": "18/11",
          "qty": 142.8
        },
        {
          "date": "19/11",
          "qty": 175.0
        },
        {
          "date": "20/11",
          "qty": 198.4
        },
        {
          "date": "21/11",
          "qty": 246.0
        },
        {
          "date": "22/11",
          "qty": 378.0
        }
      ]
    },
    {
      "unit": "DT-077",
      "total": 1606.0,
      "values": [
        {
          "date": "16/11",
          "qty": 376.6
        },
        {
          "date": "17/11",
          "qty": 160.6
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 267.7
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 440.6
        },
        {
          "date": "22/11",
          "qty": 360.1
        }
      ]
    },
    {
      "unit": "DT-065",
      "total": 1589.0,
      "values": [
        {
          "date": "16/11",
          "qty": 280.1
        },
        {
          "date": "17/11",
          "qty": 140.4
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 288.1
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 419.8
        },
        {
          "date": "22/11",
          "qty": 460.7
        }
      ]
    },
    {
      "unit": "DT-069",
      "total": 1501.0,
      "values": [
        {
          "date": "16/11",
          "qty": 172.1
        },
        {
          "date": "17/11",
          "qty": 266.8
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 209.5
        },
        {
          "date": "20/11",
          "qty": 186.0
        },
        {
          "date": "21/11",
          "qty": 243.7
        },
        {
          "date": "22/11",
          "qty": 422.5
        }
      ]
    },
    {
      "unit": "DT-078",
      "total": 1482.0,
      "values": [
        {
          "date": "16/11",
          "qty": 376.5
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 242.7
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 310.0
        },
        {
          "date": "21/11",
          "qty": 338.3
        },
        {
          "date": "22/11",
          "qty": 214.7
        }
      ]
    },
    {
      "unit": "DT-027",
      "total": 1414.0,
      "values": [
        {
          "date": "16/11",
          "qty": 151.7
        },
        {
          "date": "17/11",
          "qty": 234.4
        },
        {
          "date": "18/11",
          "qty": 106.8
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 225.5
        },
        {
          "date": "21/11",
          "qty": 288.5
        },
        {
          "date": "22/11",
          "qty": 407.6
        }
      ]
    },
    {
      "unit": "DT-063",
      "total": 1405.0,
      "values": [
        {
          "date": "16/11",
          "qty": 173.2
        },
        {
          "date": "17/11",
          "qty": 263.6
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 179.6
        },
        {
          "date": "20/11",
          "qty": 188.0
        },
        {
          "date": "21/11",
          "qty": 235.0
        },
        {
          "date": "22/11",
          "qty": 366.0
        }
      ]
    },
    {
      "unit": "DT-075",
      "total": 1396.0,
      "values": [
        {
          "date": "16/11",
          "qty": 160.0
        },
        {
          "date": "17/11",
          "qty": 158.6
        },
        {
          "date": "18/11",
          "qty": 145.6
        },
        {
          "date": "19/11",
          "qty": 103.0
        },
        {
          "date": "20/11",
          "qty": 173.0
        },
        {
          "date": "21/11",
          "qty": 261.6
        },
        {
          "date": "22/11",
          "qty": 394.4
        }
      ]
    },
    {
      "unit": "DT-023",
      "total": 1394.0,
      "values": [
        {
          "date": "16/11",
          "qty": 458.2
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 296.3
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 305.4
        },
        {
          "date": "22/11",
          "qty": 334.5
        }
      ]
    },
    {
      "unit": "DT-073",
      "total": 1384.0,
      "values": [
        {
          "date": "16/11",
          "qty": 255.6
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 249.3
        },
        {
          "date": "19/11",
          "qty": 173.2
        },
        {
          "date": "20/11",
          "qty": 165.3
        },
        {
          "date": "21/11",
          "qty": 168.3
        },
        {
          "date": "22/11",
          "qty": 372.2
        }
      ]
    },
    {
      "unit": "DT-068",
      "total": 1379.0,
      "values": [
        {
          "date": "16/11",
          "qty": 198.9
        },
        {
          "date": "17/11",
          "qty": 196.7
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 195.1
        },
        {
          "date": "20/11",
          "qty": 205.2
        },
        {
          "date": "21/11",
          "qty": 180.8
        },
        {
          "date": "22/11",
          "qty": 402.1
        }
      ]
    },
    {
      "unit": "DT-030",
      "total": 1368.0,
      "values": [
        {
          "date": "16/11",
          "qty": 159.1
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 315.3
        },
        {
          "date": "19/11",
          "qty": 123.7
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 412.0
        },
        {
          "date": "22/11",
          "qty": 357.7
        }
      ]
    },
    {
      "unit": "DT-066",
      "total": 1364.0,
      "values": [
        {
          "date": "16/11",
          "qty": 348.6
        },
        {
          "date": "17/11",
          "qty": 176.9
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 193.5
        },
        {
          "date": "20/11",
          "qty": 179.4
        },
        {
          "date": "21/11",
          "qty": 0.0
        },
        {
          "date": "22/11",
          "qty": 466.0
        }
      ]
    },
    {
      "unit": "DT-070",
      "total": 1362.0,
      "values": [
        {
          "date": "16/11",
          "qty": 238.1
        },
        {
          "date": "17/11",
          "qty": 140.8
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 192.2
        },
        {
          "date": "20/11",
          "qty": 266.4
        },
        {
          "date": "21/11",
          "qty": 196.6
        },
        {
          "date": "22/11",
          "qty": 327.8
        }
      ]
    },
    {
      "unit": "DT-026",
      "total": 1321.0,
      "values": [
        {
          "date": "16/11",
          "qty": 124.0
        },
        {
          "date": "17/11",
          "qty": 188.8
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 248.0
        },
        {
          "date": "20/11",
          "qty": 184.3
        },
        {
          "date": "21/11",
          "qty": 274.1
        },
        {
          "date": "22/11",
          "qty": 301.7
        }
      ]
    }
  ],
  "maxQty": 466.0,
  "daysBack": 7
};
export const EXC_DAILY_MATRIX = {
  "units": [
    "EXC-026",
    "EXC-014",
    "EXC-028",
    "EXC-027",
    "EXC-032",
    "EXC-024",
    "EXC-031",
    "EXC-023",
    "EXC-030",
    "EXC-029",
    "EXC-001",
    "EXC-025",
    "EXC-012",
    "EXC-022"
  ],
  "dates": [
    "16/11",
    "17/11",
    "18/11",
    "19/11",
    "20/11",
    "21/11",
    "22/11"
  ],
  "rows": [
    {
      "unit": "EXC-026",
      "total": 2215.0,
      "values": [
        {
          "date": "16/11",
          "qty": 125.0
        },
        {
          "date": "17/11",
          "qty": 550.0
        },
        {
          "date": "18/11",
          "qty": 153.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 350.0
        },
        {
          "date": "21/11",
          "qty": 402.0
        },
        {
          "date": "22/11",
          "qty": 635.0
        }
      ]
    },
    {
      "unit": "EXC-014",
      "total": 2034.0,
      "values": [
        {
          "date": "16/11",
          "qty": 133.0
        },
        {
          "date": "17/11",
          "qty": 465.0
        },
        {
          "date": "18/11",
          "qty": 157.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 264.0
        },
        {
          "date": "21/11",
          "qty": 354.0
        },
        {
          "date": "22/11",
          "qty": 661.0
        }
      ]
    },
    {
      "unit": "EXC-028",
      "total": 1311.0,
      "values": [
        {
          "date": "16/11",
          "qty": 81.0
        },
        {
          "date": "17/11",
          "qty": 261.0
        },
        {
          "date": "18/11",
          "qty": 150.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 249.0
        },
        {
          "date": "21/11",
          "qty": 210.0
        },
        {
          "date": "22/11",
          "qty": 360.0
        }
      ]
    },
    {
      "unit": "EXC-027",
      "total": 1070.0,
      "values": [
        {
          "date": "16/11",
          "qty": 369.0
        },
        {
          "date": "17/11",
          "qty": 220.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 0.0
        },
        {
          "date": "22/11",
          "qty": 481.0
        }
      ]
    },
    {
      "unit": "EXC-032",
      "total": 902.0,
      "values": [
        {
          "date": "16/11",
          "qty": 90.0
        },
        {
          "date": "17/11",
          "qty": 142.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 155.0
        },
        {
          "date": "20/11",
          "qty": 110.0
        },
        {
          "date": "21/11",
          "qty": 152.0
        },
        {
          "date": "22/11",
          "qty": 253.0
        }
      ]
    },
    {
      "unit": "EXC-024",
      "total": 873.0,
      "values": [
        {
          "date": "16/11",
          "qty": 91.0
        },
        {
          "date": "17/11",
          "qty": 114.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 160.0
        },
        {
          "date": "20/11",
          "qty": 100.0
        },
        {
          "date": "21/11",
          "qty": 171.0
        },
        {
          "date": "22/11",
          "qty": 237.0
        }
      ]
    },
    {
      "unit": "EXC-031",
      "total": 848.0,
      "values": [
        {
          "date": "16/11",
          "qty": 0.0
        },
        {
          "date": "17/11",
          "qty": 225.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 151.0
        },
        {
          "date": "20/11",
          "qty": 94.0
        },
        {
          "date": "21/11",
          "qty": 128.0
        },
        {
          "date": "22/11",
          "qty": 250.0
        }
      ]
    },
    {
      "unit": "EXC-023",
      "total": 805.0,
      "values": [
        {
          "date": "16/11",
          "qty": 0.0
        },
        {
          "date": "17/11",
          "qty": 267.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 155.0
        },
        {
          "date": "20/11",
          "qty": 60.0
        },
        {
          "date": "21/11",
          "qty": 116.0
        },
        {
          "date": "22/11",
          "qty": 207.0
        }
      ]
    },
    {
      "unit": "EXC-030",
      "total": 639.0,
      "values": [
        {
          "date": "16/11",
          "qty": 0.0
        },
        {
          "date": "17/11",
          "qty": 148.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 192.6
        },
        {
          "date": "21/11",
          "qty": 0.0
        },
        {
          "date": "22/11",
          "qty": 298.0
        }
      ]
    },
    {
      "unit": "EXC-029",
      "total": 500.0,
      "values": [
        {
          "date": "16/11",
          "qty": 0.0
        },
        {
          "date": "17/11",
          "qty": 220.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 0.0
        },
        {
          "date": "22/11",
          "qty": 280.0
        }
      ]
    },
    {
      "unit": "EXC-001",
      "total": 475.0,
      "values": [
        {
          "date": "16/11",
          "qty": 69.0
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 161.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 95.0
        },
        {
          "date": "21/11",
          "qty": 0.0
        },
        {
          "date": "22/11",
          "qty": 150.0
        }
      ]
    },
    {
      "unit": "EXC-025",
      "total": 423.0,
      "values": [
        {
          "date": "16/11",
          "qty": 124.0
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 117.0
        },
        {
          "date": "22/11",
          "qty": 182.4
        }
      ]
    },
    {
      "unit": "EXC-012",
      "total": 373.0,
      "values": [
        {
          "date": "16/11",
          "qty": 137.0
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 101.3
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 135.0
        },
        {
          "date": "22/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-022",
      "total": 366.0,
      "values": [
        {
          "date": "16/11",
          "qty": 130.0
        },
        {
          "date": "17/11",
          "qty": 0.0
        },
        {
          "date": "18/11",
          "qty": 0.0
        },
        {
          "date": "19/11",
          "qty": 0.0
        },
        {
          "date": "20/11",
          "qty": 0.0
        },
        {
          "date": "21/11",
          "qty": 0.0
        },
        {
          "date": "22/11",
          "qty": 236.0
        }
      ]
    }
  ],
  "maxQty": 661.0,
  "daysBack": 7
};
export const DT_SCORECARD = [
  {
    "unit": "DT-076",
    "frHm": 18.85,
    "frKm": 1.13,
    "fuel": 1705.0,
    "records": 10,
    "hmTotal": 90.5,
    "kmTotal": 1514.0,
    "firstRefuel": false,
    "percentile": 67.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-077",
    "frHm": 18.43,
    "frKm": 1.1,
    "fuel": 1606.0,
    "records": 8,
    "hmTotal": 87.1,
    "kmTotal": 1459.0,
    "firstRefuel": false,
    "percentile": 52.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-065",
    "frHm": 19.36,
    "frKm": 1.18,
    "fuel": 1589.0,
    "records": 7,
    "hmTotal": 82.1,
    "kmTotal": 1342.0,
    "firstRefuel": false,
    "percentile": 79.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-069",
    "frHm": 19.61,
    "frKm": 1.1,
    "fuel": 1501.0,
    "records": 8,
    "hmTotal": 76.5,
    "kmTotal": 1360.0,
    "firstRefuel": false,
    "percentile": 88.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-078",
    "frHm": 18.48,
    "frKm": 1.14,
    "fuel": 1482.0,
    "records": 7,
    "hmTotal": 80.2,
    "kmTotal": 1299.0,
    "firstRefuel": false,
    "percentile": 55.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-027",
    "frHm": 19.89,
    "frKm": 1.19,
    "fuel": 1414.0,
    "records": 7,
    "hmTotal": 71.1,
    "kmTotal": 1188.0,
    "firstRefuel": false,
    "percentile": 97.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-063",
    "frHm": 19.36,
    "frKm": 1.13,
    "fuel": 1405.0,
    "records": 8,
    "hmTotal": 72.6,
    "kmTotal": 1247.0,
    "firstRefuel": false,
    "percentile": 79.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-075",
    "frHm": 19.75,
    "frKm": 1.18,
    "fuel": 1396.0,
    "records": 8,
    "hmTotal": 70.7,
    "kmTotal": 1182.0,
    "firstRefuel": false,
    "percentile": 91.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-023",
    "frHm": 19.78,
    "frKm": 1.11,
    "fuel": 1394.0,
    "records": 7,
    "hmTotal": 70.5,
    "kmTotal": 1252.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-073",
    "frHm": 18.8,
    "frKm": 1.11,
    "fuel": 1384.0,
    "records": 8,
    "hmTotal": 73.6,
    "kmTotal": 1251.0,
    "firstRefuel": false,
    "percentile": 64.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-068",
    "frHm": 17.79,
    "frKm": 1.2,
    "fuel": 1379.0,
    "records": 7,
    "hmTotal": 77.5,
    "kmTotal": 1148.0,
    "firstRefuel": false,
    "percentile": 24.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-030",
    "frHm": 19.26,
    "frKm": 1.17,
    "fuel": 1368.0,
    "records": 7,
    "hmTotal": 71.0,
    "kmTotal": 1169.0,
    "firstRefuel": false,
    "percentile": 73.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-066",
    "frHm": 19.46,
    "frKm": 2.94,
    "fuel": 1364.0,
    "records": 7,
    "hmTotal": 70.1,
    "kmTotal": 464.0,
    "firstRefuel": false,
    "percentile": 82.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-070",
    "frHm": 18.16,
    "frKm": 1.12,
    "fuel": 1362.0,
    "records": 7,
    "hmTotal": 75.0,
    "kmTotal": 1217.0,
    "firstRefuel": false,
    "percentile": 36.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-026",
    "frHm": 18.58,
    "frKm": 1.12,
    "fuel": 1321.0,
    "records": 6,
    "hmTotal": 71.1,
    "kmTotal": 1183.0,
    "firstRefuel": false,
    "percentile": 58.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-072",
    "frHm": 16.63,
    "frKm": 1.08,
    "fuel": 1301.0,
    "records": 6,
    "hmTotal": 78.2,
    "kmTotal": 1201.0,
    "firstRefuel": false,
    "percentile": 15.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-071",
    "frHm": 18.72,
    "frKm": 1.13,
    "fuel": 1286.0,
    "records": 7,
    "hmTotal": 68.7,
    "kmTotal": 1141.0,
    "firstRefuel": false,
    "percentile": 61.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-029",
    "frHm": 18.28,
    "frKm": 1.21,
    "fuel": 1256.0,
    "records": 7,
    "hmTotal": 68.7,
    "kmTotal": 1036.0,
    "firstRefuel": false,
    "percentile": 42.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-060",
    "frHm": 18.3,
    "frKm": 1.18,
    "fuel": 1252.0,
    "records": 6,
    "hmTotal": 68.4,
    "kmTotal": 1063.0,
    "firstRefuel": false,
    "percentile": 45.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-062",
    "frHm": 18.34,
    "frKm": 1.15,
    "fuel": 1232.0,
    "records": 5,
    "hmTotal": 67.2,
    "kmTotal": 1074.0,
    "firstRefuel": false,
    "percentile": 48.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-028",
    "frHm": 20.36,
    "frKm": 1.17,
    "fuel": 1212.0,
    "records": 6,
    "hmTotal": 59.5,
    "kmTotal": 1037.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-025",
    "frHm": 18.03,
    "frKm": 1.11,
    "fuel": 1201.0,
    "records": 6,
    "hmTotal": 66.6,
    "kmTotal": 1085.0,
    "firstRefuel": false,
    "percentile": 33.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-064",
    "frHm": 18.24,
    "frKm": 1.15,
    "fuel": 1158.0,
    "records": 7,
    "hmTotal": 63.5,
    "kmTotal": 1008.0,
    "firstRefuel": false,
    "percentile": 39.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-024",
    "frHm": 17.88,
    "frKm": 1.13,
    "fuel": 1141.0,
    "records": 6,
    "hmTotal": 63.8,
    "kmTotal": 1013.0,
    "firstRefuel": false,
    "percentile": 30.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-058",
    "frHm": 19.22,
    "frKm": 1.08,
    "fuel": 1134.0,
    "records": 5,
    "hmTotal": 59.0,
    "kmTotal": 1054.0,
    "firstRefuel": false,
    "percentile": 70.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-074",
    "frHm": 19.54,
    "frKm": 1.17,
    "fuel": 1112.0,
    "records": 6,
    "hmTotal": 56.9,
    "kmTotal": 954.0,
    "firstRefuel": false,
    "percentile": 85.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-019",
    "frHm": 17.88,
    "frKm": 1.16,
    "fuel": 1077.0,
    "records": 6,
    "hmTotal": 60.2,
    "kmTotal": 926.0,
    "firstRefuel": false,
    "percentile": 30.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-022",
    "frHm": 16.98,
    "frKm": 1.14,
    "fuel": 936.0,
    "records": 6,
    "hmTotal": 55.1,
    "kmTotal": 822.0,
    "firstRefuel": false,
    "percentile": 18.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-067",
    "frHm": 17.13,
    "frKm": 1.15,
    "fuel": 721.0,
    "records": 4,
    "hmTotal": 42.1,
    "kmTotal": 629.0,
    "firstRefuel": false,
    "percentile": 21.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-011",
    "frHm": 8.16,
    "frKm": 1.37,
    "fuel": 239.0,
    "records": 1,
    "hmTotal": 29.3,
    "kmTotal": 174.0,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-010",
    "frHm": 11.93,
    "frKm": 1.63,
    "fuel": 231.0,
    "records": 1,
    "hmTotal": 19.4,
    "kmTotal": 142.0,
    "firstRefuel": false,
    "percentile": 12.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-008",
    "frHm": 7.68,
    "frKm": 1.31,
    "fuel": 205.0,
    "records": 1,
    "hmTotal": 26.7,
    "kmTotal": 156.0,
    "firstRefuel": false,
    "percentile": 3.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-012",
    "frHm": 192.94,
    "frKm": 192.94,
    "fuel": 193.0,
    "records": 1,
    "hmTotal": 1.0,
    "kmTotal": 1.0,
    "firstRefuel": true,
    "percentile": 100,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-044",
    "frHm": 9.72,
    "frKm": 1.16,
    "fuel": 183.0,
    "records": 1,
    "hmTotal": 18.8,
    "kmTotal": 158.0,
    "firstRefuel": false,
    "percentile": 9.0,
    "quartile": "Q1 (Efisien)"
  }
];
export const EXC_SCORECARD = [
  {
    "unit": "EXC-026",
    "model": "SY365H",
    "frHm": 30.14,
    "frKm": 0,
    "fuel": 2215.0,
    "records": 7,
    "hmTotal": 73.5,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-014",
    "model": "SY365H",
    "frHm": 28.58,
    "frKm": 0,
    "fuel": 2034.0,
    "records": 7,
    "hmTotal": 71.2,
    "firstRefuel": false,
    "percentile": 93.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-028",
    "model": "SY215C",
    "frHm": 16.05,
    "frKm": 0,
    "fuel": 1311.0,
    "records": 7,
    "hmTotal": 81.7,
    "firstRefuel": false,
    "percentile": 43.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-027",
    "model": "SY365H",
    "frHm": 22.34,
    "frKm": 0,
    "fuel": 1070.0,
    "records": 3,
    "hmTotal": 47.9,
    "firstRefuel": false,
    "percentile": 79.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-032",
    "model": "SY215C",
    "frHm": 15.45,
    "frKm": 0,
    "fuel": 902.0,
    "records": 6,
    "hmTotal": 58.4,
    "firstRefuel": false,
    "percentile": 21.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-024",
    "model": "SY215C",
    "frHm": 15.47,
    "frKm": 0,
    "fuel": 873.0,
    "records": 6,
    "hmTotal": 56.4,
    "firstRefuel": false,
    "percentile": 29.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-031",
    "model": "SY215C",
    "frHm": 18.15,
    "frKm": 0,
    "fuel": 848.0,
    "records": 5,
    "hmTotal": 46.7,
    "firstRefuel": false,
    "percentile": 64.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-023",
    "model": "SY215C",
    "frHm": 17.09,
    "frKm": 0,
    "fuel": 805.0,
    "records": 5,
    "hmTotal": 47.1,
    "firstRefuel": false,
    "percentile": 57.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-030",
    "model": "SY215C",
    "frHm": 22.25,
    "frKm": 0,
    "fuel": 639.0,
    "records": 3,
    "hmTotal": 28.7,
    "firstRefuel": false,
    "percentile": 71.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-029",
    "model": "SY365H",
    "frHm": 25.37,
    "frKm": 0,
    "fuel": 500.0,
    "records": 2,
    "hmTotal": 19.7,
    "firstRefuel": false,
    "percentile": 86.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-001",
    "model": "XE215C",
    "frHm": 16.96,
    "frKm": 0,
    "fuel": 475.0,
    "records": 4,
    "hmTotal": 28.0,
    "firstRefuel": false,
    "percentile": 50.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-025",
    "model": "SY215C",
    "frHm": 14.26,
    "frKm": 0,
    "fuel": 423.0,
    "records": 3,
    "hmTotal": 29.7,
    "firstRefuel": false,
    "percentile": 14.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-012",
    "model": "SY215C",
    "frHm": 15.76,
    "frKm": 0,
    "fuel": 373.0,
    "records": 3,
    "hmTotal": 23.7,
    "firstRefuel": false,
    "percentile": 36.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-022",
    "model": "SY215C",
    "frHm": 13.92,
    "frKm": 0,
    "fuel": 366.0,
    "records": 2,
    "hmTotal": 26.3,
    "firstRefuel": false,
    "percentile": 7.0,
    "quartile": "Q1 (Efisien)"
  }
];

export const CATEGORY_BREAKDOWN = [
  {
    "cat": "Production",
    "qty": 51573.9,
    "records": 263,
    "units": 48,
    "frHm": 18.7,
    "avgPerRec": 196.1,
    "subBreakdown": [
      {
        "jenis": "DUMP TRUCK",
        "qty": 38739.6,
        "units": 34
      },
      {
        "jenis": "EXCAVATOR",
        "qty": 12834.3,
        "units": 14
      }
    ]
  },
  {
    "cat": "MHR",
    "qty": 4299.9,
    "records": 29,
    "units": 7,
    "frHm": 14.4,
    "avgPerRec": 148.3,
    "subBreakdown": [
      {
        "jenis": "MOTOR GRADER",
        "qty": 2454.2,
        "units": 2
      },
      {
        "jenis": "COMPACTOR",
        "qty": 894.5,
        "units": 2
      },
      {
        "jenis": "WHEEL LOADER",
        "qty": 593.6,
        "units": 2
      },
      {
        "jenis": "WATER TRUCK",
        "qty": 357.6,
        "units": 1
      }
    ]
  },
  {
    "cat": "Support",
    "qty": 1646.0,
    "records": 21,
    "units": 11,
    "frHm": 6.4,
    "avgPerRec": 78.4,
    "subBreakdown": [
      {
        "jenis": "TOYOTA HILUX",
        "qty": 746.6,
        "units": 5
      },
      {
        "jenis": "FUEL TRUCK",
        "qty": 298.2,
        "units": 1
      },
      {
        "jenis": "HUB",
        "qty": 215.0,
        "units": 1
      },
      {
        "jenis": "MANHOUL",
        "qty": 193.8,
        "units": 2
      },
      {
        "jenis": "GENSET",
        "qty": 166.0,
        "units": 1
      },
      {
        "jenis": "TOWER LAMP",
        "qty": 26.3,
        "units": 1
      }
    ]
  }
];
export const LOCATION_BREAKDOWN = [
  {
    "location": "Fuel Station",
    "qty": 43413.7,
    "records": 239,
    "units": 51,
    "avgPerRec": 181.6,
    "catMix": {
      "MHR": 3261.9,
      "Production": 38771.9,
      "Support": 1380.0
    }
  },
  {
    "location": "ETO",
    "qty": 7342.8,
    "records": 35,
    "units": 9,
    "avgPerRec": 209.8,
    "catMix": {
      "MHR": 1038.0,
      "Production": 6271.0,
      "Support": 33.8
    }
  },
  {
    "location": "Jetty",
    "qty": 3476.2,
    "records": 23,
    "units": 5,
    "avgPerRec": 151.1,
    "catMix": {
      "Production": 3428.0,
      "Support": 48.2
    }
  },
  {
    "location": "EFO",
    "qty": 2677.0,
    "records": 13,
    "units": 7,
    "avgPerRec": 205.9,
    "catMix": {
      "Production": 2659.0,
      "Support": 18.0
    }
  },
  {
    "location": "Mess TMI",
    "qty": 610.0,
    "records": 3,
    "units": 3,
    "avgPerRec": 203.3,
    "catMix": {
      "Production": 444.0,
      "Support": 166.0
    }
  }
];
export const SHIFT_ANALYSIS = [
  {
    "shift": "DS",
    "qty": 56456.3,
    "records": 306,
    "units": 64,
    "avgPerRec": 184.5
  },
  {
    "shift": "NS",
    "qty": 1063.4,
    "records": 7,
    "units": 6,
    "avgPerRec": 151.9
  }
];
export const OPERATORS = [
  {
    "operator": "Swengly Melkhior Bulamare",
    "refuels": 7,
    "qty": 1394.5,
    "avgPerRec": 199.2,
    "units": 1
  },
  {
    "operator": "Fikram",
    "refuels": 7,
    "qty": 1364.4,
    "avgPerRec": 194.9,
    "units": 1
  },
  {
    "operator": "Zulkifli Mayang",
    "refuels": 8,
    "qty": 1352.1,
    "avgPerRec": 169.0,
    "units": 2
  },
  {
    "operator": "Gerson Manu",
    "refuels": 6,
    "qty": 1321.1,
    "avgPerRec": 220.2,
    "units": 1
  },
  {
    "operator": "Robi Menden",
    "refuels": 4,
    "qty": 1178.0,
    "avgPerRec": 294.5,
    "units": 1
  },
  {
    "operator": "Muh. Junaedi",
    "refuels": 5,
    "qty": 1134.0,
    "avgPerRec": 226.8,
    "units": 1
  },
  {
    "operator": "Wahyu Fikriansyah",
    "refuels": 6,
    "qty": 1111.8,
    "avgPerRec": 185.3,
    "units": 1
  },
  {
    "operator": "La Ode Hasrul Anwar",
    "refuels": 7,
    "qty": 1081.4,
    "avgPerRec": 154.5,
    "units": 1
  },
  {
    "operator": "I Komang Tri Sastrawan",
    "refuels": 3,
    "qty": 1070.0,
    "avgPerRec": 356.7,
    "units": 1
  },
  {
    "operator": "Pande Sanjaya Putra",
    "refuels": 5,
    "qty": 1066.7,
    "avgPerRec": 213.3,
    "units": 1
  }
];
export const ANOMALIES = [
  {
    "id": "ANO-01",
    "type": "STOCK",
    "unit": "STOCK SITE BPSP",
    "date": "16–22 Nov",
    "issue": "Tidak ada penerimaan stock-in sepanjang minggu (0 L vs 126.000 L base week). Stok turun −57.520 L dari 122.473 L menjadi 64.953 L (runway ~7,9 hari @ rata-rata aktual, namun ~4,2 hari jika puncak 15.286 L/hari berlanjut).",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-02",
    "type": "OPERASI",
    "unit": "FLEET SITE BPSP",
    "date": "18 & 22 Nov",
    "issue": "Fluktuasi konsumsi harian tajam: turun ke titik terendah 4.094 L pada 18 Nov lalu melonjak hampir 4× lipat ke puncak 15.286 L pada 22 Nov (73 refuel, 52 unit aktif). Total konsumsi fleet naik +20,0% WoW.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-03",
    "type": "UNIT",
    "unit": "DT-012 / WHL-003 / MHL-001",
    "date": "18–22 Nov",
    "issue": "3 unit mencatat FIRST REFUELING: WHL-003 (188,83 L, 18 Nov), MHL-001 (48,91 L, 19 Nov), dan DT-012 (192,94 L, 22 Nov dengan HM_diff 1,0 jam sehingga FR terbaca 192,94 L/HM dan dikecualikan dari kuartil normal).",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-04",
    "type": "UNIT",
    "unit": "DT-008 / DT-011 / DT-044 / DT-010",
    "date": "16–22 Nov",
    "issue": "Anomali FR rendah DT (< 12 L/HM) pada HM_diff lebar: DT-008 (7,68 L/HM, HM_diff 26,7 jam, 22 Nov), DT-011 (8,16 L/HM, HM_diff 29,3 jam, 22 Nov), DT-044 (9,72 L/HM, HM_diff 18,8 jam, 16 Nov), DT-010 (11,93 L/HM, 16 Nov). Indikasi missed-refuel atau partial top-up.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-05",
    "type": "SUPPORT",
    "unit": "HUB",
    "date": "21 Nov",
    "issue": "Unit HUB mencatat 1 refuel sebesar 215,00 L pada 21 Nov di Fuel Station (dialokasikan ke kategori Support operasional). Tidak ada transaksi inter-company PT. MPS minggu ini (0 L).",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-06",
    "type": "DATA",
    "unit": "TOYOTA HILUX (LV) & SUPPORT",
    "date": "16–22 Nov",
    "issue": "16 transaksi HM_diff <= 0 terutama kendaraan LV/Support yang menggunakan odometer (KM). Tidak ada anomali integritas data.",
    "severity": "INFO",
    "status": "CLOSED"
  }
];
export const DATA_QUALITY = {
  "totalRecords": 313,
  "missingHM": 0,
  "missingKM": 0,
  "zeroOrNegHM": 16,
  "hmOver50": 0,
  "zeroOrNegKM": 94,
  "missingOperator": 0,
  "missingLocation": 0,
  "bulkRows": 0,
  "remarkFilled": 313,
  "completePct": 99.8
};
export const STOCK_SUMMARY = {
  "startStock": 122472.52,
  "endStock": 64952.78,
  "minStock": 64952.78,
  "minStockDate": "22/11",
  "totalInRecorded": 0.0,
  "totalInCurrWeekRecorded": 0.0,
  "totalOutGross": 57519.74,
  "bpspLoanIn": 0,
  "bpspRepayOutPrev": 0,
  "bpspRepayOutCurr": 0,
  "totalInVendorOnly": 0.0,
  "totalInCurrWeekVendorOnly": 0.0,
  "totalOutFleetNet": 57519.74,
  "netChange": -57519.74,
  "netChangeFleet": -57519.74,
  "stockInEvents": [],
  "bpspEvents": []
};
export const STOCK_DATA = [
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
  },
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
  }
];
export const VENDORS = [];
export const INTER_COMPANY = {
  "note": "Tidak ada transaksi inter-company eksternal (PT. MPS / PT. KFM = 0 L) sepanjang 16–22 Nov, sehingga Gross Ledger sama persis dengan Fleet Ops. Transaksi HUB (215,0 L pada 21 Nov) masuk kategori Support operasional.",
  "events": []
};
export const LOCATION_COLORS = [
  C.accent,
  C.gold,
  C.good,
  C.amber,
  C.muted,
  C.violet,
];
