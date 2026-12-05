const API_KEY = "";

const DEFAULT_FALLBACK_CITY = "New Delhi / Noida";
const TIMELINE_PAST_HOURS = 24;
const TIMELINE_FUTURE_HOURS = 24;

const state = {
  unit: "C",
  weather: null,
  isCurrentLocation: false,
  lastQuery: DEFAULT_FALLBACK_CITY,
  displayedTempC: null,
  tempAnimFrame: null,
  toastTimer: null,
  loading: false,
};

const dom = {
  dashboard: document.getElementById("dashboard"),
  modeBadge: document.getElementById("mode-badge"),
  searchForm: document.getElementById("search-form"),
  cityInput: document.getElementById("city-input"),
  locateBtn: document.getElementById("locate-btn"),
  unitC: document.getElementById("unit-c"),
  unitF: document.getElementById("unit-f"),
  refreshBtn: document.getElementById("refresh-btn"),
  lastUpdated: document.getElementById("last-updated"),
  toast: document.getElementById("toast"),
  heroCard: document.getElementById("hero-card"),
  locationName: document.getElementById("location-name"),
  locationBadge: document.getElementById("location-badge"),
  locationMeta: document.getElementById("location-meta"),
  sunriseTime: document.getElementById("sunrise-time"),
  sunsetTime: document.getElementById("sunset-time"),
  heroIcon: document.getElementById("hero-icon"),
  currentTemp: document.getElementById("current-temp"),
  currentUnit: document.getElementById("current-unit"),
  conditionText: document.getElementById("condition-text"),
  conditionSub: document.getElementById("condition-sub"),
  windArrow: document.getElementById("wind-arrow"),
  windSpeed: document.getElementById("wind-speed"),
  windDir: document.getElementById("wind-dir"),
  rainBadge: document.getElementById("rain-badge"),
  rainProb: document.getElementById("rain-prob"),
  rainBar: document.getElementById("rain-bar"),
  feelsLike: document.getElementById("feels-like"),
  feelsNote: document.getElementById("feels-note"),
  humidityBadge: document.getElementById("humidity-badge"),
  humidityVal: document.getElementById("humidity-val"),
  humidityBar: document.getElementById("humidity-bar"),
  uvBadge: document.getElementById("uv-badge"),
  uvVal: document.getElementById("uv-val"),
  uvNote: document.getElementById("uv-note"),
  timelineTrack: document.getElementById("timeline-track"),
  scrollLeftBtn: document.getElementById("scroll-left"),
  scrollRightBtn: document.getElementById("scroll-right"),
  footerNote: document.getElementById("footer-note"),
};

const CURATED_DEMO_CITIES = [
  {
    keys: ["new delhi / noida", "noida", "new delhi", "delhi", "ncr"],
    name: "New Delhi / Noida",
    region: "Uttar Pradesh, India",
    timezone: "Asia/Kolkata",
    tzoffset: 5.5,
    baseTemp: 23,
    swing: 7,
    humidity: 52,
    windSpeed: 11,
    windDir: 315,
    precipProb: 6,
    uvPeak: 7,
    sunrise: "07:01 AM",
    sunset: "05:24 PM",
    dayIcon: "clear-day",
    nightIcon: "clear-night",
    dayLabel: "Sunny",
    nightLabel: "Clear Night",
    rainPattern: [4, 6, 8],
  },
  {
    keys: ["tokyo", "tokyo, japan"],
    name: "Tokyo",
    region: "Kanto, Japan",
    timezone: "Asia/Tokyo",
    tzoffset: 9,
    baseTemp: 14,
    swing: 4,
    humidity: 84,
    windSpeed: 22,
    windDir: 65,
    precipProb: 78,
    uvPeak: 2,
    sunrise: "06:36 AM",
    sunset: "04:28 PM",
    dayIcon: "rain",
    nightIcon: "rain",
    dayLabel: "Raining",
    nightLabel: "Raining",
    rainPattern: [65, 78, 86],
  },
  {
    keys: ["london", "london, uk", "united kingdom"],
    name: "London",
    region: "England, United Kingdom",
    timezone: "Europe/London",
    tzoffset: 0,
    baseTemp: 10,
    swing: 3,
    humidity: 76,
    windSpeed: 19,
    windDir: 245,
    precipProb: 28,
    uvPeak: 2,
    sunrise: "07:49 AM",
    sunset: "03:52 PM",
    dayIcon: "cloudy",
    nightIcon: "cloudy",
    dayLabel: "Cloudy",
    nightLabel: "Overcast",
    rainPattern: [20, 28, 35],
  },
  {
    keys: ["new york", "new york, usa", "nyc"],
    name: "New York",
    region: "New York, United States",
    timezone: "America/New_York",
    tzoffset: -5,
    baseTemp: 16,
    swing: 6,
    humidity: 44,
    windSpeed: 14,
    windDir: 285,
    precipProb: 5,
    uvPeak: 6,
    sunrise: "07:05 AM",
    sunset: "04:29 PM",
    dayIcon: "clear-day",
    nightIcon: "clear-night",
    dayLabel: "Sunny",
    nightLabel: "Clear Night",
    rainPattern: [2, 5, 8],
  },
  {
    keys: ["mumbai", "mumbai, india", "bombay"],
    name: "Mumbai",
    region: "Maharashtra, India",
    timezone: "Asia/Kolkata",
    tzoffset: 5.5,
    baseTemp: 28,
    swing: 4,
    humidity: 89,
    windSpeed: 29,
    windDir: 215,
    precipProb: 92,
    uvPeak: 4,
    sunrise: "06:58 AM",
    sunset: "06:01 PM",
    dayIcon: "thunder-rain",
    nightIcon: "thunder-rain",
    dayLabel: "Thunderstorms",
    nightLabel: "Thunderstorms",
    rainPattern: [82, 92, 95],
  },
  {
    keys: ["san francisco", "san francisco, usa", "sf"],
    name: "San Francisco",
    region: "California, United States",
    timezone: "America/Los_Angeles",
    tzoffset: -8,
    baseTemp: 13,
    swing: 3,
    humidity: 88,
    windSpeed: 16,
    windDir: 270,
    precipProb: 18,
    uvPeak: 3,
    sunrise: "07:12 AM",
    sunset: "04:51 PM",
    dayIcon: "fog",
    nightIcon: "fog",
    dayLabel: "Foggy",
    nightLabel: "Foggy",
    rainPattern: [12, 18, 22],
  },
  {
    keys: ["reykjavik", "reykjavik, iceland"],
    name: "Reykjavik",
    region: "Capital Region, Iceland",
    timezone: "Atlantic/Reykjavik",
    tzoffset: 0,
    baseTemp: -2,
    swing: 2,
    humidity: 81,
    windSpeed: 24,
    windDir: 35,
    precipProb: 74,
    uvPeak: 1,
    sunrise: "10:42 AM",
    sunset: "03:38 PM",
    dayIcon: "snow",
    nightIcon: "snow",
    dayLabel: "Snowing",
    nightLabel: "Snowing",
    rainPattern: [60, 74, 80],
  },
];

