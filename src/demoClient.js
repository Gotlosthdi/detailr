// demoClient.js
// A stand-in for the Supabase client, used on /admin?demo and by the demo
// studios in src/demos.
//
// /admin?demo:
// The studio's real public setup (services, add-ons, panels, stages,
// settings) is read once from the database; bookings and payments are a
// handful of sample jobs. Every change stays in this browser tab, and a
// reload starts the demo fresh. Nothing is ever written to the database.
//
// Demo studios (/<slug>): services, settings and sample jobs all come from
// src/demos, and the database is never contacted. Changes are kept in this
// browser for the day and shared between its tabs, so a booking made on the
// customer page turns up in the studio's admin.

import { servicePrice } from "./shopLogic";

const CONFIG_TABLES = ["packages", "addons", "vehicles", "panels", "stages", "shop_settings"];
const clone = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

export const isDemoAdmin = () =>
  typeof window !== "undefined" &&
  /^\/admin\/?$/.test(window.location.pathname) &&
  new URLSearchParams(window.location.search).has("demo");

// Dates relative to today, so the demo never looks stale.
const localISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const day = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return localISO(d);
};
const at = (offset, hh = 9, mm = 10) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  d.setHours(hh, mm, 0, 0);
  return d.toISOString();
};

function sampleJobs(stages, packages) {
  const st = (name, fallback) => (stages.find((s) => s.name === name) || stages[fallback] || stages[0])?.name;
  const finalIdx = stages.findIndex((s) => s.is_final);
  const pkg = (id) => (packages.find((p) => p.id === id) || packages[0])?.id || null;
  const fullBody = ["hood", "front_bumper", "front_fenders", "side_mirrors", "a_pillars", "roof", "front_doors", "rear_doors", "rear_quarters", "rear_bumper", "boot"];
  const bookings = [
    {
      id: 1041, created_at: at(-5), customer_name: "Alex Morgan", customer_phone: "+1 555 000 1041",
      vehicle_make: "Lexus", vehicle_model: "LX600", vehicle_year: "2026", vehicle_reg: "DEMO 1", vehicle_size: "Large SUV",
      package_id: pkg("ppf_nshield_gloss"), panels: [...fullBody, "door_edges", "door_cups", "rocker_panels", "headlights"], addons: ["headlight_ppf"],
      booking_date: day(-2), status: st("Paint correction", 4), total_price: 7820, bay: 1,
      check_in: { at: at(-2), fuel: "Half", damage: ["front_bumper", "rear_bumper"], odometer: 18420, belongings: "Child seat in the back", damage_note: "Stone chips on the front bumper, light scuff on the rear bumper corner." },
    },
    {
      id: 1042, created_at: at(-3), customer_name: "Sam Lee", customer_phone: "+1 555 000 1042",
      vehicle_make: "Nissan", vehicle_model: "Patrol", vehicle_year: "2025", vehicle_reg: "DEMO 2", vehicle_size: "Large SUV",
      package_id: pkg("ppf_dual_tone"), panels: [], addons: [],
      booking_date: day(-1), status: st("Inspection under lights", 2), total_price: 1260, bay: 2,
      check_in: { at: at(-1), fuel: "Three quarters", damage: [], odometer: 6230 },
    },
    {
      id: 1043, created_at: at(-1), customer_name: "Jordan Diaz", customer_phone: "+1 555 000 1043",
      vehicle_make: "Porsche", vehicle_model: "911 Carrera", vehicle_year: "2025", vehicle_reg: "DEMO 3", vehicle_size: "Sedan",
      package_id: pkg("ppf_partial"), panels: ["hood", "front_bumper", "front_fenders", "side_mirrors"], addons: [],
      booking_date: day(0), status: st("Car received", 1), total_price: 1800, bay: null, check_in: null,
    },
    {
      id: 1044, created_at: at(-8), customer_name: "Taylor Reed", customer_phone: "+1 555 000 1044",
      vehicle_make: "Lexus", vehicle_model: "RX", vehicle_year: "2024", vehicle_reg: "DEMO 4", vehicle_size: "SUV",
      package_id: pkg("ppf_nshield_matte"), extra_packages: ["tint_ceramic", "cer_exterior"].filter((id) => packages.some((p) => p.id === id)),
      panels: fullBody, addons: ["interior_ceramic", "windshield_film"],
      booking_date: day(-7), status: stages[finalIdx >= 0 ? finalIdx : stages.length - 1]?.name, total_price: 9490, bay: null,
      completed_at: at(-1, 17, 40),
      check_in: { at: at(-7), fuel: "Quarter", damage: ["hood"], odometer: 32110, damage_note: "Swirl marks on the bonnet before correction." },
    },
    {
      id: 1045, created_at: at(-2), customer_name: "Chris Walker", customer_phone: "+1 555 000 1045",
      vehicle_make: "Toyota", vehicle_model: "Land Cruiser", vehicle_year: "2026", vehicle_reg: "DEMO 5", vehicle_size: "Large SUV",
      package_id: pkg("bundle_protection"), panels: [], addons: [],
      booking_date: day(6), status: stages[0]?.name, total_price: 11900, bay: null, check_in: null,
    },
  ];
  const payments = [
    { id: 1, booking_id: 1041, amount: 2000, kind: "deposit", method: "card", paid_at: at(-5, 11, 20) },
    { id: 2, booking_id: 1042, amount: 500, kind: "deposit", method: "transfer", paid_at: at(-3, 11, 0) },
    { id: 3, booking_id: 1044, amount: 2000, kind: "deposit", method: "cash", paid_at: at(-8, 10, 30) },
    { id: 4, booking_id: 1044, amount: 7490, kind: "payment", method: "card", paid_at: at(0, 12, 0) },
    { id: 5, booking_id: 1045, amount: 3000, kind: "deposit", method: "link", paid_at: at(-2, 18, 45) },
  ];
  return { bookings, payments };
}

