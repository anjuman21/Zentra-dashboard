import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import PageAnalytics from "./components/PageAnalytics";
import "./styles.css";

// Big screens: the layout is designed on a 1440 px wide frame. Above that, text
// and controls grow with the screen, but more slowly than the screen itself:
// half as fast, capped at 1.5×. So a 1920 screen reads at about 1.17×, a 2560
// screen at about 1.39×, and the extra width goes to the layout (up to the
// app's 2240 px max) instead of making everything huge. On short screens the
// zoom is also capped so at least 720 px of height stays visible.
// Up to 1440 the UI keeps its designed sizes.
const DESIGN_W = 1440;
const GROWTH = 0.5;
const MAX_ZOOM = 1.5;
const MIN_VISIBLE_H = 720;

function fitToScreen() {
  const root = document.documentElement;
  const { innerWidth: w, innerHeight: h } = window;
  const byWidth = 1 + Math.max(0, w / DESIGN_W - 1) * GROWTH;
  const zoom = Math.max(1, Math.min(byWidth, MAX_ZOOM, h / MIN_VISIBLE_H));
  root.style.zoom = zoom === 1 ? "" : zoom.toFixed(4);
  root.style.setProperty("--app-h", `${h / zoom}px`);
}

fitToScreen();
window.addEventListener("resize", fitToScreen);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <PageAnalytics />
  </React.StrictMode>
);
