
"use client";

import { useState } from "react";
import {
  Search, Smartphone
} from "lucide-react";
import "./tiktok.css";

const videos = [
  { src: "/videos/background-clip.mp4", poster: "/images/feed-main.png", likes: "446.7K", tag: "#foryoupage #videos" },
  { src: "/videos/video2.mp4", poster: "/images/feed-right-top.png", likes: "250.6K", tag: "#latestmovies #movies" },
  { src: "/videos/video3.mp4", poster: "/images/feed-right-bottom.png", likes: "52.2K", tag: "#skincare #routine" },
  { src: "/videos/video4.mp4", poster: "/images/feed-right-top.png", likes: "120.4K", tag: "#trending" },
  { src: "/videos/video5.mp4", poster: "/images/feed-right-bottom.png", likes: "98.5K", tag: "#viral" },
  { src: "/videos/video6.mp4", poster: "/images/feed-right-top.png", likes: "87.3K", tag: "#fyp" },
];

function TikTokLogo() {
  return (
    <div className="tiktok-logo">
      <img src="/images/tiktok-logo.png" alt="TikTok" />
    </div>
  );
}

const menu = [
  ["For You", <path d="M1.8 16 18 3l16.2 13h-4l-1.4 15.5H7.2L5.8 16zM18 31v-8.5"/>],
  ["Explore", <path fill="currentColor" fillRule="evenodd" stroke="none" d="M18 1.5a16.5 16.5 0 1 0 0 33 16.5 16.5 0 1 0 0-33M11.3 27.5l2.5-12.8 10.9-6.2-2.5 12.8zM16 21l.9-4.5 3.1-1.6-.9 4.5z"/>],
  ["Following", <><circle cx="14.3" cy="8" r="6"/><path d="M3 30c0-8 6-12.5 14-10M33 25H20l5-5m-5 5 5 5"/></>],
  ["Short dramas", <><rect x="3" y="6" width="30" height="24" rx="2.5"/><path strokeWidth="2.4" d="M10 6v24M26 6v24M3 14h7m-7 8h7m16-8h7m-7 8h7"/><path stroke="none" fill="currentColor" d="M14 12l10 6-10 6z"/></>],
  ["LIVE", <><rect x="3" y="9" width="30" height="23" rx="3"/><path d="M12 2l6 7 6-7M12 25v-4m6 4V15m6 10v-6"/></>],
  ["Upload", <><rect x="5" y="5" width="26" height="26" rx="4"/><path d="M12.5 18h11M18 12.5v11"/></>],
  ["Profile", <><circle cx="18" cy="10" r="6"/><path d="M7 32c0-14 22-14 22 0"/></>],
  ["More", <g fill="currentColor" stroke="none">{[9,18,27].map(x => <circle key={x} cx={x} cy="15" r="2.3"/>)}</g>],
];

function CoinIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 21 21" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="10.5" fill="#ffc541"/>
      <circle cx="10.5" cy="10.5" r="8" fill="#e69a13"/>
      <path fill="none" stroke="white" strokeWidth="1.8" d="M15.5 8.5a4 4 0 0 1-4-4V12a2.6 2.6 0 1 1-2.6-2.6"/>
    </svg>
  );
}

export default function Page() {
  const [active, setActive] = useState(false);
  const [phone, setPhone] = useState(false);
  const account = phone ? "+1 416 555 0132" : "demo@example.com";

  return (
    <main className="page">

      <aside className="sidebar" inert="">
        <div className="sidebar-header">
          <TikTokLogo />
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <rect x="3" y="4" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="3"/>
            <rect x="6" y="6" width="6" height="18" rx="2" fill="currentColor"/>
          </svg>
        </div>

        <div className="search-box">
          <Search size={30}/>
          <span>Search</span>
        </div>

        <div className="sidebar-scroll">
          <nav className="navigation">
            {menu.map(([label, icon]) => (
              <div key={label} className={label === "Explore" ? "nav-item selected" : "nav-item"}>
                <svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor"
                  strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
                <span>{label}</span>
              </div>
            ))}
          </nav>
          <span>Demo preview</span>
        </div>

        <div className="sidebar-bottom">
          <button><CoinIcon/> Get Coins</button>
          <button><Smartphone size={21}/> Get App</button>
        </div>
      </aside>

      <section className="explore">

        <div className="categories">
          {["All", "Trending", "Shows", "Comedy", "Anime & Comics",
            "Games", "Daily Life", "Sports", "Education", "Food", "Society"].map((c, i) => (
            <span className={i === 0 ? "category-active" : ""} key={c}>
              {c}
            </span>
          ))}
          <span className="category-arrow">›</span>
        </div>

        <div className="feed">
          {videos.map((v) => (
            <article className="feed-card" key={v.src}>
              <video
                src={v.src}
                poster={v.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />
              <div className="feed-likes">♡ {v.likes}</div>
              <p>{v.tag}</p>
            </article>
          ))}
        </div>
      </section>

      {active ? (
        <div className="demo-session">
          <span role="status">Demo active · {account}</span>
          <button onClick={() => setActive(false)}>Exit demo</button>
        </div>
      ) : (
        <>
          <div className="dark-overlay"/>
          <div className="modal-container">
            <section className="login-modal demo-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-title">
              <div className="modal-scroll-content">
                <h1 id="demo-title">Login demo</h1>
                <p>Independent preview. No TikTok account needed.</p>
                <div className="demo-picker" role="group" aria-label="Demo account type">
                  <button aria-pressed={phone} onClick={() => setPhone(true)}>Phone</button>
                  <button aria-pressed={!phone} onClick={() => setPhone(false)}>Username or email</button>
                </div>
                <strong aria-live="polite">{account}</strong>
                <button className="demo-enter" onClick={() => setActive(true)}>Continue with demo account</button>
                <p>This test account only works in this tab. No login details are sent or saved.</p>
              </div>
            </section>
          </div>
        </>
      )}
    </main>
  );
}
