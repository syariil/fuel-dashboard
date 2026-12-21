// AUTO-GENERATED — Analisis Fuel Site BPSP
// Source: fuel.xlsx stock-out + stock-in (verified 2026-12-21)
// Base week (prev): 2026-12-07 → 2026-12-13 (7–13 Des)
// Curr week (new):  2026-12-14 → 2026-12-20 (14–20 Des)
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
export const WEEK_NEW = "14–20 Des";
export const WEEK_PREV = "7–13 Des";
export const PERIOD_START = "2026-12-14";
export const PERIOD_END = "2026-12-20";
export const PERIOD_PREV_START = "2026-12-07";
export const PERIOD_PREV_END = "2026-12-13";
export const PERIOD_CURR_START = "2026-12-14";
export const PERIOD_CURR_END = "2026-12-20";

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
    "isoDate": "2026-12-07",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-08",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-09",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-10",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-11",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-12",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-13",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-14",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-15",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-16",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-17",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-18",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-19",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-20",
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
  "totalWeekGross": 47051.96,
  "totalPrevWeekGross": 87551.03,
  "wowGross": -46.26,
  "totalWeekFleet": 46953.97,
  "totalPrevWeekFleet": 87551.03,
  "wowFleet": -46.37,
  "totalWeekNet": 46953.97,
  "totalPrevWeekNet": 87551.03,
  "wowNet": -46.37,
  "fleetRateGross": 6721.7,
  "fleetRatePrevGross": 12507.3,
  "fleetRateFleet": 6707.7,
  "fleetRatePrevFleet": 12507.3,
  "dtFrHm": 15.42,
  "dtFrKm": 1.038,
  "excFrHm": 19.16,
  "currentStock": 32096.24,
  "runwayDaysLow": 3.8,
  "runwayDaysHigh": 4.8,
  "fullOpsAvg": 6707.7,
  "activeDaysCurr": 7,
  "activeDaysPrev": 7,
  "activeUnitsCurr": 66,
  "activeUnitsPrev": 71,
  "recordsCurr": 258,
  "recordsPrev": 452,
  "estCostIdr": 0,
  "bpspNote": "BPSP loan CLOSED. Gross = as-recorded. Fleet = exclude interco (PT. MPS). HUB masuk Support."
};
export const EXECUTIVE = {
  "headline": "Konsumsi turun tajam ke 47.052 L gross (−46,3% WoW vs 87.551 L) dan 46.954 L fleet (−46,4% WoW; rata-rata 6.708 L/hari, interco PT. MPS 98 L, HUB 0 L) akibat penjatahan DT (150 L pada 16–17 Des & 100 L pada 18 Des) serta STOP PRODUKSI mulai 19 Des (kegiatan hanya perapian dome: 1.155 L pada 19 Des & 197 L EXC-033 pada 20 Des). Efek partial refuel membuat FR Dump Truck terbaca turun semu ke 15,42 L/HM (dari 17,31), sedangkan FR Excavator stabil di 19,16 L/HM (dari 20,08). Pasokan 65.000 L dari PT. Central Oil Indonesia Nicon (45.000 L) dan vendor baru PT. Junama Inti Karma (20.000 L) memulihkan stok akhir ke 32.096 L (+17.948 L net change dari 14.148 L; sempat menyentuh 181 L pada 17 Des; runway ~4,8 hari, Risk MEDIUM — masih di bawah ROP 45.000 L).",
  "riskLevel": "MEDIUM",
  "keyPoints": [
    "⛽ Stok pulih ke 32.096 L (+17.948 L net change; sempat 181 L tgl 17 Des) berkat suplai 65.000 L (Central Oil 45k + Junama Inti Karma 20k)",
    "🛑 Stop produksi mulai 19 Des (hanya perapian dome: 1.155 L tgl 19 & 197 L tgl 20) + rationing 16–18 Des → fleet −46,4% WoW",
    "⚠️ FR DT 15,42 L/HM (efek partial refuel 100–150 L) & FR EXC 19,16 L/HM (dari 20,08 base week)",
    "🚛 Unit aktif 66 (−5 vs 71 base week); interco PT. MPS 98 L (16 & 19 Des), HUB 0 L"
  ],
  "dtEfficiency": {
    "avg": 15.42,
    "best": {
      "unit": "DT-064",
      "frHm": 14.04
    },
    "worst": {
      "unit": "DT-077",
      "frHm": 18.54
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
    "date": "7/12",
    "isoDate": "2026-12-07",
    "day": "Sen",
    "dayIdx": 0,
    "week": "prev",
    "prod": 16989.3,
    "mhr": 979.3,
    "supp": 249.6,
    "interco": 0.0,
    "total": 18218.1,
    "fleet": 18218.2,
    "records": 96,
    "units": 59,
    "mode": "FULL"
  },
  {
    "date": "8/12",
    "isoDate": "2026-12-08",
    "day": "Sel",
    "dayIdx": 1,
    "week": "prev",
    "prod": 12407.9,
    "mhr": 475.1,
    "supp": 306.0,
    "interco": 0.0,
    "total": 13189.0,
    "fleet": 13189.0,
    "records": 59,
    "units": 50,
    "mode": "FULL"
  },
  {
    "date": "9/12",
    "isoDate": "2026-12-09",
    "day": "Rab",
    "dayIdx": 2,
    "week": "prev",
    "prod": 11420.8,
    "mhr": 1400.6,
    "supp": 190.8,
    "interco": 0.0,
    "total": 13012.2,
    "fleet": 13012.2,
    "records": 63,
    "units": 53,
    "mode": "FULL"
  },
  {
    "date": "10/12",
    "isoDate": "2026-12-10",
    "day": "Kam",
    "dayIdx": 3,
    "week": "prev",
    "prod": 14770.0,
    "mhr": 770.5,
    "supp": 790.8,
    "interco": 0.0,
    "total": 16331.4,
    "fleet": 16331.3,
    "records": 83,
    "units": 56,
    "mode": "FULL"
  },
  {
    "date": "11/12",
    "isoDate": "2026-12-11",
    "day": "Jum",
    "dayIdx": 4,
    "week": "prev",
    "prod": 4119.8,
    "mhr": 616.7,
    "supp": 38.6,
    "interco": 0.0,
    "total": 4775.2,
    "fleet": 4775.1,
    "records": 27,
    "units": 27,
    "mode": "FULL"
  },
  {
    "date": "12/12",
    "isoDate": "2026-12-12",
    "day": "Sab",
    "dayIdx": 5,
    "week": "prev",
    "prod": 7250.6,
    "mhr": 698.2,
    "supp": 373.1,
    "interco": 0.0,
    "total": 8321.9,
    "fleet": 8321.9,
    "records": 52,
    "units": 45,
    "mode": "FULL"
  },
  {
    "date": "13/12",
    "isoDate": "2026-12-13",
    "day": "Min",
    "dayIdx": 6,
    "week": "prev",
    "prod": 13136.6,
    "mhr": 411.5,
    "supp": 155.1,
    "interco": 0.0,
    "total": 13703.2,
    "fleet": 13703.2,
    "records": 72,
    "units": 52,
    "mode": "FULL"
  },
  {
    "date": "14/12",
    "isoDate": "2026-12-14",
    "day": "Sen",
    "dayIdx": 0,
    "week": "curr",
    "prod": 13870.0,
    "mhr": 971.0,
    "supp": 172.3,
    "interco": 0.0,
    "total": 15013.3,
    "fleet": 15013.3,
    "records": 73,
    "units": 47,
    "mode": "FULL"
  },
  {
    "date": "15/12",
    "isoDate": "2026-12-15",
    "day": "Sel",
    "dayIdx": 1,
    "week": "curr",
    "prod": 7925.8,
    "mhr": 916.8,
    "supp": 173.7,
    "interco": 0.0,
    "total": 9016.3,
    "fleet": 9016.3,
    "records": 52,
    "units": 48,
    "mode": "FULL"
  },
  {
    "date": "16/12",
    "isoDate": "2026-12-16",
    "day": "Rab",
    "dayIdx": 2,
    "week": "curr",
    "prod": 8329.8,
    "mhr": 911.6,
    "supp": 565.2,
    "interco": 42.0,
    "total": 9848.5,
    "fleet": 9806.6,
    "records": 55,
    "units": 50,
    "mode": "FULL"
  },
  {
    "date": "17/12",
    "isoDate": "2026-12-17",
    "day": "Kam",
    "dayIdx": 3,
    "week": "curr",
    "prod": 7429.7,
    "mhr": 424.9,
    "supp": 234.7,
    "interco": 0.0,
    "total": 8089.4,
    "fleet": 8089.3,
    "records": 51,
    "units": 42,
    "mode": "FULL"
  },
  {
    "date": "18/12",
    "isoDate": "2026-12-18",
    "day": "Jum",
    "dayIdx": 4,
    "week": "curr",
    "prod": 2853.2,
    "mhr": 778.5,
    "supp": 101.0,
    "interco": 0.0,
    "total": 3732.7,
    "fleet": 3732.7,
    "records": 18,
    "units": 18,
    "mode": "FULL"
  },
  {
    "date": "19/12",
    "isoDate": "2026-12-19",
    "day": "Sab",
    "dayIdx": 5,
    "week": "curr",
    "prod": 1098.8,
    "mhr": 0.0,
    "supp": 0.0,
    "interco": 56.0,
    "total": 1154.8,
    "fleet": 1098.8,
    "records": 8,
    "units": 8,
    "mode": "FULL"
  },
  {
    "date": "20/12",
    "isoDate": "2026-12-20",
    "day": "Min",
    "dayIdx": 6,
    "week": "curr",
    "prod": 197.0,
    "mhr": 0.0,
    "supp": 0.0,
    "interco": 0.0,
    "total": 197.0,
    "fleet": 197.0,
    "records": 1,
    "units": 1,
    "mode": "FULL"
  }
];
export const FORECAST = {
  "history": [
    {
      "date": "7/12",
      "isoDate": "2026-12-07",
      "day": "Sen",
      "week": "prev",
      "actual": 18218.1,
      "ma7": 18218.1
    },
    {
      "date": "8/12",
      "isoDate": "2026-12-08",
      "day": "Sel",
      "week": "prev",
      "actual": 13189.0,
      "ma7": 15703.5
    },
    {
      "date": "9/12",
      "isoDate": "2026-12-09",
      "day": "Rab",
      "week": "prev",
      "actual": 13012.2,
      "ma7": 14806.4
    },
    {
      "date": "10/12",
      "isoDate": "2026-12-10",
      "day": "Kam",
      "week": "prev",
      "actual": 16331.4,
      "ma7": 15187.7
    },
    {
      "date": "11/12",
      "isoDate": "2026-12-11",
      "day": "Jum",
      "week": "prev",
      "actual": 4775.2,
      "ma7": 13105.2
    },
    {
      "date": "12/12",
      "isoDate": "2026-12-12",
      "day": "Sab",
      "week": "prev",
      "actual": 8321.9,
      "ma7": 12308.0
    },
    {
      "date": "13/12",
      "isoDate": "2026-12-13",
      "day": "Min",
      "week": "prev",
      "actual": 13703.2,
      "ma7": 12507.3
    },
    {
      "date": "14/12",
      "isoDate": "2026-12-14",
      "day": "Sen",
      "week": "curr",
      "actual": 15013.3,
      "ma7": 12049.5
    },
    {
      "date": "15/12",
      "isoDate": "2026-12-15",
      "day": "Sel",
      "week": "curr",
      "actual": 9016.3,
      "ma7": 11453.4
    },
    {
      "date": "16/12",
      "isoDate": "2026-12-16",
      "day": "Rab",
      "week": "curr",
      "actual": 9848.5,
      "ma7": 11001.4
    },
    {
      "date": "17/12",
      "isoDate": "2026-12-17",
      "day": "Kam",
      "week": "curr",
      "actual": 8089.4,
      "ma7": 9824.0
    },
    {
      "date": "18/12",
      "isoDate": "2026-12-18",
      "day": "Jum",
      "week": "curr",
      "actual": 3732.7,
      "ma7": 9675.0
    },
    {
      "date": "19/12",
      "isoDate": "2026-12-19",
      "day": "Sab",
      "week": "curr",
      "actual": 1154.8,
      "ma7": 8651.2
    },
    {
      "date": "20/12",
      "isoDate": "2026-12-20",
      "day": "Min",
      "week": "curr",
      "actual": 197.0,
      "ma7": 6721.7
    }
  ],
  "forecast": [
    {
      "date": "21/12",
      "isoDate": "2026-12-21",
      "projected": 8000.0
    },
    {
      "date": "22/12",
      "isoDate": "2026-12-22",
      "projected": 8000.0
    },
    {
      "date": "23/12",
      "isoDate": "2026-12-23",
      "projected": 8000.0
    },
    {
      "date": "24/12",
      "isoDate": "2026-12-24",
      "projected": 8000.0
    },
    {
      "date": "25/12",
      "isoDate": "2026-12-25",
      "projected": 8000.0
    },
    {
      "date": "26/12",
      "isoDate": "2026-12-26",
      "projected": 8000.0
    },
    {
      "date": "27/12",
      "isoDate": "2026-12-27",
      "projected": 8000.0
    }
  ]
};
export const WEEK_COMPARISON = {
  "prev": {
    "label": "7–13 Des",
    "total": 87551.03,
    "fleet": 87551.03,
    "avgDaily": 12507.3,
    "avgFleetDaily": 12507.3,
    "records": 452,
    "units": 71,
    "activeDays": 7,
    "prod": 80095.0,
    "mhr": 5352.0,
    "supp": 2103.9,
    "interco": 0.0,
    "dtQty": 53856.5,
    "excQty": 26238.5,
    "dtFrHm": 17.31,
    "excFrHm": 20.08,
    "bpspRepay": 0
  },
  "curr": {
    "label": "14–20 Des",
    "total": 47051.96,
    "fleet": 46953.97,
    "avgDaily": 6721.7,
    "avgFleetDaily": 6707.7,
    "records": 258,
    "units": 66,
    "activeDays": 7,
    "prod": 41704.3,
    "mhr": 4002.8,
    "supp": 1246.8,
    "interco": 98.0,
    "dtQty": 26193.7,
    "excQty": 15510.6,
    "dtFrHm": 15.42,
    "excFrHm": 19.16,
    "bpspRepay": 0
  },
  "deltas": {
    "total": -46.26,
    "fleet": -46.37,
    "avgDaily": -46.26,
    "records": -42.92,
    "units": -7.04,
    "prod": -47.93,
    "mhr": -25.21,
    "supp": -40.74,
    "dtQty": -51.36,
    "excQty": -40.89,
    "dtFrHm": -10.92,
    "excFrHm": -4.58
  }
};
export const DOW_COMPARISON = [
  {
    "day": "Sen",
    "dayIdx": 0,
    "prev": 18218.1,
    "curr": 15013.3,
    "delta": -17.6
  },
  {
    "day": "Sel",
    "dayIdx": 1,
    "prev": 13189.0,
    "curr": 9016.3,
    "delta": -31.6
  },
  {
    "day": "Rab",
    "dayIdx": 2,
    "prev": 13012.2,
    "curr": 9848.5,
    "delta": -24.3
  },
  {
    "day": "Kam",
    "dayIdx": 3,
    "prev": 16331.4,
    "curr": 8089.4,
    "delta": -50.5
  },
  {
    "day": "Jum",
    "dayIdx": 4,
    "prev": 4775.2,
    "curr": 3732.7,
    "delta": -21.8
  },
  {
    "day": "Sab",
    "dayIdx": 5,
    "prev": 8321.9,
    "curr": 1154.8,
    "delta": -86.1
  },
  {
    "day": "Min",
    "dayIdx": 6,
    "prev": 13703.1,
    "curr": 197.0,
    "delta": -98.6
  }
];
export const DAILY_FLEET_TREND = [
  {
    "date": "7/12",
    "isoDate": "2026-12-07",
    "day": "Sen",
    "week": "prev",
    "dtQty": 11353.3,
    "excQty": 5636.0,
    "dtUnits": 34,
    "excUnits": 15,
    "dtFrHm": 18.02,
    "excFrHm": 20.99
  },
  {
    "date": "8/12",
    "isoDate": "2026-12-08",
    "day": "Sel",
    "week": "prev",
    "dtQty": 7763.9,
    "excQty": 4644.0,
    "dtUnits": 29,
    "excUnits": 16,
    "dtFrHm": 18.25,
    "excFrHm": 20.3
  },
  {
    "date": "9/12",
    "isoDate": "2026-12-09",
    "day": "Rab",
    "week": "prev",
    "dtQty": 7263.7,
    "excQty": 4157.0,
    "dtUnits": 30,
    "excUnits": 13,
    "dtFrHm": 16.83,
    "excFrHm": 20.25
  },
  {
    "date": "10/12",
    "isoDate": "2026-12-10",
    "day": "Kam",
    "week": "prev",
    "dtQty": 9945.0,
    "excQty": 4825.0,
    "dtUnits": 31,
    "excUnits": 15,
    "dtFrHm": 17.32,
    "excFrHm": 18.49
  },
  {
    "date": "11/12",
    "isoDate": "2026-12-11",
    "day": "Jum",
    "week": "prev",
    "dtQty": 2899.8,
    "excQty": 1220.0,
    "dtUnits": 16,
    "excUnits": 6,
    "dtFrHm": 16.72,
    "excFrHm": 22.96
  },
  {
    "date": "12/12",
    "isoDate": "2026-12-12",
    "day": "Sab",
    "week": "prev",
    "dtQty": 5502.6,
    "excQty": 1748.0,
    "dtUnits": 26,
    "excUnits": 9,
    "dtFrHm": 15.93,
    "excFrHm": 20.31
  },
  {
    "date": "13/12",
    "isoDate": "2026-12-13",
    "day": "Min",
    "week": "prev",
    "dtQty": 9128.1,
    "excQty": 4008.5,
    "dtUnits": 31,
    "excUnits": 14,
    "dtFrHm": 17.17,
    "excFrHm": 19.62
  },
  {
    "date": "14/12",
    "isoDate": "2026-12-14",
    "day": "Sen",
    "week": "curr",
    "dtQty": 10966.0,
    "excQty": 2904.0,
    "dtUnits": 29,
    "excUnits": 10,
    "dtFrHm": 19.54,
    "excFrHm": 18.32
  },
  {
    "date": "15/12",
    "isoDate": "2026-12-15",
    "day": "Sel",
    "week": "curr",
    "dtQty": 4958.0,
    "excQty": 2967.8,
    "dtUnits": 25,
    "excUnits": 13,
    "dtFrHm": 17.78,
    "excFrHm": 18.69
  },
  {
    "date": "16/12",
    "isoDate": "2026-12-16",
    "day": "Rab",
    "week": "curr",
    "dtQty": 4229.1,
    "excQty": 4100.7,
    "dtUnits": 26,
    "excUnits": 14,
    "dtFrHm": 11.1,
    "excFrHm": 19.43
  },
  {
    "date": "17/12",
    "isoDate": "2026-12-17",
    "day": "Kam",
    "week": "curr",
    "dtQty": 4202.6,
    "excQty": 3227.1,
    "dtUnits": 23,
    "excUnits": 11,
    "dtFrHm": 12.41,
    "excFrHm": 19.26
  },
  {
    "date": "18/12",
    "isoDate": "2026-12-18",
    "day": "Jum",
    "week": "curr",
    "dtQty": 939.2,
    "excQty": 1914.0,
    "dtUnits": 7,
    "excUnits": 6,
    "dtFrHm": 13.19,
    "excFrHm": 22.06
  },
  {
    "date": "19/12",
    "isoDate": "2026-12-19",
    "day": "Sab",
    "week": "curr",
    "dtQty": 898.8,
    "excQty": 200.0,
    "dtUnits": 6,
    "excUnits": 1,
    "dtFrHm": 13.32,
    "excFrHm": 14.89
  },
  {
    "date": "20/12",
    "isoDate": "2026-12-20",
    "day": "Min",
    "week": "curr",
    "dtQty": 0.0,
    "excQty": 197.0,
    "dtUnits": 0,
    "excUnits": 1,
    "dtFrHm": 0.0,
    "excFrHm": 14.75
  }
];

export const DT_DAILY_MATRIX = {
  "units": [
    "DT-071",
    "DT-026",
    "DT-075",
    "DT-067",
    "DT-070",
    "DT-063",
    "DT-073",
    "DT-077",
    "DT-019",
    "DT-078",
    "DT-066",
    "DT-058",
    "DT-062",
    "DT-068",
    "DT-029"
  ],
  "dates": [
    "14/12",
    "15/12",
    "16/12",
    "17/12",
    "18/12",
    "19/12",
    "20/12"
  ],
  "rows": [
    {
      "unit": "DT-071",
      "total": 1243.0,
      "values": [
        {
          "date": "14/12",
          "qty": 467.9
        },
        {
          "date": "15/12",
          "qty": 225.1
        },
        {
          "date": "16/12",
          "qty": 150.0
        },
        {
          "date": "17/12",
          "qty": 300.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 100.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-026",
      "total": 1159.0,
      "values": [
        {
          "date": "14/12",
          "qty": 409.2
        },
        {
          "date": "15/12",
          "qty": 195.3
        },
        {
          "date": "16/12",
          "qty": 153.9
        },
        {
          "date": "17/12",
          "qty": 150.0
        },
        {
          "date": "18/12",
          "qty": 250.7
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-075",
      "total": 1140.0,
      "values": [
        {
          "date": "14/12",
          "qty": 429.9
        },
        {
          "date": "15/12",
          "qty": 132.6
        },
        {
          "date": "16/12",
          "qty": 277.1
        },
        {
          "date": "17/12",
          "qty": 300.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-067",
      "total": 1062.0,
      "values": [
        {
          "date": "14/12",
          "qty": 418.7
        },
        {
          "date": "15/12",
          "qty": 219.7
        },
        {
          "date": "16/12",
          "qty": 123.5
        },
        {
          "date": "17/12",
          "qty": 300.1
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-070",
      "total": 1030.0,
      "values": [
        {
          "date": "14/12",
          "qty": 438.1
        },
        {
          "date": "15/12",
          "qty": 191.3
        },
        {
          "date": "16/12",
          "qty": 150.0
        },
        {
          "date": "17/12",
          "qty": 150.0
        },
        {
          "date": "18/12",
          "qty": 100.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-063",
      "total": 1027.0,
      "values": [
        {
          "date": "14/12",
          "qty": 474.1
        },
        {
          "date": "15/12",
          "qty": 152.2
        },
        {
          "date": "16/12",
          "qty": 150.0
        },
        {
          "date": "17/12",
          "qty": 150.5
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 100.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-073",
      "total": 990.0,
      "values": [
        {
          "date": "14/12",
          "qty": 251.1
        },
        {
          "date": "15/12",
          "qty": 150.1
        },
        {
          "date": "16/12",
          "qty": 150.0
        },
        {
          "date": "17/12",
          "qty": 150.1
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 288.7
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-077",
      "total": 982.0,
      "values": [
        {
          "date": "14/12",
          "qty": 266.4
        },
        {
          "date": "15/12",
          "qty": 282.3
        },
        {
          "date": "16/12",
          "qty": 133.7
        },
        {
          "date": "17/12",
          "qty": 300.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-019",
      "total": 976.0,
      "values": [
        {
          "date": "14/12",
          "qty": 392.2
        },
        {
          "date": "15/12",
          "qty": 151.2
        },
        {
          "date": "16/12",
          "qty": 132.8
        },
        {
          "date": "17/12",
          "qty": 300.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-078",
      "total": 957.0,
      "values": [
        {
          "date": "14/12",
          "qty": 368.9
        },
        {
          "date": "15/12",
          "qty": 216.1
        },
        {
          "date": "16/12",
          "qty": 221.8
        },
        {
          "date": "17/12",
          "qty": 150.4
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-066",
      "total": 911.0,
      "values": [
        {
          "date": "14/12",
          "qty": 445.3
        },
        {
          "date": "15/12",
          "qty": 315.3
        },
        {
          "date": "16/12",
          "qty": 150.1
        },
        {
          "date": "17/12",
          "qty": 0.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-058",
      "total": 900.0,
      "values": [
        {
          "date": "14/12",
          "qty": 430.6
        },
        {
          "date": "15/12",
          "qty": 218.2
        },
        {
          "date": "16/12",
          "qty": 150.6
        },
        {
          "date": "17/12",
          "qty": 0.0
        },
        {
          "date": "18/12",
          "qty": 100.4
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-062",
      "total": 898.0,
      "values": [
        {
          "date": "14/12",
          "qty": 410.2
        },
        {
          "date": "15/12",
          "qty": 0.0
        },
        {
          "date": "16/12",
          "qty": 150.4
        },
        {
          "date": "17/12",
          "qty": 150.3
        },
        {
          "date": "18/12",
          "qty": 187.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-068",
      "total": 894.0,
      "values": [
        {
          "date": "14/12",
          "qty": 301.5
        },
        {
          "date": "15/12",
          "qty": 292.4
        },
        {
          "date": "16/12",
          "qty": 150.0
        },
        {
          "date": "17/12",
          "qty": 150.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "DT-029",
      "total": 886.0,
      "values": [
        {
          "date": "14/12",
          "qty": 386.1
        },
        {
          "date": "15/12",
          "qty": 175.5
        },
        {
          "date": "16/12",
          "qty": 174.8
        },
        {
          "date": "17/12",
          "qty": 150.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    }
  ],
  "maxQty": 474.0,
  "daysBack": 7
};
export const EXC_DAILY_MATRIX = {
  "units": [
    "EXC-026",
    "EXC-014",
    "EXC-027",
    "EXC-029",
    "EXC-033",
    "EXC-012",
    "EXC-025",
    "EXC-028",
    "EXC-022",
    "EXC-031",
    "EXC-023",
    "EXC-024",
    "EXC-020",
    "EXC-032",
    "EXC-030",
    "EXC-002"
  ],
  "dates": [
    "14/12",
    "15/12",
    "16/12",
    "17/12",
    "18/12",
    "19/12",
    "20/12"
  ],
  "rows": [
    {
      "unit": "EXC-026",
      "total": 1878.0,
      "values": [
        {
          "date": "14/12",
          "qty": 644.0
        },
        {
          "date": "15/12",
          "qty": 480.0
        },
        {
          "date": "16/12",
          "qty": 358.0
        },
        {
          "date": "17/12",
          "qty": 0.0
        },
        {
          "date": "18/12",
          "qty": 396.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-014",
      "total": 1791.0,
      "values": [
        {
          "date": "14/12",
          "qty": 604.0
        },
        {
          "date": "15/12",
          "qty": 443.0
        },
        {
          "date": "16/12",
          "qty": 338.0
        },
        {
          "date": "17/12",
          "qty": 406.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-027",
      "total": 1546.0,
      "values": [
        {
          "date": "14/12",
          "qty": 0.0
        },
        {
          "date": "15/12",
          "qty": 149.0
        },
        {
          "date": "16/12",
          "qty": 508.0
        },
        {
          "date": "17/12",
          "qty": 474.0
        },
        {
          "date": "18/12",
          "qty": 415.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-029",
      "total": 1365.0,
      "values": [
        {
          "date": "14/12",
          "qty": 0.0
        },
        {
          "date": "15/12",
          "qty": 0.0
        },
        {
          "date": "16/12",
          "qty": 603.0
        },
        {
          "date": "17/12",
          "qty": 334.0
        },
        {
          "date": "18/12",
          "qty": 428.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-033",
      "total": 1067.0,
      "values": [
        {
          "date": "14/12",
          "qty": 249.0
        },
        {
          "date": "15/12",
          "qty": 166.0
        },
        {
          "date": "16/12",
          "qty": 209.0
        },
        {
          "date": "17/12",
          "qty": 0.0
        },
        {
          "date": "18/12",
          "qty": 246.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 197.0
        }
      ]
    },
    {
      "unit": "EXC-012",
      "total": 961.0,
      "values": [
        {
          "date": "14/12",
          "qty": 223.9
        },
        {
          "date": "15/12",
          "qty": 255.3
        },
        {
          "date": "16/12",
          "qty": 245.7
        },
        {
          "date": "17/12",
          "qty": 236.5
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-025",
      "total": 930.0,
      "values": [
        {
          "date": "14/12",
          "qty": 313.1
        },
        {
          "date": "15/12",
          "qty": 243.4
        },
        {
          "date": "16/12",
          "qty": 184.0
        },
        {
          "date": "17/12",
          "qty": 0.0
        },
        {
          "date": "18/12",
          "qty": 189.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-028",
      "total": 919.0,
      "values": [
        {
          "date": "14/12",
          "qty": 316.0
        },
        {
          "date": "15/12",
          "qty": 217.0
        },
        {
          "date": "16/12",
          "qty": 180.0
        },
        {
          "date": "17/12",
          "qty": 206.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-022",
      "total": 741.0,
      "values": [
        {
          "date": "14/12",
          "qty": 109.0
        },
        {
          "date": "15/12",
          "qty": 267.1
        },
        {
          "date": "16/12",
          "qty": 125.0
        },
        {
          "date": "17/12",
          "qty": 0.0
        },
        {
          "date": "18/12",
          "qty": 240.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-031",
      "total": 728.0,
      "values": [
        {
          "date": "14/12",
          "qty": 190.0
        },
        {
          "date": "15/12",
          "qty": 37.0
        },
        {
          "date": "16/12",
          "qty": 301.0
        },
        {
          "date": "17/12",
          "qty": 200.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-023",
      "total": 679.0,
      "values": [
        {
          "date": "14/12",
          "qty": 0.0
        },
        {
          "date": "15/12",
          "qty": 147.0
        },
        {
          "date": "16/12",
          "qty": 309.0
        },
        {
          "date": "17/12",
          "qty": 223.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-024",
      "total": 664.0,
      "values": [
        {
          "date": "14/12",
          "qty": 122.0
        },
        {
          "date": "15/12",
          "qty": 67.0
        },
        {
          "date": "16/12",
          "qty": 259.0
        },
        {
          "date": "17/12",
          "qty": 216.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-020",
      "total": 599.0,
      "values": [
        {
          "date": "14/12",
          "qty": 0.0
        },
        {
          "date": "15/12",
          "qty": 0.0
        },
        {
          "date": "16/12",
          "qty": 0.0
        },
        {
          "date": "17/12",
          "qty": 399.3
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 200.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-032",
      "total": 559.0,
      "values": [
        {
          "date": "14/12",
          "qty": 133.0
        },
        {
          "date": "15/12",
          "qty": 0.0
        },
        {
          "date": "16/12",
          "qty": 170.0
        },
        {
          "date": "17/12",
          "qty": 256.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-030",
      "total": 437.0,
      "values": [
        {
          "date": "14/12",
          "qty": 0.0
        },
        {
          "date": "15/12",
          "qty": 161.0
        },
        {
          "date": "16/12",
          "qty": 0.0
        },
        {
          "date": "17/12",
          "qty": 276.3
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-002",
      "total": 335.0,
      "values": [
        {
          "date": "14/12",
          "qty": 0.0
        },
        {
          "date": "15/12",
          "qty": 335.0
        },
        {
          "date": "16/12",
          "qty": 0.0
        },
        {
          "date": "17/12",
          "qty": 0.0
        },
        {
          "date": "18/12",
          "qty": 0.0
        },
        {
          "date": "19/12",
          "qty": 0.0
        },
        {
          "date": "20/12",
          "qty": 0.0
        }
      ]
    }
  ],
  "maxQty": 644.0,
  "daysBack": 7
};
export const DT_SCORECARD = [
  {
    "unit": "DT-071",
    "frHm": 15.23,
    "frKm": 0.96,
    "fuel": 1243.0,
    "records": 7,
    "hmTotal": 81.6,
    "kmTotal": 1292.0,
    "firstRefuel": false,
    "percentile": 47.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-026",
    "frHm": 16.8,
    "frKm": 0.97,
    "fuel": 1159.0,
    "records": 6,
    "hmTotal": 69.0,
    "kmTotal": 1200.0,
    "firstRefuel": false,
    "percentile": 75.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-075",
    "frHm": 18.35,
    "frKm": 1.07,
    "fuel": 1140.0,
    "records": 7,
    "hmTotal": 62.1,
    "kmTotal": 1070.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-067",
    "frHm": 17.05,
    "frKm": 1.02,
    "fuel": 1062.0,
    "records": 6,
    "hmTotal": 62.3,
    "kmTotal": 1044.0,
    "firstRefuel": false,
    "percentile": 84.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-070",
    "frHm": 13.28,
    "frKm": 0.94,
    "fuel": 1030.0,
    "records": 6,
    "hmTotal": 77.5,
    "kmTotal": 1099.0,
    "firstRefuel": false,
    "percentile": 16.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-063",
    "frHm": 14.95,
    "frKm": 0.85,
    "fuel": 1027.0,
    "records": 6,
    "hmTotal": 68.7,
    "kmTotal": 1210.0,
    "firstRefuel": false,
    "percentile": 38.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-073",
    "frHm": 15.02,
    "frKm": 1.09,
    "fuel": 990.0,
    "records": 5,
    "hmTotal": 65.9,
    "kmTotal": 906.0,
    "firstRefuel": false,
    "percentile": 41.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-077",
    "frHm": 18.54,
    "frKm": 1.01,
    "fuel": 982.0,
    "records": 5,
    "hmTotal": 53.0,
    "kmTotal": 969.0,
    "firstRefuel": false,
    "percentile": 97.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-019",
    "frHm": 16.24,
    "frKm": 1.02,
    "fuel": 976.0,
    "records": 6,
    "hmTotal": 60.1,
    "kmTotal": 958.0,
    "firstRefuel": false,
    "percentile": 66.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-078",
    "frHm": 16.11,
    "frKm": 0.98,
    "fuel": 957.0,
    "records": 5,
    "hmTotal": 59.4,
    "kmTotal": 981.0,
    "firstRefuel": false,
    "percentile": 59.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-066",
    "frHm": 18.21,
    "frKm": 3.79,
    "fuel": 911.0,
    "records": 5,
    "hmTotal": 50.0,
    "kmTotal": 240.0,
    "firstRefuel": false,
    "percentile": 91.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-058",
    "frHm": 16.66,
    "frKm": 0.87,
    "fuel": 900.0,
    "records": 5,
    "hmTotal": 54.0,
    "kmTotal": 1040.0,
    "firstRefuel": false,
    "percentile": 72.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-062",
    "frHm": 17.07,
    "frKm": 1.53,
    "fuel": 898.0,
    "records": 5,
    "hmTotal": 52.6,
    "kmTotal": 588.0,
    "firstRefuel": false,
    "percentile": 88.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-068",
    "frHm": 15.36,
    "frKm": 1.14,
    "fuel": 894.0,
    "records": 5,
    "hmTotal": 58.2,
    "kmTotal": 785.0,
    "firstRefuel": false,
    "percentile": 50.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-029",
    "frHm": 16.21,
    "frKm": 0.97,
    "fuel": 886.0,
    "records": 5,
    "hmTotal": 54.7,
    "kmTotal": 915.0,
    "firstRefuel": false,
    "percentile": 62.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-074",
    "frHm": 15.19,
    "frKm": 1.18,
    "fuel": 852.0,
    "records": 5,
    "hmTotal": 56.1,
    "kmTotal": 723.0,
    "firstRefuel": false,
    "percentile": 44.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-027",
    "frHm": 15.81,
    "frKm": 1.05,
    "fuel": 838.0,
    "records": 5,
    "hmTotal": 53.0,
    "kmTotal": 800.0,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-030",
    "frHm": 16.93,
    "frKm": 1.06,
    "fuel": 838.0,
    "records": 5,
    "hmTotal": 49.5,
    "kmTotal": 794.0,
    "firstRefuel": false,
    "percentile": 81.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-023",
    "frHm": 16.9,
    "frKm": 0.87,
    "fuel": 821.0,
    "records": 4,
    "hmTotal": 48.6,
    "kmTotal": 943.0,
    "firstRefuel": false,
    "percentile": 78.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-064",
    "frHm": 14.04,
    "frKm": 0.86,
    "fuel": 807.0,
    "records": 5,
    "hmTotal": 57.5,
    "kmTotal": 940.0,
    "firstRefuel": false,
    "percentile": 28.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-076",
    "frHm": 16.29,
    "frKm": 1.03,
    "fuel": 790.0,
    "records": 4,
    "hmTotal": 48.5,
    "kmTotal": 764.0,
    "firstRefuel": false,
    "percentile": 69.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-022",
    "frHm": 14.81,
    "frKm": 0.95,
    "fuel": 773.0,
    "records": 4,
    "hmTotal": 52.2,
    "kmTotal": 815.0,
    "firstRefuel": false,
    "percentile": 34.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-072",
    "frHm": 13.72,
    "frKm": 0.97,
    "fuel": 762.0,
    "records": 5,
    "hmTotal": 55.5,
    "kmTotal": 783.0,
    "firstRefuel": false,
    "percentile": 25.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-065",
    "frHm": 13.01,
    "frKm": 0.89,
    "fuel": 751.0,
    "records": 4,
    "hmTotal": 57.7,
    "kmTotal": 840.0,
    "firstRefuel": false,
    "percentile": 12.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-061",
    "frHm": 13.54,
    "frKm": 1.01,
    "fuel": 718.0,
    "records": 4,
    "hmTotal": 53.0,
    "kmTotal": 708.0,
    "firstRefuel": false,
    "percentile": 19.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-060",
    "frHm": 13.71,
    "frKm": 0.93,
    "fuel": 665.0,
    "records": 4,
    "hmTotal": 48.5,
    "kmTotal": 718.0,
    "firstRefuel": false,
    "percentile": 22.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-028",
    "frHm": 19.41,
    "frKm": 1.13,
    "fuel": 648.0,
    "records": 3,
    "hmTotal": 33.4,
    "kmTotal": 574.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-025",
    "frHm": 14.06,
    "frKm": 1.0,
    "fuel": 605.0,
    "records": 4,
    "hmTotal": 43.0,
    "kmTotal": 604.0,
    "firstRefuel": false,
    "percentile": 31.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-069",
    "frHm": 15.97,
    "frKm": 1.28,
    "fuel": 529.0,
    "records": 4,
    "hmTotal": 33.1,
    "kmTotal": 414.0,
    "firstRefuel": false,
    "percentile": 56.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-010",
    "frHm": 9.72,
    "frKm": 1.31,
    "fuel": 280.0,
    "records": 2,
    "hmTotal": 28.8,
    "kmTotal": 214.0,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-011",
    "frHm": 9.9,
    "frKm": 1.45,
    "fuel": 253.0,
    "records": 2,
    "hmTotal": 25.5,
    "kmTotal": 174.0,
    "firstRefuel": false,
    "percentile": 9.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-007",
    "frHm": 8.31,
    "frKm": 1.5,
    "fuel": 210.0,
    "records": 1,
    "hmTotal": 25.3,
    "kmTotal": 140.0,
    "firstRefuel": false,
    "percentile": 3.0,
    "quartile": "Q1 (Efisien)"
  }
];
export const EXC_SCORECARD = [
  {
    "unit": "EXC-026",
    "model": "SY365H",
    "frHm": 31.29,
    "frKm": 0,
    "fuel": 1878.0,
    "records": 5,
    "hmTotal": 60.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-014",
    "model": "SY365H",
    "frHm": 30.14,
    "frKm": 0,
    "fuel": 1791.0,
    "records": 5,
    "hmTotal": 59.4,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-027",
    "model": "SY365H",
    "frHm": 27.07,
    "frKm": 0,
    "fuel": 1546.0,
    "records": 4,
    "hmTotal": 57.1,
    "firstRefuel": false,
    "percentile": 82.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-029",
    "model": "SY365H",
    "frHm": 27.76,
    "frKm": 0,
    "fuel": 1365.0,
    "records": 3,
    "hmTotal": 49.2,
    "firstRefuel": false,
    "percentile": 88.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-033",
    "model": "SY215C",
    "frHm": 15.87,
    "frKm": 0,
    "fuel": 1067.0,
    "records": 5,
    "hmTotal": 67.2,
    "firstRefuel": false,
    "percentile": 47.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-012",
    "model": "SY215C",
    "frHm": 18.54,
    "frKm": 0,
    "fuel": 961.0,
    "records": 4,
    "hmTotal": 51.8,
    "firstRefuel": false,
    "percentile": 76.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-025",
    "model": "SY215C",
    "frHm": 14.06,
    "frKm": 0,
    "fuel": 930.0,
    "records": 5,
    "hmTotal": 66.1,
    "firstRefuel": false,
    "percentile": 18.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-028",
    "model": "SY215C",
    "frHm": 15.75,
    "frKm": 0,
    "fuel": 919.0,
    "records": 5,
    "hmTotal": 58.4,
    "firstRefuel": false,
    "percentile": 41.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-022",
    "model": "SY215C",
    "frHm": 11.98,
    "frKm": 0,
    "fuel": 741.0,
    "records": 4,
    "hmTotal": 61.9,
    "firstRefuel": false,
    "percentile": 12.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-031",
    "model": "SY215C",
    "frHm": 17.38,
    "frKm": 0,
    "fuel": 728.0,
    "records": 6,
    "hmTotal": 41.9,
    "firstRefuel": false,
    "percentile": 71.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-023",
    "model": "SY215C",
    "frHm": 15.6,
    "frKm": 0,
    "fuel": 679.0,
    "records": 5,
    "hmTotal": 43.5,
    "firstRefuel": false,
    "percentile": 35.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-024",
    "model": "SY215C",
    "frHm": 14.92,
    "frKm": 0,
    "fuel": 664.0,
    "records": 6,
    "hmTotal": 44.5,
    "firstRefuel": false,
    "percentile": 29.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-020",
    "model": "SY365H",
    "frHm": 17.27,
    "frKm": 0,
    "fuel": 599.0,
    "records": 2,
    "hmTotal": 34.7,
    "firstRefuel": false,
    "percentile": 65.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-032",
    "model": "SY215C",
    "frHm": 14.16,
    "frKm": 0,
    "fuel": 559.0,
    "records": 4,
    "hmTotal": 39.5,
    "firstRefuel": false,
    "percentile": 24.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-030",
    "model": "SY215C",
    "frHm": 16.12,
    "frKm": 0,
    "fuel": 437.0,
    "records": 2,
    "hmTotal": 27.1,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-002",
    "model": "XE215C",
    "frHm": 11.67,
    "frKm": 0,
    "fuel": 335.0,
    "records": 1,
    "hmTotal": 28.7,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-011",
    "model": "XE215C",
    "frHm": 16.99,
    "frKm": 0,
    "fuel": 311.0,
    "records": 1,
    "hmTotal": 18.3,
    "firstRefuel": false,
    "percentile": 59.0,
    "quartile": "Q3"
  }
];

export const CATEGORY_BREAKDOWN = [
  {
    "cat": "Production",
    "qty": 41704.3,
    "records": 216,
    "units": 49,
    "frHm": 16.6,
    "avgPerRec": 193.1,
    "subBreakdown": [
      {
        "jenis": "DUMP TRUCK",
        "qty": 26193.7,
        "units": 32
      },
      {
        "jenis": "EXCAVATOR",
        "qty": 15510.6,
        "units": 17
      }
    ]
  },
  {
    "cat": "MHR",
    "qty": 4002.8,
    "records": 22,
    "units": 7,
    "frHm": 10.6,
    "avgPerRec": 181.9,
    "subBreakdown": [
      {
        "jenis": "MOTOR GRADER",
        "qty": 1901.0,
        "units": 2
      },
      {
        "jenis": "WATER TRUCK",
        "qty": 1030.0,
        "units": 2
      },
      {
        "jenis": "COMPACTOR",
        "qty": 672.7,
        "units": 2
      },
      {
        "jenis": "WHEEL LOADER",
        "qty": 399.1,
        "units": 1
      }
    ]
  },
  {
    "cat": "Support",
    "qty": 1246.8,
    "records": 18,
    "units": 10,
    "frHm": 4.3,
    "avgPerRec": 69.3,
    "subBreakdown": [
      {
        "jenis": "TOYOTA HILUX",
        "qty": 528.4,
        "units": 5
      },
      {
        "jenis": "FUEL TRUCK",
        "qty": 338.7,
        "units": 1
      },
      {
        "jenis": "MANHOUL",
        "qty": 153.7,
        "units": 1
      },
      {
        "jenis": "TOWER LAMP",
        "qty": 125.0,
        "units": 2
      },
      {
        "jenis": "GENSET",
        "qty": 101.0,
        "units": 1
      }
    ]
  }
];
export const LOCATION_BREAKDOWN = [
  {
    "location": "Fuel Station",
    "qty": 33432.7,
    "records": 195,
    "units": 53,
    "avgPerRec": 171.4,
    "catMix": {
      "Interco": 98.0,
      "MHR": 3273.8,
      "Production": 29040.0,
      "Support": 1020.8
    }
  },
  {
    "location": "ETO",
    "qty": 5628.0,
    "records": 20,
    "units": 6,
    "avgPerRec": 281.4,
    "catMix": {
      "MHR": 729.0,
      "Production": 4899.0
    }
  },
  {
    "location": "EFO",
    "qty": 5180.3,
    "records": 22,
    "units": 9,
    "avgPerRec": 235.5,
    "catMix": {
      "Production": 5055.3,
      "Support": 125.0
    }
  },
  {
    "location": "Jetty",
    "qty": 2710.0,
    "records": 20,
    "units": 5,
    "avgPerRec": 135.5,
    "catMix": {
      "Production": 2710.0
    }
  },
  {
    "location": "Mess TMI",
    "qty": 101.0,
    "records": 1,
    "units": 1,
    "avgPerRec": 101.0,
    "catMix": {
      "Support": 101.0
    }
  }
];
export const SHIFT_ANALYSIS = [
  {
    "shift": "DS",
    "qty": 46949.4,
    "records": 257,
    "units": 67,
    "avgPerRec": 182.7
  },
  {
    "shift": "NS",
    "qty": 102.5,
    "records": 1,
    "units": 1,
    "avgPerRec": 102.5
  }
];
export const OPERATORS = [
  {
    "operator": "Rusdin",
    "refuels": 18,
    "qty": 3531.4,
    "avgPerRec": 196.2,
    "units": 6
  },
  {
    "operator": "Rahman Hidayat",
    "refuels": 13,
    "qty": 2108.0,
    "avgPerRec": 162.2,
    "units": 3
  },
  {
    "operator": "Fendi Saputra",
    "refuels": 10,
    "qty": 1901.0,
    "avgPerRec": 190.1,
    "units": 2
  },
  {
    "operator": "Robi Menden",
    "refuels": 5,
    "qty": 1878.0,
    "avgPerRec": 375.6,
    "units": 1
  },
  {
    "operator": "Yudin Sappogo",
    "refuels": 5,
    "qty": 1791.0,
    "avgPerRec": 358.2,
    "units": 1
  },
  {
    "operator": "Pikel Siampa",
    "refuels": 4,
    "qty": 1546.0,
    "avgPerRec": 386.5,
    "units": 1
  },
  {
    "operator": "Taufik Mubarak",
    "refuels": 6,
    "qty": 1398.7,
    "avgPerRec": 233.1,
    "units": 2
  },
  {
    "operator": "Muh. Syafedly",
    "refuels": 3,
    "qty": 1365.0,
    "avgPerRec": 455.0,
    "units": 1
  },
  {
    "operator": "Sunding",
    "refuels": 7,
    "qty": 1327.1,
    "avgPerRec": 189.6,
    "units": 3
  },
  {
    "operator": "sunding",
    "refuels": 7,
    "qty": 1293.6,
    "avgPerRec": 184.8,
    "units": 3
  }
];
export const ANOMALIES = [
  {
    "id": "ANO-01",
    "type": "STOCK",
    "unit": "STOCK SITE BPSP",
    "date": "14–20 Des",
    "issue": "Stok sempat menipis hingga titik kritis 181 L pada 17 Des (setelah pengembalian 2.616 L Unit Rental BPSP pada 12 Des terinput) sebelum pasokan 32.000 L tiba 18 Des dan 5.000 L pada 19 Des. Saldo akhir pulih +17.948 L dari 14.148 L menjadi 32.096 L (20 Des), masih di bawah ROP 45.000 L.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-02",
    "type": "OPERASI",
    "unit": "STOP PRODUKSI & PERAPIAN DOME",
    "date": "16–20 Des",
    "issue": "Penjatahan DT (~150 L pada 16–17 Des & ~100 L pada 18 Des) saat stok menipis, dilanjutkan STOP PRODUKSI mulai 19 Des (kegiatan hanya perapian dome: 1.155 L pada 19 Des & 197 L EXC-033 pada 20 Des). Total konsumsi fleet turun −46,4% WoW.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-03",
    "type": "VENDOR",
    "unit": "CENTRAL OIL & JUNAMA INTI KARMA",
    "date": "14, 18 & 19 Des",
    "issue": "Total stock-in 65.000 L (4 rit, seluruhnya DONE tanpa selisih): PT. Central Oil Indonesia Nicon 45.000 L (14 Des: 28k; 18 Des: 17k) dan vendor baru PT. Junama Inti Karma 20.000 L (18 Des: 15k; 19 Des: 5k).",
    "severity": "GOOD",
    "status": "CLOSED"
  },
  {
    "id": "ANO-04",
    "type": "UNIT",
    "unit": "DUMP TRUCK (RATIONING EFFECT)",
    "date": "16–18 Des",
    "issue": "Pembatasan pengisian 100–150 L (partial refuel) menyebabkan FR agregat DT turun semu ke 15,42 L/HM (dari 17,31 L/HM) dan memicu >25 transaksi ber-FR <12 L/HM karena tangki tidak diisi penuh.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-05",
    "type": "UNIT",
    "unit": "EXC-028 / DT-077 / DT-062 / DT-075",
    "date": "14–18 Des",
    "issue": "Outlier short-interval top-up: EXC-028 (219 L / 3,87 HM → 56,6 L/HM, 14 Des), DT-077 (150 L / 2,7 HM → 55,6 L/HM, 17 Des), DT-062 (187 L / 3,7 HM → 50,5 L/HM, 18 Des), dan DT-075 (150 L / 3,1 HM → 48,4 L/HM, 17 Des).",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-06",
    "type": "INTERCO",
    "unit": "PT. MPS",
    "date": "16 & 19 Des",
    "issue": "2 transaksi inter-company PT. MPS total 97,99 L (16 Des: 41,99 L; 19 Des: 56,00 L untuk LV 001 MPS di Fuel Station; sudah di-exclude dari metrik fleet). Tidak ada transaksi HUB minggu ini (0 L).",
    "severity": "INFO",
    "status": "CLOSED"
  }
];
export const DATA_QUALITY = {
  "totalRecords": 258,
  "missingHM": 0,
  "missingKM": 0,
  "zeroOrNegHM": 13,
  "hmOver50": 1,
  "zeroOrNegKM": 89,
  "missingOperator": 0,
  "missingLocation": 0,
  "bulkRows": 0,
  "remarkFilled": 258,
  "completePct": 99.8
};
export const STOCK_SUMMARY = {
  "startStock": 14148.2,
  "endStock": 32096.24,
  "minStock": 180.78,
  "minStockDate": "17/12",
  "totalInRecorded": 65000.0,
  "totalInCurrWeekRecorded": 65000.0,
  "totalOutGross": 47051.96,
  "bpspLoanIn": 0,
  "bpspRepayOutPrev": 0,
  "bpspRepayOutCurr": 0,
  "totalInVendorOnly": 65000.0,
  "totalInCurrWeekVendorOnly": 65000.0,
  "totalOutFleetNet": 46953.97,
  "netChange": 17948.04,
  "netChangeFleet": 18046.03,
  "stockInEvents": [
    {
      "date": "14/12",
      "qty": 28000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    },
    {
      "date": "18/12",
      "qty": 17000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    },
    {
      "date": "18/12",
      "qty": 15000.0,
      "type": "vendor",
      "vendor": "PT. JUNAMA INTI KARMA",
      "remarks": "DONE"
    },
    {
      "date": "19/12",
      "qty": 5000.0,
      "type": "vendor",
      "vendor": "PT. JUNAMA INTI KARMA",
      "remarks": "DONE"
    }
  ],
  "bpspEvents": []
};
export const STOCK_DATA = [
  {
    "date": "7/12",
    "lastStock": 32865.09
  },
  {
    "date": "8/12",
    "lastStock": 27676.04
  },
  {
    "date": "9/12",
    "lastStock": 24663.86
  },
  {
    "date": "10/12",
    "lastStock": 8332.48
  },
  {
    "date": "11/12",
    "lastStock": 23557.28
  },
  {
    "date": "12/12",
    "lastStock": 27851.35
  },
  {
    "date": "13/12",
    "lastStock": 14148.2
  },
  {
    "date": "14/12",
    "lastStock": 27134.93
  },
  {
    "date": "15/12",
    "lastStock": 18118.67
  },
  {
    "date": "16/12",
    "lastStock": 8270.15
  },
  {
    "date": "17/12",
    "lastStock": 180.78
  },
  {
    "date": "18/12",
    "lastStock": 28448.07
  },
  {
    "date": "19/12",
    "lastStock": 32293.24
  },
  {
    "date": "20/12",
    "lastStock": 32096.24
  }
];
export const VENDORS = [
  {
    "vendor": "PT. CENTRAL OIL INDONESIA NICON",
    "deliveries": 2,
    "totalQty": 45000.0,
    "avgQty": 22500.0,
    "remarks": [
      "DONE"
    ]
  },
  {
    "vendor": "PT. JUNAMA INTI KARMA",
    "deliveries": 2,
    "totalQty": 20000.0,
    "avgQty": 10000.0,
    "remarks": [
      "DONE"
    ]
  }
];
export const INTER_COMPANY = {
  "note": "Entry PT. MPS (97,99 L) pada 16 & 19 Des (LV 001 MPS) dicatat sebagai inter-company transfer dan di-exclude dari metrik fleet. Tidak ada transaksi HUB minggu ini (0 L).",
  "events": [
    {
      "date": "2026-12-16",
      "unit": "PT. MPS",
      "qty": 41.99,
      "direction": "OUT",
      "type": "SITE_TRANSFER",
      "note": "Refuel MPS"
    },
    {
      "date": "2026-12-19",
      "unit": "PT. MPS",
      "qty": 56.0,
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
