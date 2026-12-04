window.WEBSITE_TRAFFIC_DATA = {
  "property": "Pav Law - GA4",
  "rangeStart": "2026-01-01",
  "rangeEnd": "2026-12-03",
  "asOf": "2026-12-03",
  "series": [
    {
      "name": "Direct",
      "color": "#64748b"
    },
    {
      "name": "Organic Search",
      "color": "#b23a78"
    },
    {
      "name": "Paid Search",
      "color": "#c45c26"
    },
    {
      "name": "Other",
      "color": "#1e3a8a"
    }
  ],
  "scrubRules": [
    "Country baseline uses United States row only from User attributes overview country table.",
    "Dropped Referral and Cross-network session channels as spam.",
    "Removed Nth week 0013 views spike from engagement history.",
    "Channel sessions and events without a country dimension use US share of country-identified active users."
  ],
  "usShareCountryIdentified": 0.4327,
  "usActiveUsers": 25144,
  "nonUsExcluded": {
    "countryIdentifiedTotal": 58111,
    "turkeyActiveUsers": 25714,
    "indiaActiveUsers": 398,
    "spamSessionsExcluded": 45039,
    "hackWeekViewsExcluded": 30256
  },
  "channelsScrubbedGlobal": {
    "Direct": 10668,
    "Organic Search": 5244,
    "Paid Search": 4892,
    "Other": 252
  },
  "channelsUsEstimated": {
    "Direct": 4616,
    "Organic Search": 2269,
    "Paid Search": 2117,
    "Other": 109
  },
  "sessionsUsEstimatedTotal": 9111,
  "views": {
    "all": 83506,
    "scrubbedNoHackWeek": 53250,
    "usEstimated": 23041
  },
  "events": {
    "page_view": {
      "all": 83506,
      "us": 36132
    },
    "user_engagement": {
      "all": 24223,
      "us": 10481
    },
    "phone_click": {
      "all": 183,
      "us": 79
    },
    "form_start": {
      "all": 87,
      "us": 38
    },
    "form_submit": {
      "all": 70,
      "us": 30
    }
  },
  "organicGoogleClicks": {
    "all": 6197,
    "usEstimated": 2681
  },
  "hireLandingSessions": {
    "all": 23175,
    "usEstimated": 10028
  },
  "topLandingUsEstimated": [
    {
      "path": "/",
      "sessions": 15642
    },
    {
      "path": "/areas-of-practice/domestic-violence",
      "sessions": 6643
    },
    {
      "path": "/contact",
      "sessions": 1584
    },
    {
      "path": "/areas-of-practice/dui-dwai",
      "sessions": 427
    },
    {
      "path": "/denver-ramping-up-photo-radar-enforcement-what-colorado-drivers-should-know",
      "sessions": 416
    },
    {
      "path": "/areas-of-practice/protection-orders",
      "sessions": 404
    },
    {
      "path": "(not set)",
      "sessions": 341
    },
    {
      "path": "/dont-let-a-dv-conviction-ruin-your-career",
      "sessions": 219
    },
    {
      "path": "/team/andrew-brown",
      "sessions": 186
    },
    {
      "path": "/areas-of-practice/traffic-offenses",
      "sessions": 167
    },
    {
      "path": "/areas-of-practice",
      "sessions": 154
    },
    {
      "path": "/service-areas/el-paso-county/felonies-el-paso",
      "sessions": 143
    }
  ],
  "baselineMonthlyPace": {
    "usActiveUsersMonthly": 2269,
    "scrubbedSessionsMonthly": 822,
    "phoneClicksMonthly": 8,
    "formSubmitsMonthly": 3,
    "organicGoogleClicksMonthly": 242,
    "viewsMonthly": 2079
  },
  "months": [],
  "dataGaps": [
    "No calendar-month sessions by channel with Country = United States. Monthly stacks stay empty until that export lands.",
    "Landing and organic reports are All Users; US column is estimated from country user share only."
  ]
};
