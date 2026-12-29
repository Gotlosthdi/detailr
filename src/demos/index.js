// demos/index.js
// Studios with a full demo of their own: /<slug> for customers and
// /<slug>/admin for the studio. Their services, prices and sample jobs live
// in src/demos/<slug>.js, so nothing is read from or written to the database.

const DEMOS = {
  rad: { look: "stone", load: () => import("./rad.js") },
};

const match = typeof window === "undefined" ? null : /^\/([a-z0-9-]+)(\/admin)?\/?$/.exec(window.location.pathname);

export const DEMO_STUDIO = match && Object.hasOwn(DEMOS, match[1]) ? match[1] : null;
export const DEMO_STUDIO_ADMIN = !!DEMO_STUDIO && !!match[2];
// The home page comes along, so it is ready the moment the data is.
export const loadDemoStudio = () => Promise.all([DEMOS[DEMO_STUDIO].load(), import("../StudioHome.jsx")]).then(([studio]) => studio);

if (DEMO_STUDIO) {
  // Set before the first paint, so the page doesn't change looks as it loads.
  document.documentElement.dataset.look = DEMOS[DEMO_STUDIO].look;
  document.documentElement.style.setProperty("--bg", "#000000");
  document.documentElement.style.setProperty("--bg-rgb", "0 0 0");
  // A demo carries another business's name: keep it out of search results.
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex, nofollow";
  document.head.appendChild(robots);
}
