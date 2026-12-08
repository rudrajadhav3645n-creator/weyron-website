
import { useEffect } from "react";

function App() {
  useEffect(() => {
    document.title = "Weyron Studios";
  }, []);

  return (
    <main className="maintenance-page">
      <div className="ambient-glow" />

      <div className="content">
        <img
          src="/logo.png"
          alt="Weyron Studios"
          className="brand-logo"
        />

        <p className="maintenance-text">
          Website Under Maintenance
        </p>
      </div>
    </main>
  );
}

export default App;
