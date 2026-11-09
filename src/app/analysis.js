// AUTO-GENERATED — Analisis Fuel Site BPSP
// Source: fuel.xlsx stock-out + stock-in (verified 2026-11-09)
// Base week (prev): 2026-10-26 → 2026-11-01 (26 Okt–1 Nov)
// Curr week (new):  2026-11-02 → 2026-11-08 (2–8 Nov)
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
export const WEEK_NEW = "2–8 Nov";
export const WEEK_PREV = "26 Okt–1 Nov";
export const PERIOD_START = "2026-11-02";
export const PERIOD_END = "2026-11-08";
export const PERIOD_PREV_START = "2026-10-26";
export const PERIOD_PREV_END = "2026-11-01";
export const PERIOD_CURR_START = "2026-11-02";
export const PERIOD_CURR_END = "2026-11-08";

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
    "isoDate": "2026-10-26",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-10-27",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-10-28",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-10-29",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-10-30",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-10-31",
    "mode": "FULL",
    "note": ""
  },
  {
    "isoDate": "2026-11-01",
    "mode": "FULL",
    "note": ""
  },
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
  "totalWeekGross": 67764.66,
  "totalPrevWeekGross": 88960.86,
  "wowGross": -23.83,
  "totalWeekFleet": 67664.23,
  "totalPrevWeekFleet": 88846.49,
  "wowFleet": -23.84,
  "totalWeekNet": 67664.23,
  "totalPrevWeekNet": 88846.49,
  "wowNet": -23.84,
  "fleetRateGross": 9680.7,
  "fleetRatePrevGross": 12708.7,
  "fleetRateFleet": 9666.3,
  "fleetRatePrevFleet": 12692.4,
  "dtFrHm": 18.02,
  "dtFrKm": 1.138,
  "excFrHm": 20.58,
  "currentStock": 44460.19,
  "runwayDaysLow": 3.7,
  "runwayDaysHigh": 4.6,
  "fullOpsAvg": 9666.3,
  "activeDaysCurr": 7,
  "activeDaysPrev": 7,
  "activeUnitsCurr": 68,
  "activeUnitsPrev": 64,
  "recordsCurr": 369,
  "recordsPrev": 465,
  "estCostIdr": 0,
  "bpspNote": "BPSP loan CLOSED. Gross = as-recorded. Fleet = exclude interco (PT. MPS). HUB."
};
export const EXECUTIVE = {
  "headline": "Gross ledger tercatat 67.765 L (−23,8% WoW vs 88.961 L base week) dan konsumsi fleet operasional 67.664 L (−23,8% WoW vs 88.846 L), rata-rata 9.666 L/hari pada 7 hari FULL-ops. Selisih gross–fleet hanya 100 L (inter-company PT. MPS 100,4 L; HUB 185,2 L). Penurunan volume terjadi merata pada Dump Truck 42.570 L (−24,6%) dan Excavator 20.093 L (−22,1%), seiring berkurangnya ritase kerja terutama pada akhir pekan (6–8 Nov). Meskipun volume turun, efisiensi unit meningkat: Fuel Ratio Dump Truck membaik ke 18,02 L/HM (turun dari 18,53 L/HM) dan Excavator membaik ke 20,58 L/HM (dari 20,82 L/HM). Buffer stok pulih: suplai 71.000 L dari PT. Central Oil Indonesia Nicon masuk teratur, menaikkan stok akhir ke 44.460 L (+3.235 L net change) dengan runway aman ~4,6 hari.",
  "riskLevel": "MEDIUM",
  "keyPoints": [
    "⛽ Stok pulih ke 44.460 L (+3.235 L net change), pasokan 71.000 L Central Oil Nicon tiba teratur 2–6 Nov; runway ~4,6 hari",
    "📉 Konsumsi fleet turun −23,8% WoW (67.664 L vs 88.846 L) akibat penurunan ritase kerja hauling, terutama pada 6–8 Nov",
    "✅ Efisiensi armada membaik: FR Dump Truck turun ke 18,02 L/HM (vs 18,53 base week) dan FR Excavator 20,58 L/HM (vs 20,82)",
    "🚛 Armada baru/kembali beroperasi: DT-010, DT-022, DT-044, DT-026 dan Tower Lamp baru TL-004 (first refuel 149 L)"
  ],
  "dtEfficiency": {
    "avg": 18.02,
    "best": {
      "unit": "DT-070",
      "frHm": 17.6
    },
    "worst": {
      "unit": "DT-063",
      "frHm": 21.6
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
    "date": "26/10",
    "isoDate": "2026-10-26",
    "day": "Sen",
    "dayIdx": 0,
    "week": "prev",
    "prod": 13027.8,
    "mhr": 689.5,
    "supp": 211.4,
    "interco": 52.2,
    "total": 13981.0,
    "fleet": 13928.7,
    "records": 73,
    "units": 53,
    "mode": "FULL"
  },
  {
    "date": "27/10",
    "isoDate": "2026-10-27",
    "day": "Sel",
    "dayIdx": 1,
    "week": "prev",
    "prod": 11710.3,
    "mhr": 898.4,
    "supp": 51.1,
    "interco": 0.0,
    "total": 12659.8,
    "fleet": 12659.8,
    "records": 65,
    "units": 44,
    "mode": "FULL"
  },
  {
    "date": "28/10",
    "isoDate": "2026-10-28",
    "day": "Rab",
    "dayIdx": 2,
    "week": "prev",
    "prod": 13667.7,
    "mhr": 1076.3,
    "supp": 188.3,
    "interco": 0.0,
    "total": 14932.3,
    "fleet": 14932.3,
    "records": 79,
    "units": 52,
    "mode": "FULL"
  },
  {
    "date": "29/10",
    "isoDate": "2026-10-29",
    "day": "Kam",
    "dayIdx": 3,
    "week": "prev",
    "prod": 12372.7,
    "mhr": 676.9,
    "supp": 70.0,
    "interco": 0.0,
    "total": 13119.7,
    "fleet": 13119.6,
    "records": 67,
    "units": 45,
    "mode": "FULL"
  },
  {
    "date": "30/10",
    "isoDate": "2026-10-30",
    "day": "Jum",
    "dayIdx": 4,
    "week": "prev",
    "prod": 10483.2,
    "mhr": 842.0,
    "supp": 125.1,
    "interco": 0.0,
    "total": 11450.3,
    "fleet": 11450.3,
    "records": 57,
    "units": 44,
    "mode": "FULL"
  },
  {
    "date": "31/10",
    "isoDate": "2026-10-31",
    "day": "Sab",
    "dayIdx": 5,
    "week": "prev",
    "prod": 11092.3,
    "mhr": 660.0,
    "supp": 104.3,
    "interco": 62.1,
    "total": 11918.8,
    "fleet": 11856.6,
    "records": 67,
    "units": 47,
    "mode": "FULL"
  },
  {
    "date": "1/11",
    "isoDate": "2026-11-01",
    "day": "Min",
    "dayIdx": 6,
    "week": "prev",
    "prod": 9845.6,
    "mhr": 573.9,
    "supp": 479.4,
    "interco": 0.0,
    "total": 10899.0,
    "fleet": 10898.9,
    "records": 57,
    "units": 48,
    "mode": "FULL"
  },
  {
    "date": "2/11",
    "isoDate": "2026-11-02",
    "day": "Sen",
    "dayIdx": 0,
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "prod": 8456.4,
    "mhr": 368.6,
    "supp": 54.5,
    "interco": 60.4,
    "total": 8940.0,
    "fleet": 8879.5,
    "records": 47,
    "units": 42,
    "mode": "FULL"
  }
];
export const FORECAST = {
  "history": [
    {
      "date": "26/10",
      "isoDate": "2026-10-26",
      "day": "Sen",
      "week": "prev",
      "actual": 13981.0,
      "ma7": 13981.0
    },
    {
      "date": "27/10",
      "isoDate": "2026-10-27",
      "day": "Sel",
      "week": "prev",
      "actual": 12659.8,
      "ma7": 13320.4
    },
    {
      "date": "28/10",
      "isoDate": "2026-10-28",
      "day": "Rab",
      "week": "prev",
      "actual": 14932.3,
      "ma7": 13857.7
    },
    {
      "date": "29/10",
      "isoDate": "2026-10-29",
      "day": "Kam",
      "week": "prev",
      "actual": 13119.7,
      "ma7": 13673.2
    },
    {
      "date": "30/10",
      "isoDate": "2026-10-30",
      "day": "Jum",
      "week": "prev",
      "actual": 11450.3,
      "ma7": 13228.6
    },
    {
      "date": "31/10",
      "isoDate": "2026-10-31",
      "day": "Sab",
      "week": "prev",
      "actual": 11918.8,
      "ma7": 13010.3
    },
    {
      "date": "1/11",
      "isoDate": "2026-11-01",
      "day": "Min",
      "week": "prev",
      "actual": 10899.0,
      "ma7": 12708.7
    },
    {
      "date": "2/11",
      "isoDate": "2026-11-02",
      "day": "Sen",
      "week": "curr",
      "actual": 10382.0,
      "ma7": 12194.6
    },
    {
      "date": "3/11",
      "isoDate": "2026-11-03",
      "day": "Sel",
      "week": "curr",
      "actual": 10686.5,
      "ma7": 11912.7
    },
    {
      "date": "4/11",
      "isoDate": "2026-11-04",
      "day": "Rab",
      "week": "curr",
      "actual": 11396.4,
      "ma7": 11407.5
    },
    {
      "date": "5/11",
      "isoDate": "2026-11-05",
      "day": "Kam",
      "week": "curr",
      "actual": 9972.1,
      "ma7": 10957.9
    },
    {
      "date": "6/11",
      "isoDate": "2026-11-06",
      "day": "Jum",
      "week": "curr",
      "actual": 8232.3,
      "ma7": 10498.2
    },
    {
      "date": "7/11",
      "isoDate": "2026-11-07",
      "day": "Sab",
      "week": "curr",
      "actual": 8155.3,
      "ma7": 9960.5
    },
    {
      "date": "8/11",
      "isoDate": "2026-11-08",
      "day": "Min",
      "week": "curr",
      "actual": 8940.0,
      "ma7": 9680.7
    }
  ],
  "forecast": [
    {
      "date": "9/11",
      "isoDate": "2026-11-09",
      "projected": 8000.0
    },
    {
      "date": "10/11",
      "isoDate": "2026-11-10",
      "projected": 8000.0
    },
    {
      "date": "11/11",
      "isoDate": "2026-11-11",
      "projected": 8000.0
    },
    {
      "date": "12/11",
      "isoDate": "2026-11-12",
      "projected": 8000.0
    },
    {
      "date": "13/11",
      "isoDate": "2026-11-13",
      "projected": 8000.0
    },
    {
      "date": "14/11",
      "isoDate": "2026-11-14",
      "projected": 8000.0
    },
    {
      "date": "15/11",
      "isoDate": "2026-11-15",
      "projected": 8000.0
    }
  ]
};
export const WEEK_COMPARISON = {
  "prev": {
    "label": "26 Okt–1 Nov",
    "total": 88960.86,
    "fleet": 88846.49,
    "avgDaily": 12708.7,
    "avgFleetDaily": 12692.4,
    "records": 465,
    "units": 64,
    "activeDays": 7,
    "prod": 82199.7,
    "mhr": 5417.1,
    "supp": 1229.7,
    "interco": 114.4,
    "dtQty": 56421.6,
    "excQty": 25778.1,
    "dtFrHm": 18.54,
    "excFrHm": 20.82,
    "bpspRepay": 0
  },
  "curr": {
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
  "deltas": {
    "total": -23.83,
    "fleet": -23.84,
    "avgDaily": -23.83,
    "records": -20.65,
    "units": 6.25,
    "prod": -23.77,
    "mhr": -32.48,
    "supp": 9.23,
    "dtQty": -24.55,
    "excQty": -22.05,
    "dtFrHm": -2.8,
    "excFrHm": -1.15
  }
};
export const DOW_COMPARISON = [
  {
    "day": "Sen",
    "dayIdx": 0,
    "prev": 13981.0,
    "curr": 10382.0,
    "delta": -25.7
  },
  {
    "day": "Sel",
    "dayIdx": 1,
    "prev": 12659.8,
    "curr": 10686.5,
    "delta": -15.6
  },
  {
    "day": "Rab",
    "dayIdx": 2,
    "prev": 14932.3,
    "curr": 11396.4,
    "delta": -23.7
  },
  {
    "day": "Kam",
    "dayIdx": 3,
    "prev": 13119.7,
    "curr": 9972.1,
    "delta": -24.0
  },
  {
    "day": "Jum",
    "dayIdx": 4,
    "prev": 11450.3,
    "curr": 8232.3,
    "delta": -28.1
  },
  {
    "day": "Sab",
    "dayIdx": 5,
    "prev": 11918.8,
    "curr": 8155.3,
    "delta": -31.6
  },
  {
    "day": "Min",
    "dayIdx": 6,
    "prev": 10899.0,
    "curr": 8940.0,
    "delta": -18.0
  }
];
export const DAILY_FLEET_TREND = [
  {
    "date": "26/10",
    "isoDate": "2026-10-26",
    "day": "Sen",
    "week": "prev",
    "dtQty": 8999.8,
    "excQty": 4028.0,
    "dtUnits": 30,
    "excUnits": 13,
    "dtFrHm": 19.08,
    "excFrHm": 20.88
  },
  {
    "date": "27/10",
    "isoDate": "2026-10-27",
    "day": "Sel",
    "week": "prev",
    "dtQty": 8478.3,
    "excQty": 3232.0,
    "dtUnits": 25,
    "excUnits": 11,
    "dtFrHm": 19.06,
    "excFrHm": 20.23
  },
  {
    "date": "28/10",
    "isoDate": "2026-10-28",
    "day": "Rab",
    "week": "prev",
    "dtQty": 9108.7,
    "excQty": 4559.0,
    "dtUnits": 29,
    "excUnits": 13,
    "dtFrHm": 18.02,
    "excFrHm": 20.59
  },
  {
    "date": "29/10",
    "isoDate": "2026-10-29",
    "day": "Kam",
    "week": "prev",
    "dtQty": 9068.6,
    "excQty": 3304.1,
    "dtUnits": 26,
    "excUnits": 12,
    "dtFrHm": 20.55,
    "excFrHm": 20.97
  },
  {
    "date": "30/10",
    "isoDate": "2026-10-30",
    "day": "Jum",
    "week": "prev",
    "dtQty": 6268.2,
    "excQty": 4215.0,
    "dtUnits": 23,
    "excUnits": 13,
    "dtFrHm": 17.57,
    "excFrHm": 20.3
  },
  {
    "date": "31/10",
    "isoDate": "2026-10-31",
    "day": "Sab",
    "week": "prev",
    "dtQty": 8115.3,
    "excQty": 2977.0,
    "dtUnits": 26,
    "excUnits": 13,
    "dtFrHm": 18.15,
    "excFrHm": 21.36
  },
  {
    "date": "1/11",
    "isoDate": "2026-11-01",
    "day": "Min",
    "week": "prev",
    "dtQty": 6382.7,
    "excQty": 3463.0,
    "dtUnits": 27,
    "excUnits": 13,
    "dtFrHm": 16.98,
    "excFrHm": 21.71
  },
  {
    "date": "2/11",
    "isoDate": "2026-11-02",
    "day": "Sen",
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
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
    "week": "curr",
    "dtQty": 5476.4,
    "excQty": 2980.0,
    "dtUnits": 27,
    "excUnits": 12,
    "dtFrHm": 17.2,
    "excFrHm": 19.71
  }
];

export const DT_DAILY_MATRIX = {
  "units": [
    "DT-067",
    "DT-063",
    "DT-069",
    "DT-023",
    "DT-070",
    "DT-024",
    "DT-077",
    "DT-029",
    "DT-028",
    "DT-066",
    "DT-065",
    "DT-071",
    "DT-068",
    "DT-058",
    "DT-076"
  ],
  "dates": [
    "2/11",
    "3/11",
    "4/11",
    "5/11",
    "6/11",
    "7/11",
    "8/11"
  ],
  "rows": [
    {
      "unit": "DT-067",
      "total": 1847.0,
      "values": [
        {
          "date": "2/11",
          "qty": 383.1
        },
        {
          "date": "3/11",
          "qty": 368.2
        },
        {
          "date": "4/11",
          "qty": 199.2
        },
        {
          "date": "5/11",
          "qty": 268.8
        },
        {
          "date": "6/11",
          "qty": 211.0
        },
        {
          "date": "7/11",
          "qty": 209.9
        },
        {
          "date": "8/11",
          "qty": 206.6
        }
      ]
    },
    {
      "unit": "DT-063",
      "total": 1828.0,
      "values": [
        {
          "date": "2/11",
          "qty": 282.9
        },
        {
          "date": "3/11",
          "qty": 271.6
        },
        {
          "date": "4/11",
          "qty": 257.8
        },
        {
          "date": "5/11",
          "qty": 316.0
        },
        {
          "date": "6/11",
          "qty": 236.1
        },
        {
          "date": "7/11",
          "qty": 246.8
        },
        {
          "date": "8/11",
          "qty": 216.4
        }
      ]
    },
    {
      "unit": "DT-069",
      "total": 1715.0,
      "values": [
        {
          "date": "2/11",
          "qty": 172.1
        },
        {
          "date": "3/11",
          "qty": 320.5
        },
        {
          "date": "4/11",
          "qty": 263.5
        },
        {
          "date": "5/11",
          "qty": 182.6
        },
        {
          "date": "6/11",
          "qty": 281.7
        },
        {
          "date": "7/11",
          "qty": 291.7
        },
        {
          "date": "8/11",
          "qty": 202.8
        }
      ]
    },
    {
      "unit": "DT-023",
      "total": 1700.0,
      "values": [
        {
          "date": "2/11",
          "qty": 366.3
        },
        {
          "date": "3/11",
          "qty": 310.7
        },
        {
          "date": "4/11",
          "qty": 234.3
        },
        {
          "date": "5/11",
          "qty": 195.0
        },
        {
          "date": "6/11",
          "qty": 309.0
        },
        {
          "date": "7/11",
          "qty": 138.8
        },
        {
          "date": "8/11",
          "qty": 146.4
        }
      ]
    },
    {
      "unit": "DT-070",
      "total": 1700.0,
      "values": [
        {
          "date": "2/11",
          "qty": 226.4
        },
        {
          "date": "3/11",
          "qty": 228.0
        },
        {
          "date": "4/11",
          "qty": 250.6
        },
        {
          "date": "5/11",
          "qty": 331.8
        },
        {
          "date": "6/11",
          "qty": 243.1
        },
        {
          "date": "7/11",
          "qty": 193.0
        },
        {
          "date": "8/11",
          "qty": 227.0
        }
      ]
    },
    {
      "unit": "DT-024",
      "total": 1667.0,
      "values": [
        {
          "date": "2/11",
          "qty": 293.6
        },
        {
          "date": "3/11",
          "qty": 230.3
        },
        {
          "date": "4/11",
          "qty": 362.9
        },
        {
          "date": "5/11",
          "qty": 248.8
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 304.7
        },
        {
          "date": "8/11",
          "qty": 226.9
        }
      ]
    },
    {
      "unit": "DT-077",
      "total": 1645.0,
      "values": [
        {
          "date": "2/11",
          "qty": 253.5
        },
        {
          "date": "3/11",
          "qty": 200.4
        },
        {
          "date": "4/11",
          "qty": 280.5
        },
        {
          "date": "5/11",
          "qty": 201.4
        },
        {
          "date": "6/11",
          "qty": 315.3
        },
        {
          "date": "7/11",
          "qty": 221.3
        },
        {
          "date": "8/11",
          "qty": 172.4
        }
      ]
    },
    {
      "unit": "DT-029",
      "total": 1616.0,
      "values": [
        {
          "date": "2/11",
          "qty": 147.6
        },
        {
          "date": "3/11",
          "qty": 305.0
        },
        {
          "date": "4/11",
          "qty": 244.2
        },
        {
          "date": "5/11",
          "qty": 349.9
        },
        {
          "date": "6/11",
          "qty": 248.8
        },
        {
          "date": "7/11",
          "qty": 198.5
        },
        {
          "date": "8/11",
          "qty": 121.6
        }
      ]
    },
    {
      "unit": "DT-028",
      "total": 1600.0,
      "values": [
        {
          "date": "2/11",
          "qty": 348.1
        },
        {
          "date": "3/11",
          "qty": 201.0
        },
        {
          "date": "4/11",
          "qty": 409.9
        },
        {
          "date": "5/11",
          "qty": 0.0
        },
        {
          "date": "6/11",
          "qty": 271.1
        },
        {
          "date": "7/11",
          "qty": 171.7
        },
        {
          "date": "8/11",
          "qty": 197.8
        }
      ]
    },
    {
      "unit": "DT-066",
      "total": 1590.0,
      "values": [
        {
          "date": "2/11",
          "qty": 381.9
        },
        {
          "date": "3/11",
          "qty": 291.1
        },
        {
          "date": "4/11",
          "qty": 179.3
        },
        {
          "date": "5/11",
          "qty": 182.0
        },
        {
          "date": "6/11",
          "qty": 293.9
        },
        {
          "date": "7/11",
          "qty": 0.0
        },
        {
          "date": "8/11",
          "qty": 261.6
        }
      ]
    },
    {
      "unit": "DT-065",
      "total": 1586.0,
      "values": [
        {
          "date": "2/11",
          "qty": 180.7
        },
        {
          "date": "3/11",
          "qty": 200.4
        },
        {
          "date": "4/11",
          "qty": 334.7
        },
        {
          "date": "5/11",
          "qty": 212.8
        },
        {
          "date": "6/11",
          "qty": 271.9
        },
        {
          "date": "7/11",
          "qty": 193.3
        },
        {
          "date": "8/11",
          "qty": 191.9
        }
      ]
    },
    {
      "unit": "DT-071",
      "total": 1582.0,
      "values": [
        {
          "date": "2/11",
          "qty": 216.4
        },
        {
          "date": "3/11",
          "qty": 200.4
        },
        {
          "date": "4/11",
          "qty": 257.2
        },
        {
          "date": "5/11",
          "qty": 224.8
        },
        {
          "date": "6/11",
          "qty": 253.8
        },
        {
          "date": "7/11",
          "qty": 239.6
        },
        {
          "date": "8/11",
          "qty": 189.5
        }
      ]
    },
    {
      "unit": "DT-068",
      "total": 1555.0,
      "values": [
        {
          "date": "2/11",
          "qty": 235.9
        },
        {
          "date": "3/11",
          "qty": 287.2
        },
        {
          "date": "4/11",
          "qty": 229.0
        },
        {
          "date": "5/11",
          "qty": 251.0
        },
        {
          "date": "6/11",
          "qty": 264.1
        },
        {
          "date": "7/11",
          "qty": 0.0
        },
        {
          "date": "8/11",
          "qty": 288.2
        }
      ]
    },
    {
      "unit": "DT-058",
      "total": 1538.0,
      "values": [
        {
          "date": "2/11",
          "qty": 166.4
        },
        {
          "date": "3/11",
          "qty": 200.8
        },
        {
          "date": "4/11",
          "qty": 249.3
        },
        {
          "date": "5/11",
          "qty": 209.1
        },
        {
          "date": "6/11",
          "qty": 259.2
        },
        {
          "date": "7/11",
          "qty": 262.4
        },
        {
          "date": "8/11",
          "qty": 190.9
        }
      ]
    },
    {
      "unit": "DT-076",
      "total": 1533.0,
      "values": [
        {
          "date": "2/11",
          "qty": 146.1
        },
        {
          "date": "3/11",
          "qty": 0.0
        },
        {
          "date": "4/11",
          "qty": 334.7
        },
        {
          "date": "5/11",
          "qty": 272.9
        },
        {
          "date": "6/11",
          "qty": 283.5
        },
        {
          "date": "7/11",
          "qty": 260.5
        },
        {
          "date": "8/11",
          "qty": 235.1
        }
      ]
    }
  ],
  "maxQty": 410.0,
  "daysBack": 7
};
export const EXC_DAILY_MATRIX = {
  "units": [
    "EXC-026",
    "EXC-027",
    "EXC-014",
    "EXC-029",
    "EXC-012",
    "EXC-028",
    "EXC-022",
    "EXC-023",
    "EXC-032",
    "EXC-024",
    "EXC-031",
    "EXC-020",
    "EXC-025",
    "EXC-030",
    "EXC-001"
  ],
  "dates": [
    "2/11",
    "3/11",
    "4/11",
    "5/11",
    "6/11",
    "7/11",
    "8/11"
  ],
  "rows": [
    {
      "unit": "EXC-026",
      "total": 2409.0,
      "values": [
        {
          "date": "2/11",
          "qty": 426.0
        },
        {
          "date": "3/11",
          "qty": 472.0
        },
        {
          "date": "4/11",
          "qty": 168.0
        },
        {
          "date": "5/11",
          "qty": 493.0
        },
        {
          "date": "6/11",
          "qty": 401.0
        },
        {
          "date": "7/11",
          "qty": 244.0
        },
        {
          "date": "8/11",
          "qty": 205.0
        }
      ]
    },
    {
      "unit": "EXC-027",
      "total": 2405.0,
      "values": [
        {
          "date": "2/11",
          "qty": 428.0
        },
        {
          "date": "3/11",
          "qty": 434.0
        },
        {
          "date": "4/11",
          "qty": 533.0
        },
        {
          "date": "5/11",
          "qty": 245.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 261.0
        },
        {
          "date": "8/11",
          "qty": 504.0
        }
      ]
    },
    {
      "unit": "EXC-014",
      "total": 2272.0,
      "values": [
        {
          "date": "2/11",
          "qty": 268.0
        },
        {
          "date": "3/11",
          "qty": 505.0
        },
        {
          "date": "4/11",
          "qty": 180.0
        },
        {
          "date": "5/11",
          "qty": 497.0
        },
        {
          "date": "6/11",
          "qty": 400.0
        },
        {
          "date": "7/11",
          "qty": 214.0
        },
        {
          "date": "8/11",
          "qty": 208.0
        }
      ]
    },
    {
      "unit": "EXC-029",
      "total": 2065.0,
      "values": [
        {
          "date": "2/11",
          "qty": 278.0
        },
        {
          "date": "3/11",
          "qty": 435.0
        },
        {
          "date": "4/11",
          "qty": 435.0
        },
        {
          "date": "5/11",
          "qty": 180.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 241.0
        },
        {
          "date": "8/11",
          "qty": 496.0
        }
      ]
    },
    {
      "unit": "EXC-012",
      "total": 1448.0,
      "values": [
        {
          "date": "2/11",
          "qty": 193.0
        },
        {
          "date": "3/11",
          "qty": 214.0
        },
        {
          "date": "4/11",
          "qty": 181.0
        },
        {
          "date": "5/11",
          "qty": 257.0
        },
        {
          "date": "6/11",
          "qty": 183.3
        },
        {
          "date": "7/11",
          "qty": 216.0
        },
        {
          "date": "8/11",
          "qty": 204.0
        }
      ]
    },
    {
      "unit": "EXC-028",
      "total": 1340.0,
      "values": [
        {
          "date": "2/11",
          "qty": 200.0
        },
        {
          "date": "3/11",
          "qty": 255.0
        },
        {
          "date": "4/11",
          "qty": 108.0
        },
        {
          "date": "5/11",
          "qty": 243.0
        },
        {
          "date": "6/11",
          "qty": 192.0
        },
        {
          "date": "7/11",
          "qty": 179.0
        },
        {
          "date": "8/11",
          "qty": 163.0
        }
      ]
    },
    {
      "unit": "EXC-022",
      "total": 1338.0,
      "values": [
        {
          "date": "2/11",
          "qty": 171.0
        },
        {
          "date": "3/11",
          "qty": 329.0
        },
        {
          "date": "4/11",
          "qty": 97.0
        },
        {
          "date": "5/11",
          "qty": 325.3
        },
        {
          "date": "6/11",
          "qty": 90.0
        },
        {
          "date": "7/11",
          "qty": 145.0
        },
        {
          "date": "8/11",
          "qty": 181.0
        }
      ]
    },
    {
      "unit": "EXC-023",
      "total": 1337.0,
      "values": [
        {
          "date": "2/11",
          "qty": 222.0
        },
        {
          "date": "3/11",
          "qty": 102.0
        },
        {
          "date": "4/11",
          "qty": 222.0
        },
        {
          "date": "5/11",
          "qty": 210.0
        },
        {
          "date": "6/11",
          "qty": 207.0
        },
        {
          "date": "7/11",
          "qty": 154.0
        },
        {
          "date": "8/11",
          "qty": 220.0
        }
      ]
    },
    {
      "unit": "EXC-032",
      "total": 1206.0,
      "values": [
        {
          "date": "2/11",
          "qty": 297.0
        },
        {
          "date": "3/11",
          "qty": 104.0
        },
        {
          "date": "4/11",
          "qty": 238.0
        },
        {
          "date": "5/11",
          "qty": 183.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 168.0
        },
        {
          "date": "8/11",
          "qty": 216.0
        }
      ]
    },
    {
      "unit": "EXC-024",
      "total": 1168.0,
      "values": [
        {
          "date": "2/11",
          "qty": 187.0
        },
        {
          "date": "3/11",
          "qty": 282.0
        },
        {
          "date": "4/11",
          "qty": 151.0
        },
        {
          "date": "5/11",
          "qty": 179.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 189.0
        },
        {
          "date": "8/11",
          "qty": 180.0
        }
      ]
    },
    {
      "unit": "EXC-031",
      "total": 1118.0,
      "values": [
        {
          "date": "2/11",
          "qty": 146.0
        },
        {
          "date": "3/11",
          "qty": 228.0
        },
        {
          "date": "4/11",
          "qty": 161.0
        },
        {
          "date": "5/11",
          "qty": 146.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 179.0
        },
        {
          "date": "8/11",
          "qty": 258.0
        }
      ]
    },
    {
      "unit": "EXC-020",
      "total": 1082.0,
      "values": [
        {
          "date": "2/11",
          "qty": 227.0
        },
        {
          "date": "3/11",
          "qty": 345.0
        },
        {
          "date": "4/11",
          "qty": 250.0
        },
        {
          "date": "5/11",
          "qty": 260.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 0.0
        },
        {
          "date": "8/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-025",
      "total": 628.0,
      "values": [
        {
          "date": "2/11",
          "qty": 185.0
        },
        {
          "date": "3/11",
          "qty": 173.0
        },
        {
          "date": "4/11",
          "qty": 24.0
        },
        {
          "date": "5/11",
          "qty": 0.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 100.5
        },
        {
          "date": "8/11",
          "qty": 145.0
        }
      ]
    },
    {
      "unit": "EXC-030",
      "total": 206.0,
      "values": [
        {
          "date": "2/11",
          "qty": 0.0
        },
        {
          "date": "3/11",
          "qty": 0.0
        },
        {
          "date": "4/11",
          "qty": 0.0
        },
        {
          "date": "5/11",
          "qty": 0.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 206.0
        },
        {
          "date": "8/11",
          "qty": 0.0
        }
      ]
    },
    {
      "unit": "EXC-001",
      "total": 71.0,
      "values": [
        {
          "date": "2/11",
          "qty": 0.0
        },
        {
          "date": "3/11",
          "qty": 0.0
        },
        {
          "date": "4/11",
          "qty": 71.0
        },
        {
          "date": "5/11",
          "qty": 0.0
        },
        {
          "date": "6/11",
          "qty": 0.0
        },
        {
          "date": "7/11",
          "qty": 0.0
        },
        {
          "date": "8/11",
          "qty": 0.0
        }
      ]
    }
  ],
  "maxQty": 533.0,
  "daysBack": 7
};
export const DT_SCORECARD = [
  {
    "unit": "DT-067",
    "frHm": 20.57,
    "frKm": 1.08,
    "fuel": 1847.0,
    "records": 9,
    "hmTotal": 89.8,
    "kmTotal": 1713.0,
    "firstRefuel": false,
    "percentile": 97.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-063",
    "frHm": 21.6,
    "frKm": 1.13,
    "fuel": 1828.0,
    "records": 10,
    "hmTotal": 84.6,
    "kmTotal": 1615.0,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-069",
    "frHm": 19.58,
    "frKm": 1.08,
    "fuel": 1715.0,
    "records": 8,
    "hmTotal": 87.6,
    "kmTotal": 1587.0,
    "firstRefuel": false,
    "percentile": 72.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-023",
    "frHm": 19.59,
    "frKm": 1.08,
    "fuel": 1700.0,
    "records": 9,
    "hmTotal": 86.8,
    "kmTotal": 1581.0,
    "firstRefuel": false,
    "percentile": 75.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-070",
    "frHm": 17.6,
    "frKm": 1.07,
    "fuel": 1700.0,
    "records": 9,
    "hmTotal": 96.6,
    "kmTotal": 1588.0,
    "firstRefuel": false,
    "percentile": 28.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-024",
    "frHm": 20.33,
    "frKm": 1.13,
    "fuel": 1667.0,
    "records": 7,
    "hmTotal": 82.0,
    "kmTotal": 1479.0,
    "firstRefuel": false,
    "percentile": 94.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-077",
    "frHm": 18.28,
    "frKm": 1.09,
    "fuel": 1645.0,
    "records": 8,
    "hmTotal": 90.0,
    "kmTotal": 1516.0,
    "firstRefuel": false,
    "percentile": 36.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-029",
    "frHm": 19.92,
    "frKm": 1.13,
    "fuel": 1616.0,
    "records": 9,
    "hmTotal": 81.1,
    "kmTotal": 1424.0,
    "firstRefuel": false,
    "percentile": 81.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-028",
    "frHm": 20.15,
    "frKm": 1.09,
    "fuel": 1600.0,
    "records": 9,
    "hmTotal": 79.4,
    "kmTotal": 1469.0,
    "firstRefuel": false,
    "percentile": 86.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-066",
    "frHm": 20.28,
    "frKm": 1.53,
    "fuel": 1590.0,
    "records": 7,
    "hmTotal": 78.4,
    "kmTotal": 1039.0,
    "firstRefuel": false,
    "percentile": 92.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-065",
    "frHm": 17.84,
    "frKm": 1.07,
    "fuel": 1586.0,
    "records": 8,
    "hmTotal": 88.9,
    "kmTotal": 1483.0,
    "firstRefuel": false,
    "percentile": 33.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-071",
    "frHm": 18.81,
    "frKm": 1.12,
    "fuel": 1582.0,
    "records": 7,
    "hmTotal": 84.1,
    "kmTotal": 1414.0,
    "firstRefuel": false,
    "percentile": 42.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-068",
    "frHm": 19.15,
    "frKm": 1.19,
    "fuel": 1555.0,
    "records": 6,
    "hmTotal": 81.2,
    "kmTotal": 1311.0,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-058",
    "frHm": 19.37,
    "frKm": 1.02,
    "fuel": 1538.0,
    "records": 7,
    "hmTotal": 79.4,
    "kmTotal": 1509.0,
    "firstRefuel": false,
    "percentile": 64.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-076",
    "frHm": 20.01,
    "frKm": 1.09,
    "fuel": 1533.0,
    "records": 7,
    "hmTotal": 76.6,
    "kmTotal": 1400.0,
    "firstRefuel": false,
    "percentile": 83.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-064",
    "frHm": 19.51,
    "frKm": 1.17,
    "fuel": 1532.0,
    "records": 8,
    "hmTotal": 78.5,
    "kmTotal": 1309.0,
    "firstRefuel": false,
    "percentile": 69.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-062",
    "frHm": 19.24,
    "frKm": 1.1,
    "fuel": 1480.0,
    "records": 7,
    "hmTotal": 76.9,
    "kmTotal": 1343.0,
    "firstRefuel": false,
    "percentile": 61.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-078",
    "frHm": 19.14,
    "frKm": 1.12,
    "fuel": 1464.0,
    "records": 7,
    "hmTotal": 76.5,
    "kmTotal": 1311.0,
    "firstRefuel": false,
    "percentile": 50.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-027",
    "frHm": 18.93,
    "frKm": 1.21,
    "fuel": 1416.0,
    "records": 5,
    "hmTotal": 74.8,
    "kmTotal": 1167.0,
    "firstRefuel": false,
    "percentile": 44.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-019",
    "frHm": 17.61,
    "frKm": 1.14,
    "fuel": 1352.0,
    "records": 8,
    "hmTotal": 76.8,
    "kmTotal": 1184.0,
    "firstRefuel": false,
    "percentile": 31.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-025",
    "frHm": 18.42,
    "frKm": 1.09,
    "fuel": 1337.0,
    "records": 7,
    "hmTotal": 72.6,
    "kmTotal": 1226.0,
    "firstRefuel": false,
    "percentile": 39.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-072",
    "frHm": 19.2,
    "frKm": 1.2,
    "fuel": 1202.0,
    "records": 6,
    "hmTotal": 62.6,
    "kmTotal": 1004.0,
    "firstRefuel": false,
    "percentile": 58.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-075",
    "frHm": 19.79,
    "frKm": 1.14,
    "fuel": 1197.0,
    "records": 7,
    "hmTotal": 60.5,
    "kmTotal": 1054.0,
    "firstRefuel": false,
    "percentile": 78.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-073",
    "frHm": 19.39,
    "frKm": 1.09,
    "fuel": 1185.0,
    "records": 7,
    "hmTotal": 61.1,
    "kmTotal": 1083.0,
    "firstRefuel": false,
    "percentile": 67.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-008",
    "frHm": 10.48,
    "frKm": 1.29,
    "fuel": 849.0,
    "records": 6,
    "hmTotal": 81.0,
    "kmTotal": 660.0,
    "firstRefuel": false,
    "percentile": 11.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-011",
    "frHm": 11.27,
    "frKm": 1.47,
    "fuel": 730.0,
    "records": 4,
    "hmTotal": 64.8,
    "kmTotal": 496.0,
    "firstRefuel": false,
    "percentile": 22.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-074",
    "frHm": 20.25,
    "frKm": 1.27,
    "fuel": 727.0,
    "records": 3,
    "hmTotal": 35.9,
    "kmTotal": 574.0,
    "firstRefuel": false,
    "percentile": 89.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "DT-030",
    "frHm": 18.95,
    "frKm": 1.13,
    "fuel": 663.0,
    "records": 7,
    "hmTotal": 35.0,
    "kmTotal": 588.0,
    "firstRefuel": false,
    "percentile": 47.0,
    "quartile": "Q2"
  },
  {
    "unit": "DT-010",
    "frHm": 10.55,
    "frKm": 1.33,
    "fuel": 658.0,
    "records": 5,
    "hmTotal": 62.4,
    "kmTotal": 494.0,
    "firstRefuel": false,
    "percentile": 14.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-017",
    "frHm": 10.29,
    "frKm": 1.32,
    "fuel": 439.0,
    "records": 2,
    "hmTotal": 42.7,
    "kmTotal": 334.0,
    "firstRefuel": false,
    "percentile": 8.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-026",
    "frHm": 14.76,
    "frKm": 0.62,
    "fuel": 310.0,
    "records": 1,
    "hmTotal": 21.0,
    "kmTotal": 502.0,
    "firstRefuel": false,
    "percentile": 25.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-007",
    "frHm": 10.15,
    "frKm": 1.14,
    "fuel": 308.0,
    "records": 2,
    "hmTotal": 30.3,
    "kmTotal": 271.0,
    "firstRefuel": false,
    "percentile": 6.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-022",
    "frHm": 19.19,
    "frKm": 1.34,
    "fuel": 298.0,
    "records": 3,
    "hmTotal": 15.5,
    "kmTotal": 222.0,
    "firstRefuel": false,
    "percentile": 56.0,
    "quartile": "Q3"
  },
  {
    "unit": "DT-004",
    "frHm": 11.03,
    "frKm": 1.56,
    "fuel": 291.0,
    "records": 1,
    "hmTotal": 26.4,
    "kmTotal": 187.0,
    "firstRefuel": false,
    "percentile": 17.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-044",
    "frHm": 11.09,
    "frKm": 1.89,
    "fuel": 217.0,
    "records": 1,
    "hmTotal": 19.6,
    "kmTotal": 115.0,
    "firstRefuel": false,
    "percentile": 19.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "DT-015",
    "frHm": 10.04,
    "frKm": 1.48,
    "fuel": 214.0,
    "records": 1,
    "hmTotal": 21.3,
    "kmTotal": 144.0,
    "firstRefuel": false,
    "percentile": 3.0,
    "quartile": "Q1 (Efisien)"
  }
];
export const EXC_SCORECARD = [
  {
    "unit": "EXC-026",
    "model": "SY365H",
    "frHm": 31.08,
    "frKm": 0,
    "fuel": 2409.0,
    "records": 7,
    "hmTotal": 77.5,
    "firstRefuel": false,
    "percentile": 100.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-027",
    "model": "SY365H",
    "frHm": 27.04,
    "frKm": 0,
    "fuel": 2405.0,
    "records": 10,
    "hmTotal": 88.9,
    "firstRefuel": false,
    "percentile": 73.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-014",
    "model": "SY365H",
    "frHm": 27.95,
    "frKm": 0,
    "fuel": 2272.0,
    "records": 7,
    "hmTotal": 81.3,
    "firstRefuel": false,
    "percentile": 87.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-029",
    "model": "SY365H",
    "frHm": 27.42,
    "frKm": 0,
    "fuel": 2065.0,
    "records": 7,
    "hmTotal": 75.3,
    "firstRefuel": false,
    "percentile": 80.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-012",
    "model": "SY215C",
    "frHm": 17.77,
    "frKm": 0,
    "fuel": 1448.0,
    "records": 8,
    "hmTotal": 81.5,
    "firstRefuel": false,
    "percentile": 67.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-028",
    "model": "SY215C",
    "frHm": 14.55,
    "frKm": 0,
    "fuel": 1340.0,
    "records": 7,
    "hmTotal": 92.1,
    "firstRefuel": false,
    "percentile": 13.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-022",
    "model": "SY215C",
    "frHm": 17.23,
    "frKm": 0,
    "fuel": 1338.0,
    "records": 9,
    "hmTotal": 77.7,
    "firstRefuel": false,
    "percentile": 53.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-023",
    "model": "SY215C",
    "frHm": 17.32,
    "frKm": 0,
    "fuel": 1337.0,
    "records": 8,
    "hmTotal": 77.2,
    "firstRefuel": false,
    "percentile": 60.0,
    "quartile": "Q3"
  },
  {
    "unit": "EXC-032",
    "model": "SY215C",
    "frHm": 15.32,
    "frKm": 0,
    "fuel": 1206.0,
    "records": 7,
    "hmTotal": 78.7,
    "firstRefuel": false,
    "percentile": 33.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-024",
    "model": "SY215C",
    "frHm": 15.0,
    "frKm": 0,
    "fuel": 1168.0,
    "records": 8,
    "hmTotal": 77.8,
    "firstRefuel": false,
    "percentile": 27.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-031",
    "model": "SY215C",
    "frHm": 15.91,
    "frKm": 0,
    "fuel": 1118.0,
    "records": 8,
    "hmTotal": 70.3,
    "firstRefuel": false,
    "percentile": 47.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-020",
    "model": "SY365H",
    "frHm": 29.44,
    "frKm": 0,
    "fuel": 1082.0,
    "records": 4,
    "hmTotal": 36.8,
    "firstRefuel": false,
    "percentile": 93.0,
    "quartile": "Q4 (Boros)"
  },
  {
    "unit": "EXC-025",
    "model": "SY215C",
    "frHm": 14.87,
    "frKm": 0,
    "fuel": 628.0,
    "records": 7,
    "hmTotal": 42.2,
    "firstRefuel": false,
    "percentile": 20.0,
    "quartile": "Q1 (Efisien)"
  },
  {
    "unit": "EXC-030",
    "model": "SY215C",
    "frHm": 15.81,
    "frKm": 0,
    "fuel": 206.0,
    "records": 1,
    "hmTotal": 13.0,
    "firstRefuel": false,
    "percentile": 40.0,
    "quartile": "Q2"
  },
  {
    "unit": "EXC-001",
    "model": "XE215C",
    "frHm": 11.45,
    "frKm": 0,
    "fuel": 71.0,
    "records": 1,
    "hmTotal": 6.2,
    "firstRefuel": false,
    "percentile": 7.0,
    "quartile": "Q1 (Efisien)"
  }
];

export const CATEGORY_BREAKDOWN = [
  {
    "cat": "Production",
    "qty": 62663.4,
    "records": 317,
    "units": 51,
    "frHm": 18.8,
    "avgPerRec": 197.7,
    "subBreakdown": [
      {
        "jenis": "DUMP TRUCK",
        "qty": 42570.2,
        "units": 36
      },
      {
        "jenis": "EXCAVATOR",
        "qty": 20093.1,
        "units": 15
      }
    ]
  },
  {
    "cat": "MHR",
    "qty": 3657.7,
    "records": 23,
    "units": 6,
    "frHm": 12.2,
    "avgPerRec": 159.0,
    "subBreakdown": [
      {
        "jenis": "MOTOR GRADER",
        "qty": 1810.4,
        "units": 1
      },
      {
        "jenis": "COMPACTOR",
        "qty": 724.2,
        "units": 2
      },
      {
        "jenis": "WATER TRUCK",
        "qty": 664.5,
        "units": 2
      },
      {
        "jenis": "WHEEL LOADER",
        "qty": 458.6,
        "units": 1
      }
    ]
  },
  {
    "cat": "Support",
    "qty": 1343.2,
    "records": 27,
    "units": 11,
    "frHm": 3.8,
    "avgPerRec": 49.7,
    "subBreakdown": [
      {
        "jenis": "TOYOTA HILUX",
        "qty": 671.8,
        "units": 4
      },
      {
        "jenis": "TOWER LAMP",
        "qty": 288.0,
        "units": 4
      },
      {
        "jenis": "HUB",
        "qty": 185.2,
        "units": 1
      },
      {
        "jenis": "MANHOUL",
        "qty": 116.1,
        "units": 1
      },
      {
        "jenis": "GENSET",
        "qty": 82.0,
        "units": 1
      }
    ]
  }
];
export const LOCATION_BREAKDOWN = [
  {
    "location": "Fuel Station",
    "qty": 46405.7,
    "records": 253,
    "units": 52,
    "avgPerRec": 183.4,
    "catMix": {
      "Interco": 100.4,
      "MHR": 2940.7,
      "Production": 42391.4,
      "Support": 973.2
    }
  },
  {
    "location": "EFO",
    "qty": 9386.0,
    "records": 51,
    "units": 12,
    "avgPerRec": 184.0,
    "catMix": {
      "MHR": 267.0,
      "Production": 9086.0,
      "Support": 33.0
    }
  },
  {
    "location": "ETO",
    "qty": 6117.0,
    "records": 27,
    "units": 9,
    "avgPerRec": 226.6,
    "catMix": {
      "MHR": 450.0,
      "Production": 5447.0,
      "Support": 220.0
    }
  },
  {
    "location": "Jetty",
    "qty": 4935.0,
    "records": 34,
    "units": 6,
    "avgPerRec": 145.1,
    "catMix": {
      "Production": 4900.0,
      "Support": 35.0
    }
  },
  {
    "location": "Mess TMI",
    "qty": 667.0,
    "records": 3,
    "units": 3,
    "avgPerRec": 222.3,
    "catMix": {
      "Production": 585.0,
      "Support": 82.0
    }
  },
  {
    "location": "efO",
    "qty": 254.0,
    "records": 1,
    "units": 1,
    "avgPerRec": 254.0,
    "catMix": {
      "Production": 254.0
    }
  }
];
export const SHIFT_ANALYSIS = [
  {
    "shift": "DS",
    "qty": 65686.7,
    "records": 353,
    "units": 69,
    "avgPerRec": 186.1
  },
  {
    "shift": "NS",
    "qty": 2077.9,
    "records": 16,
    "units": 14,
    "avgPerRec": 129.9
  }
];
export const OPERATORS = [
  {
    "operator": "Rusdin",
    "refuels": 24,
    "qty": 3650.3,
    "avgPerRec": 152.1,
    "units": 10
  },
  {
    "operator": "Ardiyanto",
    "refuels": 10,
    "qty": 2129.3,
    "avgPerRec": 212.9,
    "units": 3
  },
  {
    "operator": "Robi Menden",
    "refuels": 5,
    "qty": 1960.0,
    "avgPerRec": 392.0,
    "units": 1
  },
  {
    "operator": "Yudin Sappogo",
    "refuels": 5,
    "qty": 1850.0,
    "avgPerRec": 370.0,
    "units": 1
  },
  {
    "operator": "Aswar",
    "refuels": 8,
    "qty": 1471.1,
    "avgPerRec": 183.9,
    "units": 1
  },
  {
    "operator": "Jendri Lape",
    "refuels": 8,
    "qty": 1456.8,
    "avgPerRec": 182.1,
    "units": 1
  },
  {
    "operator": "A. Saenal Sagiman",
    "refuels": 7,
    "qty": 1430.3,
    "avgPerRec": 204.3,
    "units": 1
  },
  {
    "operator": "Pikel Siampa",
    "refuels": 7,
    "qty": 1423.0,
    "avgPerRec": 203.3,
    "units": 1
  },
  {
    "operator": "Swengly Melkhior Bulamare",
    "refuels": 7,
    "qty": 1415.3,
    "avgPerRec": 202.2,
    "units": 1
  },
  {
    "operator": "Dino Kaeng",
    "refuels": 7,
    "qty": 1344.3,
    "avgPerRec": 192.0,
    "units": 2
  }
];
export const ANOMALIES = [
  {
    "id": "ANO-01",
    "type": "STOCK",
    "unit": "STOCK SITE BPSP",
    "date": "2–8 Nov",
    "issue": "Buffer stok site pulih: pasokan 71.000 L dari PT. Central Oil Indonesia Nicon masuk teratur pada 2–6 Nov, mengangkat stok EOD dari titik awal 41.225 L ke puncak 61.783 L (5 Nov) sebelum ditutup di 44.460 L pada 8 Nov. Runway membaik ke ~4,6 hari pada laju konsumsi saat ini.",
    "severity": "GOOD",
    "status": "CLOSED"
  },
  {
    "id": "ANO-02",
    "type": "VENDOR",
    "unit": "PT. CENTRAL OIL INDONESIA NICON",
    "date": "2–6 Nov",
    "issue": "Suplai 71.000 L dalam 6 rit pengiriman (17.965; 4.035; 10.000; 8.000; 22.995; 8.005 L). Seluruh selisih kekurangan volume (35 L pada 2 Nov dan 5 L pada 5 Nov) telah diganti tuntas pada rit pengiriman berikutnya.",
    "severity": "GOOD",
    "status": "CLOSED"
  },
  {
    "id": "ANO-03",
    "type": "DATA",
    "unit": "STOCK IN (1 NOV)",
    "date": "1 Nov",
    "issue": "Terdeteksi baris duplikat pada sheet stock in tanggal 1 Nov (No. 70 & 71, masing-masing 15.073 L dengan remark 'GANTI KURANG TANGGAL 29 SEPT'). Sudah di-deduplikasi sehingga stok awal minggu berjalan konsisten di 41.224,85 L.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-04",
    "type": "OPERASI",
    "unit": "FLEET SITE BPSP",
    "date": "2–8 Nov",
    "issue": "Aktivitas hauling dan pemuatan material mengalami deselerasi tajam: total konsumsi fleet turun −23,8% WoW (67.664 L vs 88.846 L), dipimpin penurunan DT (−24,6%) dan EXC (−22,1%). Aktivitas terendah terjadi pada Jumat–Minggu (6–8 Nov, rata-rata ~8.400 L/hari).",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-05",
    "type": "UNIT",
    "unit": "DT-030",
    "date": "4 Nov",
    "issue": "Uji petik konsumsi bahan bakar dilakukan pada unit DT-030 pada 4 Nov dengan 3 kali pengisian berurutan (95,24 L; 15,60 L; 40,91 L) di Fuel Station.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-06",
    "type": "UNIT",
    "unit": "TL-004",
    "date": "4 Nov",
    "issue": "Unit Tower Lamp TL-004 mencatat first-refueling (149,00 L) pada 4 Nov di lokasi ETO, memperkuat penerangan area operasional malam hari.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-07",
    "type": "UNIT",
    "unit": "DT-023 / DT-028 / EXC-020 / EXC-026",
    "date": "2–7 Nov",
    "issue": "Short-interval top-up outlier: DT-023 refuel 69,66 L dengan HM_diff 0,9 jam (FR 77,4 L/HM, 3 Nov); DT-028 138,25 L / 2,9 jam (FR 47,7 L/HM, 2 Nov); EXC-020 250 L / 6,06 jam (FR 41,3 L/HM, 4 Nov); EXC-026 244 L / 6,44 jam (FR 37,9 L/HM, 7 Nov).",
    "severity": "MEDIUM",
    "status": "OPEN"
  },
  {
    "id": "ANO-08",
    "type": "INTERCO",
    "unit": "PT. MPS",
    "date": "4 & 8 Nov",
    "issue": "2 transaksi inter-company PT. MPS total 100,43 L (4 Nov: 40,01 L; 8 Nov: 60,42 L) untuk unit MPS LV 001 di Fuel Station. Sudah di-exclude dari metrik fleet.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-09",
    "type": "SUPPORT",
    "unit": "HUB",
    "date": "2 & 4 Nov",
    "issue": "Unit HUB mencatat 2 kali refuel total 185,20 L (2 Nov: 150,20 L; 4 Nov: 35,00 L) di Fuel Station, seluruhnya dialokasikan ke kategori Support site.",
    "severity": "INFO",
    "status": "CLOSED"
  },
  {
    "id": "ANO-10",
    "type": "DATA",
    "unit": "TOYOTA HILUX (LV)",
    "date": "2–8 Nov",
    "issue": "17 transaksi HM_diff <= 0 terutama kendaraan LV/Support yang menggunakan odometer (KM). Tidak ada anomali integritas data.",
    "severity": "INFO",
    "status": "CLOSED"
  }
];
export const DATA_QUALITY = {
  "totalRecords": 369,
  "missingHM": 0,
  "missingKM": 0,
  "zeroOrNegHM": 17,
  "hmOver50": 0,
  "zeroOrNegKM": 132,
  "missingOperator": 0,
  "missingLocation": 0,
  "bulkRows": 0,
  "remarkFilled": 369,
  "completePct": 99.8
};
export const STOCK_SUMMARY = {
  "startStock": 41224.85,
  "endStock": 44460.19,
  "minStock": 44460.19,
  "maxStock": 61867.02,
  "minStockDate": "8/11",
  "totalInRecorded": 71000.0,
  "totalInCurrWeekRecorded": 71000.0,
  "totalOutGross": 67764.66,
  "bpspLoanIn": 0,
  "bpspRepayOutPrev": 0,
  "bpspRepayOutCurr": 0,
  "totalInVendorOnly": 71000.0,
  "totalInCurrWeekVendorOnly": 71000.0,
  "totalOutFleetNet": 67664.23,
  "netChange": 3235.34,
  "netChangeFleet": 3335.77,
  "stockInEvents": [
    {
      "date": "2/11",
      "qty": 17965.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "KURANG 35"
    },
    {
      "date": "3/11",
      "qty": 4035.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE. GANTI KURANG TANGGAL 02 NOV"
    },
    {
      "date": "3/11",
      "qty": 10000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    },
    {
      "date": "4/11",
      "qty": 8000.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE"
    },
    {
      "date": "5/11",
      "qty": 22995.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "KURANG 5 LITER"
    },
    {
      "date": "6/11",
      "qty": 8005.0,
      "type": "vendor",
      "vendor": "PT. CENTRAL OIL INDONESIA NICON",
      "remarks": "DONE. GANTI KURANG 5 NOV"
    }
  ],
  "bpspEvents": []
};
export const STOCK_DATA = [
  {
    "date": "26/10",
    "lastStock": 63204.71
  },
  {
    "date": "27/10",
    "lastStock": 50544.88
  },
  {
    "date": "28/10",
    "lastStock": 45612.61
  },
  {
    "date": "29/10",
    "lastStock": 40419.93
  },
  {
    "date": "30/10",
    "lastStock": 43969.59
  },
  {
    "date": "31/10",
    "lastStock": 37050.82
  },
  {
    "date": "1/11",
    "lastStock": 41224.85
  },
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
  }
];
export const VENDORS = [
  {
    "vendor": "PT. CENTRAL OIL INDONESIA NICON",
    "deliveries": 6,
    "totalQty": 71000.0,
    "avgQty": 11833.3,
    "remarks": [
      "KURANG 35",
      "DONE. GANTI KURANG TANGGAL 02 NOV",
      "DONE",
      "KURANG 5 LITER",
      "DONE. GANTI KURANG 5 NOV"
    ]
  }
];
export const INTER_COMPANY = {
  "note": "Entry PT. MPS (100,43 L) pada 4 & 8 Nov dicatat sebagai inter-company transfer dan di-exclude dari metrik fleet. Transaksi HUB (185,2 L) masuk kategori Support operasional.",
  "events": [
    {
      "date": "2026-11-04",
      "unit": "PT. MPS",
      "qty": 40.01,
      "direction": "OUT",
      "type": "SITE_TRANSFER",
      "note": "Refuel MPS"
    },
    {
      "date": "2026-11-08",
      "unit": "PT. MPS",
      "qty": 60.42,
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
