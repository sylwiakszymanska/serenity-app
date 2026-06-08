import React from "react";
import codeUrl from "../assets/stitch_serenity_flexible_planner/code.html?url";
import "./WidokTygodniowy.css";

const avatarSrc =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCO8psRkt4yMFFcitRFI57IgdUuyIcgt9EbxpzgP1VQCXCPP3lSnhmdL72TVYTxWSjwpJtWwTxU_XenTXzVL6cDhIHWQrcFxd7barc1Ai9Jin9U0JJpdKCnuAH3oRNSYwFxshLgUSfm-579PGdYwWxXmbFTie9JzqM6UdTb4XOoClO5flgXT-VJ0ttuKyPY3neJ9Gd7_HayEf7Gl1zjzdW-yI0130OGERshX3i6RH8Y7rZ8bB_fHp8p1liCjuoD42twHy7tnAzkJW2U";
const mediaImg =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDHKaY3__pHapO8lSz9vq3p4j8Ez4S8_EvLAV8vGwU2xWGTKP4qUle07TW7G-MaILrkC_IOJnpeKx2iPKLEuqVTh8-T1Riby_pUOfpqE1H7XGIxrzd7JIJJIWma8JZDdxU5iq5-kQewNgml-nretcWy9kaQTUksjXhdbI19k3cNlIkMt4uYeXBYje5-qfB-yppT7Z5aV33UyNdGEC9VaRyAQ7mWYUQzyzKmU0-Yw1HsgovGrRPKnH21gCCUJASrhKtSgoK3MYS3TlbV";

const WidokTygodniowy: React.FC = () => {
  const days = [
    { short: "MON", date: "21", active: true },
    { short: "TUE", date: "22" },
    { short: "WED", date: "23" },
    { short: "THU", date: "24" },
    { short: "FRI", date: "25" },
  ];

  return (
    <div className="serenity-root">
      <header className="topbar">
        <div className="brand">
          <div className="avatar">
            <img src={avatarSrc} alt="User" />
          </div>
          <h1 className="title">Serenity</h1>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <a
            href={codeUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: "none",
              background: "#0ea5a4",
              color: "white",
              padding: "6px 10px",
              borderRadius: 8,
            }}
          >
            Export
          </a>
          <button
            aria-label="calendar"
            style={{
              background: "none",
              border: 0,
              color: "var(--primary)",
              fontSize: 20,
            }}
          >
            📅
          </button>
        </div>
      </header>

      <main className="main">
        <section className="date-header">
          <h2
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 300,
              fontSize: 32,
              margin: 0,
            }}
          >
            October 21–27
          </h2>
          <p style={{ color: "#6b7280" }}>Your Week of Balance</p>
        </section>

        <div className="day-scroll">
          {days.map((d) => (
            <div key={d.date} className={`card ${d.active ? "active" : ""}`}>
              <span style={{ fontSize: 12, opacity: d.active ? 1 : 0.8 }}>
                {d.short}
              </span>
              <strong style={{ fontSize: 20 }}>{d.date}</strong>
              {d.active && (
                <div
                  style={{
                    width: 6,
                    height: 6,
                    background: "#fff",
                    borderRadius: 99,
                    marginTop: 8,
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="schedule">
          <div className="time-row">
            <div className="time-col">08:00</div>
            <div className="block">
              <div className="glass">
                <div style={{ fontSize: 20 }}>🧘</div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="pill">P1 • NON-NEGOTIABLE</span>
                    <span style={{ opacity: 0.8, fontSize: 12 }}>45m</span>
                  </div>
                  <h3 style={{ margin: "6px 0" }}>Morning Presence & Breath</h3>
                  <p style={{ margin: 0, color: "#6b7280" }}>
                    Grounding meditation and slow movement.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="time-row">
            <div className="time-col">09:30</div>
            <div className="block">
              <div className="glass">
                <div style={{ fontSize: 20, color: "var(--primary)" }}>💼</div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="pill" style={{ background: "#d1e9d4" }}>
                      P2 • DEEP WORK
                    </span>
                    <span style={{ fontSize: 12 }}>2h</span>
                  </div>
                  <h3 style={{ margin: "6px 0" }}>
                    Strategic Planning Session
                  </h3>
                  <p style={{ margin: 0, color: "#6b7280" }}>
                    Focusing on Q4 goals without digital distractions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="time-row">
            <div className="time-col">12:00</div>
            <div className="block">
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  background: "rgba(210,230,237,0.5)",
                  padding: 12,
                  borderRadius: 12,
                }}
              >
                <div style={{ fontSize: 20, color: "#4f6168" }}>🍽️</div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="pill" style={{ background: "#d2e6ed" }}>
                      PLEASURE
                    </span>
                    <span style={{ fontSize: 12, color: "#4f6168" }}>60m</span>
                  </div>
                  <h3 style={{ margin: "6px 0", fontStyle: "italic" }}>
                    Slow Lunch & Garden Walk
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="time-row">
            <div className="time-col">14:00</div>
            <div className="block">
              <div
                className="glass"
                style={{ borderLeft: "4px solid #d9c4a5" }}
              >
                <div style={{ fontSize: 20, color: "#695a41" }}>✉️</div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="pill" style={{ background: "#f6dfc0" }}>
                      P3 • MAINTENANCE
                    </span>
                    <span style={{ fontSize: 12, color: "#6b7280" }}>1h</span>
                  </div>
                  <h3 style={{ margin: "6px 0" }}>Inbox Equilibrium</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="time-row">
            <div className="time-col">16:30</div>
            <div className="block">
              <div className="media-block" style={{ height: 180 }}>
                <img src={mediaImg} alt="Yoga session" />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(76,97,81,0.8), transparent)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: 16,
                    color: "white",
                  }}
                >
                  <span
                    className="pill"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "white",
                    }}
                  >
                    PLEASURE • P1
                  </span>
                  <h3 style={{ margin: "6px 0" }}>Restorative Flow</h3>
                  <p style={{ margin: 0, opacity: 0.9 }}>
                    Honoring the body after a day of focus.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="time-row">
            <div className="time-col">18:00</div>
            <div className="block">
              <div
                className="glass"
                style={{ border: "2px dashed rgba(0,0,0,0.06)" }}
              >
                <div style={{ fontSize: 20, opacity: 0.8 }}>🖌️</div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="pill" style={{ background: "#fff" }}>
                      P4 • ASPIRATIONAL
                    </span>
                  </div>
                  <h3 style={{ margin: "6px 0", color: "#6b7280" }}>
                    Sketching or Free Writing
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <nav className="bottom-nav">
        <a href="#">
          🏠<div style={{ fontSize: 12 }}>Home</div>
        </a>
        <a
          href="#"
          style={{
            background: "#d1e9d4",
            padding: "6px 14px",
            borderRadius: 999,
          }}
        >
          📅<div style={{ fontSize: 12 }}>Weekly</div>
        </a>
        <a href="#">
          📋<div style={{ fontSize: 12 }}>Activity</div>
        </a>
        <a href="#">
          ⚙️<div style={{ fontSize: 12 }}>Settings</div>
        </a>
      </nav>

      <button className="fab" aria-label="add">
        ＋
      </button>
    </div>
  );
};

export default WidokTygodniowy;