function isLiveApiConfigured() {
  return Boolean(API_KEY && API_KEY.trim() && API_KEY.trim() !== "YOUR_API_KEY_HERE");
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function formatTempValue(celsius) {
  const val = state.unit === "F" ? toFahrenheit(celsius) : celsius;
  return Math.round(val);
}

function formatTempWithUnit(celsius) {
  return `${formatTempValue(celsius)}°${state.unit}`;
}

function degreesToCompass(deg) {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const normalized = ((Number(deg) || 0) % 360 + 360) % 360;
  return dirs[Math.round(normalized / 22.5) % 16];
}

function classifyWeather(icon = "", conditions = "", isNight = false) {
  const key = `${icon} ${conditions}`.toLowerCase();
  if (key.includes("thunder") || key.includes("storm")) {
    return { scene: "storm", label: "Thunderstorms", iconKey: "storm" };
  }
  if (key.includes("snow") || key.includes("blizzard") || key.includes("sleet")) {
    return { scene: "snow", label: "Snowing", iconKey: "snow" };
  }
  if (key.includes("rain") || key.includes("shower") || key.includes("drizzle")) {
    return { scene: "rain", label: "Raining", iconKey: "rain" };
  }
  if (key.includes("fog") || key.includes("mist") || key.includes("haze")) {
    return { scene: "fog", label: "Foggy", iconKey: "fog" };
  }
  if (key.includes("clear-night") || (isNight && (key.includes("clear") || key.includes("fair")))) {
    return { scene: "night", label: "Clear Night", iconKey: "clear-night" };
  }
  if (key.includes("partly-cloudy-night") || (isNight && key.includes("partly"))) {
    return { scene: "night", label: "Partly Cloudy Night", iconKey: "partly-cloudy-night" };
  }
  if (key.includes("cloudy") || key.includes("overcast")) {
    return { scene: "cloudy", label: key.includes("partly") ? "Partly Cloudy" : "Cloudy", iconKey: key.includes("partly") ? "partly-cloudy-day" : "cloudy" };
  }
  if (key.includes("partly")) {
    return { scene: isNight ? "night" : "cloudy", label: "Partly Cloudy", iconKey: isNight ? "partly-cloudy-night" : "partly-cloudy-day" };
  }
  if (key.includes("wind")) {
    return { scene: isNight ? "night" : "cloudy", label: "Windy", iconKey: "wind" };
  }
  if (isNight) {
    return { scene: "night", label: "Clear Night", iconKey: "clear-night" };
  }
  return { scene: "sunny", label: "Sunny", iconKey: "clear-day" };
}

function getWeatherIconSVG(iconKey) {
  switch (iconKey) {
    case "clear-day":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <radialGradient id="sunGrad" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stop-color="#FEF08A" />
              <stop offset="60%" stop-color="#FBBF24" />
              <stop offset="100%" stop-color="#F59E0B" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="14" fill="url(#sunGrad)" />
          <g stroke="#FCD34D" stroke-width="3" stroke-linecap="round">
            <line x1="32" y1="6" x2="32" y2="12" />
            <line x1="32" y1="52" x2="32" y2="58" />
            <line x1="6" y1="32" x2="12" y2="32" />
            <line x1="52" y1="32" x2="58" y2="32" />
            <line x1="13.6" y1="13.6" x2="17.9" y2="17.9" />
            <line x1="46.1" y1="46.1" x2="50.4" y2="50.4" />
            <line x1="50.4" y1="13.6" x2="46.1" y2="17.9" />
            <line x1="17.9" y1="46.1" x2="13.6" y2="50.4" />
          </g>
        </svg>`;
    case "clear-night":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M39.5 12.5C30.2 14.3 23.2 22.5 23.2 32.3C23.2 43.4 32.2 52.4 43.3 52.4C46.5 52.4 49.5 51.6 52.2 50.3C48.1 55.1 41.9 58 35 58C22.3 58 12 47.7 12 35C12 22.8 21.5 12.8 33.5 12C35.6 11.9 37.6 12.1 39.5 12.5Z" fill="#E0E7FF" />
          <circle cx="46" cy="20" r="2.2" fill="#A5B4FC" />
          <circle cx="52" cy="30" r="1.5" fill="#7DD3FC" />
          <circle cx="38" cy="18" r="1.4" fill="#F8FAFC" />
        </svg>`;
    case "partly-cloudy-day":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="24" cy="24" r="10" fill="#FBBF24" />
          <g stroke="#FCD34D" stroke-width="2.4" stroke-linecap="round">
            <line x1="24" y1="7" x2="24" y2="10.5" />
            <line x1="7" y1="24" x2="10.5" y2="24" />
            <line x1="12" y1="12" x2="14.5" y2="14.5" />
            <line x1="36" y1="12" x2="33.5" y2="14.5" />
          </g>
          <path d="M21 48H47C51.4 48 55 44.4 55 40C55 35.9 51.9 32.5 47.9 32.1C46.5 26.3 41.3 22 35 22C27.8 22 22 27.8 22 35C22 35.3 22 35.7 22.1 36C18.1 36.5 15 39.9 15 44C15 46.2 17.7 48 21 48Z" fill="#E2E8F0" />
        </svg>`;
    case "partly-cloudy-night":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M29.5 11C23.5 12.3 19 17.6 19 24C19 31.2 24.8 37 32 37C34.2 37 36.2 36.5 38 35.5C35.3 38.7 31.3 40.7 26.8 40.7C18.6 40.7 12 34.1 12 25.9C12 18 18.2 11.5 26 11C27.2 10.9 28.4 10.9 29.5 11Z" fill="#C7D2FE" />
          <path d="M22 49H47C51.4 49 55 45.4 55 41C55 36.9 51.9 33.5 47.9 33.1C46.5 27.3 41.3 23 35 23C27.8 23 22 28.8 22 36C22 36.3 22 36.7 22.1 37C18.1 37.5 15 40.9 15 45C15 47.2 18.2 49 22 49Z" fill="#CBD5E1" />
        </svg>`;
    case "rain":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M18 40H46C50.4 40 54 36.4 54 32C54 27.9 50.9 24.5 46.9 24.1C45.5 18.3 40.3 14 34 14C26.8 14 21 19.8 21 27C21 27.3 21 27.7 21.1 28C17.1 28.5 14 31.9 14 36C14 38.2 15.8 40 18 40Z" fill="#CBD5E1" />
          <g stroke="#38BDF8" stroke-width="3" stroke-linecap="round">
            <line x1="23" y1="45" x2="19" y2="55" />
            <line x1="33" y1="45" x2="29" y2="55" />
            <line x1="43" y1="45" x2="39" y2="55" />
          </g>
        </svg>`;
    case "storm":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M18 39H46C50.4 39 54 35.4 54 31C54 26.9 50.9 23.5 46.9 23.1C45.5 17.3 40.3 13 34 13C26.8 13 21 18.8 21 26C21 26.3 21 26.7 21.1 27C17.1 27.5 14 30.9 14 35C14 37.2 15.8 39 18 39Z" fill="#94A3B8" />
          <path d="M35 37L27 48H34L30 58L41 45H34L35 37Z" fill="#FACC15" />
          <line x1="21" y1="44" x2="18" y2="52" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round" />
          <line x1="46" y1="44" x2="43" y2="52" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round" />
        </svg>`;
    case "snow":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M18 40H46C50.4 40 54 36.4 54 32C54 27.9 50.9 24.5 46.9 24.1C45.5 18.3 40.3 14 34 14C26.8 14 21 19.8 21 27C21 27.3 21 27.7 21.1 28C17.1 28.5 14 31.9 14 36C14 38.2 15.8 40 18 40Z" fill="#E2E8F0" />
          <circle cx="22" cy="48" r="2.6" fill="#BAE6FD" />
          <circle cx="33" cy="52" r="2.6" fill="#E0F2FE" />
          <circle cx="43" cy="47" r="2.6" fill="#BAE6FD" />
        </svg>`;
    case "fog":
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M19 35H46C50.4 35 54 31.4 54 27C54 22.9 50.9 19.5 46.9 19.1C45.5 13.3 40.3 9 34 9C26.8 9 21 14.8 21 22C21 22.3 21 22.7 21.1 23C17.1 23.5 14 26.9 14 31C14 33.2 16.2 35 19 35Z" fill="#CBD5E1" opacity="0.88" />
          <g stroke="#94A3B8" stroke-width="3" stroke-linecap="round">
            <line x1="14" y1="42" x2="50" y2="42" />
            <line x1="18" y1="49" x2="46" y2="49" />
            <line x1="22" y1="56" x2="42" y2="56" />
          </g>
        </svg>`;
    default:
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M18 45H47C51.4 45 55 41.4 55 37C55 32.9 51.9 29.5 47.9 29.1C46.5 23.3 41.3 19 35 19C27.8 19 22 24.8 22 32C22 32.3 22 32.7 22.1 33C18.1 33.5 15 36.9 15 41C15 43.2 16.3 45 18 45Z" fill="#CBD5E1" />
          <path d="M13 38H34C37.3 38 40 35.3 40 32C40 28.9 37.7 26.4 34.7 26C33.7 21.7 29.8 18.5 25.2 18.5C19.8 18.5 15.4 22.9 15.4 28.3C15.4 28.5 15.4 28.8 15.5 29C12.4 29.4 10 32 10 35C10 36.7 11.3 38 13 38Z" fill="#E2E8F0" opacity="0.72" />
        </svg>`;
  }
}

function formatZonedTime(epochSec, timezone, tzOffsetHours, options) {
  const date = new Date(epochSec * 1000);
  if (timezone) {
    try {
      return new Intl.DateTimeFormat("en-US", { timeZone: timezone, ...options }).format(date);
    } catch (_) {
      // Fallback to offset formatting when browser lacks timezone entry
    }
  }
  const shifted = new Date((epochSec + (tzOffsetHours || 0) * 3600) * 1000);
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(shifted);
}

function formatClockString(hhmmss) {
  if (!hhmmss) return "--";
  const [hStr, mStr] = hhmmss.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmmss;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

function getUVMeta(uv) {
  if (uv >= 11) return { badge: "Extreme", note: "Avoid direct sun" };
  if (uv >= 8) return { badge: "Very High", note: "Extra protection essential" };
  if (uv >= 6) return { badge: "High", note: "Sunscreen recommended" };
  if (uv >= 3) return { badge: "Moderate", note: "Light shade advised" };
  return { badge: "Low", note: "Minimal UV exposure" };
}

function sanitizeQueryForApi(rawQuery) {
  const trimmed = rawQuery.trim();
  if (/new\s*delhi\s*\/\s*noida/i.test(trimmed)) {
    return "Noida, India";
  }
  return trimmed.replace(/\//g, ", ");
}

function looksLikeCoordinates(text) {
  return /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(String(text || "").trim());
}

async function fetchVisualCrossing(query, isCoords) {
  const cleanLocation = sanitizeQueryForApi(query);
  const url =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" +
    encodeURIComponent(cleanLocation) +
    "/yesterday/next24hours?unitGroup=metric&include=days,hours,current&iconSet=icons2&key=" +
    encodeURIComponent(API_KEY.trim()) +
    "&contentType=json";

  const response = await fetch(url);
  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`API ${response.status}: ${errText || response.statusText}`);
  }

  const data = await response.json();
  return normalizeVisualCrossing(data, query, isCoords);
}

function normalizeVisualCrossing(data, originalQuery, isCoords) {
  const days = Array.isArray(data.days) ? data.days : [];
  const allHours = [];
  for (const day of days) {
    if (Array.isArray(day.hours)) {
      for (const h of day.hours) {
        allHours.push({
          ...h,
          _daySunriseEpoch: day.sunriseEpoch,
          _daySunsetEpoch: day.sunsetEpoch,
        });
      }
    }
  }
  allHours.sort((a, b) => a.datetimeEpoch - b.datetimeEpoch);

  const cur = data.currentConditions || {};
  const currentEpoch = cur.datetimeEpoch || Math.floor(Date.now() / 1000);

  let nowIdx = 0;
  let minDiff = Infinity;
  allHours.forEach((h, idx) => {
    const diff = Math.abs(h.datetimeEpoch - currentEpoch);
    if (diff < minDiff) {
      minDiff = diff;
      nowIdx = idx;
    }
  });

  const currentHour = allHours[nowIdx] || {};
  const startIdx = Math.max(0, nowIdx - TIMELINE_PAST_HOURS);
  const endIdx = Math.min(allHours.length, nowIdx + TIMELINE_FUTURE_HOURS + 1);
  const slicedHours = allHours.slice(startIdx, endIdx);

  const todayIndex = Math.min(1, Math.max(0, days.length - 1));
  const todayObj = days[todayIndex] || days[0] || {};
  const sunriseEpoch = cur.sunriseEpoch ?? todayObj.sunriseEpoch;
  const sunsetEpoch = cur.sunsetEpoch ?? todayObj.sunsetEpoch;

  const isNight =
    typeof sunriseEpoch === "number" && typeof sunsetEpoch === "number"
      ? currentEpoch < sunriseEpoch || currentEpoch >= sunsetEpoch
      : String(cur.icon || currentHour.icon || "").includes("night");

  const tempC = cur.temp ?? currentHour.temp ?? 20;
  const feelsLikeC = cur.feelslike ?? currentHour.feelslike ?? tempC;
  const windKmh = cur.windspeed ?? currentHour.windspeed ?? 10;
  const windDirDeg = cur.winddir ?? currentHour.winddir ?? 0;
  const precipProb = Math.round(cur.precipprob ?? currentHour.precipprob ?? 0);
  const humidity = Math.round(cur.humidity ?? currentHour.humidity ?? 50);
  const uvIndex = Math.round(cur.uvindex ?? currentHour.uvindex ?? 0);
  const conditionInfo = classifyWeather(cur.icon || currentHour.icon, cur.conditions || currentHour.conditions, isNight);

  const nowDayStr = formatZonedTime(currentEpoch, data.timezone, data.tzoffset, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const timeline = slicedHours.map((h) => {
    const offset = h.datetimeEpoch === allHours[nowIdx]?.datetimeEpoch ? 0 : Math.round((h.datetimeEpoch - allHours[nowIdx].datetimeEpoch) / 3600);
    const hSunrise = h._daySunriseEpoch;
    const hSunset = h._daySunsetEpoch;
    const hIsNight =
      typeof hSunrise === "number" && typeof hSunset === "number"
        ? h.datetimeEpoch < hSunrise || h.datetimeEpoch >= hSunset
        : String(h.icon || "").includes("night");
    const hClass = classifyWeather(h.icon, h.conditions, hIsNight);
    const hDayStr = formatZonedTime(h.datetimeEpoch, data.timezone, data.tzoffset, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    let dayTag = "";
    if (offset !== 0 && hDayStr !== nowDayStr) {
      dayTag = offset < 0 ? "Yest" : "Tom";
    }

    return {
      epoch: h.datetimeEpoch,
      offset,
      isNow: offset === 0,
      isPast: offset < 0,
      timeLabel: formatZonedTime(h.datetimeEpoch, data.timezone, data.tzoffset, {
        hour: "numeric",
        hour12: true,
      }),
      dayTag,
      tempC: h.temp ?? tempC,
      precipProb: Math.round(h.precipprob ?? 0),
      iconKey: hClass.iconKey,
    };
  });

  const resolved = data.resolvedAddress || originalQuery;
  let displayName = resolved;
  let regionSubtitle = `${data.timezone || "Local Time"}`;
  if (isCoords && looksLikeCoordinates(resolved)) {
    displayName = "Current Location";
    regionSubtitle = `GPS ${resolved}`;
  } else if (resolved.includes(",")) {
    const parts = resolved.split(",").map((p) => p.trim());
    displayName = parts[0];
    regionSubtitle = parts.slice(1).join(", ");
  }

  return {
    source: "live",
    locationName: displayName,
    regionSubtitle,
    timezone: data.timezone,
    tzoffset: data.tzoffset ?? 0,
    currentEpoch,
    tempC,
    feelsLikeC,
    highC: todayObj.tempmax ?? tempC + 4,
    lowC: todayObj.tempmin ?? tempC - 4,
    windKmh,
    windDirDeg,
    precipProb,
    humidity,
    uvIndex,
    sunrise: formatClockString(cur.sunrise || todayObj.sunrise),
    sunset: formatClockString(cur.sunset || todayObj.sunset),
    conditionLabel: cur.conditions || conditionInfo.label,
    scene: conditionInfo.scene,
    iconKey: conditionInfo.iconKey,
    timeline,
  };
}

function findCuratedProfile(query) {
  const lower = query.trim().toLowerCase();
  return CURATED_DEMO_CITIES.find((c) => c.keys.some((k) => lower === k || lower.includes(k)));
}

function buildSynthesizedProfile(query, isCoords) {
  const clean = query.trim();
  const seed = hashString(clean.toLowerCase());
  const scenes = ["clear-day", "rain", "cloudy", "thunder-rain", "fog", "clear-night", "snow"];
  const pickedIcon = scenes[seed % scenes.length];
  const baseTemp = pickedIcon === "snow" ? -1 + (seed % 5) : 10 + (seed % 21);
  const tzoffset = ((seed % 21) - 10) * 1;
  const rainBase =
    pickedIcon === "thunder-rain"
      ? 85
      : pickedIcon === "rain"
        ? 72
        : pickedIcon === "snow"
          ? 68
          : pickedIcon === "cloudy" || pickedIcon === "fog"
            ? 24
            : 8;

  const displayName = isCoords
    ? "Current Location"
    : clean
        .split(",")[0]
        .trim()
        .replace(/\b\w/g, (ch) => ch.toUpperCase());

  const region = isCoords
    ? `Coordinates ${clean}`
    : clean.includes(",")
      ? clean.split(",").slice(1).join(",").trim()
      : "Simulated Regional Forecast";

  return {
    name: displayName || "Custom City",
    region,
    timezone: null,
    tzoffset,
    baseTemp,
    swing: 4 + (seed % 5),
    humidity: rainBase > 60 ? 78 + (seed % 16) : 42 + (seed % 28),
    windSpeed: 8 + (seed % 24),
    windDir: (seed * 37) % 360,
    precipProb: rainBase,
    uvPeak: rainBase > 60 ? 2 : 5 + (seed % 5),
    sunrise: "06:42 AM",
    sunset: "05:54 PM",
    dayIcon: pickedIcon,
    nightIcon: pickedIcon === "clear-day" ? "clear-night" : pickedIcon,
    dayLabel: classifyWeather(pickedIcon, "", false).label,
    nightLabel: classifyWeather(pickedIcon === "clear-day" ? "clear-night" : pickedIcon, "", true).label,
    rainPattern: [Math.max(0, rainBase - 12), rainBase, Math.min(100, rainBase + 8)],
  };
}

function buildDemoWeather(query, isCoords = false) {
  let profile = findCuratedProfile(query);
  if (!profile && isCoords) {
    profile = {
      ...CURATED_DEMO_CITIES[0],
      name: "Current Location",
      region: `GPS ${query}`,
    };
  }
  if (!profile) {
    profile = buildSynthesizedProfile(query, isCoords);
  }

  const nowEpoch = Math.floor(Date.now() / 1000);
  const roundedHourEpoch = Math.floor(nowEpoch / 3600) * 3600;
  const seed = hashString(profile.name);

  function localHourOf(epoch) {
    const str = formatZonedTime(epoch, profile.timezone, profile.tzoffset, {
      hour: "numeric",
      hour12: false,
    });
    const parsed = parseInt(str, 10);
    return Number.isNaN(parsed) ? 12 : parsed % 24;
  }

  function hourMetrics(epoch, offset) {
    const hr = localHourOf(epoch);
    const diurnal = Math.sin(((hr - 9) / 24) * Math.PI * 2);
    const wave = Math.sin((offset + (seed % 7)) * 0.45) * 0.9;
    const tempC = profile.baseTemp + diurnal * profile.swing + wave;
    const isNight = hr < 6 || hr >= 18;
    const iconRaw = isNight ? profile.nightIcon : profile.dayIcon;
    const precipShift = Math.round(Math.sin((offset + 3) * 0.35) * 10);
    const precipProb = Math.max(0, Math.min(100, profile.precipProb + precipShift));
    const classified = classifyWeather(iconRaw, "", isNight);
    return { hr, tempC, isNight, precipProb, classified };
  }

  const nowMetrics = hourMetrics(roundedHourEpoch, 0);
  const nowDayStr = formatZonedTime(roundedHourEpoch, profile.timezone, profile.tzoffset, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const timeline = [];
  for (let offset = -TIMELINE_PAST_HOURS; offset <= TIMELINE_FUTURE_HOURS; offset++) {
    const epoch = roundedHourEpoch + offset * 3600;
    const m = hourMetrics(epoch, offset);
    const hDayStr = formatZonedTime(epoch, profile.timezone, profile.tzoffset, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    let dayTag = "";
    if (offset !== 0 && hDayStr !== nowDayStr) {
      dayTag = offset < 0 ? "Yest" : "Tom";
    }

    timeline.push({
      epoch,
      offset,
      isNow: offset === 0,
      isPast: offset < 0,
      timeLabel: formatZonedTime(epoch, profile.timezone, profile.tzoffset, {
        hour: "numeric",
        hour12: true,
      }),
      dayTag,
      tempC: m.tempC,
      precipProb: m.precipProb,
      iconKey: m.classified.iconKey,
    });
  }

  const temps = timeline.slice(TIMELINE_PAST_HOURS - 6, TIMELINE_PAST_HOURS + 18).map((t) => t.tempC);
  const highC = Math.max(...temps);
  const lowC = Math.min(...temps);

  const uvFactor = nowMetrics.isNight ? 0 : Math.max(0, Math.sin(((nowMetrics.hr - 6) / 12) * Math.PI));
  const uvIndex = Math.round(profile.uvPeak * uvFactor);
  const feelsDelta = nowMetrics.tempC > 24 && profile.humidity > 70 ? 2.5 : profile.windSpeed > 20 ? -2 : 0;

  return {
    source: "demo",
    locationName: profile.name,
    regionSubtitle: profile.region,
    timezone: profile.timezone,
    tzoffset: profile.tzoffset,
    currentEpoch: nowEpoch,
    tempC: nowMetrics.tempC,
    feelsLikeC: nowMetrics.tempC + feelsDelta,
    highC,
    lowC,
    windKmh: profile.windSpeed,
    windDirDeg: profile.windDir,
    precipProb: nowMetrics.precipProb,
    humidity: profile.humidity,
    uvIndex,
    sunrise: profile.sunrise,
    sunset: profile.sunset,
    conditionLabel: nowMetrics.isNight ? profile.nightLabel : profile.dayLabel,
    scene: nowMetrics.classified.scene,
    iconKey: nowMetrics.classified.iconKey,
    timeline,
  };
}

/* ---------- 3D Atmospheric Hero (Three.js) ---------- */

class WeatherScene3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.supported = typeof THREE !== "undefined";
    this.mode = null;
    this.pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.updaters = [];
    this.lightningTimer = 2.5;
    this.lightningFlash = 0;

    if (!this.supported) return;

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (_) {
      this.supported = false;
      return;
    }

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 200);
    this.camera.position.set(0, 0, 18);

    this.weatherGroup = new THREE.Group();
    this.scene.add(this.weatherGroup);

    this.clock = new THREE.Clock();
    this.glowTex = this.createGlowTexture("rgba(255,255,255,1)", "rgba(255,255,255,0)");
    this.cloudTex = this.createCloudSpriteTexture();
    this.moonTex = this.createMoonTexture();

    this.bindEvents();
    this.animate();
  }

  bindEvents() {
    window.addEventListener("resize", () => this.onResize());
    window.addEventListener("pointermove", (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      this.pointer.targetX = nx;
      this.pointer.targetY = ny;
    });
  }

  onResize() {
    if (!this.supported) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    if (this.heroAnchor) {
      const isCompact = w < 780;
      this.heroAnchor.position.set(isCompact ? 0 : 5.4, isCompact ? 3.5 : 2.7, -4.5);
    }
  }

  createGlowTexture(inner, outer) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, inner);
    g.addColorStop(0.35, "rgba(255,255,255,0.45)");
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  createCloudSpriteTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    g.addColorStop(0, "rgba(226, 232, 240, 0.34)");
    g.addColorStop(0.5, "rgba(203, 213, 225, 0.14)");
    g.addColorStop(1, "rgba(203, 213, 225, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  createMoonTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#dbe4f3";
    ctx.fillRect(0, 0, 512, 256);

    for (let i = 0; i < 65; i++) {
      const x = ((i * 79) % 512);
      const y = ((i * 43) % 220) + 18;
      const r = 4 + (i % 16);
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, "rgba(130, 145, 175, 0.42)");
      g.addColorStop(0.7, "rgba(155, 170, 196, 0.2)");
      g.addColorStop(1, "rgba(219, 228, 243, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return new THREE.CanvasTexture(c);
  }

  clearScene() {
    this.updaters = [];
    this.heroAnchor = null;

    const disposeNode = (obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    };

    while (this.weatherGroup.children.length > 0) {
      const child = this.weatherGroup.children[0];
      child.traverse(disposeNode);
      this.weatherGroup.remove(child);
    }
  }

  setWeather(mode) {
    if (!this.supported || this.mode === mode) return;
    this.mode = mode;
    this.clearScene();

    if (mode === "sunny") this.buildSunnyScene();
    else if (mode === "rain") this.buildRainScene(false);
    else if (mode === "storm") this.buildRainScene(true);
    else if (mode === "fog") this.buildCloudyScene(true);
    else if (mode === "snow") this.buildSnowScene();
    else if (mode === "night") this.buildNightScene();
    else this.buildCloudyScene(false);
  }

  getHeroPosition() {
    const isCompact = window.innerWidth < 780;
    return isCompact ? new THREE.Vector3(0, 3.5, -4.5) : new THREE.Vector3(5.4, 2.7, -4.5);
  }

  buildSunnyScene() {
    const anchor = new THREE.Group();
    anchor.position.copy(this.getHeroPosition());
    this.heroAnchor = anchor;
    this.weatherGroup.add(anchor);

    const sunShaderMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          float pulse = sin(vPos.x * 2.5 + uTime * 1.4) * cos(vPos.y * 2.5 - uTime * 1.1) * 0.5 + 0.5;
          vec3 core = vec3(1.0, 0.94, 0.65);
          vec3 flare = vec3(0.98, 0.62, 0.14);
          float rim = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.0);
          vec3 col = mix(core, flare, pulse * 0.55 + rim * 0.65);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(2.15, 48, 48), sunShaderMat);
    anchor.add(sunMesh);

    const haloMat = new THREE.SpriteMaterial({
      map: this.glowTex,
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(11.5, 11.5, 1);
    anchor.add(halo);

    const ringConfigs = [
      { radius: 3.1, tube: 0.045, tiltX: 1.15, tiltY: 0.35, speed: 0.32, color: 0xfde68a, opacity: 0.42 },
      { radius: 3.9, tube: 0.035, tiltX: -0.95, tiltY: 0.65, speed: -0.22, color: 0xfbbf24, opacity: 0.3 },
      { radius: 4.8, tube: 0.028, tiltX: 0.5, tiltY: -1.1, speed: 0.16, color: 0xfb923c, opacity: 0.24 },
    ];

    const rings = ringConfigs.map((cfg) => {
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 96), mat);
      ring.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      anchor.add(ring);
      return { mesh: ring, speed: cfg.speed };
    });

    // Golden floating dust particles
    const count = 340;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      speeds[i] = 0.25 + Math.random() * 0.55;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xfde68a,
      size: 0.28,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    this.weatherGroup.add(dust);

    this.updaters.push((dt, elapsed) => {
      sunShaderMat.uniforms.uTime.value = elapsed;
      sunMesh.rotation.y += dt * 0.25;
      const scalePulse = 1 + Math.sin(elapsed * 1.6) * 0.04;
      halo.scale.set(11.5 * scalePulse, 11.5 * scalePulse, 1);

      rings.forEach((r, idx) => {
        r.mesh.rotation.z += dt * r.speed;
        r.mesh.rotation.x += dt * r.speed * (idx % 2 === 0 ? 0.3 : -0.25);
      });

      const posAttr = dustGeo.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + speeds[i] * dt;
        let x = posAttr.getX(i) + Math.sin(elapsed * 0.6 + i) * 0.004;
        if (y > 10) y = -10;
        if (x > 16) x = -16;
        if (x < -16) x = 16;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;
    });
  }

  createCloudCluster(colorTop, colorBottom, scale = 1) {
    const group = new THREE.Group();
    const lobes = [
      { x: 0, y: 0.3, z: 0, r: 1.45, color: colorTop },
      { x: -1.35, y: -0.05, z: 0.2, r: 1.15, color: colorTop },
      { x: 1.4, y: -0.1, z: -0.15, r: 1.2, color: colorTop },
      { x: -0.6, y: -0.35, z: 0.4, r: 1.05, color: colorBottom },
      { x: 0.65, y: -0.35, z: 0.35, r: 1.08, color: colorBottom },
    ];
    const geo = new THREE.SphereGeometry(1, 22, 18);
    lobes.forEach((l) => {
      const mat = new THREE.MeshStandardMaterial({
        color: l.color,
        roughness: 0.92,
        metalness: 0.05,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(l.x, l.y, l.z);
      mesh.scale.set(l.r * 1.15, l.r * 0.85, l.r);
      group.add(mesh);
    });
    group.scale.setScalar(scale);
    return group;
  }

  buildCloudyScene(isFog) {
    const ambient = new THREE.AmbientLight(isFog ? 0x94a3b8 : 0xcbd5e1, isFog ? 0.85 : 0.75);
    this.weatherGroup.add(ambient);

    const keyLight = new THREE.DirectionalLight(isFog ? 0xcbd5e1 : 0xfef3c7, isFog ? 0.7 : 1.15);
    keyLight.position.set(8, 9, 10);
    this.weatherGroup.add(keyLight);

    const clouds = [];
    const clusterCount = isFog ? 7 : 8;
    for (let i = 0; i < clusterCount; i++) {
      const depth = -2 - (i % 4) * 3.2;
      const scale = 1.15 + (i % 3) * 0.38;
      const cluster = this.createCloudCluster(
        isFog ? 0x94a3b8 : 0xe2e8f0,
        isFog ? 0x64748b : 0x94a3b8,
        scale
      );
      cluster.position.set(
        -15 + i * 4.4,
        (i % 2 === 0 ? 2.6 : -0.6) + (Math.random() - 0.5) * 1.6,
        depth
      );
      this.weatherGroup.add(cluster);
      clouds.push({
        group: cluster,
        speed: (0.28 + (4 + depth * -0.15) * 0.14) * (isFog ? 0.65 : 1),
        baseY: cluster.position.y,
        phase: i * 1.1,
      });
    }

    let fogPoints = null;
    if (isFog) {
      const fogCount = 95;
      const pos = new Float32Array(fogCount * 3);
      for (let i = 0; i < fogCount; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 34;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      }
      const fogGeo = new THREE.BufferGeometry();
      fogGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const fogMat = new THREE.PointsMaterial({
        map: this.cloudTex,
        size: 6.2,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      });
      fogPoints = new THREE.Points(fogGeo, fogMat);
      this.weatherGroup.add(fogPoints);
    }

    this.updaters.push((dt, elapsed) => {
      clouds.forEach((c) => {
        c.group.position.x += c.speed * dt;
        c.group.position.y = c.baseY + Math.sin(elapsed * 0.5 + c.phase) * 0.25;
        if (c.group.position.x > 18) c.group.position.x = -18;
      });
      if (fogPoints) {
        const attr = fogPoints.geometry.attributes.position;
        for (let i = 0; i < attr.count; i++) {
          let x = attr.getX(i) + dt * 0.65;
          if (x > 17) x = -17;
          attr.setX(i, x);
        }
        attr.needsUpdate = true;
      }
    });
  }

  buildRainScene(withLightning) {
    const ambient = new THREE.AmbientLight(0x475569, 0.7);
    this.weatherGroup.add(ambient);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.85);
    rimLight.position.set(-6, 8, 6);
    this.weatherGroup.add(rimLight);

    const clouds = [];
    for (let i = 0; i < 6; i++) {
      const cluster = this.createCloudCluster(0x475569, 0x1e293b, 1.35 + (i % 3) * 0.3);
      cluster.position.set(-14 + i * 5.2, 4.4 + (i % 2) * 1.1, -3 - (i % 3) * 2.5);
      this.weatherGroup.add(cluster);
      clouds.push({
        group: cluster,
        speed: 0.42 + (i % 3) * 0.18,
        baseY: cluster.position.y,
      });
    }

    // Diagonal rain streaks
    const dropCount = withLightning ? 620 : 480;
    const positions = new Float32Array(dropCount * 6);
    const velocities = new Float32Array(dropCount);
    const slantX = -0.32;
    const streakLen = withLightning ? 1.15 : 0.9;

    for (let i = 0; i < dropCount; i++) {
      const x = (Math.random() - 0.5) * 34;
      const y = (Math.random() - 0.5) * 24;
      const z = (Math.random() - 0.5) * 14 - 1;
      velocities[i] = (withLightning ? 22 : 17) + Math.random() * 8;

      const idx = i * 6;
      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;
      positions[idx + 3] = x + slantX * streakLen;
      positions[idx + 4] = y + streakLen;
      positions[idx + 5] = z;
    }

    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const rainMat = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: withLightning ? 0.58 : 0.46,
    });
    const rainLines = new THREE.LineSegments(rainGeo, rainMat);
    this.weatherGroup.add(rainLines);

    let lightningLight = null;
    let boltLine = null;
    let boltMat = null;

    if (withLightning) {
      lightningLight = new THREE.PointLight(0xc7d2fe, 0, 45);
      lightningLight.position.set(2, 4.2, -2);
      this.weatherGroup.add(lightningLight);

      boltMat = new THREE.LineBasicMaterial({
        color: 0xe0e7ff,
        transparent: true,
        opacity: 0,
      });
      const boltGeo = new THREE.BufferGeometry();
      boltGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(21), 3));
      boltLine = new THREE.Line(boltGeo, boltMat);
      this.weatherGroup.add(boltLine);
    }

    this.updaters.push((dt, elapsed) => {
      clouds.forEach((c, idx) => {
        c.group.position.x += c.speed * dt;
        c.group.position.y = c.baseY + Math.sin(elapsed * 0.7 + idx) * 0.16;
        if (c.group.position.x > 18) c.group.position.x = -18;
      });

      const pos = rainGeo.attributes.position.array;
      for (let i = 0; i < dropCount; i++) {
        const idx = i * 6;
        const speed = velocities[i];
        pos[idx] += slantX * speed * dt;
        pos[idx + 1] -= speed * dt;
        pos[idx + 3] = pos[idx] + slantX * streakLen;
        pos[idx + 4] = pos[idx + 1] + streakLen;

        if (pos[idx + 1] < -12) {
          pos[idx] = (Math.random() - 0.5) * 34 + 3;
          pos[idx + 1] = 12;
          pos[idx + 3] = pos[idx] + slantX * streakLen;
          pos[idx + 4] = pos[idx + 1] + streakLen;
        }
      }
      rainGeo.attributes.position.needsUpdate = true;

      if (withLightning && lightningLight && boltLine) {
        this.lightningTimer -= dt;
        if (this.lightningTimer <= 0) {
          this.lightningTimer = 2.6 + Math.random() * 3.8;
          this.lightningFlash = 1.0;

          const startX = (Math.random() - 0.5) * 12;
          lightningLight.position.set(startX, 4.4, -2);

          const arr = boltLine.geometry.attributes.position.array;
          let bx = startX;
          let by = 5.2;
          for (let j = 0; j < 7; j++) {
            arr[j * 3] = bx;
            arr[j * 3 + 1] = by;
            arr[j * 3 + 2] = -2.5;
            bx += (Math.random() - 0.5) * 1.8;
            by -= 1.45;
          }
          boltLine.geometry.attributes.position.needsUpdate = true;
        }

        if (this.lightningFlash > 0) {
          this.lightningFlash = Math.max(0, this.lightningFlash - dt * 4.2);
          const doublePulse = this.lightningFlash > 0.55 ? this.lightningFlash : this.lightningFlash * 0.8;
          lightningLight.intensity = doublePulse * 14;
          boltMat.opacity = doublePulse;
        } else {
          lightningLight.intensity = 0;
          boltMat.opacity = 0;
        }
      }
    });
  }

  buildSnowScene() {
    const ambient = new THREE.AmbientLight(0x93c5fd, 0.78);
    this.weatherGroup.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 0.9);
    keyLight.position.set(5, 8, 8);
    this.weatherGroup.add(keyLight);

    const clouds = [];
    for (let i = 0; i < 5; i++) {
      const cluster = this.createCloudCluster(0xdbeafe, 0x94a3b8, 1.2 + (i % 2) * 0.35);
      cluster.position.set(-14 + i * 6.5, 4.5 + (i % 2) * 0.9, -4 - i * 1.4);
      this.weatherGroup.add(cluster);
      clouds.push({ group: cluster, speed: 0.25 + i * 0.05 });
    }

    const count = 420;
    const pos = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 32;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 1;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const snowMat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xe0f2fe,
      size: 0.34,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const snow = new THREE.Points(snowGeo, snowMat);
    this.weatherGroup.add(snow);

    this.updaters.push((dt, elapsed) => {
      clouds.forEach((c) => {
        c.group.position.x += c.speed * dt;
        if (c.group.position.x > 18) c.group.position.x = -18;
      });
      const attr = snowGeo.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = attr.getY(i) - (1.8 + (i % 4) * 0.35) * dt;
        let x = attr.getX(i) + Math.sin(elapsed * 1.2 + phases[i]) * 0.015;
        if (y < -11) y = 11;
        attr.setXY(i, x, y);
      }
      attr.needsUpdate = true;
    });
  }

  buildNightScene() {
    // Twinkling starfield using per-star phase attribute
    const starCount = 720;
    const positions = new Float32Array(starCount * 3);
    const phases = new Float32Array(starCount);
    const sizes = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 58;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 2] = -8 - Math.random() * 30;
      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = 1.6 + Math.random() * 2.8;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const starMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aPhase;
        attribute float aSize;
        varying float vAlpha;
        uniform float uTime;
        void main() {
          vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 2.1 + aPhase));
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (160.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float glow = smoothstep(0.5, 0.05, dist);
          gl_FragColor = vec4(0.84, 0.91, 1.0, glow * vAlpha);
        }
      `,
    });

    const stars = new THREE.Points(starGeo, starMat);
    this.weatherGroup.add(stars);

    // Glowing 3D crescent moon
    const anchor = new THREE.Group();
    anchor.position.copy(this.getHeroPosition());
    this.heroAnchor = anchor;
    this.weatherGroup.add(anchor);

    const moonAmbient = new THREE.HemisphereLight(0x38bdf8, 0x020617, 0.25);
    this.weatherGroup.add(moonAmbient);

    const moonKey = new THREE.DirectionalLight(0xe0e7ff, 2.2);
    moonKey.position.set(16, 4, -8);
    this.weatherGroup.add(moonKey);

    const moonMat = new THREE.MeshStandardMaterial({
      map: this.moonTex,
      roughness: 0.85,
      metalness: 0.05,
    });
    const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(2.1, 48, 48), moonMat);
    moonMesh.rotation.z = 0.25;
    anchor.add(moonMesh);

    const moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    moonHalo.scale.set(9.2, 9.2, 1);
    anchor.add(moonHalo);

    this.updaters.push((dt, elapsed) => {
      starMat.uniforms.uTime.value = elapsed;
      stars.rotation.z += dt * 0.008;
      moonMesh.rotation.y += dt * 0.07;
      const breath = 1 + Math.sin(elapsed * 1.1) * 0.035;
      moonHalo.scale.set(9.2 * breath, 9.2 * breath, 1);
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (!this.supported) return;

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    this.pointer.x += (this.pointer.targetX - this.pointer.x) * 0.045;
    this.pointer.y += (this.pointer.targetY - this.pointer.y) * 0.045;

    this.camera.position.x = this.pointer.x * 1.15;
    this.camera.position.y = this.pointer.y * 0.75;
    this.camera.lookAt(0, 0, -4);

    for (const fn of this.updaters) {
      fn(dt, elapsed);
    }

    this.renderer.render(this.scene, this.camera);
  }
}

