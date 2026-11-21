import * as React from "react";
import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { formatPrice } from "../lib/format";
import { useSiteContext } from "../lib/context";
import type { ConsultingPackage, Hub, Review } from "../lib/types";

/**
 * Prefilled WhatsApp message for a reading card, built from the selected
 * service so every booking button carries its own consultation request.
 */
function bookingMessage(pkg: ConsultingPackage, currency: string): string {
  const lines = [
    "Namaste 🙏 I would like to book a consultation with Saatvik Jyotish.",
    "",
    `Consultation: ${pkg.name}`,
    `Duration: ${pkg.duration_label}`,
    `Price: ${formatPrice(
      currency === "USD" ? pkg.price_usd : pkg.price_inr,
      currency,
    )} per private session`,
  ];
  if (pkg.kicker) lines.push(`For: ${pkg.kicker}`);
  lines.push("", "Please share the available slots for this service.");
  return lines.join("\n");
}

function Home() {
  const s = useSiteContext(),
    [f, d] = React.useState("INR"),
    [o, g] = React.useState(s.episodes[0]?.id || 0),
    [m, E] = React.useState<number | null>(s.faqs[0]?.id ?? null),
    [O, R] = React.useState(s.hubs[0]?.id || 0),
    [ov, setOv] = React.useState(!1),
    z = s.episodes.find((j) => j.id === o) || s.episodes[0],
    A = s.hubs.find((j) => j.id === O) || s.hubs[0],
    h = s.copy;
  return (
    <main>
      <section className="reel-section px-0 py-0 md:px-6 md:py-8">
        <h1 className="sr-only">Who is Manthan</h1>
        <div className="hero-reel">
          <video
            className="hero-reel-video"
            src="/videos/who-hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <div className="hero-reel-actions">
            <Link to="/book?package=trikal-darshan" className="btn-trikal">
              Book Your Trikal Darshan
            </Link>
            <a href="#google-reviews-widget" className="btn-google">
              <GoogleGIcon />
              See Google Reviews
            </a>
          </div>
        </div>
      </section>
      <section className="px-4 py-8 md:px-6">
        <div
          className="mx-auto max-w-[1080px] rounded-[28px] px-3 py-8 sm:px-8"
          style={{
            backgroundImage: "url(/images/badge-section-bg.jpg)",
            backgroundRepeat: "repeat",
            backgroundSize: "675px auto",
            backgroundPosition: "top center",
          }}
        >
          <div className="mx-auto grid max-w-[860px] grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-4 sm:gap-x-6">
            <StatBadge
              src="/images/badge-countries.png"
              title="Clients from 20+ countries"
            />
            <StatBadge
              src="/images/badge-lives.png"
              title="30k+ Lives transformed"
            />
            <StatBadge
              src="/images/badge-consults.png"
              title="6k+ Consultations"
            />
            <StatBadge
              src="/images/badge-fear.png"
              title="ZERO FEAR TACTICS"
              detail="No remedies or Stones Sold"
            />
          </div>
        </div>
      </section>
      <TrikalMethodSection />
      <ManthanSection />
      <div
        style={{
          backgroundColor: "#EFE0C8",
          backgroundImage:
            "url(/images/reading-section-bg.jpg),url(/images/reading-section-tile.jpg)",
          backgroundRepeat: "no-repeat,repeat-y",
          backgroundSize: "736px auto,736px auto",
          backgroundPosition: "top center,center 1308px",
        }}
      >
        <section id="consultations" className="px-4 py-8 md:px-6 md:py-14">
          <div className="mx-auto max-w-[1180px] text-center">
            <h2 className="text-4xl text-[#6B2030] md:text-5xl">
              Choose Your Reading
            </h2>
            <div className="mx-auto mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#c4a35a] bg-[#f3e0c4] px-2 py-1.5 text-sm">
              <span className="px-2 text-[#7A6A5E]">Currency / Location:</span>
              <button
                onClick={() => d("INR")}
                className={`rounded-full px-3 py-1.5 ${f === "INR" ? "bg-[#6B2030] text-white" : "text-[#6B2030]"}`}
              >
                ₹ India (INR)
              </button>
              <button
                onClick={() => d("USD")}
                className={`rounded-full px-3 py-1.5 ${f === "USD" ? "bg-[#6B2030] text-white" : "text-[#6B2030]"}`}
              >
                $ Global / NRI (CA, US, UK, AU)
              </button>
            </div>
            <div className="mx-auto mt-3 grid w-full max-w-[520px] items-stretch gap-4 md:max-w-none md:grid-cols-3">
              {s.packages.map((j) => (
                  <div key={j.id}>
                    <article className="consult-scroll">
                      <div className="consult-scroll-copy">
                        {j.kicker && <p className="ink-box">{j.kicker}</p>}
                        {j.flagship && (
                          <p className="ink-box">Flagship Method</p>
                        )}
                        <h3 className="ink-box ink-title">{j.name}</h3>
                        <p>{j.tagline}</p>
                        <p className="ink-box">{j.duration_label}</p>
                        <p className="ink-box ink-price">
                          {formatPrice(
                            f === "USD" ? j.price_usd : j.price_inr,
                            f,
                          )}
                          {" / private session"}
                        </p>
                        <p className="ink-box">
                          {j.note ??
                            "100% Refund Guarantee on Past Verification"}
                        </p>
                        <p className="ink-box ink-label">Who this is for</p>
                        <p>{j.audience}</p>
                        <p className="ink-box ink-label">
                          Included in consultation
                        </p>
                        <ul>
                          {(j.includes || []).map((q) => (
                            <li key={q}>{q}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                    <div className="consult-book">
                      <a
                        href={`https://wa.me/917206382574?text=${encodeURIComponent(
                          bookingMessage(j, f),
                        )}`}
                      >
                        {j.slug === "quick-clarity"
                          ? "Book Divya Prashna"
                          : `Reserve ${j.name}`}
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
        <section id="lineage" className="px-4 py-10 md:px-6 md:py-16">
          <div className="mx-auto grid max-w-[1180px] gap-6 rounded-[28px] border border-[#E3D2B2] bg-[#FFFCF7] p-4 md:grid-cols-[0.92fr_1.08fr] md:p-7">
            <div className="rounded-[22px] bg-[#2A1218] p-5 text-white shadow-inner md:p-6">
              <p className="text-[11px] tracking-[0.22em] text-[#C4A35A]">
                ARCHIVAL RECORD
              </p>
              <h3 className="mt-2 font-display text-3xl">Umang Taneja</h3>
              <p className="text-sm text-[#E7C98A]/80">
                {"India’s Nadi Astrology Master & Astrological Myth-Buster"}
              </p>
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#C4A35A]/30 bg-[#1B0C10] p-2">
                <img
                  src="/images/umang-taneja.webp"
                  alt="Umang Taneja"
                  className="mx-auto h-72 w-full object-contain"
                />
              </div>
              <p className="mx-auto mt-4 w-fit rounded-full bg-[#F6F1E7] px-3 py-1 text-[10px] tracking-[0.14em] text-[#6B2030]">
                MENTOR: UMANG TANEJA · GURUKUL MASTER
              </p>
            </div>
            <div className="py-2 md:py-4 md:pr-3">
              <blockquote className="border-l-2 border-[#C4A35A] pl-4 font-quote text-[26px] italic leading-snug text-[#6B2030] md:text-[30px]">
                “{h.lineage_quote}”
              </blockquote>
              <p className="mt-5 text-sm leading-7 text-[#4A3F38]">
                {"Manthan studied under "}
                <strong>Umang Taneja</strong>, widely recognized across India
                for his relentless crusade against fraudulent astrologers and
                fear-mongering practitioners. Every method taught in this
                lineage had to survive rigorous mathematical scrutiny — no fear
                tactics, and no reliance on gemstones to fabricate outcomes.
              </p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {s.lineage_facts.map((j) => (
                  <div
                    key={j.id}
                    className="flex items-center gap-2 rounded-full border border-[#E3D2B2] bg-white px-3 py-2 text-sm"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#6B2030]" />{" "}
                    {j.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="chamber" className="px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-[1100px] text-center">
            <div className="kicker">{"Physical & Global Chamber"}</div>
            <h2 className="mt-4 text-4xl text-[#6B2030] md:text-6xl">
              Based in Haryana.
            </h2>
            <p className="font-quote text-3xl italic text-[#B0893E] md:text-4xl">
              Reachable From Anywhere.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#6B5E54]">
              {h.chamber_intro}
            </p>
            <div className="mt-8 grid gap-4 rounded-[28px] border border-[#E3D2B2] bg-[#FFFCF7] p-3 text-left md:grid-cols-[1.05fr_0.95fr] md:p-4">
              <ChamberMap
                hubs={s.hubs}
                active={A}
                onPick={R}
                showVideo={ov}
                onShowVideo={() => setOv(!0)}
              />
              <div className="space-y-3 p-2">
                <article className="rounded-2xl border border-[#E3D2B2] bg-white p-5">
                  <p className="text-[11px] tracking-[0.16em] text-[#8D7040]">
                    ⌖ OFFLINE PRIVATE OFFICE
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-[#2C241F]">
                    {A?.name || "Saatvik Jyotish Headquarters"}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A3F38]">{A?.address}</p>
                  <p className="mt-1 text-sm text-[#6B2030]">{A?.note}</p>
                  <p className="mt-3 rounded-xl border border-[#E3D2B2] px-3 py-2 text-sm">
                    <Clock size={14} className="mr-1 inline" /> {A?.days}
                  </p>
                  <a
                    href="https://maps.app.goo.gl/bfaiSFMPcoKQapvC7"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[#E3D2B2] px-3 py-2 text-sm font-medium text-[#1a73e8] hover:bg-[#f3e0c4]/40"
                  >
                    <GoogleGIcon />
                    View on Google Maps
                  </a>
                </article>
                <article className="rounded-2xl border border-[#E3D2B2] bg-white p-5">
                  <p className="text-[11px] tracking-[0.16em] text-[#8D7040]">
                    ▣ WORLDWIDE CONSULTATIONS
                  </p>
                  <h3 className="mt-1 font-display text-2xl">
                    Encrypted Private Video Session
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#4A3F38]">
                    Direct one-on-one encrypted stream via Google Meet or Zoom.
                    Complete digital audio recording provided immediately
                    following consultation.
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {s.regions.map((j) => (
                      <span
                        key={j.id}
                        className="rounded-lg border border-[#E3D2B2] px-2 py-2 text-center text-xs"
                      >
                        {j.label}
                      </span>
                    ))}
                  </div>
                </article>
                <a
                  href="https://api.whatsapp.com/send/?phone=917206382574&text=Namaste.+I+would+like+to+reserve+a+Trikal+Darshan+sitting+with+Manthan+Aneja.&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-maroon w-full text-center"
                >
                  Reserve Offline or Online Session →
                </a>
                <img
                  src="/images/book-final.png"
                  alt="The Karnal private office"
                  className="sj-office-photo"
                />
              </div>
            </div>
          </div>
        </section>
        <ReelsSection />
        <SocialFeedSection />
        <section id="faq" className="px-4 pb-24 md:px-6">
          <div className="mx-auto max-w-[860px]">
            <p className="text-center font-deva text-2xl text-[#6B2030]">ॐ</p>
            <h2 className="mt-1 text-center font-display text-4xl text-[#6B2030]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[#E3D2B2] rounded-[22px] border border-[#E3D2B2] bg-white">
              {s.faqs.map((j) => {
                const q = m === j.id;
                return (
                  <div key={j.id}>
                    <button
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold tracking-[0.04em] text-[#2C241F]"
                      onClick={() => E(q ? null : j.id)}
                      aria-expanded={q}
                    >
                      {j.question}
                      <span className="text-[#C4A35A]">{q ? "–" : "+"}</span>
                    </button>
                    {q && (
                      <p className="px-5 pb-5 text-sm leading-7 text-[#5E5148]">
                        {j.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <section className="px-4 py-10 md:px-6">
          <div className="mx-auto max-w-[1180px] text-center">
            <div className="mx-auto grid max-w-[340px] gap-2">
              {s.assurances.map((j) => (
                <div key={j.id} className="assurance-pill">
                  <span className="font-display text-[18px] leading-none text-[#FFF6E8]">
                    {j.percent}
                  </span>
                  <span className="text-center text-[13px] font-medium leading-tight text-[#FFF6E8]">
                    {j.line1}
                    <br />
                    {j.line2}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function TrikalMethodSection() {
  return (
    <section
      id="trikal-method"
      className="reel-section px-0 py-0 md:px-6 md:py-12"
    >
      <h2 className="sr-only">The TRIKAL DARSHAN METHOD</h2>
      <div className="method-stage">
        <video
          className="method-video"
          src="/videos/trikal-method.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

function ManthanSection() {
  const s = [
    ["Specialisation", "Nadi Astrology · Numerology · Palmistry", "tone-a"],
    ["Signature Method", "Trikal Darshan — Past, Present & Future", "tone-b"],
    ["Based In", "Haryana, India", "tone-c"],
    ["Client Base", "Worldwide 🇮🇳 🇨🇦 🇺🇸 🇬🇧 🇦🇺", "tone-d"],
    ["Reviews", "Hundreds of 5-Star Ratings", "tone-e"],
    ["Approach", "No Remedies · No Gemstones · No Fear", "tone-f"],
  ];
  return (
    <section
      id="who-is-manthan"
      className="reel-section px-0 py-0 md:px-6 md:py-12"
    >
      <h2 className="sr-only">Who is Manthan?</h2>
      <div className="who-manthan">
        <div className="who-manthan-copy">
          <p className="who-bio">
            Manthan Anejaa (also known as Manthan K Anejaa) is one of the best
            Nadi Astrologers in Haryana, India. He combines and analyses Nadi
            Astrology, Numerology and Palmistry to accurately predict a person's
            past, present and future through his signature Trikal Darshan
            method. With hundreds of 5-star reviews and a worldwide client base
            across Canada, USA, UK and Australia, Manthan practises Saatvik
            Jyotish with no remedies, no gemstones and no fear tactics — only
            honest, analytical clarity.
          </p>
          <dl className="who-attrs">
            {s.map(([f, d, o]) => (
              <div key={f} className={o}>
                <dt>{f}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function GoogleGIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function StarRating({ value: s }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${s} out of 5`}>
      {[1, 2, 3, 4, 5].map((f) => (
        <svg
          key={f}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill={f <= s ? "#FBBC04" : "#E8EAED"}
            d="M12 17.3 6.2 21l1.6-6.7L3 9.2l6.9-.6L12 2l2.1 6.6 6.9.6-4.8 5.1L17.8 21z"
          />
        </svg>
      ))}
    </span>
  );
}

function GoogleReviewsSection() {
  const [s, f] = React.useState<Review[]>([]),
    [d, o] = React.useState("4.9"),
    [g, m] = React.useState("170"),
    [E, O] = React.useState(!0),
    [R, z] = React.useState("");
  return (
    React.useEffect(() => {
      let A = !0;
      return (
        (async () => {
          try {
            const h = await fetch("/api/reviews.json");
            let j = null;
            try {
              j = await h.json();
            } catch (pe) {
              throw new Error(
                "Reviews are warming up. Please try again in a moment.",
              );
            }
            if (!h.ok)
              throw new Error((j && j.error) || "Reviews could not be opened.");
            if (!A) return;
            f(j.reviews || []);
            o(j.rating || "4.9");
            m(j.count || "170");
          } catch (h) {
            A &&
              z(
                h instanceof Error ? h.message : "Reviews could not be opened.",
              );
          } finally {
            A && O(!1);
          }
        })(),
        () => {
          A = !1;
        }
      );
    }, []),
    (
      <section id="google-reviews" className="px-4 py-12 md:px-6">
        <div className="mx-auto max-w-[860px] rounded-2xl border border-[#dadce0] bg-white p-5 shadow-[0_1px_2px_rgba(60,64,67,0.15)] md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <GoogleGIcon />
              <div>
                <p className="font-[Roboto,Arial,sans-serif] text-[20px] leading-none text-[#3c4043]">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                  <span className="ml-2 font-medium text-[#3c4043]">
                    Reviews
                  </span>
                </p>
                <p className="mt-2 flex items-center gap-2 font-[Roboto,Arial,sans-serif] text-sm text-[#3c4043]">
                  <span className="text-base font-medium">{d}</span>
                  <StarRating value={5} />
                  <span className="text-[#5f6368]">{g}+ reviews</span>
                </p>
              </div>
            </div>
            <a
              href="https://www.google.com/search?q=Saatvik+Jyotish+Manthan+Aneja+reviews"
              target="_blank"
              rel="noreferrer"
              className="btn-google"
            >
              <GoogleGIcon />
              View on Google
            </a>
          </div>
          {E && (
            <p className="mt-6 font-[Roboto,Arial,sans-serif] text-sm text-[#5f6368]">
              Loading reviews…
            </p>
          )}
          {R && <p className="mt-6 text-sm text-[#9B3044]">{R}</p>}
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {s.map((A) => (
              <article
                key={A.id}
                className="rounded-xl border border-[#e8eaed] p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e8f0fe] font-[Roboto,Arial,sans-serif] text-sm font-medium text-[#1a73e8]">
                    {A.initials}
                  </span>
                  <div>
                    <p className="font-[Roboto,Arial,sans-serif] text-sm font-medium text-[#202124]">
                      {A.author}
                    </p>
                    <p className="font-[Roboto,Arial,sans-serif] text-xs text-[#5f6368]">
                      {A.relative_time}
                    </p>
                  </div>
                </div>
                <div className="mt-2">
                  <StarRating value={A.rating} />
                </div>
                <p className="mt-2 font-[Roboto,Arial,sans-serif] text-sm leading-6 text-[#3c4043]">
                  {A.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  );
}

function StatBadge({
  src: s,
  title: f,
  detail: d,
}: {
  src: string;
  title: string;
  detail?: string;
}) {
  return (
    <figure className="text-center">
      <img src={s} alt={""} className="mx-auto w-full max-w-[150px]" />
      <figcaption className="mt-2 text-[13px] font-semibold leading-tight text-[#6B2030] sm:text-[15px]">
        {f}
        {d && (
          <span className="mt-1 block text-[12px] font-medium text-[#6B2030]">
            {d}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function ChamberMap({
  hubs: s,
  active: f,
  onPick: d,
  showVideo: sv,
  onShowVideo: ov,
}: {
  hubs: Hub[];
  active: Hub;
  onPick: (id: number) => void;
  showVideo: boolean;
  onShowVideo: () => void;
}) {
  const isHQ = f?.kind === "headquarters",
    vref = React.useRef<HTMLVideoElement | null>(null);
  function startPlay() {
    ov();
    const v = vref.current;
    if (!v) return;
    const attempt = () => {
      const p = v.play();
      p &&
        p.catch &&
        p.catch(() => {
          v.muted = !0;
          v.play().catch(() => {});
        });
    };
    attempt();
    // If the first frame is not decodable yet (cold edge, still-buffering
    // file), start playback again the moment the video can paint.
    if (v.readyState < 2) v.addEventListener("canplay", attempt, { once: true });
  }
  return (
    <div
      className="relative min-h-[420px] overflow-hidden rounded-[22px] p-4 text-white"
      style={{
        background:
          "linear-gradient(135deg,#6B2030 0%,#3A1118 55%,#1B0C10 100%)",
      }}
    >
      {isHQ && (
        <div className="sj-hq-backdrop">
          <video
            ref={vref}
            src="/videos/office-tour.mp4"
            poster="/images/office-tour-poster.jpg"
            className="sj-hq-backdrop-video"
            controls={sv}
            playsInline
            preload="auto"
          />
          {!sv && (
            <button
              type="button"
              onClick={startPlay}
              className="sj-hq-backdrop-thumb"
            >
              <span className="sj-hq-backdrop-overlay">
                <span className="sj-hq-play-pill">▶ Click to view Office</span>
              </span>
            </button>
          )}
        </div>
      )}
      <div className="sj-hq-foreground">
        <svg
          viewBox="0 0 100 120"
          className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] opacity-80"
          aria-hidden
        >
          <path
            d="M48 8 C62 10 74 22 78 36 C84 48 80 62 72 74 C66 86 58 98 46 108 C34 100 24 86 20 72 C14 56 16 40 26 26 C32 16 38 8 48 8 Z"
            fill="none"
            stroke="#E7C98A"
            strokeDasharray="3 2"
            strokeWidth="0.8"
          />
          <circle
            cx="50"
            cy="58"
            r="18"
            fill="none"
            stroke="#E7C98A"
            strokeOpacity="0.35"
          />
          <circle
            cx="50"
            cy="58"
            r="30"
            fill="none"
            stroke="#E7C98A"
            strokeOpacity="0.2"
          />
        </svg>
        {s.map((o) => (
          <button
            key={o.id}
            onClick={() => d(o.id)}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${o.x}%`, top: `${o.y}%` }}
            aria-label={o.name}
          >
            <span
              className={`block h-3.5 w-3.5 rounded-full border-2 border-white ${f?.id === o.id ? "bg-[#E7C98A] shadow-[0_0_0_6px_rgba(231,201,138,0.25)]" : "bg-[#6B2030]"}`}
            />
          </button>
        ))}
        {f && (
          <div className="absolute left-4 top-4 max-w-[240px] rounded-xl bg-[#FFFCF7] p-3 text-[#2C241F] shadow">
            <p className="text-[10px] tracking-[0.14em] text-[#8D7040]">
              {f.kicker}
            </p>
            <p className="mt-1 text-sm font-semibold">{f.name}</p>
            <p className="mt-1 text-[11px] leading-5 text-[#5E5148]">
              {f.address}
            </p>
          </div>
        )}
        {f && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded-full bg-[#FFFCF7] px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#6B2030]">
            {f.name}
          </div>
        )}
        <p className="absolute bottom-3 left-0 right-0 text-center text-[11px] text-[#E7C98A]">
          Click pin to view hub details
        </p>
      </div>
    </div>
  );
}

function ReelsSection() {
  const reels = [
      {
        platform: "Facebook",
        url: "https://www.facebook.com/share/v/1FN4AYjPMi/?mibextid=wwXIfr",
        embedUrl: "https://www.facebook.com/reel/1760960651773181/",
        aspectRatio: 1,
        handle: "Facebook interview",
      },
      {
        platform: "Facebook",
        url: "https://www.facebook.com/share/v/1E22XKVRw9/?mibextid=wwXIfr",
        embedUrl: "https://www.facebook.com/reel/4159664980999015/",
        aspectRatio: 0.8,
        handle: "Facebook interview",
      },
      {
        platform: "Facebook",
        url: "https://www.facebook.com/share/v/18hhPbroCZ/?mibextid=wwXIfr",
        embedUrl: "https://www.facebook.com/reel/28385984711055563/",
        aspectRatio: 0.5625,
        handle: "Facebook interview",
      },
      {
        platform: "Facebook",
        url: "https://www.facebook.com/share/v/19VMFT1wBA/?mibextid=wwXIfr",
        embedUrl: "https://www.facebook.com/reel/1695397855477778/",
        aspectRatio: 0.8,
        handle: "Facebook interview",
      },
      {
        platform: "Facebook",
        url: "https://www.facebook.com/share/v/1EANX8P85m/?mibextid=wwXIfr",
        embedUrl: "https://www.facebook.com/reel/874032672404143/",
        aspectRatio: 0.8,
        handle: "Facebook interview",
      },
      {
        platform: "Instagram",
        url: "https://www.instagram.com/reel/DdrJgcYToPf/?hvrq=MWNudWFxN3dueGFjag==",
        embedUrl:
          "https://www.instagram.com/reel/DdrJgcYToPf/embed/captioned/",
        aspectRatio: 1,
        handle: "Instagram interview",
      },
    ],
    [idx, setIdx] = React.useState(0),
    r = reels[idx],
    embedSrc =
      r.platform === "Facebook"
        ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(r.embedUrl)}&show_text=false&width=340`
        : r.embedUrl;
  function prev() {
    setIdx((i) => (i - 1 + reels.length) % reels.length);
  }
  function next() {
    setIdx((i) => (i + 1) % reels.length);
  }
  return (
    <section className="px-4 py-10 md:px-6">
      <div className="mx-auto max-w-[460px] text-center">
        <div className="kicker mx-auto">On the Record</div>
        <h2 className="mt-3 font-display text-3xl text-[#6B2030] md:text-4xl">
          News Channel Interviews of Manthan
        </h2>
        <div className="sj-reel-card">
          <button
            type="button"
            aria-label="Previous interview"
            onClick={prev}
            className="sj-reel-arrow sj-reel-arrow-left"
          >
            ‹
          </button>
          <div
            className="sj-reel-frame"
            style={{ aspectRatio: `${r.aspectRatio} / 1` }}
          >
            <iframe
              key={r.url}
              src={embedSrc}
              title={`Interview reel ${idx + 1}`}
              loading="lazy"
              allowFullScreen
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            />
          </div>
          <button
            type="button"
            aria-label="Next interview"
            onClick={next}
            className="sj-reel-arrow sj-reel-arrow-right"
          >
            ›
          </button>
        </div>
        <div className="sj-reel-meta">
          <span className="sj-reel-count">
            {idx + 1}
            {" / "}
            {reels.length}
          </span>
          <span className="sj-reel-handle">{r.handle}</span>
          <a
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="sj-reel-link"
          >
            View on {r.platform} ↗
          </a>
        </div>
        <div className="sj-reel-dots">
          {reels.map((_, j) => (
            <button
              key={j}
              type="button"
              aria-label={`Go to interview ${j + 1}`}
              onClick={() => setIdx(j)}
              className={`sj-reel-dot${j === idx ? " sj-reel-dot-active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialFeedSection() {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  return (
    React.useEffect(() => {
      function scrub() {
        const root = wrapRef.current;
        if (!root) return;
        root.querySelectorAll("a").forEach((a) => {
          const href = (a.getAttribute("href") || "").toLowerCase(),
            txt = (a.textContent || "").toLowerCase();
          if (
            href.includes("sociablekit") ||
            txt.includes("sociablekit") ||
            txt.includes("powered by")
          ) {
            let el: HTMLElement | null = a;
            for (let k = 0; k < 3 && el?.parentElement; k++) {
              if (el.children.length <= 1) {
                el = el.parentElement;
              } else break;
            }
            (el || a).style.display = "none";
          }
        });
        root.querySelectorAll<HTMLElement>("div,span,p").forEach((el) => {
          const txt = (el.textContent || "").trim().toLowerCase();
          if (
            (txt === "sociablekit" ||
              txt.includes("powered by sociablekit") ||
              txt.includes("google reviews widget by sociablekit")) &&
            el.children.length === 0
          ) {
            el.style.display = "none";
          }
        });
      }
      const mo = new MutationObserver(scrub);
      if (wrapRef.current)
        mo.observe(wrapRef.current, { childList: !0, subtree: !0 });
      const iv = setInterval(scrub, 1200);
      if (wrapRef.current)
        wrapRef.current.addEventListener("click", () => {
          scrub();
          setTimeout(scrub, 300);
          setTimeout(scrub, 900);
        });
      const stopIv: number | null = null;
      if (
        !document.querySelector(
          'script[src*="sociablekit.com/google-reviews/widget.js"]',
        )
      ) {
        const s = document.createElement("script");
        s.src = "https://widgets.sociablekit.com/google-reviews/widget.js";
        s.defer = !0;
        document.body.appendChild(s);
      }
      return () => {
        mo.disconnect();
        clearInterval(iv);
        clearTimeout(stopIv ?? undefined);
      };
    }, []),
    (
      <section id="google-reviews-widget" className="px-4 py-6 md:px-6">
        <div className="mx-auto max-w-[860px]">
          <div className="sj-reviews-wrap" ref={wrapRef}>
            <div className="sk-ww-google-reviews" data-embed-id="25730452" />
            <div className="sj-reviews-mask" />
          </div>
        </div>
      </section>
    )
  );
}

export default Home;
