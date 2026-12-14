// AUTO-GENERATED — Analisis Fuel Site BPSP
// Source: fuel.xlsx stock-out + stock-in (verified 2026-12-14)
// Base week (prev): 2026-11-30 → 2026-12-06 (30 Nov–6 Des)
// Curr week (new):  2026-12-07 → 2026-12-13 (7–13 Des)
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
export const WEEK_NEW = "7–13 Des";
export const WEEK_PREV = "30 Nov–6 Des";
export const PERIOD_START = "2026-12-07";
export const PERIOD_END = "2026-12-13";
export const PERIOD_PREV_START = "2026-11-30";
export const PERIOD_PREV_END = "2026-12-06";
export const PERIOD_CURR_START = "2026-12-07";
export const PERIOD_CURR_END = "2026-12-13";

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
    "isoDate": "2026-11-30",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-01",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-02",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-03",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-04",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-05",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-12-06",
    "mode": "FULL",
    "note": ""
  },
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
  "totalWeekGross": 87551.03,
  "totalPrevWeekGross": 96953.07,
  "wowGross": -9.7,
  "totalWeekFleet": 87551.03,
  "totalPrevWeekFleet": 96886.5,
  "wowFleet": -9.64,
  "totalWeekNet": 87551.03,
  "totalPrevWeekNet": 96886.5,
  "wowNet": -9.64,
  "fleetRateGross": 12507.3,
  "fleetRatePrevGross": 13850.4,
  "fleetRateFleet": 12507.3,
  "fleetRatePrevFleet": 13840.9,
  "dtFrHm": 17.31,
  "dtFrKm": 1.183,
  "excFrHm": 20.08,
  "currentStock": 14147.27,
  "runwayDaysLow": 0.7,
  "runwayDaysHigh": 0.9,
  "fullOpsAvg": 12507.3,
  "activeDaysCurr": 7,
  "activeDaysPrev": 7,
  "activeUnitsCurr": 71,
  "activeUnitsPrev": 70,
  "recordsCurr": 452,
  "recordsPrev": 486,
  "estCostIdr": 0,
  "bpspNote": "BPSP loan CLOSED. Gross = as-recorded. Fleet = exclude interco (PT. MPS). HUB masuk Support."
};
export const EXECUTIVE = {
  "headline": "Konsumsi gross ledger dan fleet operasional identik di 87.551 L (−9,7% gross / −9,6% fleet WoW vs 96.887 L base week; rata-rata 12.507 L/hari, 71 unit aktif, interco 0 L, HUB 680 L masuk Support). Meski efisiensi armada membaik di kedua lini — FR Dump Truck turun ke 17,31 L/HM (dari 18,21) dan FR Excavator turun ke 20,08 L/HM (dari 21,53) — kondisi persediaan berada pada status DARURAT: pasokan 64.052 L (Central Oil 40.000 L & Genggam Energi 24.052 L) jauh di bawah konsumsi, menyeret stok akhir ke 14.147 L (terendah 8.332 L pada 10 Des) dengan runway < 1 hari (~0,9 hari, Risk HIGH).",
  "riskLevel": "HIGH",
  "keyPoints": [
    "🚨 DARURAT STOK: EOD 14.147 L (sempat 8.332 L pada 10 Des), runway hanya ~0,9 hari — wajib pasokan segera ≥ 80.000 L",
    "🔥 Beban masih tinggi: 87.551 L (−9,6% WoW, 71 unit aktif), rekor harian 18.218 L (7 Des) & sempat drop 4.775 L (11 Des)",
    "✅ Efisiensi membaik di semua lini: FR Dump Truck 17,31 L/HM (vs 18,21) & FR Excavator 20,08 L/HM (vs 21,53; EXC-026 normal)",
    "📦 Suplai 64.052 L dari 2 vendor (Central Oil 40k + Genggam Energi 24.052 L termasuk ganti kurang 52 L tgl 3 Des)"
  ],
  "dtEfficiency": {
    "avg": 17.31,
    "best": {
      "unit": "DT-072",
      "frHm": 16.43
    },
    "worst": {
      "unit": "DT-023",
      "frHm": 21.37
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
    "date": "30/11",
    "isoDate": "2026-11-30",
    "day": "Sen",
    "dayIdx": 0,
    "week": "prev",
    "prod": 14639.6,
    "mhr": 976.9,
    "supp": 254.2,
    "interco": 0.0,
    "total": 15870.7,
    "fleet": 15870.7,
    "records": 80,
    "units": 55,
    "mode": "FULL"
  },
  {
    "date": "1/12",
    "isoDate": "2026-12-01",
    "day": "Sel",
    "dayIdx": 1,
    "week": "prev",
    "prod": 15927.9,
    "mhr": 508.5,
    "supp": 251.6,
    "interco": 66.6,
    "total": 16754.6,
    "fleet": 16688.0,
    "records": 84,
    "units": 50,
    "mode": "FULL"
  },
  {
    "date": "2/12",
    "isoDate": "2026-12-02",
    "day": "Rab",
    "dayIdx": 2,
    "week": "prev",
    "prod": 16015.6,
    "mhr": 681.3,
    "supp": 293.9,
    "interco": 0.0,
    "total": 16990.9,
    "fleet": 16990.8,
    "records": 80,
    "units": 47,
    "mode": "FULL"
  },
  {
    "date": "3/12",
    "isoDate": "2026-12-03",
    "day": "Kam",
    "dayIdx": 3,
    "week": "prev",
    "prod": 14247.4,
    "mhr": 1017.4,
    "supp": 217.7,
    "interco": 0.0,
    "total": 15482.5,
    "fleet": 15482.5,
    "records": 85,
    "units": 51,
    "mode": "FULL"
  },
  {
    "date": "4/12",
    "isoDate": "2026-12-04",
    "day": "Jum",
    "dayIdx": 4,
    "week": "prev",
    "prod": 10571.0,
    "mhr": 736.8,
    "supp": 183.2,
    "interco": 0.0,
    "total": 11491.0,
    "fleet": 11491.0,
    "records": 46,
    "units": 46,
    "mode": "FULL"
  },
  {
    "date": "5/12",
    "isoDate": "2026-12-05",
    "day": "Sab",
    "dayIdx": 5,
    "week": "prev",
    "prod": 7474.4,
    "mhr": 662.2,
    "supp": 107.8,
    "interco": 0.0,
    "total": 8244.3,
    "fleet": 8244.4,
    "records": 47,
    "units": 45,
    "mode": "FULL"
  },
  {
    "date": "6/12",
    "isoDate": "2026-12-06",
    "day": "Min",
    "dayIdx": 6,
    "week": "prev",
    "prod": 11038.6,
    "mhr": 919.2,
    "supp": 161.4,
    "interco": 0.0,
    "total": 12119.1,
    "fleet": 12119.2,
    "records": 64,
    "units": 52,
    "mode": "FULL"
  },
  {
    "date": "7/12",
    "isoDate": "2026-12-07",
    "day": "Sen",
    "dayIdx": 0,
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "prod": 13136.6,
    "mhr": 411.5,
    "supp": 155.1,
    "interco": 0.0,
    "total": 13703.2,
    "fleet": 13703.2,
    "records": 72,
    "units": 52,
    "mode": "FULL"
  }
];
export const FORECAST = {
  "history": [
    {
      "date": "30/11",
      "isoDate": "2026-11-30",
      "day": "Sen",
      "week": "prev",
      "actual": 15870.7,
      "ma7": 15870.7
    },
    {
      "date": "1/12",
      "isoDate": "2026-12-01",
      "day": "Sel",
      "week": "prev",
      "actual": 16754.6,
      "ma7": 16312.6
    },
    {
      "date": "2/12",
      "isoDate": "2026-12-02",
      "day": "Rab",
      "week": "prev",
      "actual": 16990.9,
      "ma7": 16538.7
    },
    {
      "date": "3/12",
      "isoDate": "2026-12-03",
      "day": "Kam",
      "week": "prev",
      "actual": 15482.5,
      "ma7": 16274.7
    },
    {
      "date": "4/12",
      "isoDate": "2026-12-04",
      "day": "Jum",
      "week": "prev",
      "actual": 11491.0,
      "ma7": 15317.9
    },
    {
      "date": "5/12",
      "isoDate": "2026-12-05",
      "day": "Sab",
      "week": "prev",
      "actual": 8244.3,
      "ma7": 14139.0
    },
    {
      "date": "6/12",
      "isoDate": "2026-12-06",
      "day": "Min",
      "week": "prev",
      "actual": 12119.1,
      "ma7": 13850.4
    },
    {
      "date": "7/12",
      "isoDate": "2026-12-07",
      "day": "Sen",
      "week": "curr",
      "actual": 18218.1,
      "ma7": 14185.8
    },
    {
      "date": "8/12",
      "isoDate": "2026-12-08",
      "day": "Sel",
      "week": "curr",
      "actual": 13189.0,
      "ma7": 13676.4
    },
    {
      "date": "9/12",
      "isoDate": "2026-12-09",
      "day": "Rab",
      "week": "curr",
      "actual": 13012.2,
      "ma7": 13108.0
    },
    {
      "date": "10/12",
      "isoDate": "2026-12-10",
      "day": "Kam",
      "week": "curr",
      "actual": 16331.4,
      "ma7": 13229.3
    },
    {
      "date": "11/12",
      "isoDate": "2026-12-11",
      "day": "Jum",
      "week": "curr",
      "actual": 4775.2,
      "ma7": 12269.9
    },
    {
      "date": "12/12",
      "isoDate": "2026-12-12",
      "day": "Sab",
      "week": "curr",
      "actual": 8321.9,
      "ma7": 12281.0
    },
    {
      "date": "13/12",
      "isoDate": "2026-12-13",
      "day": "Min",
      "week": "curr",
      "actual": 13703.2,
      "ma7": 12507.3
    }
  ],
  "forecast": [
    {
      "date": "14/12",
      "isoDate": "2026-12-14",
      "projected": 9941.5
    },
    {
      "date": "15/12",
      "isoDate": "2026-12-15",
      "projected": 9509.9
    },
    {
      "date": "16/12",
      "isoDate": "2026-12-16",
      "projected": 9078.3
    },
    {
      "date": "17/12",
      "isoDate": "2026-12-17",
      "projected": 8646.6
    },
    {
      "date": "18/12",
      "isoDate": "2026-12-18",
      "projected": 8215.0
    },
    {
      "date": "19/12",
      "isoDate": "2026-12-19",
      "projected": 8000.0
    },
    {
      "date": "20/12",
      "isoDate": "2026-12-20",
      "projected": 8000.0
    }
  ]
};
export const WEEK_COMPARISON = {
  "prev": {
    "label": "30 Nov–6 Des",
    "total": 96953.07,
    "fleet": 96886.5,
    "avgDaily": 13850.4,
    "avgFleetDaily": 13840.9,
    "records": 486,
    "units": 70,
    "activeDays": 7,
    "prod": 89914.4,
    "mhr": 5502.4,
    "supp": 1469.8,
    "interco": 66.6,
    "dtQty": 63143.3,
    "excQty": 26771.0,
    "dtFrHm": 18.21,
    "excFrHm": 21.53,
    "bpspRepay": 0
  },
  "curr": {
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
  "deltas": {
    "total": -9.7,
    "fleet": -9.64,
    "avgDaily": -9.7,
    "records": -7.0,
    "units": 1.43,
    "prod": -10.92,
    "mhr": -2.73,
    "supp": 43.14,
    "dtQty": -14.71,
    "excQty": -1.99,
    "dtFrHm": -4.94,
    "excFrHm": -6.73
  }
};
export const DOW_COMPARISON = [
  {
    "day": "Sen",
    "dayIdx": 0,
    "prev": 15870.7,
    "curr": 18218.1,
    "delta": 14.8
  },
  {
    "day": "Sel",
    "dayIdx": 1,
    "prev": 16754.6,
    "curr": 13189.0,
    "delta": -21.3
  },
  {
    "day": "Rab",
    "dayIdx": 2,
    "prev": 16990.9,
    "curr": 13012.2,
    "delta": -23.4
  },
  {
    "day": "Kam",
    "dayIdx": 3,
    "prev": 15482.5,
    "curr": 16331.4,
    "delta": 5.5
  },
  {
    "day": "Jum",
    "dayIdx": 4,
    "prev": 11491.0,
    "curr": 4775.2,
    "delta": -58.4
  },
  {
    "day": "Sab",
    "dayIdx": 5,
    "prev": 8244.3,
    "curr": 8321.9,
    "delta": 0.9
  },
  {
    "day": "Min",
    "dayIdx": 6,
    "prev": 12119.1,
    "curr": 13703.1,
    "delta": 13.1
  }
];
export const DAILY_FLEET_TREND = [
  {
    "date": "30/11",
    "isoDate": "2026-11-30",
    "day": "Sen",
    "week": "prev",
    "dtQty": 10656.1,
    "excQty": 3983.5,
    "dtUnits": 30,
    "excUnits": 13,
    "dtFrHm": 16.81,
    "excFrHm": 20.5
  },
  {
    "date": "1/12",
    "isoDate": "2026-12-01",
    "day": "Sel",
    "week": "prev",
    "dtQty": 12352.9,
    "excQty": 3575.0,
    "dtUnits": 30,
    "excUnits": 10,
    "dtFrHm": 19.85,
    "excFrHm": 21.4
  },
  {
    "date": "2/12",
    "isoDate": "2026-12-02",
    "day": "Rab",
    "week": "prev",
    "dtQty": 11549.2,
    "excQty": 4466.4,
    "dtUnits": 28,
    "excUnits": 12,
    "dtFrHm": 20.44,
    "excFrHm": 22.2
  },
  {
    "date": "3/12",
    "isoDate": "2026-12-03",
    "day": "Kam",
    "week": "prev",
    "dtQty": 10923.0,
    "excQty": 3324.3,
    "dtUnits": 31,
    "excUnits": 10,
    "dtFrHm": 18.57,
    "excFrHm": 21.47
  },
  {
    "date": "4/12",
    "isoDate": "2026-12-04",
    "day": "Jum",
    "week": "prev",
    "dtQty": 6813.3,
    "excQty": 3757.7,
    "dtUnits": 27,
    "excUnits": 13,
    "dtFrHm": 17.69,
    "excFrHm": 20.96
  },
  {
    "date": "5/12",
    "isoDate": "2026-12-05",
    "day": "Sab",
    "week": "prev",
    "dtQty": 4437.4,
    "excQty": 3037.0,
    "dtUnits": 24,
    "excUnits": 14,
    "dtFrHm": 14.95,
    "excFrHm": 22.18
  },
  {
    "date": "6/12",
    "isoDate": "2026-12-06",
    "day": "Min",
    "week": "prev",
    "dtQty": 6411.5,
    "excQty": 4627.1,
    "dtUnits": 30,
    "excUnits": 15,
    "dtFrHm": 17.01,
    "excFrHm": 22.06
  },
  {
    "date": "7/12",
    "isoDate": "2026-12-07",
    "day": "Sen",
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "dtQty": 9128.1,
    "excQty": 4008.5,
    "dtUnits": 31,
    "excUnits": 14,
    "dtFrHm": 17.17,
    "excFrHm": 19.62
  }
];

export const DT_DAILY_MATRIX = {
  "units": [
    "DT-075",
    "DT-078",
    "DT-076",
    "DT-030",
    "DT-069",
    "DT-071",
    "DT-067",
    "DT-066",
    "DT-029",
    "DT-058",
    "DT-065",
    "DT-061",
    "DT-068",
    "DT-063",
    "DT-026"
  ],
  "dates": [
    "7/12",
    "8/12",
    "9/12",
    "10/12",
    "11/12",
    "12/12",
    "13/12"
  ],
  "rows": [
    {
      "unit": "DT-075",
      "total": 2054.0,
      "values": [
        {
          "date": "7/12",
          "qty": 355.8
        },
        {
          "date": "8/12",
          "qty": 220.2
        },
        {
          "date": "9/12",
          "qty": 347.4
        },
        {
          "date": "10/12",
          "qty": 467.0
        },
        {
          "date": "11/12",
          "qty": 193.3
        },
        {
          "date": "12/12",
          "qty": 163.4
        },
        {
          "date": "13/12",
          "qty": 307.3
        }
      ]
    },
    {
      "unit": "DT-078",
      "total": 2051.0,
      "values": [
        {
          "date": "7/12",
          "qty": 413.4
        },
        {
          "date": "8/12",
          "qty": 327.5
        },
        {
          "date": "9/12",
          "qty": 287.2
        },
        {
          "date": "10/12",
          "qty": 329.9
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 362.0
        },
        {
          "date": "13/12",
          "qty": 331.5
        }
      ]
    },
    {
      "unit": "DT-076",
      "total": 2049.0,
      "values": [
        {
          "date": "7/12",
          "qty": 361.9
        },
        {
          "date": "8/12",
          "qty": 384.4
        },
        {
          "date": "9/12",
          "qty": 231.1
        },
        {
          "date": "10/12",
          "qty": 415.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 328.1
        },
        {
          "date": "13/12",
          "qty": 328.5
        }
      ]
    },
    {
      "unit": "DT-030",
      "total": 1999.0,
      "values": [
        {
          "date": "7/12",
          "qty": 396.1
        },
        {
          "date": "8/12",
          "qty": 298.7
        },
        {
          "date": "9/12",
          "qty": 251.9
        },
        {
          "date": "10/12",
          "qty": 421.7
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 108.4
        },
        {
          "date": "13/12",
          "qty": 521.8
        }
      ]
    },
    {
      "unit": "DT-069",
      "total": 1989.0,
      "values": [
        {
          "date": "7/12",
          "qty": 387.2
        },
        {
          "date": "8/12",
          "qty": 328.9
        },
        {
          "date": "9/12",
          "qty": 323.4
        },
        {
          "date": "10/12",
          "qty": 356.4
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 203.0
        },
        {
          "date": "13/12",
          "qty": 389.8
        }
      ]
    },
    {
      "unit": "DT-071",
      "total": 1988.0,
      "values": [
        {
          "date": "7/12",
          "qty": 340.4
        },
        {
          "date": "8/12",
          "qty": 373.7
        },
        {
          "date": "9/12",
          "qty": 240.7
        },
        {
          "date": "10/12",
          "qty": 411.7
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 340.1
        },
        {
          "date": "13/12",
          "qty": 281.0
        }
      ]
    },
    {
      "unit": "DT-067",
      "total": 1974.0,
      "values": [
        {
          "date": "7/12",
          "qty": 352.5
        },
        {
          "date": "8/12",
          "qty": 309.0
        },
        {
          "date": "9/12",
          "qty": 285.0
        },
        {
          "date": "10/12",
          "qty": 382.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 360.3
        },
        {
          "date": "13/12",
          "qty": 285.6
        }
      ]
    },
    {
      "unit": "DT-066",
      "total": 1924.0,
      "values": [
        {
          "date": "7/12",
          "qty": 365.3
        },
        {
          "date": "8/12",
          "qty": 298.0
        },
        {
          "date": "9/12",
          "qty": 232.6
        },
        {
          "date": "10/12",
          "qty": 392.6
        },
        {
          "date": "11/12",
          "qty": 100.6
        },
        {
          "date": "12/12",
          "qty": 212.9
        },
        {
          "date": "13/12",
          "qty": 321.7
        }
      ]
    },
    {
      "unit": "DT-029",
      "total": 1902.0,
      "values": [
        {
          "date": "7/12",
          "qty": 370.4
        },
        {
          "date": "8/12",
          "qty": 199.6
        },
        {
          "date": "9/12",
          "qty": 212.5
        },
        {
          "date": "10/12",
          "qty": 438.3
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 302.9
        },
        {
          "date": "13/12",
          "qty": 378.9
        }
      ]
    },
    {
      "unit": "DT-058",
      "total": 1870.0,
      "values": [
        {
          "date": "7/12",
          "qty": 266.8
        },
        {
          "date": "8/12",
          "qty": 303.5
        },
        {
          "date": "9/12",
          "qty": 258.3
        },
        {
          "date": "10/12",
          "qty": 377.9
        },
        {
          "date": "11/12",
          "qty": 183.7
        },
        {
          "date": "12/12",
          "qty": 156.0
        },
        {
          "date": "13/12",
          "qty": 324.3
        }
      ]
    },
    {
      "unit": "DT-065",
      "total": 1853.0,
      "values": [
        {
          "date": "7/12",
          "qty": 324.4
        },
        {
          "date": "8/12",
          "qty": 269.1
        },
        {
          "date": "9/12",
          "qty": 260.9
        },
        {
          "date": "10/12",
          "qty": 347.2
        },
        {
          "date": "11/12",
          "qty": 163.2
        },
        {
          "date": "12/12",
          "qty": 179.6
        },
        {
          "date": "13/12",
          "qty": 308.1
        }
      ]
    },
    {
      "unit": "DT-061",
      "total": 1816.0,
      "values": [
        {
          "date": "7/12",
          "qty": 402.7
        },
        {
          "date": "8/12",
          "qty": 233.4
        },
        {
          "date": "9/12",
          "qty": 249.9
        },
        {
          "date": "10/12",
          "qty": 244.8
        },
        {
          "date": "11/12",
          "qty": 193.6
        },
        {
          "date": "12/12",
          "qty": 173.6
        },
        {
          "date": "13/12",
          "qty": 317.9
        }
      ]
    },
    {
      "unit": "DT-068",
      "total": 1804.0,
      "values": [
        {
          "date": "7/12",
          "qty": 399.9
        },
        {
          "date": "8/12",
          "qty": 300.2
        },
        {
          "date": "9/12",
          "qty": 296.0
        },
        {
          "date": "10/12",
          "qty": 297.8
        },
        {
          "date": "11/12",
          "qty": 183.8
        },
        {
          "date": "12/12",
          "qty": 119.0
        },
        {
          "date": "13/12",
          "qty": 207.2
        }
      ]
    },
    {
      "unit": "DT-063",
      "total": 1804.0,
      "values": [
        {
          "date": "7/12",
          "qty": 436.6
        },
        {
          "date": "8/12",
          "qty": 216.7
        },
        {
          "date": "9/12",
          "qty": 235.6
        },
        {
          "date": "10/12",
          "qty": 320.0
        },
        {
          "date": "11/12",
          "qty": 173.1
        },
        {
          "date": "12/12",
          "qty": 155.2
        },
        {
          "date": "13/12",
          "qty": 266.5
        }
      ]
    },
    {
      "unit": "DT-026",
      "total": 1761.0,
      "values": [
        {
          "date": "7/12",
          "qty": 383.6
        },
        {
          "date": "8/12",
          "qty": 311.6
        },
        {
          "date": "9/12",
          "qty": 252.6
        },
        {
          "date": "10/12",
          "qty": 0.0
        },
        {
          "date": "11/12",
          "qty": 309.5
        },
        {
          "date": "12/12",
          "qty": 153.1
        },
        {
          "date": "13/12",
          "qty": 350.8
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
    "EXC-029",
    "EXC-032",
    "EXC-028",
    "EXC-024",
    "EXC-023",
    "EXC-031",
    "EXC-020",
    "EXC-033",
    "EXC-030",
    "EXC-025",
    "EXC-022",
    "EXC-001",
    "EXC-012"
  ],
  "dates": [
    "7/12",
    "8/12",
    "9/12",
    "10/12",
    "11/12",
    "12/12",
    "13/12"
  ],
  "rows": [
    {
      "unit": "EXC-026",
      "total": 3316.0,
      "values": [
        {
          "date": "7/12",
          "qty": 668.0
        },
        {
          "date": "8/12",
          "qty": 415.0
        },
        {
          "date": "9/12",
          "qty": 458.0
        },
        {
          "date": "10/12",
          "qty": 706.0
        },
        {
          "date": "11/12",
          "qty": 276.0
        },
        {
          "date": "12/12",
          "qty": 160.0
        },
        {
          "date": "13/12",
          "qty": 633.0
        }
      ]
    },
    {
      "unit": "EXC-014",
      "total": 3169.0,
      "values": [
        {
          "date": "7/12",
          "qty": 594.0
        },
        {
          "date": "8/12",
          "qty": 430.0
        },
        {
          "date": "9/12",
          "qty": 435.0
        },
        {
          "date": "10/12",
          "qty": 614.0
        },
        {
          "date": "11/12",
          "qty": 300.0
        },
        {
          "date": "12/12",
          "qty": 129.0
        },
        {
          "date": "13/12",
          "qty": 667.0
        }
      ]
    },
    {
      "unit": "EXC-027",
      "total": 2670.0,
      "values": [
        {
          "date": "7/12",
          "qty": 669.0
        },
        {
          "date": "8/12",
          "qty": 571.0
        },
        {
          "date": "9/12",
          "qty": 345.0
        },
        {
          "date": "10/12",
          "qty": 350.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 397.0
        },
        {
          "date": "13/12",
          "qty": 338.0
        }
      ]
    },
    {
      "unit": "EXC-029",
      "total": 2347.0,
      "values": [
        {
          "date": "7/12",
          "qty": 282.0
        },
        {
          "date": "8/12",
          "qty": 449.0
        },
        {
          "date": "9/12",
          "qty": 492.0
        },
        {
          "date": "10/12",
          "qty": 354.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 418.0
        },
        {
          "date": "13/12",
          "qty": 352.0
        }
      ]
    },
    {
      "unit": "EXC-032",
      "total": 1676.0,
      "values": [
        {
          "date": "7/12",
          "qty": 398.0
        },
        {
          "date": "8/12",
          "qty": 188.0
        },
        {
          "date": "9/12",
          "qty": 305.0
        },
        {
          "date": "10/12",
          "qty": 329.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 209.0
        },
        {
          "date": "13/12",
          "qty": 247.0
        }
      ]
    },
    {
      "unit": "EXC-028",
      "total": 1635.0,
      "values": [
        {
          "date": "7/12",
          "qty": 299.0
        },
        {
          "date": "8/12",
          "qty": 190.0
        },
        {
          "date": "9/12",
          "qty": 235.0
        },
        {
          "date": "10/12",
          "qty": 343.0
        },
        {
          "date": "11/12",
          "qty": 152.0
        },
        {
          "date": "12/12",
          "qty": 77.0
        },
        {
          "date": "13/12",
          "qty": 339.0
        }
      ]
    },
    {
      "unit": "EXC-024",
      "total": 1586.0,
      "values": [
        {
          "date": "7/12",
          "qty": 252.0
        },
        {
          "date": "8/12",
          "qty": 251.0
        },
        {
          "date": "9/12",
          "qty": 292.0
        },
        {
          "date": "10/12",
          "qty": 278.0
        },
        {
          "date": "11/12",
          "qty": 235.0
        },
        {
          "date": "12/12",
          "qty": 78.0
        },
        {
          "date": "13/12",
          "qty": 200.0
        }
      ]
    },
    {
      "unit": "EXC-023",
      "total": 1544.0,
      "values": [
        {
          "date": "7/12",
          "qty": 273.0
        },
        {
          "date": "8/12",
          "qty": 340.0
        },
        {
          "date": "9/12",
          "qty": 272.0
        },
        {
          "date": "10/12",
          "qty": 247.0
        },
        {
          "date": "11/12",
          "qty": 166.0
        },
        {
          "date": "12/12",
          "qty": 31.0
        },
        {
          "date": "13/12",
          "qty": 215.0
        }
      ]
    },
    {
      "unit": "EXC-031",
      "total": 1453.0,
      "values": [
        {
          "date": "7/12",
          "qty": 195.0
        },
        {
          "date": "8/12",
          "qty": 324.0
        },
        {
          "date": "9/12",
          "qty": 234.0
        },
        {
          "date": "10/12",
          "qty": 233.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 249.0
        },
        {
          "date": "13/12",
          "qty": 218.0
        }
      ]
    },
    {
      "unit": "EXC-020",
      "total": 1366.0,
      "values": [
        {
          "date": "7/12",
          "qty": 458.0
        },
        {
          "date": "8/12",
          "qty": 286.0
        },
        {
          "date": "9/12",
          "qty": 421.0
        },
        {
          "date": "10/12",
          "qty": 201.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 0.0
        },
        {
          "date": "13/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-033",
      "total": 1204.0,
      "values": [
        {
          "date": "7/12",
          "qty": 376.0
        },
        {
          "date": "8/12",
          "qty": 254.0
        },
        {
          "date": "9/12",
          "qty": 236.0
        },
        {
          "date": "10/12",
          "qty": 210.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 0.0
        },
        {
          "date": "13/12",
          "qty": 128.0
        }
      ]
    },
    {
      "unit": "EXC-030",
      "total": 1064.0,
      "values": [
        {
          "date": "7/12",
          "qty": 371.0
        },
        {
          "date": "8/12",
          "qty": 246.0
        },
        {
          "date": "9/12",
          "qty": 0.0
        },
        {
          "date": "10/12",
          "qty": 227.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 0.0
        },
        {
          "date": "13/12",
          "qty": 220.1
        }
      ]
    },
    {
      "unit": "EXC-025",
      "total": 1062.0,
      "values": [
        {
          "date": "7/12",
          "qty": 358.0
        },
        {
          "date": "8/12",
          "qty": 119.0
        },
        {
          "date": "9/12",
          "qty": 211.0
        },
        {
          "date": "10/12",
          "qty": 207.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 0.0
        },
        {
          "date": "13/12",
          "qty": 167.4
        }
      ]
    },
    {
      "unit": "EXC-022",
      "total": 932.0,
      "values": [
        {
          "date": "7/12",
          "qty": 324.0
        },
        {
          "date": "8/12",
          "qty": 206.0
        },
        {
          "date": "9/12",
          "qty": 221.0
        },
        {
          "date": "10/12",
          "qty": 181.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 0.0
        },
        {
          "date": "13/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-001",
      "total": 674.0,
      "values": [
        {
          "date": "7/12",
          "qty": 119.0
        },
        {
          "date": "8/12",
          "qty": 119.0
        },
        {
          "date": "9/12",
          "qty": 0.0
        },
        {
          "date": "10/12",
          "qty": 345.0
        },
        {
          "date": "11/12",
          "qty": 91.0
        },
        {
          "date": "12/12",
          "qty": 0.0
        },
        {
          "date": "13/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-012",
      "total": 393.0,
      "values": [
        {
          "date": "7/12",
          "qty": 0.0
        },
        {
          "date": "8/12",
          "qty": 256.0
        },
        {
          "date": "9/12",
          "qty": 0.0
        },
        {
          "date": "10/12",
          "qty": 0.0
        },
        {
          "date": "11/12",
          "qty": 0.0
        },
        {
          "date": "12/12",
          "qty": 0.0
        },
        {
          "date": "13/12",
          "qty": 137.0
        }
      ]
    }
  ],
  "maxQty": 706.0,
  "daysBack": 7
};
export const DT_SCORECARD = [
  {
    "unit": "DT-075",
    "frHm": 19.58,
    "frKm": 1.21,
    "fuel": 2054.0,
    "records": 10,
    "hmTotal": 104.9,
    "kmTotal": 1700.0,
    "firstRefuel": false,
    "percentile": 92.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-078",
    "frHm": 18.94,
    "frKm": 1.09,
    "fuel": 2051.0,
    "records": 12,
    "hmTotal": 108.3,
    "kmTotal": 1889.0,
    "firstRefuel": false,
    "percentile": 86.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-076",
    "frHm": 18.39,
    "frKm": 1.11,
    "fuel": 2049.0,
    "records": 11,
    "hmTotal": 111.4,
    "kmTotal": 1854.0,
    "firstRefuel": false,
    "percentile": 64.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-030",
    "frHm": 18.39,
    "frKm": 1.12,
    "fuel": 1999.0,
    "records": 9,
    "hmTotal": 108.7,
    "kmTotal": 1783.0,
    "firstRefuel": false,
    "percentile": 64.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-069",
    "frHm": 20.52,
    "frKm": 1.74,
    "fuel": 1989.0,
    "records": 9,
    "hmTotal": 96.9,
    "kmTotal": 1142.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-071",
    "frHm": 17.91,
    "frKm": 1.1,
    "fuel": 1988.0,
    "records": 10,
    "hmTotal": 111.0,
    "kmTotal": 1813.0,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-067",
    "frHm": 20.94,
    "frKm": 1.07,
    "fuel": 1974.0,
    "records": 10,
    "hmTotal": 94.3,
    "kmTotal": 1849.0,
    "firstRefuel": false,
    "percentile": 97.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-066",
    "frHm": 18.75,
    "frKm": 2.27,
    "fuel": 1924.0,
    "records": 10,
    "hmTotal": 102.6,
    "kmTotal": 847.0,
    "firstRefuel": false,
    "percentile": 75.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-029",
    "frHm": 18.35,
    "frKm": 1.17,
    "fuel": 1902.0,
    "records": 10,
    "hmTotal": 103.7,
    "kmTotal": 1629.0,
    "firstRefuel": false,
    "percentile": 58.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-058",
    "frHm": 17.18,
    "frKm": 1.03,
    "fuel": 1870.0,
    "records": 9,
    "hmTotal": 108.9,
    "kmTotal": 1813.0,
    "firstRefuel": false,
    "percentile": 31.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-065",
    "frHm": 17.66,
    "frKm": 1.11,
    "fuel": 1853.0,
    "records": 9,
    "hmTotal": 104.9,
    "kmTotal": 1675.0,
    "firstRefuel": false,
    "percentile": 47.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-061",
    "frHm": 17.55,
    "frKm": 1.16,
    "fuel": 1816.0,
    "records": 9,
    "hmTotal": 103.5,
    "kmTotal": 1562.0,
    "firstRefuel": false,
    "percentile": 42.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-063",
    "frHm": 19.01,
    "frKm": 1.1,
    "fuel": 1804.0,
    "records": 9,
    "hmTotal": 94.9,
    "kmTotal": 1642.0,
    "firstRefuel": false,
    "percentile": 89.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-068",
    "frHm": 18.43,
    "frKm": 1.16,
    "fuel": 1804.0,
    "records": 9,
    "hmTotal": 97.9,
    "kmTotal": 1549.0,
    "firstRefuel": false,
    "percentile": 69.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-026",
    "frHm": 17.52,
    "frKm": 1.04,
    "fuel": 1761.0,
    "records": 8,
    "hmTotal": 100.5,
    "kmTotal": 1692.0,
    "firstRefuel": false,
    "percentile": 36.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-073",
    "frHm": 17.58,
    "frKm": 1.06,
    "fuel": 1736.0,
    "records": 10,
    "hmTotal": 98.7,
    "kmTotal": 1632.0,
    "firstRefuel": false,
    "percentile": 44.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-072",
    "frHm": 16.43,
    "frKm": 1.17,
    "fuel": 1714.0,
    "records": 9,
    "hmTotal": 104.3,
    "kmTotal": 1468.0,
    "firstRefuel": false,
    "percentile": 22.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-074",
    "frHm": 17.15,
    "frKm": 1.14,
    "fuel": 1670.0,
    "records": 8,
    "hmTotal": 97.4,
    "kmTotal": 1467.0,
    "firstRefuel": false,
    "percentile": 28.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-070",
    "frHm": 18.4,
    "frKm": 1.11,
    "fuel": 1656.0,
    "records": 9,
    "hmTotal": 90.0,
    "kmTotal": 1487.0,
    "firstRefuel": false,
    "percentile": 67.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-019",
    "frHm": 18.86,
    "frKm": 1.16,
    "fuel": 1624.0,
    "records": 8,
    "hmTotal": 86.1,
    "kmTotal": 1404.0,
    "firstRefuel": false,
    "percentile": 81.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-077",
    "frHm": 18.68,
    "frKm": 1.11,
    "fuel": 1599.0,
    "records": 8,
    "hmTotal": 85.6,
    "kmTotal": 1444.0,
    "firstRefuel": false,
    "percentile": 72.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-027",
    "frHm": 18.3,
    "frKm": 1.13,
    "fuel": 1596.0,
    "records": 8,
    "hmTotal": 87.2,
    "kmTotal": 1408.0,
    "firstRefuel": false,
    "percentile": 56.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-028",
    "frHm": 18.89,
    "frKm": 1.19,
    "fuel": 1564.0,
    "records": 7,
    "hmTotal": 82.8,
    "kmTotal": 1314.0,
    "firstRefuel": false,
    "percentile": 83.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-062",
    "frHm": 17.38,
    "frKm": 1.36,
    "fuel": 1559.0,
    "records": 9,
    "hmTotal": 89.7,
    "kmTotal": 1147.0,
    "firstRefuel": false,
    "percentile": 33.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-022",
    "frHm": 18.81,
    "frKm": 1.15,
    "fuel": 1522.0,
    "records": 9,
    "hmTotal": 80.9,
    "kmTotal": 1325.0,
    "firstRefuel": false,
    "percentile": 78.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-060",
    "frHm": 17.55,
    "frKm": 1.19,
    "fuel": 1491.0,
    "records": 6,
    "hmTotal": 85.0,
    "kmTotal": 1252.0,
    "firstRefuel": false,
    "percentile": 42.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-064",
    "frHm": 17.91,
    "frKm": 1.08,
    "fuel": 1421.0,
    "records": 7,
    "hmTotal": 79.3,
    "kmTotal": 1315.0,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-010",
    "frHm": 10.87,
    "frKm": 1.47,
    "fuel": 1168.0,
    "records": 7,
    "hmTotal": 107.4,
    "kmTotal": 792.0,
    "firstRefuel": false,
    "percentile": 17.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-025",
    "frHm": 16.94,
    "frKm": 1.11,
    "fuel": 1092.0,
    "records": 5,
    "hmTotal": 64.5,
    "kmTotal": 980.0,
    "firstRefuel": false,
    "percentile": 25.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-017",
    "frHm": 9.24,
    "frKm": 1.42,
    "fuel": 932.0,
    "records": 4,
    "hmTotal": 100.8,
    "kmTotal": 658.0,
    "firstRefuel": false,
    "percentile": 3.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-023",
    "frHm": 21.37,
    "frKm": 1.08,
    "fuel": 686.0,
    "records": 4,
    "hmTotal": 32.1,
    "kmTotal": 635.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-011",
    "frHm": 10.19,
    "frKm": 1.51,
    "fuel": 680.0,
    "records": 4,
    "hmTotal": 66.7,
    "kmTotal": 451.0,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-008",
    "frHm": 10.72,
    "frKm": 1.48,
    "fuel": 560.0,
    "records": 2,
    "hmTotal": 52.2,
    "kmTotal": 377.0,
    "firstRefuel": false,
    "percentile": 14.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-044",
    "frHm": 10.34,
    "frKm": 1.09,
    "fuel": 278.0,
    "records": 2,
    "hmTotal": 26.9,
    "kmTotal": 255.0,
    "firstRefuel": false,
    "percentile": 8.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-004",
    "frHm": 12.11,
    "frKm": 1.67,
    "fuel": 276.0,
    "records": 1,
    "hmTotal": 22.8,
    "kmTotal": 165.0,
    "firstRefuel": false,
    "percentile": 19.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-015",
    "frHm": 10.6,
    "frKm": 1.75,
    "fuel": 196.0,
    "records": 1,
    "hmTotal": 18.5,
    "kmTotal": 112.0,
    "firstRefuel": false,
    "percentile": 11.0,
    "quartile": "Q1 (Efisien)"
  }
];
export const EXC_SCORECARD = [
  {
    "unit": "EXC-026",
    "model": "SY365H",
    "frHm": 31.54,
    "frKm": 0,
    "fuel": 3316.0,
    "records": 10,
    "hmTotal": 105.1,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-014",
    "model": "SY365H",
    "frHm": 29.34,
    "frKm": 0,
    "fuel": 3169.0,
    "records": 10,
    "hmTotal": 108.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-027",
    "model": "SY365H",
    "frHm": 27.28,
    "frKm": 0,
    "fuel": 2670.0,
    "records": 7,
    "hmTotal": 97.9,
    "firstRefuel": false,
    "percentile": 88.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-029",
    "model": "SY365H",
    "frHm": 24.7,
    "frKm": 0,
    "fuel": 2347.0,
    "records": 7,
    "hmTotal": 95.0,
    "firstRefuel": false,
    "percentile": 82.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-032",
    "model": "SY215C",
    "frHm": 17.59,
    "frKm": 0,
    "fuel": 1676.0,
    "records": 9,
    "hmTotal": 95.3,
    "firstRefuel": false,
    "percentile": 65.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-028",
    "model": "SY215C",
    "frHm": 14.62,
    "frKm": 0,
    "fuel": 1635.0,
    "records": 10,
    "hmTotal": 111.8,
    "firstRefuel": false,
    "percentile": 18.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-024",
    "model": "SY215C",
    "frHm": 17.94,
    "frKm": 0,
    "fuel": 1586.0,
    "records": 10,
    "hmTotal": 88.4,
    "firstRefuel": false,
    "percentile": 71.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-023",
    "model": "SY215C",
    "frHm": 16.08,
    "frKm": 0,
    "fuel": 1544.0,
    "records": 10,
    "hmTotal": 96.0,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-031",
    "model": "SY215C",
    "frHm": 16.12,
    "frKm": 0,
    "fuel": 1453.0,
    "records": 9,
    "hmTotal": 90.1,
    "firstRefuel": false,
    "percentile": 59.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-020",
    "model": "SY365H",
    "frHm": 23.66,
    "frKm": 0,
    "fuel": 1366.0,
    "records": 6,
    "hmTotal": 57.7,
    "firstRefuel": false,
    "percentile": 76.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-033",
    "model": "SY215C",
    "frHm": 14.75,
    "frKm": 0,
    "fuel": 1204.0,
    "records": 6,
    "hmTotal": 81.7,
    "firstRefuel": false,
    "percentile": 24.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-030",
    "model": "SY215C",
    "frHm": 15.97,
    "frKm": 0,
    "fuel": 1064.0,
    "records": 5,
    "hmTotal": 66.6,
    "firstRefuel": false,
    "percentile": 47.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-025",
    "model": "SY215C",
    "frHm": 15.47,
    "frKm": 0,
    "fuel": 1062.0,
    "records": 7,
    "hmTotal": 68.7,
    "firstRefuel": false,
    "percentile": 35.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-022",
    "model": "SY215C",
    "frHm": 15.66,
    "frKm": 0,
    "fuel": 932.0,
    "records": 5,
    "hmTotal": 59.5,
    "firstRefuel": false,
    "percentile": 41.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-001",
    "model": "XE215C",
    "frHm": 14.37,
    "frKm": 0,
    "fuel": 674.0,
    "records": 4,
    "hmTotal": 46.9,
    "firstRefuel": false,
    "percentile": 12.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-012",
    "model": "SY215C",
    "frHm": 13.81,
    "frKm": 0,
    "fuel": 393.0,
    "records": 2,
    "hmTotal": 28.5,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-011",
    "model": "XE215C",
    "frHm": 15.31,
    "frKm": 0,
    "fuel": 147.0,
    "records": 1,
    "hmTotal": 9.6,
    "firstRefuel": false,
    "percentile": 29.0,
    "quartile": "Q2"
  }
];

export const CATEGORY_BREAKDOWN = [
  {
    "cat": "Production",
    "qty": 80095.0,
    "records": 390,
    "units": 53,
    "frHm": 18.1,
    "avgPerRec": 205.4,
    "subBreakdown": [
      {
        "jenis": "DUMP TRUCK",
        "qty": 53856.5,
        "units": 36
      },
      {
        "jenis": "EXCAVATOR",
        "qty": 26238.5,
        "units": 17
      }
    ]
  },
  {
    "cat": "MHR",
    "qty": 5352.0,
    "records": 32,
    "units": 7,
    "frHm": 11.6,
    "avgPerRec": 167.2,
    "subBreakdown": [
      {
        "jenis": "MOTOR GRADER",
        "qty": 2948.8,
        "units": 2
      },
      {
        "jenis": "COMPACTOR",
        "qty": 977.6,
        "units": 2
      },
      {
        "jenis": "WATER TRUCK",
        "qty": 829.1,
        "units": 2
      },
      {
        "jenis": "WHEEL LOADER",
        "qty": 596.6,
        "units": 1
      }
    ]
  },
  {
    "cat": "Support",
    "qty": 2103.9,
    "records": 30,
    "units": 11,
    "frHm": 3.3,
    "avgPerRec": 70.1,
    "subBreakdown": [
      {
        "jenis": "TOYOTA HILUX",
        "qty": 906.5,
        "units": 5
      },
      {
        "jenis": "HUB",
        "qty": 680.1,
        "units": 1
      },
      {
        "jenis": "FUEL TRUCK",
        "qty": 255.8,
        "units": 1
      },
      {
        "jenis": "TOWER LAMP",
        "qty": 141.0,
        "units": 3
      },
      {
        "jenis": "MANHOUL",
        "qty": 120.6,
        "units": 1
      }
    ]
  }
];
export const LOCATION_BREAKDOWN = [
  {
    "location": "Fuel Station",
    "qty": 60407.0,
    "records": 324,
    "units": 53,
    "avgPerRec": 186.4,
    "catMix": {
      "MHR": 4260.0,
      "Production": 54184.1,
      "Support": 1963.0
    }
  },
  {
    "location": "EFO",
    "qty": 10277.0,
    "records": 44,
    "units": 10,
    "avgPerRec": 233.6,
    "catMix": {
      "MHR": 292.1,
      "Production": 9938.0,
      "Support": 47.0
    }
  },
  {
    "location": "ETO",
    "qty": 10100.0,
    "records": 42,
    "units": 9,
    "avgPerRec": 240.5,
    "catMix": {
      "MHR": 800.0,
      "Production": 9222.0,
      "Support": 78.0
    }
  },
  {
    "location": "Jetty",
    "qty": 6511.0,
    "records": 41,
    "units": 6,
    "avgPerRec": 158.8,
    "catMix": {
      "Production": 6495.0,
      "Support": 16.0
    }
  },
  {
    "location": "Mess TMI",
    "qty": 256.0,
    "records": 1,
    "units": 1,
    "avgPerRec": 256.0,
    "catMix": {
      "Production": 256.0
    }
  }
];
export const SHIFT_ANALYSIS = [
  {
    "shift": "DS",
    "qty": 87551.0,
    "records": 452,
    "units": 71,
    "avgPerRec": 193.7
  }
];
export const OPERATORS = [
  {
    "operator": "Rusdin",
    "refuels": 28,
    "qty": 5206.6,
    "avgPerRec": 186.0,
    "units": 7
  },
  {
    "operator": "Sunding",
    "refuels": 20,
    "qty": 3799.9,
    "avgPerRec": 190.0,
    "units": 9
  },
  {
    "operator": "AHMAD QAIZAR MUHAMMAD",
    "refuels": 15,
    "qty": 2792.2,
    "avgPerRec": 186.1,
    "units": 2
  },
  {
    "operator": "Yakobus",
    "refuels": 7,
    "qty": 2523.0,
    "avgPerRec": 360.4,
    "units": 1
  },
  {
    "operator": "Yudin Sappogo",
    "refuels": 7,
    "qty": 2373.0,
    "avgPerRec": 339.0,
    "units": 1
  },
  {
    "operator": "Gunianto",
    "refuels": 9,
    "qty": 2162.0,
    "avgPerRec": 240.2,
    "units": 2
  },
  {
    "operator": "Ramli Ku'e",
    "refuels": 9,
    "qty": 1998.7,
    "avgPerRec": 222.1,
    "units": 1
  },
  {
    "operator": "Fendi Saputra",
    "refuels": 13,
    "qty": 1997.9,
    "avgPerRec": 153.7,
    "units": 2
  },
  {
    "operator": "I Komang Tri Sastrawan",
    "refuels": 5,
    "qty": 1935.0,
    "avgPerRec": 387.0,
    "units": 1
  },
  {
    "operator": "Alfait Halim",
    "refuels": 9,
    "qty": 1852.6,
    "avgPerRec": 205.8,
    "units": 1
  }
];
export const ANOMALIES = [
  {
    "id": "ANO-01",
    "type": "STOCK",
    "unit": "STOCK SITE BPSP",
    "date": "7–13 Des",
    "issue": "DARURAT STOK: Saldo EOD anjlok ke titik terendah 8.332 L pada 10 Des dan ditutup di 14.147 L pada 13 Des (−23.499 L net change). Sepanjang minggu stok selalu di bawah ROP 45.000 L dengan runway kritis hanya ~0,9 hari @ konsumsi 12.507 L/hari.",
    "severity": "HIGH",
    "status": "OPEN"
  },
  {
    "id": "ANO-02",
    "type": "VENDOR",
    "unit": "CENTRAL OIL & GENGGAM ENERGI",
    "date": "7–12 Des",
    "issue": "Suplai total 64.052 L dalam 5 rit kecil (Central Oil 40.000 L: 10k, 20k, 10k; Genggam Energi 24.052 L: 16.052 L termasuk ganti kurang 52 L tgl 3 Des & 8.000 L) masih jauh di bawah konsumsi mingguan 87.551 L.",
    "severity": "HIGH",
    "status": "OPEN"
  },
  {
    "id": "ANO-03",
    "type": "OPERASI",
    "unit": "FLEET SITE BPSP",
    "date": "7, 10 & 11 Des",
    "issue": "Konsumsi mencapai rekor harian 18.218 L (7 Des, 96 refuel, 59 unit) dan 16.331 L (10 Des) yang menguras stok ke 8.332 L, diikuti penurunan tajam ke 4.775 L pada 11 Des (27 unit) saat menunggu kedatangan suplai 20.000 L.",
    "severity": "HIGH",
    "status": "OPEN"
  },
  {
    "id": "ANO-04",
    "type": "UNIT",
    "unit": "DT-017 / DT-011 / DT-044 / DT-015 / DT-008 / DT-010",
    "date": "7–13 Des",
    "issue": "6 DT konsisten mencatat FR rendah 9,2–10,9 L/HM (DT-017 9,24; DT-011 10,19; DT-044 10,34; DT-015 10,60; DT-008 10,72; DT-010 10,87 L/HM) selama 2 minggu berturut-turut — perlu konfirmasi tipe unit / kelas mesin atau kalibrasi HM.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-05",
    "type": "SUPPORT",
    "unit": "HUB",
    "date": "10 & 12 Des",
    "issue": "Unit HUB mencatat 2 kali pengisian total 680,10 L (10 Des: 460,08 L; 12 Des: 220,02 L) di Fuel Station, mendorong kategori Support naik +43,2% WoW. Tidak ada transaksi inter-company PT. MPS minggu ini (0 L).",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-06",
    "type": "DATA",
    "unit": "KUALITAS DATA HM & EXC-026",
    "date": "7–13 Des",
    "issue": "Nol anomali HM_diff ekstrem atau remark error sepanjang 7–13 Des. EXC-026 kembali ke rentang normal (31,54 L/HM vs 32,59 base week) dan EXC-033 stabil di 14,75 L/HM.",
    "severity": "GOOD",
    "status": "CLOSED"
  }
];
export const DATA_QUALITY = {
  "totalRecords": 452,
  "missingHM": 0,
  "missingKM": 0,
  "zeroOrNegHM": 23,
  "hmOver50": 0,
  "zeroOrNegKM": 154,
  "missingOperator": 0,
  "missingLocation": 0,
  "bulkRows": 0,
  "remarkFilled": 452,
  "completePct": 99.8
};
export const STOCK_SUMMARY = {
  "startStock": 35031.23,
  "endStock": 14147.27,
  "minStock": 8332.48,
  "minStockDate": "10/12",
  "totalInRecorded": 64052.0,
  "totalInCurrWeekRecorded": 64052.0,
  "totalOutGross": 87551.03,
  "bpspLoanIn": 0,
  "bpspRepayOutPrev": 0,
  "bpspRepayOutCurr": 0,
  "totalInVendorOnly": 64052.0,
  "totalInCurrWeekVendorOnly": 64052.0,
  "totalOutFleetNet": 87551.03,
  "netChange": -23499.03,
  "netChangeFleet": -23499.03,
  "stockInEvents": [
    {
      "date": "7/12",
      "qty": 16052.0,
      "type": "vendor",
      "vendor": "PT. GENGGAM ENERGI BERJAYA",
      "remarks": "Tambahan kekurangan 52 liter di tgl 3"
    },
    {
      "date": "8/12",
      "qty": 8000.0,
      "type": "vendor",
      "vendor": "PT. GENGGAM ENERGI BERJAYA",
      "remarks": "DONE"
    },
    {
      "date": "9/12",
      "qty": 10000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    },
    {
      "date": "11/12",
      "qty": 20000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    },
    {
      "date": "12/12",
      "qty": 10000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    }
  ],
  "bpspEvents": []
};
export const STOCK_DATA = [
  {
    "date": "30/11",
    "lastStock": 65165.58
  },
  {
    "date": "1/12",
    "lastStock": 48411.02
  },
  {
    "date": "2/12",
    "lastStock": 31420.16
  },
  {
    "date": "3/12",
    "lastStock": 51885.65
  },
  {
    "date": "4/12",
    "lastStock": 55394.68
  },
  {
    "date": "5/12",
    "lastStock": 47150.36
  },
  {
    "date": "6/12",
    "lastStock": 35031.23
  },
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
    "lastStock": 23557.28,
  },
  {
    "date": "12/12",
    "lastStock": 27850.42,
  },
  {
    "date": "13/12",
    "lastStock": 14147.27,
  }
];
export const VENDORS = [
  {
    "vendor": "PT. CENTRAL OIL INDONESIA NICON",
    "deliveries": 3,
    "totalQty": 40000.0,
    "avgQty": 13333.3,
    "remarks": [
      "DONE"
    ]
  },
  {
    "vendor": "PT. GENGGAM ENERGI BERJAYA",
    "deliveries": 2,
    "totalQty": 24052.0,
    "avgQty": 12026.0,
    "remarks": [
      "Tambahan kekurangan 52 liter di tgl 3",
      "DONE"
    ]
  }
];
export const INTER_COMPANY = {
  "note": "Tidak ada transaksi inter-company eksternal (PT. MPS / PT. KFM = 0 L) sepanjang 7–13 Des, sehingga Gross Ledger identik dengan Fleet Ops. Transaksi HUB (680,10 L pada 10 & 12 Des) masuk kategori Support operasional.",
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
