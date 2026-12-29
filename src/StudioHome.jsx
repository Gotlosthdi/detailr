// StudioHome.jsx
// Photo-led home page, for a studio whose settings carry a `home` block
// (see src/demos). Same jobs as the standard welcome screen: show prices,
// start a booking, find a car.

import { useMemo, useRef, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { formatMoney } from "./currency";
import { packageName, packagePrice, sizeClasses, warrantyText } from "./shopLogic";
import SocialLinks from "./SocialLinks";

gsap.registerPlugin(useGSAP);

export default function StudioHome({ settings, packages, stages, chat, onBook, onTrack }) {
  const { home } = settings;
  const root = useRef(null);
  const sizes = useMemo(() => sizeClasses(settings), [settings]);
  const [size, setSize] = useState(sizes[1] || sizes[0]);
  const listed = home.prices.map((id) => packages.find((p) => p.id === id)).filter(Boolean);
  const rest = packages.length - listed.length;
  const sample = home.sample && { plate: home.sample.plate, phone: home.sample.last4, last4: home.sample.last4 };

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".home-photo img", { scale: 1.06, opacity: 0, duration: 1.4, ease: "power3.out" });
    gsap.from(".home-in > *", { y: 18, opacity: 0, duration: 0.8, stagger: 0.07, delay: 0.15, ease: "power3.out", clearProps: "transform,opacity" });
  }, { scope: root });

  return (
    <main ref={root} className="relative z-10">
      <section className="home-hero">
        <div className="home-photo">
          <img src={home.hero} srcSet={`${home.hero_small} 1100w, ${home.hero} 1800w`} sizes="(min-width: 1024px) 70vw, 100vw" alt={home.hero_alt} fetchPriority="high" />
        </div>
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="home-in max-w-[36rem]">
            <h1 className="display text-white text-[clamp(2.7rem,6.4vw,5.2rem)]">{settings.shop_name}</h1>
            <p className="mt-5 text-[clamp(1.1rem,2.2vw,1.3rem)] leading-snug text-[color:var(--ink)]">{settings.tagline}</p>
            <p className="mt-3 text-[17px] leading-relaxed text-[color:var(--ink-2)] max-w-[30rem]">{home.lead}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button onClick={() => onBook()} className="btn btn-primary !min-h-[56px] !px-7 text-[16px]">
                Book your car <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button onClick={() => onTrack()} className="btn btn-ghost !min-h-[56px] !px-7 text-[16px]">Track my car</button>
            </div>
            {home.trust && <p className="mt-5 text-[14px] text-[color:var(--ink-2)]">{home.trust}</p>}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24" aria-labelledby="prices-h">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 id="prices-h" className="display text-white text-[clamp(2rem,4.6vw,3.4rem)] max-w-xl">Your price, before you call</h2>
          <div className="glass-tabs" role="group" aria-label="Car size">
            {sizes.map((s) => (
              <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>
        </div>
        <ul className="slab mt-8">
          {listed.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => onBook([p.id])} aria-label={`Book ${packageName(p)}`}>
                <span className="min-w-0">
                  <span className="block text-[17px] sm:text-[19px] font-semibold text-white leading-snug">{packageName(p)}</span>
                  <span className="block mt-0.5 text-[14px] text-[color:var(--ink-2)]">
                    {[warrantyText(p), p.duration].filter(Boolean).join(", ") || p.description}
                  </span>
                </span>
                <span className="flex items-center gap-3 sm:gap-5 shrink-0">
                  <span className="text-[17px] sm:text-[22px] font-semibold text-white tnum">{formatMoney(packagePrice(p, size, settings.size_multipliers), settings.currency)}</span>
                  <ArrowRight size={18} className="slab-arrow" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
        {rest > 0 && (
          <button type="button" onClick={() => onBook()} className="btn btn-ghost mt-6">See all {packages.length} services</button>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24 grid lg:grid-cols-[minmax(0,1fr),minmax(0,1.1fr)] gap-x-16 gap-y-10 items-start" aria-labelledby="track-h">
        <div className="lg:sticky lg:top-12">
          <h2 id="track-h" className="display text-white text-[clamp(2rem,4.6vw,3.4rem)]">Watch your car from your phone</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[color:var(--ink-2)] max-w-[30rem]">
            The studio moves your car along and adds photos. You type your number plate and see where it is, without calling.
          </p>
          <button type="button" onClick={() => onTrack(sample)} className="btn btn-ghost !min-h-[52px] mt-7">See a sample car</button>
        </div>
        <ol className="slab slab-steps">
          {stages.map((s) => (
            <li key={s.id}>
              <span className="block text-[17px] font-semibold text-white">{s.name}</span>
              {s.description && <span className="block mt-1 text-[15px] leading-relaxed text-[color:var(--ink-2)]">{s.description}</span>}
            </li>
          ))}
        </ol>
      </section>

      {home.photos?.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24 grid md:grid-cols-[minmax(0,1fr),minmax(0,1.5fr)] gap-5" aria-label="From the studio">
          {home.photos.map((ph) => (
            <button key={ph.src} type="button" onClick={() => onBook([ph.service])} className="home-shot">
              <img src={ph.src} alt={ph.alt} loading="lazy" />
              <span className="home-shot-text">
                <span className="block text-[20px] font-semibold text-white">{ph.title}</span>
                <span className="block mt-1 text-[15px] text-[color:var(--ink)]">{ph.text}</span>
              </span>
            </button>
          ))}
        </section>
      )}

      <footer className="border-t border-[color:var(--line)] bg-black/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row gap-8 justify-between text-[15px] text-[color:var(--ink-2)]">
          <div className="grid gap-2">
            <span>{settings.address_label}</span>
            <span>{settings.hours}</span>
            <a href={`tel:${settings.contact_phone.replace(/[^\d+]/g, "")}`} className="hover:text-white w-fit py-1">{settings.contact_phone}</a>
            <SocialLinks links={settings.social_links} shopName={settings.shop_name} />
          </div>
          <div className="flex flex-col gap-5 sm:items-end">
            {chat && (
              <a href={chat} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-fit">
                <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
              </a>
            )}
            {home.credit && (
              <a href={home.credit.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 min-h-[44px] hover:text-white">
                <img src={home.credit.logo} alt="" className="h-8 w-auto" /> Made by {home.credit.name}
              </a>
            )}
          </div>
        </div>
      </footer>
    </main>
  );
}
