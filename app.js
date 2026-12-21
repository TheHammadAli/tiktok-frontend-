
"use client";

import { useState } from "react";
import {
  Search, Smartphone, QrCode, UserRound as PersonIcon, ChevronLeft, X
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

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="25" height="25">
      <circle cx="12" cy="12" r="12" fill="#1877F2"/>
      <path fill="white" d="M13.5 20v-7h2.4l.4-3h-2.8V8.1c0-.9.3-1.5 1.6-1.5h1.4V3.9c-.7-.1-1.5-.2-2.3-.2-2.3 0-3.9 1.4-3.9 4v2.3H8v3h2.3v7z"/>
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" width="24" height="24">
      <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.7 6.1-15z"/>
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z"/>
      <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7.1v-5.3H5.8a20 20 0 0 0 0 17.7z"/>
      <path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.8 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12z"/>
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="white">
      <path d="M17.1 12.8c0-2.3 1.9-3.4 2-3.5a4.4 4.4 0 0 0-3.5-1.9c-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.4 1.2 9.8.8 1.2 1.8 2.5 3.1 2.5 1.2 0 1.7-.8 3.2-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.3-1.2 3.1-2.4a11 11 0 0 0 1.4-2.8 4.2 4.2 0 0 1-2.6-4.2zM14.7 5.9a4.3 4.3 0 0 0 1-3.1 4.4 4.4 0 0 0-2.9 1.5 4.1 4.1 0 0 0-1 3 3.7 3.7 0 0 0 2.9-1.4z"/>
    </svg>
  );
}


export default function Page() {
  const [picker, setPicker] = useState(false);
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
          <button onClick={() => { setPicker(false); setActive(false); }}>Exit demo</button>
        </div>
      ) : (
        <>
          <div className="dark-overlay"/>
          <div className="modal-container">
            {!picker ? (
            <section className="login-modal at-bottom demo-options" role="dialog" aria-modal="true" aria-labelledby="options-title">
              <button className="close-button" aria-label="Preview feed" onClick={() => setActive(true)}><X size={20}/></button>
              <div className="modal-scroll-content">
                <h1 id="options-title">Log in · Demo</h1>
                <p className="demo-note">Unofficial preview. All options use test accounts.</p>
              <div className="login-options">

                <button onClick={() => setPicker(true)}>
                  <QrCode/>
                  <span>Use QR code</span>
                </button>

                <button onClick={() => setPicker(true)}>
                  <PersonIcon fill="currentColor"/>
                  <span>Use phone or email</span>
                </button>

                <button onClick={() => setPicker(true)}>
                  <FacebookIcon/>
                  <span>Continue with Facebook</span>
                </button>

                <button onClick={() => setPicker(true)}>
                  <GoogleIcon/>
                  <span>Continue with Google</span>
                </button>

                <button onClick={() => setPicker(true)}>
                  <AppleIcon/>
                  <span>Continue with Apple</span>
                </button>

              </div>
                <p className="terms">No external accounts are connected. No login details are saved.</p>
                <div className="signup">Don't have an account?
                  <button onClick={() => setPicker(true)}>Try demo</button>
                </div>
              </div>
            </section>
            ) : (
            <section className="login-modal demo-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-title">
              <button className="close-button" aria-label="Back" onClick={() => setPicker(false)}><ChevronLeft size={22}/></button>
              <div className="modal-scroll-content">
                <h1 id="demo-title">Log in · Demo</h1>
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
            )}
          </div>
        </>
      )}
    </main>
  );
}