/* ---------- 3D Perspective Card Tilt ---------- */

function attachTiltBehavior(card, maxTiltDeg) {
  if (!card || !window.matchMedia("(hover: hover)").matches) return;
  const glare = card.querySelector(".tilt-glare");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * maxTiltDeg * 2;
    const rotateX = (0.5 - y) * maxTiltDeg * 2;

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
    if (glare) {
      card.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
    }
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  });
}

/* ---------- UI Rendering & Transitions ---------- */

function showToast(message) {
  clearTimeout(state.toastTimer);
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  state.toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 4200);
}

function setLoading(isLoading) {
  state.loading = isLoading;
  dom.dashboard.classList.toggle("is-loading", isLoading);
  dom.refreshBtn.classList.toggle("is-spinning", isLoading);
  dom.refreshBtn.disabled = isLoading;
}

function animateTemperature(targetTempC) {
  if (state.tempAnimFrame) cancelAnimationFrame(state.tempAnimFrame);

  const startVal = state.displayedTempC === null ? formatTempValue(targetTempC) : formatTempValue(state.displayedTempC);
  const endVal = formatTempValue(targetTempC);
  state.displayedTempC = targetTempC;

  if (startVal === endVal) {
    dom.currentTemp.textContent = endVal;
    return;
  }

  const duration = 480;
  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (endVal - startVal) * eased);
    dom.currentTemp.textContent = current;
    if (progress < 1) {
      state.tempAnimFrame = requestAnimationFrame(step);
    }
  };
  state.tempAnimFrame = requestAnimationFrame(step);
}

