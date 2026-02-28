import { useState, useEffect } from 'react'
import { analytics, logEvent, setUserProperties } from './firebase'
import './App.css'

function App() {
  const [clickCount, setClickCount] = useState(0)

  useEffect(() => {
    // 1. ユーザープロパティの設定 (User Properties)
    // Analytics でユーザー属性（プラン、好み、セグメントなど）を追跡するために使用します。
    setUserProperties(analytics, {
      user_tier: 'premium_demo',
      favorite_category: 'analytics_testing',
      app_version: '1.0.0-web-demo' // Webでも app_property 的な使い方が可能です
    });

    // 2. ページビュー（自動でも飛びますが、明示的に送る例）
    logEvent(analytics, 'page_view', {
      page_title: 'Firebase Analytics Demo Home',
      page_location: window.location.href,
      page_path: window.location.pathname,
      debug_mode: true // DebugView に表示させるために追加
    });

    console.log('Analytics initialized and user properties set.');
  }, []);

  const handleCTAClick = (buttonName) => {
    setClickCount((prev) => prev + 1);

    // 3. カスタムイベントの収集
    logEvent(analytics, 'cta_click', {
      button_name: buttonName,
      click_total: clickCount + 1,
      timestamp: new Date().toISOString(),
      debug_mode: true // DebugView に表示させるために追加
    });

    alert(`${buttonName} clicked! Event sent to Firebase.`);
  };

  const handleFeatureUse = (featureName) => {
    // 4. 特定機能の使用イベント
    logEvent(analytics, 'use_feature', {
      feature_id: featureName,
      status: 'success',
      debug_mode: true // DebugView に表示させるために追加
    });

    alert(`Feature ${featureName} used! Event sent to Firebase.`);
  };

  return (
    <div className="container">
      <header className="hero">
        <h1>Firebase Analytics Demo</h1>
        <p className="subtitle">Collecting data for BigQuery Export</p>
      </header>

      <main className="content">
        <section className="card">
          <h2>Track User Actions</h2>
          <div className="button-group">
            <button className="btn primary" onClick={() => handleCTAClick('Main CTA')}>
              Main Action (CTA)
            </button>
            <button className="btn secondary" onClick={() => handleCTAClick('Secondary CTA')}>
              Secondary Action
            </button>
          </div>
        </section>

        <section className="card">
          <h2>Simulate Features</h2>
          <div className="feature-grid">
            <div className="feature-item" onClick={() => handleFeatureUse('Data Visualization')}>
              <div className="icon">📊</div>
              <span>Data Viz</span>
            </div>
            <div className="feature-item" onClick={() => handleFeatureUse('Export Report')}>
              <div className="icon">📤</div>
              <span>Export</span>
            </div>
            <div className="feature-item" onClick={() => handleFeatureUse('Cloud Sync')}>
              <div className="icon">☁️</div>
              <span>Sync</span>
            </div>
          </div>
        </section>

        <section className="info">
          <p>Click the buttons to trigger GA4 events.</p>
          <p className="debug-hint">
            Tip: Use <code>GA4 DebugView</code> in the Firebase Console to see events in real-time.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>Logged Events: {clickCount}</p>
      </footer>
    </div>
  )
}

export default App
