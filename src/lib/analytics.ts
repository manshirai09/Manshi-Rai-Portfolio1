import { doc, getDoc, setDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "./firebase";

// Generate a random client ID for Unique Visitors tracking
function getOrCreateClientId(): { id: string; isNew: boolean } {
  const existing = localStorage.getItem("portfolio_client_id");
  if (existing) {
    return { id: existing, isNew: false };
  }
  const id = `client-${Math.random().toString(36).substring(2, 15)}-${Date.now().toString(36)}`;
  localStorage.setItem("portfolio_client_id", id);
  return { id, isNew: true };
}

// Detect client country via a rapid IP lookup API
async function detectCountry(): Promise<string> {
  try {
    const res = await fetch("https://ipapi.co/json/");
    if (res.ok) {
      const data = await res.json();
      return data.country_name || "Unknown";
    }
  } catch (err) {
    console.warn("Could not retrieve IP geo-data:", err);
  }
  // Fallback to browser locale
  try {
    const locale = navigator.language;
    if (locale.includes("-")) {
      const countryCode = locale.split("-")[1].toUpperCase();
      return countryCode || "Unknown";
    }
  } catch {}
  return "Unknown";
}

// Detect client device type
function detectDevice(): string {
  const ua = navigator.userAgent;
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return "Tablet";
  }
  if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated/i.test(ua)) {
    return "Mobile";
  }
  return "Desktop";
}

// Categorize traffic source
function detectTrafficSource(): string {
  const referrer = document.referrer;
  if (!referrer) return "Direct";
  if (referrer.includes("google.com")) return "Google Search";
  if (referrer.includes("github.com")) return "GitHub Reference";
  if (referrer.includes("linkedin.com")) return "LinkedIn Direct";
  if (referrer.includes("behance.net")) return "Behance Showcase";
  if (referrer.includes("t.co") || referrer.includes("twitter.com")) return "Twitter / X";
  return "External Link";
}

export async function logVisitorActivity(event: {
  type: "page_view" | "project_view" | "certificate_view" | "resume_download" | "contact_submission" | "hire_me" | "booking" | "bookmark";
  targetId?: string;
}) {
  try {
    const statsDocRef = doc(db, "traffic_stats", "dashboard");
    const statsSnap = await getDoc(statsDocRef);

    const { isNew } = getOrCreateClientId();
    const isNewSession = !sessionStorage.getItem("portfolio_session_active");
    if (isNewSession) {
      sessionStorage.setItem("portfolio_session_active", "true");
    }

    // Capture device, country, source
    const country = await detectCountry();
    const device = detectDevice();
    const source = detectTrafficSource();

    if (!statsSnap.exists()) {
      // Initialize analytics document
      const initialStats = {
        id: "dashboard",
        totalVisitors: 1,
        uniqueVisitors: 1,
        pageViews: 1,
        projectViews: {},
        certificateViews: {},
        resumeDownloads: 0,
        contactSubmissions: 0,
        hireMeRequests: 0,
        appointmentRequests: 0,
        bookmarkedProjects: {},
        visitorCountries: { [country]: 1 },
        visitorDevices: { [device]: 1 },
        trafficSources: { [source]: 1 }
      };
      await setDoc(statsDocRef, initialStats);
      return;
    }

    const currentData = statsSnap.data();

    // Prepare updates
    const updates: any = {};

    if (isNewSession) {
      updates.totalVisitors = increment(1);
    }
    if (isNew) {
      updates.uniqueVisitors = increment(1);
    }

    if (event.type === "page_view") {
      updates.pageViews = increment(1);
    } else if (event.type === "project_view" && event.targetId) {
      const projViews = currentData.projectViews || {};
      projViews[event.targetId] = (projViews[event.targetId] || 0) + 1;
      updates.projectViews = projViews;
    } else if (event.type === "certificate_view" && event.targetId) {
      const certViews = currentData.certificateViews || {};
      certViews[event.targetId] = (certViews[event.targetId] || 0) + 1;
      updates.certificateViews = certViews;
    } else if (event.type === "resume_download") {
      updates.resumeDownloads = increment(1);
    } else if (event.type === "contact_submission") {
      updates.contactSubmissions = increment(1);
    } else if (event.type === "hire_me") {
      updates.hireMeRequests = increment(1);
    } else if (event.type === "booking") {
      updates.appointmentRequests = increment(1);
    } else if (event.type === "bookmark" && event.targetId) {
      const bmarks = currentData.bookmarkedProjects || {};
      bmarks[event.targetId] = (bmarks[event.targetId] || 0) + 1;
      updates.bookmarkedProjects = bmarks;
    }

    // Increment country, device, source logs
    const visitorCountries = currentData.visitorCountries || {};
    visitorCountries[country] = (visitorCountries[country] || 0) + 1;
    updates.visitorCountries = visitorCountries;

    const visitorDevices = currentData.visitorDevices || {};
    visitorDevices[device] = (visitorDevices[device] || 0) + 1;
    updates.visitorDevices = visitorDevices;

    const trafficSources = currentData.trafficSources || {};
    trafficSources[source] = (trafficSources[source] || 0) + 1;
    updates.trafficSources = trafficSources;

    await updateDoc(statsDocRef, updates);
  } catch (err) {
    console.warn("Analytics registration bypassed or failed.", err);
  }
}