function updateActiveCityChip(locationName) {
  const lower = locationName.toLowerCase();
  document.querySelectorAll(".city-chip").forEach((chip) => {
    const target = chip.dataset.city.toLowerCase();
    const match = lower === target || target.includes(lower) || lower.includes(target.split(",")[0]);
    chip.classList.toggle("is-active", match);
  });
}

function renderTimeline(timeline, preserveScroll = false) {
  const prevScroll = dom.timelineTrack.scrollLeft;
  dom.timelineTrack.innerHTML = "";
  let nowCardEl = null;

  timeline.forEach((slot, idx) => {
    const card = document.createElement("article");
    card.className = "hour-card tilt-card";
    if (slot.isNow) card.classList.add("is-now");
    else if (slot.isPast) card.classList.add("is-past");

    card.style.setProperty("--stagger", String(Math.min(idx, 18)));
    card.innerHTML = `
      <div class="tilt-glare" aria-hidden="true"></div>
      <div class="hour-time-wrap">
        ${slot.isNow ? '<span class="now-badge">Now</span>' : `<span class="hour-time">${slot.timeLabel}</span>`}
        ${slot.dayTag ? `<span class="hour-day-tag">${slot.dayTag}</span>` : ""}
      </div>
      <div class="hour-icon" aria-hidden="true">${getWeatherIconSVG(slot.iconKey)}</div>
      <div class="hour-temp">${formatTempValue(slot.tempC)}°</div>
      <div class="hour-rain" title="Precipitation probability">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1.5C8 1.5 3.5 6.8 3.5 10.2C3.5 12.7 5.5 14.5 8 14.5C10.5 14.5 12.5 12.7 12.5 10.2C12.5 6.8 8 1.5 8 1.5Z"/>
        </svg>
        <span>${slot.precipProb}%</span>
      </div>
    `;

    attachTiltBehavior(card, 11);
    dom.timelineTrack.appendChild(card);
    if (slot.isNow) nowCardEl = card;
  });

  if (preserveScroll) {
    dom.timelineTrack.scrollLeft = prevScroll;
  } else if (nowCardEl) {
    requestAnimationFrame(() => {
      scrollTimelineToElement(nowCardEl, "auto");
    });
  }
}

