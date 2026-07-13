"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { MapCity } from "./DestinationMap";

const DestinationMap = dynamic(() => import("./DestinationMap"), {
  ssr: false,
  loading: () => <div className="estate-map-placeholder" />,
});

/* ── Cities & Data ───────────────────────────────────────────── */
const cities: MapCity[] = [
  { id: "lucknow", name: "Lucknow", lat: 26.8467, lng: 80.9462, hue: "#f5c842" },
  { id: "ayodhya", name: "Ayodhya", lat: 26.7922, lng: 82.1998, hue: "#6ee89a" },
  { id: "bareilly", name: "Bareilly", lat: 28.367, lng: 79.4304, hue: "#ff9f5e" },
  { id: "ghaziabad", name: "Ghaziabad", lat: 28.6692, lng: 77.4538, hue: "#7ecfff" },
];

const cityDetails: Record<string, any> = {
  lucknow: {
    address: "1012 Regus 10th floor Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow 226016 UP",
    phone: "+91 88829 88847",
    stats: [
      { label: "Acres Thoughtfully Designed", value: "5.34" },
      { label: "Luxurious Residences", value: "104" },
      { label: "Family Friendly Amenities", value: "30+" },
      { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" }
    ],
    desc: "An exclusive residential community is taking shape in Lucknow, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment.",
  },
  ayodhya: {
    address: "Gata No. 228, 229 and 230, Kudha Keshavpur, 14-Kosi Parikrama Marg, Darshan Nagar, Ayodhya",
    phone: "+91 88829 88847",
    stats: [
      { label: "Acres Thoughtfully Designed", value: "5.34" },
      { label: "Luxurious Residences", value: "104" },
      { label: "Family Friendly Amenities", value: "30+" },
      { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" }
    ],
    desc: "An exclusive residential community is taking shape in Ayodhya, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment.",
  },
  bareilly: {
    address: "Site Office: Near Bada Bypass, Pilibhit Road, Bareilly, Uttar Pradesh- 243001",
    phone: "+91 99115 55509",
    stats: [
      { label: "Acres Thoughtfully Designed", value: "5.34" },
      { label: "Luxurious Residences", value: "104" },
      { label: "Family Friendly Amenities", value: "30+" },
      { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" }
    ],
    desc: "An exclusive residential community is taking shape in Bareilly, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment. Surrounded by lush green landscapes, expansive open spaces, and modern lifestyle amenities, the development is designed to offer a perfect balance of comfort, connectivity, and serenity.",
  },
  ghaziabad: {
    address: "Gulshan One29 Plot No C3 & E1, Noida-Greater Noida Expy, Sector 129, Noida, Uttar Pradesh 201304",
    phone: "+91 88829 88847",
    stats: [
      { label: "Acres Thoughtfully Designed", value: "5.34" },
      { label: "Luxurious Residences", value: "104" },
      { label: "Family Friendly Amenities", value: "30+" },
      { label: "Sq. Ft. Lush Green Landscapes", value: "30,700" }
    ],
    desc: "An exclusive residential community is taking shape in Ghaziabad, thoughtfully crafted to bring families and multiple generations together in a harmonious living environment.",
  }
};

type SkyStyle = CSSProperties & Record<`--${string}`, string | number>;

function seed(s: number) { const x = Math.sin(s) * 10000; return x - Math.floor(x); }
function det(s: number, a: number, b: number) { return a + seed(s) * (b - a); }

/* Place clouds slightly lower, near the camera, with a more controlled spread */
const cloudLayout = [
  { top: 5, left: -10, width: 640 },
  { top: 15, left: 60, width: 580 },
  { top: 30, left: -5, width: 500 },
  { top: 40, left: 55, width: 700 },
  { top: 65, left: -15, width: 620 },
  { top: 80, left: 65, width: 550 },
];

export default function OurikaExperience() {
  const [entered, setEntered] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewState, setViewState] = useState<"overview" | "zoomed" | "details">("overview");
  const [prevViewState, setPrevViewState] = useState<"overview" | "zoomed">("overview");
  const [engaged, setEngaged] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const clouds = useMemo(() =>
    cloudLayout.map((c, i) => {
      let s = i * 13 + 1;
      const n = () => { s += 7.12; return s; };
      return {
        id: i, top: c.top + det(n(), -5, 5), left: c.left + det(n(), -5, 5),
        width: c.width + det(n(), -50, 50), dur: det(n(), 60, 100), delay: det(n(), -80, 0),
        opa: det(n(), 0.3, 0.6), blur: det(n(), 0, 0.5),
        sx: seed(n()) > 0.5 ? 1 : -1, sy: det(n(), 0.9, 1.1),
        mx: det(n(), -10, 15), my: det(n(), -15, 15),
        dx: det(n(), 10, 30), dy: det(n(), -15, 20),
      };
    }), []);

  const birds = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => {
      let s = i * 17 + 3;
      const n = () => { s += 9.45; return s; };
      const lr = seed(n()) > 0.5;
      return {
        id: i, top: det(n(), 10, 80),
        sx: lr ? det(n(), -20, -10) : det(n(), 110, 120),
        mx: det(n(), 20, 80),
        ex: lr ? det(n(), 110, 120) : det(n(), -20, -10),
        dy: det(n(), -50, 50), dur: det(n(), 20, 50), delay: det(n(), -40, 0),
        opa: det(n(), 0.4, 0.8), sc: det(n(), 0.5, 1.1),
        tilt: det(n(), -5, 5), mt: det(n(), -3, 3),
        ey: det(n(), -20, 20), flap: det(n(), 0.8, 1.5),
        sz: det(n(), 80, 250),
        mz: det(n(), 250, 500),
        ez: det(n(), -80, 120),
      };
    }), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".fog-bank", {
        x: "random(-80,100)", y: "random(-20,20)", opacity: "random(0.15,0.45)",
        duration: "random(12,24)", repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.5,
      });
      gsap.to(".scan-line", { xPercent: 120, duration: 6, recllearpeat: -1, ease: "power1.inOut" });
    }, ref);

    // Prevent default browser-level page scaling/zooming on mouse-wheel or touch gestures
    const preventZoom = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };
    const preventGesture = (e: Event) => {
      e.preventDefault();
    };

    window.addEventListener("wheel", preventZoom, { passive: false });
    window.addEventListener("gesturestart", preventGesture, { passive: false });
    window.addEventListener("gesturechange", preventGesture, { passive: false });

    return () => {
      ctx.revert();
      window.removeEventListener("wheel", preventZoom);
      window.removeEventListener("gesturestart", preventGesture);
      window.removeEventListener("gesturechange", preventGesture);
    };
  }, []);

  const handleCityClick = (city: MapCity, action: "single" | "double") => {
    setSelectedId(city.id);
    setEntered(true);
    setEngaged(true);

    if (action === "single") {
      if (viewState !== "details") {
        setPrevViewState(viewState as "overview" | "zoomed");
      }
      setViewState("details");
    } else {
      if (viewState === "zoomed" && selectedId === city.id) {
        // Toggle back to overview if already zoomed on the same city
        setViewState("overview");
        setSelectedId(null);
      } else {
        setViewState("zoomed");
      }
    }
  };

  const goHome = () => {
    setViewState("overview");
    setSelectedId(null);
  };

  const closePanel = () => {
    setViewState(prevViewState);
  };

  const navCity = (dir: 1 | -1) => {
    const idx = cities.findIndex(c => c.id === selectedId);
    if (idx === -1) return;
    let nextIdx = idx + dir;
    if (nextIdx < 0) nextIdx = cities.length - 1;
    if (nextIdx >= cities.length) nextIdx = 0;
    setSelectedId(cities[nextIdx].id);
  };

  const selCity = cities.find(c => c.id === selectedId);
  const selDetails = selCity ? cityDetails[selCity.id] : null;

  return (
    <main className="experience" ref={ref}>
      {/* 3D Map */}
      <DestinationMap
        entered={entered}
        cities={cities}
        selectedId={selectedId}
        viewState={viewState}
        onCityClick={handleCityClick}
        onInteract={() => setEngaged(true)}
      />

      {/* Atmospheric overlays */}
      <div className="topographic-overlay" />
      <div className="color-grade" />
      <div className="shade-overlay" />
      <div className="scan-line" />

      {/* Fog banks */}
      <div className="fog-layer" aria-hidden="true">
        <span className="fog-bank fog-bank-a" />
        <span className="fog-bank fog-bank-b" />
        <span className="fog-bank fog-bank-c" />
        <span className="fog-bank fog-bank-d" />
        <span className="fog-bank fog-bank-e" />
      </div>

      {/* Clouds + birds */}
      <div className="sky-layer" aria-hidden="true">
        {clouds.map((c) => (
          <span key={c.id} className="cloud" style={{
            "--top": `${c.top}%`, "--left": `${c.left}%`, "--cloud-width": `${c.width}px`,
            "--duration": `${c.dur}s`, "--delay": `${c.delay}s`, "--opacity": c.opa,
            "--blur": `${c.blur}px`, "--scale-x": c.sx, "--scale-y": c.sy,
            "--mid-x": `${c.mx}vw`, "--mid-y": `${c.my}px`,
            "--drift-x": `${c.dx}vw`, "--drift-y": `${c.dy}px`,
          } as SkyStyle}>
            <img src="/realistic-clouds.png" alt="" />
          </span>
        ))}
        {birds.map((b) => (
          <span key={b.id} className="bird" style={{
            "--top": `${b.top}%`, "--start-x": `${b.sx}vw`, "--mid-x": `${b.mx}vw`,
            "--end-x": `${b.ex}vw`, "--drift-y": `${b.dy}px`,
            "--duration": `${b.dur}s`, "--delay": `${b.delay}s`, "--opacity": b.opa,
            "--scale": b.sc, "--tilt": `${b.tilt}deg`, "--mid-tilt": `${b.mt}deg`,
            "--end-y": `${b.ey}px`, "--flap-duration": `${b.flap}s`,
            "--start-z": `${b.sz}px`, "--mid-z": `${b.mz}px`, "--end-z": `${b.ez}px`,
          } as SkyStyle} />
        ))}
      </div>

      {/* Header */}
      <header className="site-header">
        <div />
        <div className="brand-mark">
          <img src="/ourika-estates-logo.png" alt="Real Land" />
        </div>
        <button className="inquire-btn">Inquire</button>
      </header>

      {/* Top Nav (visible when a city is zoomed or details are open) */}
      <AnimatePresence>
        {entered && selectedId && viewState !== "overview" && (
          <motion.div
            className="top-city-nav"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <button onClick={() => navCity(-1)}>‹</button>
            <span>{selCity?.name}</span>
            <button onClick={() => navCity(1)}>›</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Home button (bottom center) */}
      <AnimatePresence>
        {entered && (viewState !== "overview") && (
          <motion.button
            className="home-btn"
            onClick={goHome}
            initial={{ opacity: 0, y: 20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            whileHover={{ y: -2, backgroundColor: "rgba(14, 22, 12, 0.85)", borderColor: "rgba(255, 251, 232, 0.4)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            Home Overview
          </motion.button>
        )}
      </AnimatePresence>

      {/* Right Side Panel */}
      <AnimatePresence>
        {viewState === "details" && selDetails && (
          <motion.aside
            className="side-panel"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <button className="close-panel-btn" onClick={closePanel}>✕</button>
            <div className="panel-inner">
              <h2 className="panel-title">{selCity?.name}</h2>
              <p className="panel-desc">{selDetails.desc}</p>

              <div className="panel-stats">
                {selDetails.stats.map((stat: any, i: number) => (
                  <div key={i} className="stat-item">
                    <span className="stat-val">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="panel-section">
                <h3>Location & Contact</h3>
                <p><strong>Site Office:</strong> {selDetails.address}</p>
                <p><strong>Phone:</strong> {selDetails.phone}</p>
              </div>

              <div className="panel-section">
                <h3>Amenities</h3>
                <ul className="amenities-list">
                  <li>Relaxation at Water Feature</li>
                  <li>Energy Rises at Badminton Court</li>
                  <li>Quiet Reading at Outdoor Library</li>
                  <li>Evenings Glow at Amphitheater</li>
                  <li>Soulful Moments At The Temple</li>
                </ul>
              </div>

              <button className="book-visit-btn">Schedule a Visit</button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Hero overlay */}
      <AnimatePresence>
        {!entered && (
          <motion.section
            className="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97, filter: "blur(16px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
            >
              <svg className="hero-star" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z" />
              </svg>
              <p className="hero-eyebrow">In the heart of</p>
              <h1 className="hero-title">
                <span className="hero-line">Uttar</span>
                <span className="hero-line">Pradesh</span>
              </h1>
              <p className="hero-copy">
                Journey to the ultimate land corridor.
              </p>
              <button className="explore-cta" onClick={() => setEntered(true)}>
                Explore the map
              </button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
