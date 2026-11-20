import * as React from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import type { Copy, SiteContext } from "../lib/types";

const navLinks = [
  { href: "/#trikal-method", label: "The Tri-Science" },
  { href: "/#consultations", label: "Consultations" },
  { href: "/#lineage", label: "Lineage" },
  { href: "/#chamber", label: "Chamber & Map" },
  { href: "/#faq", label: "FAQ" },
];

function Shell() {
  const [s, f] = React.useState<SiteContext | null>(null),
    [d, o] = React.useState(""),
    [g, m] = React.useState(!0),
    [E, O] = React.useState(!1),
    [mp, setMp] = React.useState(!0),
    audioRef = React.useRef<HTMLAudioElement | null>(null),
    R = useLocation();
  React.useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.42;
    const tryPlay = () => {
      el.play()
        .then(() => setMp(!0))
        .catch(() => {
          setMp(!1);
          const resume = () => {
            el.play()
              .then(() => setMp(!0))
              .catch(() => {});
            window.removeEventListener("click", resume);
            window.removeEventListener("touchstart", resume);
          };
          window.addEventListener("click", resume, { once: !0 });
          window.addEventListener("touchstart", resume, { once: !0 });
        });
    };
    tryPlay();
  }, []);
  function toggleMusic() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setMp(!0))
        .catch(() => {});
    } else {
      el.pause();
      setMp(!1);
    }
  }
  React.useEffect(() => {
    let h = !0;
    const t0 = Date.now(),
      minMs =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 300
          : 4400;
    async function loadOnce() {
      const j = await fetch("/api/site.json");
      let q = null;
      try {
        q = await j.json();
      } catch (pe) {
        throw new Error("cold-start");
      }
      if (!j.ok)
        throw new Error((q && q.error) || "The chamber could not be opened.");
      return q;
    }
    return (
      (async () => {
        try {
          let q;
          try {
            q = await loadOnce();
          } catch (e1) {
            await new Promise((r) => setTimeout(r, 2200));
            q = await loadOnce();
          }
          h && f(q);
        } catch (j) {
          h &&
            o(
              j instanceof Error && j.message !== "cold-start"
                ? j.message
                : "The chamber is warming up. Please try again in a moment.",
            );
        } finally {
          const wait = Math.max(0, minMs - (Date.now() - t0));
          setTimeout(() => {
            h && m(!1);
          }, wait);
        }
      })(),
      () => {
        h = !1;
      }
    );
  }, []);
  React.useEffect(() => {
    O(!1);
    R.hash || window.scrollTo(0, 0);
  }, [R.pathname, R.hash]);
  const z: Partial<Copy> = s?.copy || {},
    A = z.whatsapp
      ? `https://wa.me/${z.whatsapp}?text=${encodeURIComponent(z.whatsapp_text || "Namaste. I would like to reserve a sitting.")}`
      : "#";
  return (
    <div className="min-h-screen text-[#2C241F]">
      <header className="sticky top-0 z-40 border-b border-[#E6D7BE]/70 bg-[#f3e6d0]/75 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 md:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#6B2030] font-deva text-[22px] leading-none text-[#E7C98A]">
              ॐ
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[17px] leading-none tracking-[0.08em] text-[#6B2030] md:text-[19px]">
                SAATVIK JYOTISH
              </span>
              <span className="mt-1 block text-[9px] tracking-[0.18em] text-[#C4A35A] md:text-[10px]">
                NADI · NUMEROLOGY · PALMISTRY
              </span>
            </span>
          </Link>
          <nav className="ml-4 hidden items-center gap-5 text-[12.5px] tracking-[0.04em] text-[#4A3F38] lg:flex">
            {navLinks.map((h) => (
              <a
                key={h.href}
                href={h.href}
                className="whitespace-nowrap hover:text-[#6B2030]"
              >
                {h.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto hidden items-center gap-2 lg:flex">
            <Link to="/book" className="btn-maroon !px-3.5 !py-2.5 text-[11px]">
              <Phone size={13} />
              {" Book Consult"}
            </Link>
          </div>
          <button
            className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-[#E3D2B2] bg-white lg:hidden"
            aria-label={E ? "Close menu" : "Open menu"}
            onClick={() => O((h) => !h)}
          >
            {E ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {E && (
          <div className="border-t border-[#E6D7BE] bg-[#F6F1E7] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm">
              {navLinks.map((h) => (
                <a
                  key={h.href}
                  href={h.href}
                  className="py-1"
                  onClick={() => O(!1)}
                >
                  {h.label}
                </a>
              ))}
              <Link to="/book" className="btn-maroon" onClick={() => O(!1)}>
                Book Consult
              </Link>
            </div>
          </div>
        )}
      </header>
      {g && (
        <div className="vedic-loader">
          <div className="vedic-loader-inner">
            <div className="vedic-loader-rings">
              <span className="vedic-loader-ring orbit" />
              <span className="vedic-loader-ring vl-r2 orbit-rev" />
              <span className="vedic-loader-ring vl-r3 orbit" />
            </div>
            <p className="vedic-loader-om">ॐ</p>
            <div className="vedic-loader-signature">
              <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
                <text
                  x="380"
                  y="128"
                  textAnchor="middle"
                  className="vedic-loader-sig-stroke"
                  style={{
                    fontFamily: "'Great Vibes',cursive",
                    fontSize: "96px",
                  }}
                >
                  Saatvik Jyotish
                </text>
                <text
                  x="380"
                  y="128"
                  textAnchor="middle"
                  className="vedic-loader-sig-fill"
                  style={{
                    fontFamily: "'Great Vibes',cursive",
                    fontSize: "96px",
                  }}
                >
                  Saatvik Jyotish
                </text>
                <path
                  className="vedic-loader-sig-underline"
                  d="M 130 168 Q 380 192 630 166"
                />
              </svg>
            </div>
            <div className="vedic-loader-line" />
            <p className="vedic-loader-caption">
              Nadi · Numerology · Palmistry
            </p>
          </div>
        </div>
      )}
      {!g && d && (
        <div className="mx-auto max-w-lg px-4 py-24 text-center">
          <p className="font-display text-3xl text-[#6B2030]">
            The ledger did not open.
          </p>
          <p className="mt-3 text-sm text-[#5E5148]">{d}</p>
          <button
            className="btn-maroon mt-6"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
        </div>
      )}
      {/* The vedic loader is an opaque fixed overlay, so routes mount behind it
          as soon as the ledger arrives — the hero reel buffers during the intro
          instead of only starting after it lifts. */}
      {s && <Outlet context={s} />}
      <footer className="border-t border-[#E3D2B2]/80 bg-[#ead9bc]/55">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
          <div>
            <p className="font-deva text-2xl text-[#6B2030]">ॐ</p>
            <p className="mt-2 font-display text-2xl tracking-wide text-[#6B2030]">
              SAATVIK JYOTISH
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5E5148]">
              {z.footer_blurb}
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] text-[#8D7040]">
              CONSULTATIONS
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#3A2E28]">
              <li>
                <Link
                  to="/book?package=quick-clarity"
                  className="hover:text-[#6B2030]"
                >
                  Divya Prashna (15 Mins)
                </Link>
              </li>
              <li>
                <Link
                  to="/book?package=trikal-darshan"
                  className="hover:text-[#6B2030]"
                >
                  Trikal Darshan (Flagship 30 Mins)
                </Link>
              </li>
              <li>
                <Link to="/book?mode=chamber" className="hover:text-[#6B2030]">
                  Karnal Offline Office
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] text-[#8D7040]">
              CHAMBER
            </p>
            <div className="mt-4 space-y-1">
              {(z.address || "").split("|").map((ln, li) => (
                <p
                  key={li}
                  className="text-sm font-semibold leading-relaxed text-[#3A2E28]"
                >
                  {ln}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm text-[#5E5148]">{z.phone_display}</p>
            <p className="text-sm text-[#5E5148]">{z.email}</p>
            <NavLink
              to="/sitting"
              className="mt-4 inline-block text-sm text-[#6B2030] underline underline-offset-4"
            >
              Open an existing sitting
            </NavLink>
          </div>
        </div>
        <div className="border-t border-[#E3D2B2] px-4 py-4 text-center text-[11px] tracking-[0.14em] text-[#8A7768]">
          {"© "}
          {z.year || "2026"}
          {" SAATVIK JYOTISH · HARYANA CHAMBER · NADI · NUMEROLOGY · PALMISTRY"}
        </div>
      </footer>
      <audio ref={audioRef} src="/audio/peaceful-classical.mp3" loop />
      <React.Fragment>
        <a
          href={A}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Desk"
          className="sj-fab sj-fab-whatsapp"
        >
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
            <path
              fill="#fff"
              d="M16.004 2.667c-7.364 0-13.337 5.972-13.337 13.336 0 2.353.615 4.646 1.783 6.666L2.667 29.333l6.84-1.794a13.28 13.28 0 0 0 6.497 1.654h.006c7.363 0 13.336-5.972 13.336-13.337 0-3.563-1.388-6.912-3.907-9.431a13.25 13.25 0 0 0-9.435-3.758m0 2c3.032 0 5.881 1.18 8.02 3.321a11.26 11.26 0 0 1 3.316 8.015c0 6.26-5.093 11.353-11.343 11.353a11.3 11.3 0 0 1-5.618-1.498l-.403-.233-4.06 1.065 1.084-3.958-.263-.407a11.26 11.26 0 0 1-1.73-6.013c0-6.26 5.093-11.353 11.343-11.353zm-6.07 4.75c-.207 0-.543.078-.827.39-.284.312-1.084 1.059-1.084 2.583s1.11 3 1.264 3.21c.155.209 2.158 3.457 5.345 4.708 2.642 1.038 3.18.831 3.754.78.574-.052 1.85-.753 2.111-1.483.26-.73.26-1.354.182-1.484-.078-.13-.284-.208-.593-.364-.31-.156-1.85-.912-2.136-1.016-.287-.104-.496-.156-.704.156-.207.312-.806 1.016-.987 1.224-.182.208-.364.234-.674.078-.31-.156-1.307-.482-2.49-1.537-.92-.82-1.54-1.834-1.72-2.145-.182-.312-.02-.48.136-.636.14-.139.311-.364.467-.546.156-.182.207-.312.31-.52.104-.208.052-.39-.026-.546-.078-.156-.68-1.69-.95-2.31-.254-.588-.51-.513-.704-.522a12 12 0 0 0-.654-.013"
            />
          </svg>
        </a>
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={mp ? "Pause music" : "Play music"}
          className="sj-fab sj-fab-music"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18V5l12-2v13"
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="18" r="3" fill="#fff" />
            <circle cx="18" cy="16" r="3" fill="#fff" />
            {!mp && (
              <line
                x1="3"
                y1="3"
                x2="21"
                y2="21"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </React.Fragment>
    </div>
  );
}

export default Shell;