function scrollTimelineToElement(el, behavior = "smooth") {
  if (!el) return;
  const track = dom.timelineTrack;
  const targetLeft = el.offsetLeft - track.clientWidth / 2 + el.offsetWidth / 2;
  track.scrollTo({ left: Math.max(0, targetLeft), behavior });
}

function renderWeather(weather, { preserveScroll = false } = {}) {
  state.weather = weather;

  document.body.dataset.weather = weather.scene;
  scene3D.setWeather(weather.scene);

  dom.modeBadge.textContent = weather.source === "live" ? "Live API" : "Demo Mode";
  dom.footerNote.textContent =
    weather.source === "live"
      ? "Powered by Three.js & Visual Crossing Weather API"
      : "Demo Mode active · Paste your Visual Crossing API key in script.js for live global forecasts";

  dom.locationName.textContent = weather.locationName;
  dom.locationBadge.hidden = !state.isCurrentLocation;

  const localDateStr = formatZonedTime(weather.currentEpoch, weather.timezone, weather.tzoffset, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  dom.locationMeta.textContent = `${weather.regionSubtitle} · ${localDateStr}`;

  dom.sunriseTime.textContent = weather.sunrise;
  dom.sunsetTime.textContent = weather.sunset;

  dom.heroIcon.innerHTML = getWeatherIconSVG(weather.iconKey);
  dom.currentUnit.textContent = `°${state.unit}`;
  animateTemperature(weather.tempC);

  dom.conditionText.textContent = weather.conditionLabel;
  dom.conditionSub.textContent = `H: ${formatTempValue(weather.highC)}° · L: ${formatTempValue(weather.lowC)}°`;

  const compass = degreesToCompass(weather.windDirDeg);
  dom.windSpeed.textContent = `${Math.round(weather.windKmh)} km/h`;
  dom.windDir.textContent = `${compass} (${Math.round(weather.windDirDeg)}°)`;
  dom.windArrow.style.transform = `rotate(${Math.round(weather.windDirDeg)}deg)`;

  dom.rainProb.textContent = `${weather.precipProb}%`;
  dom.rainBar.style.width = `${weather.precipProb}%`;
  dom.rainBadge.textContent =
    weather.precipProb >= 60 ? "Likely" : weather.precipProb >= 25 ? "Possible" : "Dry";

  dom.feelsLike.textContent = formatTempWithUnit(weather.feelsLikeC);
  const diff = Math.round(weather.feelsLikeC - weather.tempC);
  dom.feelsNote.textContent =
    diff >= 2 ? "Feels warmer" : diff <= -2 ? "Feels cooler" : "Matches actual";

  dom.humidityVal.textContent = `${weather.humidity}%`;
  dom.humidityBar.style.width = `${weather.humidity}%`;
  dom.humidityBadge.textContent =
    weather.humidity >= 75 ? "Humid" : weather.humidity <= 35 ? "Dry" : "Balanced";

  const uvMeta = getUVMeta(weather.uvIndex);
  dom.uvVal.textContent = weather.uvIndex;
  dom.uvBadge.textContent = uvMeta.badge;
  dom.uvNote.textContent = uvMeta.note;

  renderTimeline(weather.timeline, preserveScroll);
  updateActiveCityChip(weather.locationName);

  const nowFormatted = new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
  dom.lastUpdated.textContent = `Updated ${nowFormatted}`;
}

async function loadWeather(query, { isCoords = false, isCurrentLocation = false } = {}) {
  state.lastQuery = query;
  state.isCurrentLocation = isCurrentLocation;
  setLoading(true);

  const minShimmerDelay = new Promise((r) => setTimeout(r, 380));

  try {
    let weatherData;
    if (isLiveApiConfigured()) {
      const [liveData] = await Promise.all([fetchVisualCrossing(query, isCoords), minShimmerDelay]);
      weatherData = liveData;
    } else {
      await minShimmerDelay;
      weatherData = buildDemoWeather(query, isCoords);
    }

    setLoading(false);
    renderWeather(weatherData);
  } catch (err) {
    await minShimmerDelay;
    const fallbackData = buildDemoWeather(query, isCoords);
    setLoading(false);
    renderWeather(fallbackData);
    showToast("Live API unavailable — showing Demo Mode forecast.");
    console.warn("Weather fetch fallback:", err);
  }
}

function detectCurrentLocation() {
  if (!("geolocation" in navigator)) {
    showToast("Geolocation unavailable — loaded New Delhi / Noida.");
    loadWeather(DEFAULT_FALLBACK_CITY, { isCoords: false, isCurrentLocation: false });
    return;
  }

  setLoading(true);
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const coords = `${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)}`;
      loadWeather(coords, { isCoords: true, isCurrentLocation: true });
    },
    () => {
      showToast("Location permission denied — loaded New Delhi / Noida.");
      loadWeather(DEFAULT_FALLBACK_CITY, { isCoords: false, isCurrentLocation: false });
    },
    { enableHighAccuracy: false, timeout: 5500, maximumAge: 300000 }
  );
}

