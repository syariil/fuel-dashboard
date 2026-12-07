// AUTO-GENERATED — Analisis Fuel Site BPSP
// Source: fuel.xlsx stock-out + stock-in (verified 2026-12-07)
// Base week (prev): 2026-11-23 → 2026-11-29 (23–29 Nov)
// Curr week (new):  2026-11-30 → 2026-12-06 (30 Nov–6 Des)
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
export const WEEK_NEW = "30 Nov–6 Des";
export const WEEK_PREV = "23–29 Nov";
export const PERIOD_START = "2026-11-30";
export const PERIOD_END = "2026-12-06";
export const PERIOD_PREV_START = "2026-11-23";
export const PERIOD_PREV_END = "2026-11-29";
export const PERIOD_CURR_START = "2026-11-30";
export const PERIOD_CURR_END = "2026-12-06";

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
  },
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
  "totalWeekGross": 96953.07,
  "totalPrevWeekGross": 58926.48,
  "wowGross": 64.53,
  "totalWeekFleet": 96886.5,
  "totalPrevWeekFleet": 58802.44,
  "wowFleet": 64.77,
  "totalWeekNet": 96886.5,
  "totalPrevWeekNet": 58802.44,
  "wowNet": 64.77,
  "fleetRateGross": 13850.4,
  "fleetRatePrevGross": 8418.1,
  "fleetRateFleet": 13840.9,
  "fleetRatePrevFleet": 8400.3,
  "dtFrHm": 18.21,
  "dtFrKm": 1.17,
  "excFrHm": 21.53,
  "currentStock": 35031.23,
  "runwayDaysLow": 2.0,
  "runwayDaysHigh": 2.5,
  "fullOpsAvg": 13840.9,
  "activeDaysCurr": 7,
  "activeDaysPrev": 7,
  "activeUnitsCurr": 70,
  "activeUnitsPrev": 65,
  "recordsCurr": 486,
  "recordsPrev": 306,
  "estCostIdr": 0,
  "bpspNote": "BPSP loan CLOSED. Gross = as-recorded. Fleet = exclude interco (PT. MPS). HUB masuk Support."
};
export const EXECUTIVE = {
  "headline": "Konsumsi melonjak agresif ke 96.953 L gross (+64,5% WoW vs 58.926 L) dan 96.887 L fleet (+64,8% WoW vs 58.802 L; rata-rata 13.841 L/hari, interco PT. MPS 67 L, HUB 0 L) seiring operasi puncak 70 unit aktif dengan 4 hari berturut-turut >15.400 L/hari (30 Nov–3 Des). Lonjakan dipimpin Dump Truck 63.143 L (+64,1%) dan Excavator 26.771 L (+75,7%), namun FR tetap terkendali di rentang normal: DT 18,21 L/HM (dari 17,43) dan EXC 21,53 L/HM (dari 19,22). Karena pasokan masuk dari vendor baru PT. Genggam Energi Berjaya hanya 50.948 L (3–4 Des), stok akhir turun −46.005 L ke 35.031 L — di bawah ROP 45.000 L dengan runway kritis ~2,5 hari (Risk HIGH).",
  "riskLevel": "HIGH",
  "keyPoints": [
    "🚨 Stok kritis 35.031 L (di bawah ROP 45.000 L, terendah 31.420 L pada 2 Des); runway hanya ~2,5 hari — butuh suplai segera ≥60.000 L",
    "🔥 Konsumsi fleet melonjak +64,8% WoW (96.887 L vs 58.802 L; 70 unit aktif), memuncak 16.991 L pada 2 Des",
    "⚙️ Efisiensi terjaga di beban puncak: FR Dump Truck 18,21 L/HM (vs 17,43) & FR Excavator 21,53 L/HM (vs 19,22)",
    "🆕 Vendor baru PT. Genggam Energi Berjaya (50.948 L, kurang 52 L belum diganti) & EXC-033 first refuel (295 L, 6 Des)"
  ],
  "dtEfficiency": {
    "avg": 18.21,
    "best": {
      "unit": "DT-025",
      "frHm": 17.14
    },
    "worst": {
      "unit": "DT-076",
      "frHm": 21.64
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
    "date": "23/11",
    "isoDate": "2026-11-23",
    "day": "Sen",
    "dayIdx": 0,
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
    "prod": 11794.8,
    "mhr": 524.7,
    "supp": 321.7,
    "interco": 0.0,
    "total": 12641.2,
    "fleet": 12641.2,
    "records": 58,
    "units": 51,
    "mode": "FULL"
  },
  {
    "date": "30/11",
    "isoDate": "2026-11-30",
    "day": "Sen",
    "dayIdx": 0,
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "prod": 11038.6,
    "mhr": 919.2,
    "supp": 161.4,
    "interco": 0.0,
    "total": 12119.1,
    "fleet": 12119.2,
    "records": 64,
    "units": 52,
    "mode": "FULL"
  }
];
export const FORECAST = {
  "history": [
    {
      "date": "23/11",
      "isoDate": "2026-11-23",
      "day": "Sen",
      "week": "prev",
      "actual": 17263.4,
      "ma7": 17263.4
    },
    {
      "date": "24/11",
      "isoDate": "2026-11-24",
      "day": "Sel",
      "week": "prev",
      "actual": 8123.9,
      "ma7": 12693.7
    },
    {
      "date": "25/11",
      "isoDate": "2026-11-25",
      "day": "Rab",
      "week": "prev",
      "actual": 6347.5,
      "ma7": 10578.3
    },
    {
      "date": "26/11",
      "isoDate": "2026-11-26",
      "day": "Kam",
      "week": "prev",
      "actual": 5866.8,
      "ma7": 9400.4
    },
    {
      "date": "27/11",
      "isoDate": "2026-11-27",
      "day": "Jum",
      "week": "prev",
      "actual": 1259.5,
      "ma7": 7772.2
    },
    {
      "date": "28/11",
      "isoDate": "2026-11-28",
      "day": "Sab",
      "week": "prev",
      "actual": 7424.1,
      "ma7": 7714.2
    },
    {
      "date": "29/11",
      "isoDate": "2026-11-29",
      "day": "Min",
      "week": "prev",
      "actual": 12641.2,
      "ma7": 8418.1
    },
    {
      "date": "30/11",
      "isoDate": "2026-11-30",
      "day": "Sen",
      "week": "curr",
      "actual": 15870.7,
      "ma7": 8219.1
    },
    {
      "date": "1/12",
      "isoDate": "2026-12-01",
      "day": "Sel",
      "week": "curr",
      "actual": 16754.6,
      "ma7": 9452.1
    },
    {
      "date": "2/12",
      "isoDate": "2026-12-02",
      "day": "Rab",
      "week": "curr",
      "actual": 16990.9,
      "ma7": 10972.5
    },
    {
      "date": "3/12",
      "isoDate": "2026-12-03",
      "day": "Kam",
      "week": "curr",
      "actual": 15482.5,
      "ma7": 12346.2
    },
    {
      "date": "4/12",
      "isoDate": "2026-12-04",
      "day": "Jum",
      "week": "curr",
      "actual": 11491.0,
      "ma7": 13807.9
    },
    {
      "date": "5/12",
      "isoDate": "2026-12-05",
      "day": "Sab",
      "week": "curr",
      "actual": 8244.3,
      "ma7": 13925.0
    },
    {
      "date": "6/12",
      "isoDate": "2026-12-06",
      "day": "Min",
      "week": "curr",
      "actual": 12119.1,
      "ma7": 13850.4
    }
  ],
  "forecast": [
    {
      "date": "7/12",
      "isoDate": "2026-12-07",
      "projected": 13737.5
    },
    {
      "date": "8/12",
      "isoDate": "2026-12-08",
      "projected": 14084.6
    },
    {
      "date": "9/12",
      "isoDate": "2026-12-09",
      "projected": 14431.6
    },
    {
      "date": "10/12",
      "isoDate": "2026-12-10",
      "projected": 14778.7
    },
    {
      "date": "11/12",
      "isoDate": "2026-12-11",
      "projected": 15125.8
    },
    {
      "date": "12/12",
      "isoDate": "2026-12-12",
      "projected": 15472.9
    },
    {
      "date": "13/12",
      "isoDate": "2026-12-13",
      "projected": 15820.0
    }
  ]
};
export const WEEK_COMPARISON = {
  "prev": {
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
  "curr": {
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
  "deltas": {
    "total": 64.53,
    "fleet": 64.77,
    "avgDaily": 64.53,
    "records": 58.82,
    "units": 7.69,
    "prod": 67.35,
    "mhr": 55.73,
    "supp": -4.69,
    "dtQty": 64.06,
    "excQty": 75.69,
    "dtFrHm": 4.48,
    "excFrHm": 12.02
  }
};
export const DOW_COMPARISON = [
  {
    "day": "Sen",
    "dayIdx": 0,
    "prev": 17263.4,
    "curr": 15870.7,
    "delta": -8.1
  },
  {
    "day": "Sel",
    "dayIdx": 1,
    "prev": 8123.9,
    "curr": 16754.6,
    "delta": 106.2
  },
  {
    "day": "Rab",
    "dayIdx": 2,
    "prev": 6347.5,
    "curr": 16990.9,
    "delta": 167.7
  },
  {
    "day": "Kam",
    "dayIdx": 3,
    "prev": 5866.8,
    "curr": 15482.5,
    "delta": 163.9
  },
  {
    "day": "Jum",
    "dayIdx": 4,
    "prev": 1259.5,
    "curr": 11491.0,
    "delta": 812.3
  },
  {
    "day": "Sab",
    "dayIdx": 5,
    "prev": 7424.1,
    "curr": 8244.3,
    "delta": 11.0
  },
  {
    "day": "Min",
    "dayIdx": 6,
    "prev": 12641.2,
    "curr": 12119.1,
    "delta": -4.1
  }
];
export const DAILY_FLEET_TREND = [
  {
    "date": "23/11",
    "isoDate": "2026-11-23",
    "day": "Sen",
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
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
    "week": "prev",
    "dtQty": 8435.9,
    "excQty": 3358.9,
    "dtUnits": 30,
    "excUnits": 13,
    "dtFrHm": 17.66,
    "excFrHm": 18.92
  },
  {
    "date": "30/11",
    "isoDate": "2026-11-30",
    "day": "Sen",
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "dtQty": 6411.5,
    "excQty": 4627.1,
    "dtUnits": 30,
    "excUnits": 15,
    "dtFrHm": 17.01,
    "excFrHm": 22.06
  }
];

export const DT_DAILY_MATRIX = {
  "units": [
    "DT-067",
    "DT-058",
    "DT-071",
    "DT-075",
    "DT-066",
    "DT-063",
    "DT-030",
    "DT-077",
    "DT-070",
    "DT-069",
    "DT-076",
    "DT-026",
    "DT-072",
    "DT-027",
    "DT-061"
  ],
  "dates": [
    "30/11",
    "1/12",
    "2/12",
    "3/12",
    "4/12",
    "5/12",
    "6/12"
  ],
  "rows": [
    {
      "unit": "DT-067",
      "total": 2397.0,
      "values": [
        {
          "date": "30/11",
          "qty": 492.8
        },
        {
          "date": "1/12",
          "qty": 385.5
        },
        {
          "date": "2/12",
          "qty": 448.3
        },
        {
          "date": "3/12",
          "qty": 409.5
        },
        {
          "date": "4/12",
          "qty": 281.7
        },
        {
          "date": "5/12",
          "qty": 177.3
        },
        {
          "date": "6/12",
          "qty": 202.3
        }
      ]
    },
    {
      "unit": "DT-058",
      "total": 2355.0,
      "values": [
        {
          "date": "30/11",
          "qty": 404.3
        },
        {
          "date": "1/12",
          "qty": 438.6
        },
        {
          "date": "2/12",
          "qty": 449.2
        },
        {
          "date": "3/12",
          "qty": 349.8
        },
        {
          "date": "4/12",
          "qty": 292.0
        },
        {
          "date": "5/12",
          "qty": 185.9
        },
        {
          "date": "6/12",
          "qty": 235.2
        }
      ]
    },
    {
      "unit": "DT-071",
      "total": 2337.0,
      "values": [
        {
          "date": "30/11",
          "qty": 383.0
        },
        {
          "date": "1/12",
          "qty": 489.8
        },
        {
          "date": "2/12",
          "qty": 449.8
        },
        {
          "date": "3/12",
          "qty": 414.7
        },
        {
          "date": "4/12",
          "qty": 269.0
        },
        {
          "date": "5/12",
          "qty": 112.8
        },
        {
          "date": "6/12",
          "qty": 217.9
        }
      ]
    },
    {
      "unit": "DT-075",
      "total": 2329.0,
      "values": [
        {
          "date": "30/11",
          "qty": 385.3
        },
        {
          "date": "1/12",
          "qty": 473.4
        },
        {
          "date": "2/12",
          "qty": 449.3
        },
        {
          "date": "3/12",
          "qty": 386.7
        },
        {
          "date": "4/12",
          "qty": 299.9
        },
        {
          "date": "5/12",
          "qty": 143.4
        },
        {
          "date": "6/12",
          "qty": 190.9
        }
      ]
    },
    {
      "unit": "DT-066",
      "total": 2294.0,
      "values": [
        {
          "date": "30/11",
          "qty": 429.5
        },
        {
          "date": "1/12",
          "qty": 412.2
        },
        {
          "date": "2/12",
          "qty": 502.2
        },
        {
          "date": "3/12",
          "qty": 373.4
        },
        {
          "date": "4/12",
          "qty": 319.6
        },
        {
          "date": "5/12",
          "qty": 0.0
        },
        {
          "date": "6/12",
          "qty": 257.5
        }
      ]
    },
    {
      "unit": "DT-063",
      "total": 2292.0,
      "values": [
        {
          "date": "30/11",
          "qty": 376.9
        },
        {
          "date": "1/12",
          "qty": 435.4
        },
        {
          "date": "2/12",
          "qty": 442.4
        },
        {
          "date": "3/12",
          "qty": 358.3
        },
        {
          "date": "4/12",
          "qty": 293.0
        },
        {
          "date": "5/12",
          "qty": 175.5
        },
        {
          "date": "6/12",
          "qty": 210.2
        }
      ]
    },
    {
      "unit": "DT-030",
      "total": 2264.0,
      "values": [
        {
          "date": "30/11",
          "qty": 436.9
        },
        {
          "date": "1/12",
          "qty": 519.8
        },
        {
          "date": "2/12",
          "qty": 305.8
        },
        {
          "date": "3/12",
          "qty": 398.5
        },
        {
          "date": "4/12",
          "qty": 0.0
        },
        {
          "date": "5/12",
          "qty": 435.4
        },
        {
          "date": "6/12",
          "qty": 167.3
        }
      ]
    },
    {
      "unit": "DT-077",
      "total": 2246.0,
      "values": [
        {
          "date": "30/11",
          "qty": 401.1
        },
        {
          "date": "1/12",
          "qty": 413.1
        },
        {
          "date": "2/12",
          "qty": 452.1
        },
        {
          "date": "3/12",
          "qty": 366.5
        },
        {
          "date": "4/12",
          "qty": 277.6
        },
        {
          "date": "5/12",
          "qty": 145.9
        },
        {
          "date": "6/12",
          "qty": 190.0
        }
      ]
    },
    {
      "unit": "DT-070",
      "total": 2234.0,
      "values": [
        {
          "date": "30/11",
          "qty": 374.9
        },
        {
          "date": "1/12",
          "qty": 412.4
        },
        {
          "date": "2/12",
          "qty": 434.6
        },
        {
          "date": "3/12",
          "qty": 378.5
        },
        {
          "date": "4/12",
          "qty": 242.4
        },
        {
          "date": "5/12",
          "qty": 165.5
        },
        {
          "date": "6/12",
          "qty": 225.3
        }
      ]
    },
    {
      "unit": "DT-069",
      "total": 2222.0,
      "values": [
        {
          "date": "30/11",
          "qty": 386.0
        },
        {
          "date": "1/12",
          "qty": 374.3
        },
        {
          "date": "2/12",
          "qty": 456.1
        },
        {
          "date": "3/12",
          "qty": 373.9
        },
        {
          "date": "4/12",
          "qty": 300.4
        },
        {
          "date": "5/12",
          "qty": 105.1
        },
        {
          "date": "6/12",
          "qty": 226.0
        }
      ]
    },
    {
      "unit": "DT-076",
      "total": 2186.0,
      "values": [
        {
          "date": "30/11",
          "qty": 475.9
        },
        {
          "date": "1/12",
          "qty": 429.1
        },
        {
          "date": "2/12",
          "qty": 417.6
        },
        {
          "date": "3/12",
          "qty": 388.0
        },
        {
          "date": "4/12",
          "qty": 329.4
        },
        {
          "date": "5/12",
          "qty": 0.0
        },
        {
          "date": "6/12",
          "qty": 145.9
        }
      ]
    },
    {
      "unit": "DT-026",
      "total": 2161.0,
      "values": [
        {
          "date": "30/11",
          "qty": 447.8
        },
        {
          "date": "1/12",
          "qty": 363.7
        },
        {
          "date": "2/12",
          "qty": 370.2
        },
        {
          "date": "3/12",
          "qty": 380.5
        },
        {
          "date": "4/12",
          "qty": 299.0
        },
        {
          "date": "5/12",
          "qty": 0.0
        },
        {
          "date": "6/12",
          "qty": 299.4
        }
      ]
    },
    {
      "unit": "DT-072",
      "total": 2150.0,
      "values": [
        {
          "date": "30/11",
          "qty": 419.9
        },
        {
          "date": "1/12",
          "qty": 405.9
        },
        {
          "date": "2/12",
          "qty": 395.2
        },
        {
          "date": "3/12",
          "qty": 347.3
        },
        {
          "date": "4/12",
          "qty": 292.0
        },
        {
          "date": "5/12",
          "qty": 135.7
        },
        {
          "date": "6/12",
          "qty": 153.8
        }
      ]
    },
    {
      "unit": "DT-027",
      "total": 2147.0,
      "values": [
        {
          "date": "30/11",
          "qty": 385.9
        },
        {
          "date": "1/12",
          "qty": 443.5
        },
        {
          "date": "2/12",
          "qty": 401.9
        },
        {
          "date": "3/12",
          "qty": 347.8
        },
        {
          "date": "4/12",
          "qty": 262.2
        },
        {
          "date": "5/12",
          "qty": 0.0
        },
        {
          "date": "6/12",
          "qty": 306.1
        }
      ]
    },
    {
      "unit": "DT-061",
      "total": 2141.0,
      "values": [
        {
          "date": "30/11",
          "qty": 259.5
        },
        {
          "date": "1/12",
          "qty": 472.5
        },
        {
          "date": "2/12",
          "qty": 406.7
        },
        {
          "date": "3/12",
          "qty": 372.6
        },
        {
          "date": "4/12",
          "qty": 253.0
        },
        {
          "date": "5/12",
          "qty": 134.3
        },
        {
          "date": "6/12",
          "qty": 242.5
        }
      ]
    }
  ],
  "maxQty": 520.0,
  "daysBack": 7
};
export const EXC_DAILY_MATRIX = {
  "units": [
    "EXC-026",
    "EXC-014",
    "EXC-025",
    "EXC-028",
    "EXC-030",
    "EXC-022",
    "EXC-027",
    "EXC-012",
    "EXC-029",
    "EXC-032",
    "EXC-031",
    "EXC-023",
    "EXC-024",
    "EXC-001",
    "EXC-020",
    "EXC-011"
  ],
  "dates": [
    "30/11",
    "1/12",
    "2/12",
    "3/12",
    "4/12",
    "5/12",
    "6/12"
  ],
  "rows": [
    {
      "unit": "EXC-026",
      "total": 3976.0,
      "values": [
        {
          "date": "30/11",
          "qty": 795.0
        },
        {
          "date": "1/12",
          "qty": 675.0
        },
        {
          "date": "2/12",
          "qty": 713.0
        },
        {
          "date": "3/12",
          "qty": 591.0
        },
        {
          "date": "4/12",
          "qty": 545.0
        },
        {
          "date": "5/12",
          "qty": 360.0
        },
        {
          "date": "6/12",
          "qty": 297.0
        }
      ]
    },
    {
      "unit": "EXC-014",
      "total": 3720.0,
      "values": [
        {
          "date": "30/11",
          "qty": 675.0
        },
        {
          "date": "1/12",
          "qty": 688.0
        },
        {
          "date": "2/12",
          "qty": 672.0
        },
        {
          "date": "3/12",
          "qty": 608.0
        },
        {
          "date": "4/12",
          "qty": 465.0
        },
        {
          "date": "5/12",
          "qty": 340.0
        },
        {
          "date": "6/12",
          "qty": 272.0
        }
      ]
    },
    {
      "unit": "EXC-025",
      "total": 1951.0,
      "values": [
        {
          "date": "30/11",
          "qty": 227.5
        },
        {
          "date": "1/12",
          "qty": 391.0
        },
        {
          "date": "2/12",
          "qty": 411.7
        },
        {
          "date": "3/12",
          "qty": 331.0
        },
        {
          "date": "4/12",
          "qty": 177.0
        },
        {
          "date": "5/12",
          "qty": 195.0
        },
        {
          "date": "6/12",
          "qty": 218.0
        }
      ]
    },
    {
      "unit": "EXC-028",
      "total": 1898.0,
      "values": [
        {
          "date": "30/11",
          "qty": 375.0
        },
        {
          "date": "1/12",
          "qty": 313.0
        },
        {
          "date": "2/12",
          "qty": 352.0
        },
        {
          "date": "3/12",
          "qty": 290.0
        },
        {
          "date": "4/12",
          "qty": 252.0
        },
        {
          "date": "5/12",
          "qty": 150.0
        },
        {
          "date": "6/12",
          "qty": 166.0
        }
      ]
    },
    {
      "unit": "EXC-030",
      "total": 1896.0,
      "values": [
        {
          "date": "30/11",
          "qty": 133.0
        },
        {
          "date": "1/12",
          "qty": 339.0
        },
        {
          "date": "2/12",
          "qty": 426.7
        },
        {
          "date": "3/12",
          "qty": 347.0
        },
        {
          "date": "4/12",
          "qty": 251.7
        },
        {
          "date": "5/12",
          "qty": 158.0
        },
        {
          "date": "6/12",
          "qty": 241.0
        }
      ]
    },
    {
      "unit": "EXC-022",
      "total": 1880.0,
      "values": [
        {
          "date": "30/11",
          "qty": 99.0
        },
        {
          "date": "1/12",
          "qty": 389.0
        },
        {
          "date": "2/12",
          "qty": 420.7
        },
        {
          "date": "3/12",
          "qty": 367.7
        },
        {
          "date": "4/12",
          "qty": 143.0
        },
        {
          "date": "5/12",
          "qty": 210.0
        },
        {
          "date": "6/12",
          "qty": 251.0
        }
      ]
    },
    {
      "unit": "EXC-027",
      "total": 1790.0,
      "values": [
        {
          "date": "30/11",
          "qty": 139.0
        },
        {
          "date": "1/12",
          "qty": 240.0
        },
        {
          "date": "2/12",
          "qty": 112.0
        },
        {
          "date": "3/12",
          "qty": 0.0
        },
        {
          "date": "4/12",
          "qty": 462.0
        },
        {
          "date": "5/12",
          "qty": 248.0
        },
        {
          "date": "6/12",
          "qty": 589.1
        }
      ]
    },
    {
      "unit": "EXC-012",
      "total": 1619.0,
      "values": [
        {
          "date": "30/11",
          "qty": 200.0
        },
        {
          "date": "1/12",
          "qty": 407.0
        },
        {
          "date": "2/12",
          "qty": 322.3
        },
        {
          "date": "3/12",
          "qty": 258.0
        },
        {
          "date": "4/12",
          "qty": 200.0
        },
        {
          "date": "5/12",
          "qty": 232.0
        },
        {
          "date": "6/12",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-029",
      "total": 1475.0,
      "values": [
        {
          "date": "30/11",
          "qty": 293.0
        },
        {
          "date": "1/12",
          "qty": 0.0
        },
        {
          "date": "2/12",
          "qty": 0.0
        },
        {
          "date": "3/12",
          "qty": 211.0
        },
        {
          "date": "4/12",
          "qty": 388.0
        },
        {
          "date": "5/12",
          "qty": 239.0
        },
        {
          "date": "6/12",
          "qty": 344.0
        }
      ]
    },
    {
      "unit": "EXC-032",
      "total": 1384.0,
      "values": [
        {
          "date": "30/11",
          "qty": 240.0
        },
        {
          "date": "1/12",
          "qty": 0.0
        },
        {
          "date": "2/12",
          "qty": 237.0
        },
        {
          "date": "3/12",
          "qty": 225.6
        },
        {
          "date": "4/12",
          "qty": 180.0
        },
        {
          "date": "5/12",
          "qty": 192.0
        },
        {
          "date": "6/12",
          "qty": 309.0
        }
      ]
    },
    {
      "unit": "EXC-031",
      "total": 1068.0,
      "values": [
        {
          "date": "30/11",
          "qty": 267.0
        },
        {
          "date": "1/12",
          "qty": 113.0
        },
        {
          "date": "2/12",
          "qty": 0.0
        },
        {
          "date": "3/12",
          "qty": 0.0
        },
        {
          "date": "4/12",
          "qty": 270.0
        },
        {
          "date": "5/12",
          "qty": 92.0
        },
        {
          "date": "6/12",
          "qty": 326.0
        }
      ]
    },
    {
      "unit": "EXC-023",
      "total": 1016.0,
      "values": [
        {
          "date": "30/11",
          "qty": 0.0
        },
        {
          "date": "1/12",
          "qty": 0.0
        },
        {
          "date": "2/12",
          "qty": 259.0
        },
        {
          "date": "3/12",
          "qty": 0.0
        },
        {
          "date": "4/12",
          "qty": 259.0
        },
        {
          "date": "5/12",
          "qty": 193.0
        },
        {
          "date": "6/12",
          "qty": 305.0
        }
      ]
    },
    {
      "unit": "EXC-024",
      "total": 857.0,
      "values": [
        {
          "date": "30/11",
          "qty": 263.0
        },
        {
          "date": "1/12",
          "qty": 20.0
        },
        {
          "date": "2/12",
          "qty": 0.0
        },
        {
          "date": "3/12",
          "qty": 0.0
        },
        {
          "date": "4/12",
          "qty": 165.0
        },
        {
          "date": "5/12",
          "qty": 206.0
        },
        {
          "date": "6/12",
          "qty": 203.0
        }
      ]
    },
    {
      "unit": "EXC-001",
      "total": 768.0,
      "values": [
        {
          "date": "30/11",
          "qty": 277.0
        },
        {
          "date": "1/12",
          "qty": 0.0
        },
        {
          "date": "2/12",
          "qty": 164.0
        },
        {
          "date": "3/12",
          "qty": 0.0
        },
        {
          "date": "4/12",
          "qty": 0.0
        },
        {
          "date": "5/12",
          "qty": 0.0
        },
        {
          "date": "6/12",
          "qty": 327.0
        }
      ]
    },
    {
      "unit": "EXC-020",
      "total": 706.0,
      "values": [
        {
          "date": "30/11",
          "qty": 0.0
        },
        {
          "date": "1/12",
          "qty": 0.0
        },
        {
          "date": "2/12",
          "qty": 0.0
        },
        {
          "date": "3/12",
          "qty": 0.0
        },
        {
          "date": "4/12",
          "qty": 0.0
        },
        {
          "date": "5/12",
          "qty": 222.0
        },
        {
          "date": "6/12",
          "qty": 484.0
        }
      ]
    },
    {
      "unit": "EXC-011",
      "total": 471.0,
      "values": [
        {
          "date": "30/11",
          "qty": 0.0
        },
        {
          "date": "1/12",
          "qty": 0.0
        },
        {
          "date": "2/12",
          "qty": 376.0
        },
        {
          "date": "3/12",
          "qty": 95.0
        },
        {
          "date": "4/12",
          "qty": 0.0
        },
        {
          "date": "5/12",
          "qty": 0.0
        },
        {
          "date": "6/12",
          "qty": 0.0
        }
      ]
    }
  ],
  "maxQty": 795.0,
  "daysBack": 7
};
export const DT_SCORECARD = [
  {
    "unit": "DT-067",
    "frHm": 20.3,
    "frKm": 1.08,
    "fuel": 2397.0,
    "records": 11,
    "hmTotal": 118.1,
    "kmTotal": 2222.0,
    "firstRefuel": false,
    "percentile": 86.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-058",
    "frHm": 19.66,
    "frKm": 1.07,
    "fuel": 2355.0,
    "records": 11,
    "hmTotal": 119.8,
    "kmTotal": 2200.0,
    "firstRefuel": false,
    "percentile": 77.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-071",
    "frHm": 19.49,
    "frKm": 1.16,
    "fuel": 2337.0,
    "records": 12,
    "hmTotal": 119.9,
    "kmTotal": 2019.0,
    "firstRefuel": false,
    "percentile": 71.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-075",
    "frHm": 20.46,
    "frKm": 1.2,
    "fuel": 2329.0,
    "records": 11,
    "hmTotal": 113.8,
    "kmTotal": 1941.0,
    "firstRefuel": false,
    "percentile": 89.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-066",
    "frHm": 21.15,
    "frKm": 2.4,
    "fuel": 2294.0,
    "records": 10,
    "hmTotal": 108.5,
    "kmTotal": 955.0,
    "firstRefuel": false,
    "percentile": 97.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-063",
    "frHm": 20.57,
    "frKm": 1.11,
    "fuel": 2292.0,
    "records": 11,
    "hmTotal": 111.4,
    "kmTotal": 2065.0,
    "firstRefuel": false,
    "percentile": 91.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-030",
    "frHm": 19.68,
    "frKm": 1.12,
    "fuel": 2264.0,
    "records": 10,
    "hmTotal": 115.0,
    "kmTotal": 2020.0,
    "firstRefuel": false,
    "percentile": 80.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-077",
    "frHm": 19.43,
    "frKm": 1.11,
    "fuel": 2246.0,
    "records": 11,
    "hmTotal": 115.6,
    "kmTotal": 2030.0,
    "firstRefuel": false,
    "percentile": 69.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-070",
    "frHm": 18.75,
    "frKm": 1.12,
    "fuel": 2234.0,
    "records": 11,
    "hmTotal": 119.1,
    "kmTotal": 1997.0,
    "firstRefuel": false,
    "percentile": 51.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-069",
    "frHm": 20.73,
    "frKm": 1.09,
    "fuel": 2222.0,
    "records": 11,
    "hmTotal": 107.2,
    "kmTotal": 2045.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-076",
    "frHm": 21.64,
    "frKm": 1.15,
    "fuel": 2186.0,
    "records": 10,
    "hmTotal": 101.0,
    "kmTotal": 1895.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-026",
    "frHm": 18.63,
    "frKm": 1.09,
    "fuel": 2161.0,
    "records": 10,
    "hmTotal": 116.0,
    "kmTotal": 1983.0,
    "firstRefuel": false,
    "percentile": 46.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-072",
    "frHm": 18.55,
    "frKm": 1.09,
    "fuel": 2150.0,
    "records": 11,
    "hmTotal": 115.9,
    "kmTotal": 1972.0,
    "firstRefuel": false,
    "percentile": 43.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-027",
    "frHm": 18.9,
    "frKm": 1.14,
    "fuel": 2147.0,
    "records": 10,
    "hmTotal": 113.6,
    "kmTotal": 1885.0,
    "firstRefuel": false,
    "percentile": 54.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-061",
    "frHm": 17.72,
    "frKm": 1.2,
    "fuel": 2141.0,
    "records": 11,
    "hmTotal": 120.8,
    "kmTotal": 1791.0,
    "firstRefuel": false,
    "percentile": 29.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-064",
    "frHm": 19.83,
    "frKm": 1.15,
    "fuel": 2132.0,
    "records": 10,
    "hmTotal": 107.5,
    "kmTotal": 1850.0,
    "firstRefuel": false,
    "percentile": 83.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-078",
    "frHm": 19.16,
    "frKm": 1.19,
    "fuel": 2121.0,
    "records": 9,
    "hmTotal": 110.7,
    "kmTotal": 1787.0,
    "firstRefuel": false,
    "percentile": 66.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-022",
    "frHm": 17.7,
    "frKm": 1.18,
    "fuel": 2071.0,
    "records": 11,
    "hmTotal": 117.0,
    "kmTotal": 1755.0,
    "firstRefuel": false,
    "percentile": 26.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-065",
    "frHm": 18.17,
    "frKm": 1.13,
    "fuel": 2049.0,
    "records": 10,
    "hmTotal": 112.8,
    "kmTotal": 1821.0,
    "firstRefuel": false,
    "percentile": 37.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-074",
    "frHm": 17.97,
    "frKm": 1.17,
    "fuel": 2020.0,
    "records": 11,
    "hmTotal": 112.4,
    "kmTotal": 1733.0,
    "firstRefuel": false,
    "percentile": 34.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-019",
    "frHm": 17.19,
    "frKm": 1.17,
    "fuel": 2010.0,
    "records": 11,
    "hmTotal": 116.9,
    "kmTotal": 1723.0,
    "firstRefuel": false,
    "percentile": 23.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-028",
    "frHm": 19.65,
    "frKm": 1.19,
    "fuel": 1973.0,
    "records": 10,
    "hmTotal": 100.4,
    "kmTotal": 1660.0,
    "firstRefuel": false,
    "percentile": 74.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-029",
    "frHm": 19.09,
    "frKm": 1.21,
    "fuel": 1964.0,
    "records": 11,
    "hmTotal": 102.9,
    "kmTotal": 1619.0,
    "firstRefuel": false,
    "percentile": 63.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-060",
    "frHm": 18.52,
    "frKm": 1.18,
    "fuel": 1913.0,
    "records": 9,
    "hmTotal": 103.3,
    "kmTotal": 1628.0,
    "firstRefuel": false,
    "percentile": 40.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-073",
    "frHm": 18.66,
    "frKm": 1.14,
    "fuel": 1907.0,
    "records": 10,
    "hmTotal": 102.2,
    "kmTotal": 1679.0,
    "firstRefuel": false,
    "percentile": 49.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-025",
    "frHm": 17.14,
    "frKm": 1.14,
    "fuel": 1892.0,
    "records": 9,
    "hmTotal": 110.4,
    "kmTotal": 1654.0,
    "firstRefuel": false,
    "percentile": 20.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-062",
    "frHm": 17.79,
    "frKm": 1.15,
    "fuel": 1866.0,
    "records": 8,
    "hmTotal": 104.9,
    "kmTotal": 1628.0,
    "firstRefuel": false,
    "percentile": 31.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-068",
    "frHm": 19.02,
    "frKm": 1.22,
    "fuel": 1843.0,
    "records": 9,
    "hmTotal": 96.9,
    "kmTotal": 1516.0,
    "firstRefuel": false,
    "percentile": 57.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-044",
    "frHm": 7.9,
    "frKm": 1.3,
    "fuel": 732.0,
    "records": 3,
    "hmTotal": 92.6,
    "kmTotal": 561.0,
    "firstRefuel": false,
    "percentile": 3.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-010",
    "frHm": 10.34,
    "frKm": 1.61,
    "fuel": 665.0,
    "records": 3,
    "hmTotal": 64.3,
    "kmTotal": 414.0,
    "firstRefuel": false,
    "percentile": 14.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-023",
    "frHm": 19.09,
    "frKm": 0.63,
    "fuel": 645.0,
    "records": 2,
    "hmTotal": 33.8,
    "kmTotal": 1017.0,
    "firstRefuel": false,
    "percentile": 63.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-011",
    "frHm": 10.22,
    "frKm": 1.71,
    "fuel": 642.0,
    "records": 3,
    "hmTotal": 62.8,
    "kmTotal": 376.0,
    "firstRefuel": false,
    "percentile": 11.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-015",
    "frHm": 9.55,
    "frKm": 2.0,
    "fuel": 378.0,
    "records": 2,
    "hmTotal": 39.6,
    "kmTotal": 189.0,
    "firstRefuel": false,
    "percentile": 9.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-017",
    "frHm": 8.34,
    "frKm": 1.68,
    "fuel": 307.0,
    "records": 2,
    "hmTotal": 36.8,
    "kmTotal": 183.0,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-008",
    "frHm": 10.63,
    "frKm": 1.74,
    "fuel": 259.0,
    "records": 1,
    "hmTotal": 24.4,
    "kmTotal": 149.0,
    "firstRefuel": false,
    "percentile": 17.0,
    "quartile": "Q1 (Efisien)"
  }
];
export const EXC_SCORECARD = [
  {
    "unit": "EXC-026",
    "model": "SY365H",
    "frHm": 32.59,
    "frKm": 0,
    "fuel": 3976.0,
    "records": 12,
    "hmTotal": 122.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-014",
    "model": "SY365H",
    "frHm": 29.81,
    "frKm": 0,
    "fuel": 3720.0,
    "records": 12,
    "hmTotal": 124.8,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-025",
    "model": "SY215C",
    "frHm": 17.45,
    "frKm": 0,
    "fuel": 1951.0,
    "records": 10,
    "hmTotal": 111.8,
    "firstRefuel": false,
    "percentile": 38.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-028",
    "model": "SY215C",
    "frHm": 16.62,
    "frKm": 0,
    "fuel": 1898.0,
    "records": 12,
    "hmTotal": 114.2,
    "firstRefuel": false,
    "percentile": 25.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-030",
    "model": "SY215C",
    "frHm": 18.44,
    "frKm": 0,
    "fuel": 1896.0,
    "records": 10,
    "hmTotal": 102.8,
    "firstRefuel": false,
    "percentile": 56.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-022",
    "model": "SY215C",
    "frHm": 19.18,
    "frKm": 0,
    "fuel": 1880.0,
    "records": 10,
    "hmTotal": 98.1,
    "firstRefuel": false,
    "percentile": 69.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-027",
    "model": "SY365H",
    "frHm": 27.21,
    "frKm": 0,
    "fuel": 1790.0,
    "records": 6,
    "hmTotal": 65.8,
    "firstRefuel": false,
    "percentile": 81.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-012",
    "model": "SY215C",
    "frHm": 18.19,
    "frKm": 0,
    "fuel": 1619.0,
    "records": 9,
    "hmTotal": 89.0,
    "firstRefuel": false,
    "percentile": 50.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-029",
    "model": "SY365H",
    "frHm": 26.15,
    "frKm": 0,
    "fuel": 1475.0,
    "records": 5,
    "hmTotal": 56.4,
    "firstRefuel": false,
    "percentile": 75.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-032",
    "model": "SY215C",
    "frHm": 17.09,
    "frKm": 0,
    "fuel": 1384.0,
    "records": 8,
    "hmTotal": 80.9,
    "firstRefuel": false,
    "percentile": 31.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-031",
    "model": "SY215C",
    "frHm": 18.08,
    "frKm": 0,
    "fuel": 1068.0,
    "records": 6,
    "hmTotal": 59.1,
    "firstRefuel": false,
    "percentile": 44.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-023",
    "model": "SY215C",
    "frHm": 15.65,
    "frKm": 0,
    "fuel": 1016.0,
    "records": 5,
    "hmTotal": 64.9,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-024",
    "model": "SY215C",
    "frHm": 16.25,
    "frKm": 0,
    "fuel": 857.0,
    "records": 6,
    "hmTotal": 52.7,
    "firstRefuel": false,
    "percentile": 19.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-001",
    "model": "XE215C",
    "frHm": 15.67,
    "frKm": 0,
    "fuel": 768.0,
    "records": 3,
    "hmTotal": 49.0,
    "firstRefuel": false,
    "percentile": 12.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-020",
    "model": "SY365H",
    "frHm": 28.22,
    "frKm": 0,
    "fuel": 706.0,
    "records": 2,
    "hmTotal": 25.0,
    "firstRefuel": false,
    "percentile": 88.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-011",
    "model": "XE215C",
    "frHm": 18.62,
    "frKm": 0,
    "fuel": 471.0,
    "records": 2,
    "hmTotal": 25.3,
    "firstRefuel": false,
    "percentile": 62.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-033",
    "model": "SY215C",
    "frHm": 210.71,
    "frKm": 0,
    "fuel": 295.0,
    "records": 1,
    "hmTotal": 1.4,
    "firstRefuel": true,
    "percentile": 100,
    "quartile": "Q4 (Boros)"
  }
];

export const CATEGORY_BREAKDOWN = [
  {
    "cat": "Production",
    "qty": 89914.4,
    "records": 424,
    "units": 52,
    "frHm": 19.1,
    "avgPerRec": 212.1,
    "subBreakdown": [
      {
        "jenis": "DUMP TRUCK",
        "qty": 63143.3,
        "units": 35
      },
      {
        "jenis": "EXCAVATOR",
        "qty": 26771.0,
        "units": 17
      }
    ]
  },
  {
    "cat": "MHR",
    "qty": 5502.4,
    "records": 33,
    "units": 7,
    "frHm": 11.7,
    "avgPerRec": 166.7,
    "subBreakdown": [
      {
        "jenis": "MOTOR GRADER",
        "qty": 2718.4,
        "units": 2
      },
      {
        "jenis": "WATER TRUCK",
        "qty": 1224.2,
        "units": 2
      },
      {
        "jenis": "COMPACTOR",
        "qty": 802.2,
        "units": 1
      },
      {
        "jenis": "WHEEL LOADER",
        "qty": 757.5,
        "units": 2
      }
    ]
  },
  {
    "cat": "Support",
    "qty": 1469.8,
    "records": 28,
    "units": 11,
    "frHm": 4.0,
    "avgPerRec": 52.5,
    "subBreakdown": [
      {
        "jenis": "TOYOTA HILUX",
        "qty": 807.0,
        "units": 5
      },
      {
        "jenis": "TOWER LAMP",
        "qty": 291.0,
        "units": 4
      },
      {
        "jenis": "FUEL TRUCK",
        "qty": 242.5,
        "units": 1
      },
      {
        "jenis": "MANHOUL",
        "qty": 129.2,
        "units": 1
      }
    ]
  }
];
export const LOCATION_BREAKDOWN = [
  {
    "location": "Fuel Station",
    "qty": 71682.1,
    "records": 362,
    "units": 56,
    "avgPerRec": 198.0,
    "catMix": {
      "Interco": 66.6,
      "MHR": 4956.4,
      "Production": 65480.4,
      "Support": 1178.8
    }
  },
  {
    "location": "ETO",
    "qty": 11789.0,
    "records": 48,
    "units": 9,
    "avgPerRec": 245.6,
    "catMix": {
      "MHR": 252.0,
      "Production": 11317.0,
      "Support": 220.0
    }
  },
  {
    "location": "EFO",
    "qty": 9231.0,
    "records": 50,
    "units": 12,
    "avgPerRec": 184.6,
    "catMix": {
      "MHR": 294.0,
      "Production": 8890.0,
      "Support": 47.0
    }
  },
  {
    "location": "Jetty",
    "qty": 3992.0,
    "records": 25,
    "units": 7,
    "avgPerRec": 159.7,
    "catMix": {
      "Production": 3968.0,
      "Support": 24.0
    }
  },
  {
    "location": "Mess TMI",
    "qty": 259.0,
    "records": 1,
    "units": 1,
    "avgPerRec": 259.0,
    "catMix": {
      "Production": 259.0
    }
  }
];
export const SHIFT_ANALYSIS = [
  {
    "shift": "DS",
    "qty": 95673.4,
    "records": 480,
    "units": 70,
    "avgPerRec": 199.3
  },
  {
    "shift": "NS",
    "qty": 1279.6,
    "records": 6,
    "units": 6,
    "avgPerRec": 213.3
  }
];
export const OPERATORS = [
  {
    "operator": "Gunianto",
    "refuels": 11,
    "qty": 3814.0,
    "avgPerRec": 346.7,
    "units": 2
  },
  {
    "operator": "Zulkifli Mayang",
    "refuels": 17,
    "qty": 3389.4,
    "avgPerRec": 199.4,
    "units": 2
  },
  {
    "operator": "Robi Menden",
    "refuels": 9,
    "qty": 3319.0,
    "avgPerRec": 368.8,
    "units": 1
  },
  {
    "operator": "Moh. Yusup",
    "refuels": 16,
    "qty": 3259.1,
    "avgPerRec": 203.7,
    "units": 2
  },
  {
    "operator": "Sunding",
    "refuels": 13,
    "qty": 2632.6,
    "avgPerRec": 202.5,
    "units": 4
  },
  {
    "operator": "Rizaldi Saputra",
    "refuels": 11,
    "qty": 2519.1,
    "avgPerRec": 229.0,
    "units": 3
  },
  {
    "operator": "Irfan Jaya",
    "refuels": 10,
    "qty": 2195.2,
    "avgPerRec": 219.5,
    "units": 1
  },
  {
    "operator": "La Ode Hasrul Anwar",
    "refuels": 9,
    "qty": 2040.1,
    "avgPerRec": 226.7,
    "units": 1
  },
  {
    "operator": "Suandi A. Ladau",
    "refuels": 9,
    "qty": 2036.8,
    "avgPerRec": 226.3,
    "units": 1
  },
  {
    "operator": "Moh Ariel Rusno",
    "refuels": 11,
    "qty": 2023.0,
    "avgPerRec": 183.9,
    "units": 2
  }
];
export const ANOMALIES = [
  {
    "id": "ANO-01",
    "type": "STOCK",
    "unit": "STOCK SITE BPSP",
    "date": "30 Nov–6 Des",
    "issue": "Stok turun tajam −46.005 L ke 35.031 L (di bawah ROP 45.000 L; sempat menyentuh 31.420 L pada 2 Des) akibat lonjakan konsumsi 96.953 L vs stock-in 50.948 L. Runway kritis hanya ~2,5 hari @ laju konsumsi 13.841 L/hari.",
    "severity": "HIGH",
    "status": "OPEN"
  },
  {
    "id": "ANO-02",
    "type": "VENDOR",
    "unit": "PT. GENGGAM ENERGI BERJAYA",
    "date": "3–4 Des",
    "issue": "Vendor baru PT. Genggam Energi Berjaya memasok 50.948 L dalam 2 rit (3 Des: 35.948 L kurang 52 L; 4 Des: 15.000 L DONE). Kekurangan 52 L tanggal 3 Des belum tercatat penggantiannya.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-03",
    "type": "OPERASI",
    "unit": "FLEET SITE BPSP",
    "date": "30 Nov–3 Des",
    "issue": "Lonjakan produksi agresif +64,8% WoW (96.887 L vs 58.802 L; 486 refuel, 70 unit aktif). 4 hari berturut-turut (30 Nov–3 Des) menembus >15.400 L/hari dengan puncak 16.991 L pada 2 Des.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-04",
    "type": "UNIT",
    "unit": "EXC-033",
    "date": "6 Des",
    "issue": "Unit Excavator EXC-033 mencatat First Refueling pada 6 Des di EFO (295 L, HM_diff 1,4 jam → FR 210,7 L/HM; dikecualikan dari kuartil normal). Catatan: HM EXC-011 (2 Des) telah diperbaiki sehingga FR-nya kini normal di 18,62 L/HM.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-05",
    "type": "UNIT",
    "unit": "DT-044 / DT-017 / DT-015 / DT-011 / DT-010 / DT-008",
    "date": "30 Nov–6 Des",
    "issue": "6 DT mencatat FR agregat rendah <11 L/HM (DT-044 7,90; DT-017 8,34; DT-015 9,55; DT-011 10,22; DT-010 10,34; DT-008 10,63 L/HM) — indikasi missed-refuel atau beda kalibrasi HM. Catatan: HM DT-023 (1 Des) telah diperbaiki sehingga FR-nya kini normal di 19,09 L/HM.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-06",
    "type": "UNIT",
    "unit": "EXC-026",
    "date": "30 Nov–6 Des",
    "issue": "EXC-026 (SY365H) mencatat FR 32,59 L/HM (3.976 L / 122,0 HM), sedikit melampaui batas atas normal kelas 360 (28–32 L/HM) selama 2 minggu berturut-turut.",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-07",
    "type": "INTERCO",
    "unit": "PT. MPS",
    "date": "1 Des",
    "issue": "1 transaksi inter-company PT. MPS sebesar 66,57 L pada 1 Des (LV 002 di Fuel Station; sudah di-exclude dari metrik fleet). Tidak ada transaksi HUB minggu ini (0 L).",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-08",
    "type": "DATA",
    "unit": "FORMAT TANGGAL DESEMBER",
    "date": "1–6 Des",
    "issue": "Kolom Date untuk transaksi 1–6 Des menggunakan nama bulan Indonesia ('Des'); parser tanggal telah diperbarui agar seluruh baris Desember terbaca penuh tanpa drop.",
    "severity": "INFO",
    "status": "CLOSED"
  }
];
export const DATA_QUALITY = {
  "totalRecords": 486,
  "missingHM": 0,
  "missingKM": 0,
  "zeroOrNegHM": 17,
  "hmOver50": 2,
  "zeroOrNegKM": 156,
  "missingOperator": 0,
  "missingLocation": 0,
  "bulkRows": 0,
  "remarkFilled": 486,
  "completePct": 99.8
};
export const STOCK_SUMMARY = {
  "startStock": 81036.3,
  "endStock": 35031.23,
  "minStock": 31420.16,
  "minStockDate": "2/12",
  "totalInRecorded": 50948.0,
  "totalInCurrWeekRecorded": 50948.0,
  "totalOutGross": 96953.07,
  "bpspLoanIn": 0,
  "bpspRepayOutPrev": 0,
  "bpspRepayOutCurr": 0,
  "totalInVendorOnly": 50948.0,
  "totalInCurrWeekVendorOnly": 50948.0,
  "totalOutFleetNet": 96886.5,
  "netChange": -46005.07,
  "netChangeFleet": -45938.5,
  "stockInEvents": [
    {
      "date": "3/12",
      "qty": 35948.0,
      "type": "vendor",
      "vendor": "PT. GENGGAM ENERGI BERJAYA",
      "remarks": "KURANG 52 LITER"
    },
    {
      "date": "4/12",
      "qty": 15000.0,
      "type": "vendor",
      "vendor": "PT. GENGGAM ENERGI BERJAYA",
      "remarks": "DONE"
    }
  ],
  "bpspEvents": []
};
export const STOCK_DATA = [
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
  },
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
  }
];
export const VENDORS = [
  {
    "vendor": "PT. GENGGAM ENERGI BERJAYA",
    "deliveries": 2,
    "totalQty": 50948.0,
    "avgQty": 25474.0,
    "remarks": [
      "KURANG 52 LITER",
      "DONE"
    ]
  }
];
export const INTER_COMPANY = {
  "note": "Entry PT. MPS (66,57 L) pada 1 Des (LV 002) dicatat sebagai inter-company transfer dan di-exclude dari metrik fleet. Tidak ada transaksi HUB minggu ini (0 L).",
  "events": [
    {
      "date": "2026-12-01",
      "unit": "PT. MPS",
      "qty": 66.57,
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