const storeKey = (slug) => `detailr:demo:${slug}`;
export function resetDemoStudio(slug) {
  try { localStorage.removeItem(storeKey(slug)); } catch { /* nothing was kept */ }
  window.location.reload();
}

const cleanPlate = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const last4 = (s) => String(s || "").replace(/\D/g, "").slice(-4);

// A photo small enough to keep in the browser.
async function shrinkPhoto(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.72);
}

export function createDemoClient(real, studio = null) {
  const db = {};
  const listeners = new Set();

  // Demo studios keep their state in the browser until the day changes.
  function readSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey(studio.slug)));
      return saved?.day === day(0) ? saved.db : null;
    } catch { return null; }
  }
  function save() {
    if (!studio) return true;
    try { localStorage.setItem(storeKey(studio.slug), JSON.stringify({ day: day(0), db })); return true; }
    catch { return false; }
  }
  if (studio) {
    window.addEventListener("storage", (e) => {
      if (e.key !== storeKey(studio.slug)) return;
      if (!e.newValue) { window.location.reload(); return; }
      const next = readSaved();
      if (!next) return;
      const changed = Object.keys(next).filter((t) => JSON.stringify(next[t]) !== JSON.stringify(db[t]));
      changed.forEach((t) => { db[t] = next[t]; });
      changed.forEach(notify);
    });
  }

  const ready = (async () => {
    if (studio) {
      const saved = readSaved();
      const { config, sampleData } = await studio.load();
      Object.assign(db, saved || clone({ ...config, ...sampleData({ day, at }) }));
      if (!saved) fillBookings();
      syncPaid();
      return;
    }
    const results = await Promise.all(CONFIG_TABLES.map((t) => real.from(t).select("*")));
    CONFIG_TABLES.forEach((t, i) => { db[t] = results[i].data || []; });
    const { bookings, payments } = sampleJobs(
      [...db.stages].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
      db.packages,
    );
    db.bookings = bookings;
    db.payments = payments;
    fillBookings();
    syncPaid();
  })();

  function fillBookings() {
    db.bookings.forEach((b) => Object.assign(b, { credits: b.credits || {}, amount_paid: 0, completed_at: b.completed_at || null, technician: null }));
  }

  function syncPaid() {
    (db.bookings || []).forEach((b) => {
      b.amount_paid = (db.payments || [])
        .filter((p) => p.booking_id === b.id)
        .reduce((sum, p) => sum + (p.kind === "refund" ? -p.amount : p.amount), 0);
    });
  }

  const notify = (table) => listeners.forEach((l) => { if (!l.table || l.table === table) l.cb({ table }); });
  const rowsOf = (t) => (db[t] ||= []);
  const nextId = (rows) => rows.reduce((m, r) => (typeof r.id === "number" && r.id > m ? r.id : m), 0) + 1;

  function applyWrite(q) {
    const rows = rowsOf(q.table);
    const match = (r) => q.filters.every((f) => f(r));
    let touched = [];
    if (q.op === "insert" || q.op === "upsert") {
      const list = Array.isArray(q.payload) ? q.payload : [q.payload];
      list.forEach((p) => {
        const existing = q.op === "upsert" && p.id != null ? rows.find((r) => r.id === p.id) : null;
        if (existing) { Object.assign(existing, clone(p)); touched.push(existing); return; }
        const row = { created_at: new Date().toISOString(), ...clone(p) };
        if (row.id == null) row.id = nextId(rows);
        if (q.table === "payments" && !row.paid_at) row.paid_at = new Date().toISOString();
        rows.push(row);
        touched.push(row);
      });
    } else if (q.op === "update") {
      rows.filter(match).forEach((r) => {
        const before = r.status;
        Object.assign(r, clone(q.payload));
        if (q.table === "bookings" && r.status !== before &&
            (db.stages || []).some((s) => s.name === r.status && s.is_final)) {
          r.completed_at = r.completed_at || new Date().toISOString();
        }
        touched.push(r);
      });
    } else if (q.op === "delete") {
      touched = rows.filter(match);
      db[q.table] = rows.filter((r) => !match(r));
      if (q.table === "bookings") {
        const gone = new Set(touched.map((r) => r.id));
        db.payments = (db.payments || []).filter((p) => !gone.has(p.booking_id));
      }
    }
    if (q.table === "payments" || q.table === "bookings") syncPaid();
    save();
    notify(q.table);
    return touched;
  }

  async function run(q) {
    await ready;
    if (q.op !== "select") {
      const touched = applyWrite(q);
      return { data: q.wantRows ? clone(touched) : null, error: null };
    }
    let rows = rowsOf(q.table).filter((r) => q.filters.every((f) => f(r)));
    if (q.orders.length) {
      rows = [...rows].sort((a, b) => {
        for (const [col, asc] of q.orders) {
          const x = a[col], y = b[col];
          if (x === y) continue;
          if (x == null) return 1;
          if (y == null) return -1;
          return (x < y ? -1 : 1) * (asc ? 1 : -1);
        }
        return 0;
      });
    }
    if (q.lim != null) rows = rows.slice(0, q.lim);
    if (q.one) {
      if (q.one === "one" && rows.length !== 1) return { data: null, error: { message: "Row not found" } };
      return { data: clone(rows[0] ?? null), error: null };
    }
    return { data: clone(rows), error: null };
  }

  class Query {
    constructor(table) { Object.assign(this, { table, op: "select", filters: [], orders: [], wantRows: false }); }
    select() { if (this.op !== "select") this.wantRows = true; return this; }
    insert(p) { this.op = "insert"; this.payload = p; return this; }
    upsert(p) { this.op = "upsert"; this.payload = p; return this; }
    update(p) { this.op = "update"; this.payload = p; return this; }
    delete() { this.op = "delete"; return this; }
    eq(c, v) { this.filters.push((r) => r[c] == v); return this; }
    neq(c, v) { this.filters.push((r) => r[c] != v); return this; }
    in(c, vs) { this.filters.push((r) => vs.includes(r[c])); return this; }
    gte(c, v) { this.filters.push((r) => r[c] >= v); return this; }
    lte(c, v) { this.filters.push((r) => r[c] <= v); return this; }
    is(c, v) { this.filters.push((r) => (r[c] ?? null) === v); return this; }
    order(c, { ascending = true } = {}) { this.orders.push([c, ascending]); return this; }
    limit(n) { this.lim = n; return this; }
    maybeSingle() { this.one = "maybe"; return this; }
    single() { this.one = "one"; return this; }
    then(resolve, reject) { return run(this).then(resolve, reject); }
  }

  // The database functions the customer pages call, for demo studios.
  const RPC = {
    is_staff: () => true,
    full_dates: () => {
      const count = {};
      db.bookings.forEach((b) => { count[b.booking_date] = (count[b.booking_date] || 0) + 1; });
      return Object.keys(count).filter((d) => d >= day(0) && count[d] >= (db.shop_settings[0]?.bay_limit || 6));
    },
    create_booking: (a) => {
      const ids = [a.p_package_id, ...(a.p_extra_packages || [])];
      const services = ids.map((id) => db.packages.find((p) => p.id === id)).reduce((sum, p) => sum + (servicePrice(p, a.p_vehicle_size, db.shop_settings[0]?.size_multipliers, (a.p_panels || []).length, db.panels.length) || 0), 0);
      const extras = (a.p_addons || []).reduce((sum, id) => sum + (Number(db.addons.find((x) => x.id === id)?.price) || 0), 0);
      const row = {
        id: nextId(db.bookings), created_at: new Date().toISOString(),
        customer_name: a.p_customer_name, customer_phone: a.p_customer_phone,
        vehicle_make: a.p_vehicle_make, vehicle_model: a.p_vehicle_model, vehicle_year: a.p_vehicle_year, vehicle_reg: a.p_vehicle_reg, vehicle_size: a.p_vehicle_size,
        package_id: ids[0], extra_packages: ids.slice(1), panels: a.p_panels || [], addons: a.p_addons || [],
        booking_date: a.p_booking_date, status: [...db.stages].sort((x, y) => x.sort_order - y.sort_order)[0]?.name,
        total_price: services + extras, bay: null, check_in: null, credits: {}, amount_paid: 0, completed_at: null, technician: null,
      };
      db.bookings.push(row);
      save();
      notify("bookings");
      return row;
    },
    track_booking: ({ p_plate, p_phone_last4 }) => {
      const b = [...db.bookings].reverse().find((x) => cleanPlate(x.vehicle_reg) === cleanPlate(p_plate) && last4(x.customer_phone) === p_phone_last4);
      if (!b) return null;
      return { ...b, first_name: b.customer_name.split(" ")[0], photos: rowsOf("booking_photos").filter((p) => p.booking_id === b.id) };
    },
  };

  const storage = studio
    ? {
      upload: async (path, file) => {
        if (!file.type.startsWith("image/")) return { data: null, error: { message: "The demo keeps photos only. Try a photo." } };
        try { rowsOf("files").push({ id: path, url: await shrinkPhoto(file) }); }
        catch { return { data: null, error: { message: "This browser can't open that photo. Try a JPG." } }; }
        if (save()) return { data: { path }, error: null };
        db.files.pop();
        return { data: null, error: { message: "The demo is out of room for photos. Reset it to start again." } };
      },
      remove: async (paths) => { db.files = rowsOf("files").filter((f) => !paths.includes(f.id)); save(); return { data: [], error: null }; },
      getPublicUrl: (path) => ({ data: { publicUrl: rowsOf("files").find((f) => f.id === path)?.url || "" } }),
    }
    : null;

  return {
    from: (table) => new Query(table),
    rpc: async (fn, args) => {
      if (studio) { await ready; return { data: clone(RPC[fn]?.(args) ?? null), error: null }; }
      return fn === "is_staff" ? { data: true, error: null } : real.rpc(fn, args);
    },
    channel() {
      const ch = { subs: [] };
      ch.on = (_evt, filter, cb) => { const l = { table: filter?.table, cb }; ch.subs.push(l); listeners.add(l); return ch; };
      ch.subscribe = () => ch;
      return ch;
    },
    removeChannel(ch) { ch?.subs?.forEach((l) => listeners.delete(l)); return Promise.resolve("ok"); },
    storage: {
      from: (bucket) => storage || ({
        upload: async () => ({ data: null, error: { message: "Photos aren't uploaded in the demo." } }),
        remove: async () => ({ data: [], error: null }),
        getPublicUrl: (path) => real.storage.from(bucket).getPublicUrl(path),
      }),
    },
    auth: real.auth,
  };
}
