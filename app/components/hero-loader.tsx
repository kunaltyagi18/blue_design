import { NexnidLogo } from "./ui";

export default function HeroLoader() {
  return (
    <div className="loader" hidden aria-hidden="true">
      <svg className="loader-ribbon loader-ribbon-top" viewBox="0 0 240 180">
        <defs>
          <linearGradient id="loader-ribbon-shade" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--royal-blue)" stopOpacity=".38" />
            <stop offset=".9" stopColor="var(--royal-blue)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="loader-ribbon-edge" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="var(--royal-blue)" stopOpacity="0" />
            <stop offset=".58" stopColor="var(--loader-blue)" stopOpacity=".84" />
            <stop offset="1" stopColor="var(--royal-blue)" stopOpacity=".3" />
          </linearGradient>
        </defs>
        <g id="loader-ribbon-shape">
          <path d="M0 0h240C171 66 118 81 0 120Z" fill="url(#loader-ribbon-shade)" />
          <path d="M0 0h158C81 53 68 113 0 177Z" fill="url(#loader-ribbon-shade)" />
          <path d="M0 177C68 113 81 53 158 0M0 120C118 81 171 66 240 0" fill="none" stroke="url(#loader-ribbon-edge)" />
        </g>
      </svg>
      <svg className="loader-ribbon loader-ribbon-bottom" viewBox="0 0 240 180" preserveAspectRatio="none">
        <use href="#loader-ribbon-shape" />
      </svg>
      <div className="loader-content">
        <NexnidLogo />
        <div className="loader-emblem">
          <svg className="loader-ring" viewBox="0 0 200 200" fill="none">
            <defs>
              <linearGradient id="loader-ring-light" x1="96" y1="6" x2="180" y2="175" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--loader-blue)" />
                <stop offset=".39" stopColor="var(--loader-sky)" />
                <stop offset=".93" stopColor="var(--loader-blue)" />
              </linearGradient>
            </defs>
            <circle className="loader-ring-track" cx="100" cy="100" r="94" strokeWidth="11" />
            <g className="loader-ring-sweep">
              <circle cx="100" cy="100" r="94" pathLength="100" transform="rotate(-90 100 100)" stroke="url(#loader-ring-light)" strokeWidth="11" strokeDasharray="39 61" strokeLinecap="round" />
              <circle className="loader-ring-dot" cx="160" cy="172" r="7" />
            </g>
          </svg>
          <svg className="loader-furniture" viewBox="-2 0 104 106" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 3v15m-15 15h30c-2-9-8-14-15-14s-13 5-15 14Zm13 4a4 4 0 0 0 5-3" />
            <path d="M12 68v-6c0-5 4-8 8-8h23c4 0 7 3 7 7 0-4 3-7 7-7h23c4 0 8 3 8 8v6M50 61v20m-33 0h66m-66 6V76a8 8 0 0 0-16 0v12a7 7 0 0 0 7 7h84a7 7 0 0 0 7-7V76a8 8 0 0 0-16 0v11M15 95l-3 7m73-7 3 7" />
          </svg>
        </div>
        <p className="loader-label">Loading<span>.</span><span>.</span><span>.</span></p>
        <span className="loader-percent" hidden>0%</span>
        <div className="loader-track"><div className="loader-fill" /></div>
      </div>
    </div>
  );
}