function initTimelineInteractions() {
  const track = dom.timelineTrack;
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove("is-dragging");
  });

  track.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    e.preventDefault();
    track.scrollLeft = startScrollLeft - (e.clientX - startX) * 1.25;
  });

  dom.scrollLeftBtn.addEventListener("click", () => {
    track.scrollBy({ left: -340, behavior: "smooth" });
  });

  dom.scrollRightBtn.addEventListener("click", () => {
    track.scrollBy({ left: 340, behavior: "smooth" });
  });

  document.querySelectorAll(".jump-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".jump-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const target = btn.dataset.jump;
      if (target === "past") {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else if (target === "future") {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      } else {
        const nowCard = track.querySelector(".hour-card.is-now");
        scrollTimelineToElement(nowCard, "smooth");
      }
    });
  });
}

function initEventListeners() {
  dom.searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = dom.cityInput.value.trim();
    if (!query) return;
    loadWeather(query, { isCoords: false, isCurrentLocation: false });
  });

  dom.locateBtn.addEventListener("click", () => {
    dom.cityInput.value = "";
    detectCurrentLocation();
  });

  dom.refreshBtn.addEventListener("click", () => {
    loadWeather(state.lastQuery, {
      isCoords: looksLikeCoordinates(state.lastQuery),
      isCurrentLocation: state.isCurrentLocation,
    });
  });

  [dom.unitC, dom.unitF].forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextUnit = btn.dataset.unit;
      if (state.unit === nextUnit) return;
      state.unit = nextUnit;
      dom.unitC.classList.toggle("is-active", nextUnit === "C");
      dom.unitF.classList.toggle("is-active", nextUnit === "F");
      dom.unitC.setAttribute("aria-pressed", String(nextUnit === "C"));
      dom.unitF.setAttribute("aria-pressed", String(nextUnit === "F"));

      if (state.weather) {
        renderWeather(state.weather, { preserveScroll: true });
      }
    });
  });

  document.querySelectorAll(".city-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const city = chip.dataset.city;
      dom.cityInput.value = city;
      loadWeather(city, { isCoords: false, isCurrentLocation: false });
    });
  });

  attachTiltBehavior(dom.heroCard, 4.5);
  initTimelineInteractions();
}

const scene3D = new WeatherScene3D(document.getElementById("weather-canvas"));
initEventListeners();
detectCurrentLocation();
