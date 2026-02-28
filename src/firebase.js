import { initializeApp } from "firebase/app";
import { getAnalytics, logEvent, setUserProperties, setAnalyticsCollectionEnabled } from "firebase/analytics";

// TODO: Replace with your actual firebaseConfig from firebaseconfig.json
const firebaseConfig = {
    //
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Enable Debug Mode (Optional, but helpful for local testing)
// In production, this is usually handled by the measurementId/GA4 settings.
setAnalyticsCollectionEnabled(analytics, true);

export { analytics, logEvent, setUserProperties };
