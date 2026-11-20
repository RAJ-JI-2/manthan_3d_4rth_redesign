import * as React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Phone } from "lucide-react";
import { formatPrice } from "../lib/format";
import { useSiteContext } from "../lib/context";

function BookPage() {
  const s = useSiteContext(),
    [f] = useSearchParams(),
    Qp = f.get("package") || "trikal-darshan",
    [pg, setPg] = React.useState(
      s.packages.some((p) => p.slug === Qp && p.slug !== "complete-life-map")
        ? Qp
        : s.packages.find((p) => p.slug !== "complete-life-map")?.slug ||
            s.packages[0]?.slug ||
            "",
    ),
    [ct, setCt] = React.useState<"india" | "foreign" | null>(null),
    [fm, setFm] = React.useState({
      full_name: "",
      phone: "",
      currency: "INR",
      mode: f.get("mode") === "chamber" ? "chamber" : "online",
    }),
    [er, setEr] = React.useState<Record<string, string>>({}),
    pkg = React.useMemo(
      () => s.packages.find((p) => p.slug === pg) || s.packages[0],
      [s.packages, pg],
    ),
    isTk = pg === "trikal-darshan",
    price = isTk
      ? ct === "foreign"
        ? 5100
        : 4100
      : fm.currency === "USD"
        ? pkg?.price_usd
        : pkg?.price_inr;
  function upd(k: string, v: string) {
    setFm((pv) => ({ ...pv, [k]: v }));
    setEr((pv) => ({ ...pv, [k]: "" }));
  }
  function selPkg(slug: string) {
    setPg(slug);
    slug === "trikal-darshan" && setCt(null);
  }
  function val() {
    const e: Record<string, string> = {};
    return (
      fm.full_name.trim().length < 2 &&
        (e.full_name = "Enter the name the sitting should be held under."),
      fm.phone.replace(/\D/g, "").length < 8 &&
        (e.phone = "Enter a reachable phone or WhatsApp number."),
      e
    );
  }
  function msg() {
    const modeLabel =
        fm.mode === "chamber"
          ? "Karnal Office (Offline)"
          : "Encrypted Video (Online)",
      pkgLabel = isTk
        ? `Trikal Darshan ${ct === "foreign" ? "(Foreign Client)" : "(India)"}`
        : pkg?.name,
      amtLabel = isTk
        ? `₹${price.toLocaleString("en-IN")}`
        : formatPrice(price, fm.currency);
    return [
      "Namaste 🙏 I would like to book a consultation with Saatvik Jyotish.",
      "",
      `Consultation: ${pkgLabel}`,
      `Mode: ${modeLabel}`,
      `Amount: ${amtLabel}`,
      `Name: ${fm.full_name}`,
      `Phone: ${fm.phone}`,
    ].join("\n");
  }
  function onSub(B: React.FormEvent<HTMLFormElement>) {
    B.preventDefault();
    const e = val();
    if ((setEr(e), Object.keys(e).length)) return;
    const t = encodeURIComponent(msg());
    window.open(`https://wa.me/917206382574?text=${t}`, "_blank");
  }
  return isTk && ct === null ? (
    <main
      className="min-h-[70vh] bg-cover bg-center px-4 py-16"
      style={{ backgroundImage: "url(/images/book-page-bg.jpg)" }}
    >
      <div className="mx-auto max-w-md rounded-[28px] border border-[#E3D2B2] bg-[#FFFCF7]/95 p-6 text-center shadow-2xl backdrop-blur-sm">
        <p className="font-deva text-3xl text-[#6B2030]">ॐ</p>
        <h1 className="mt-2 font-display text-2xl text-[#6B2030] md:text-3xl">
          Select Your Trikal Darshan
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#5E5148]">
          Pricing differs for clients living in India versus clients joining
          from abroad.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setCt("india")}
            className="rounded-2xl border border-[#C4A35A] bg-white px-5 py-4 text-left transition hover:border-[#6B2030] hover:bg-[#FFF8F4]"
          >
            <span className="block font-display text-lg text-[#6B2030]">
              🇮🇳 Trikal Darshan — You Live in India
            </span>
            <span className="mt-1 block text-sm text-[#8D7040]">
              ₹4,100 per private session
            </span>
          </button>
          <button
            type="button"
            onClick={() => setCt("foreign")}
            className="rounded-2xl border border-[#C4A35A] bg-white px-5 py-4 text-left transition hover:border-[#6B2030] hover:bg-[#FFF8F4]"
          >
            <span className="block font-display text-lg text-[#6B2030]">
              🇨🇦 🇬🇧 🇦🇺 Trikal Darshan — Foreign Client
            </span>
            <span className="mt-1 block text-sm text-[#8D7040]">
              ₹5,100 per private session
            </span>
          </button>
        </div>
        <Link
          to="/"
          className="mt-5 inline-block text-xs tracking-[0.1em] text-[#8D7040] underline underline-offset-4"
        >
          ← Return home
        </Link>
      </div>
    </main>
  ) : (
    <main
      className="min-h-screen bg-cover bg-center px-4 py-12 md:px-6"
      style={{ backgroundImage: "url(/images/book-page-bg.jpg)" }}
    >
      <div className="mx-auto grid max-w-[920px] gap-6 md:grid-cols-[1fr_300px]">
        <div className="rounded-[28px] border border-[#E3D2B2] bg-[#FFFCF7]/95 p-5 shadow-2xl backdrop-blur-sm md:p-7">
          <p className="text-[11px] tracking-[0.22em] text-[#8D7040]">
            RESERVE A PRIVATE SITTING
          </p>
          <h1 className="mt-2 font-display text-3xl text-[#6B2030] md:text-4xl">
            Book Your Consultation
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#5E5148]">
            A short reservation — we confirm every detail over WhatsApp.
          </p>
          {isTk && (
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E3D2B2] bg-[#FFF8F4] px-4 py-2 text-sm">
              <span className="text-[#6B2030]">
                {ct === "foreign" ? "🇨🇦 🇬🇧 🇦🇺 Foreign Client" : "🇮🇳 India"}
                {" · ₹"}
                {price.toLocaleString("en-IN")}
              </span>
              <button
                type="button"
                onClick={() => setCt(null)}
                className="text-xs tracking-[0.08em] text-[#8D7040] underline underline-offset-4"
              >
                Change
              </button>
            </div>
          )}
          <form onSubmit={onSub} className="mt-5 space-y-4" noValidate>
            <Field label="Full name" error={er.full_name}>
              <input
                className={`field ${er.full_name ? "field-error" : ""}`}
                value={fm.full_name}
                onChange={(B) => upd("full_name", B.target.value)}
                autoComplete="name"
              />
            </Field>
            <Field label="Phone / WhatsApp" error={er.phone}>
              <input
                className={`field ${er.phone ? "field-error" : ""}`}
                value={fm.phone}
                onChange={(B) => upd("phone", B.target.value)}
                autoComplete="tel"
                placeholder="+91 or international"
              />
            </Field>
            <Field label="Consultation">
              <select
                className="field"
                value={pg}
                onChange={(B) => selPkg(B.target.value)}
              >
                {s.packages
                  .filter((p) => p.slug !== "complete-life-map")
                  .map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                      {" · "}
                      {p.duration_label}
                    </option>
                  ))}
              </select>
            </Field>
            {!isTk && (
              <Field label="Currency">
                <div className="flex gap-2">
                  {["INR", "USD"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => upd("currency", c)}
                      className={`rounded-full px-4 py-2 text-sm ${fm.currency === c ? "bg-[#6B2030] text-white" : "border border-[#E3D2B2] bg-white"}`}
                    >
                      {c === "INR" ? "₹ India" : "$ Global / NRI"}
                    </button>
                  ))}
                </div>
              </Field>
            )}
            <Field label="Offline / Online">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => upd("mode", "online")}
                  className={`rounded-full px-4 py-2 text-sm ${fm.mode === "online" ? "bg-[#6B2030] text-white" : "border border-[#E3D2B2] bg-white"}`}
                >
                  Online
                </button>
                <button
                  type="button"
                  onClick={() => upd("mode", "chamber")}
                  className={`rounded-full px-4 py-2 text-sm ${fm.mode === "chamber" ? "bg-[#6B2030] text-white" : "border border-[#E3D2B2] bg-white"}`}
                >
                  Offline
                </button>
              </div>
            </Field>
            <button className="btn-maroon w-full text-center" type="submit">
              {`Book via WhatsApp · ${isTk ? "₹" + price.toLocaleString("en-IN") : formatPrice(price, fm.currency)}`}
            </button>
          </form>
        </div>
        <aside className="h-fit rounded-[24px] border border-[#E3D2B2] bg-[#FFFCF7]/95 p-5 shadow-2xl backdrop-blur-sm">
          <p className="text-[11px] tracking-[0.16em] text-[#8D7040]">
            ON THIS SCROLL
          </p>
          <h2 className="mt-2 font-display text-2xl text-[#6B2030]">
            {isTk
              ? `Trikal Darshan ${ct === "foreign" ? "(Foreign)" : "(India)"}`
              : pkg?.name}
          </h2>
          <p className="mt-1 text-sm text-[#5E5148]">{pkg?.tagline}</p>
          <p className="mt-3 font-display text-3xl text-[#2C241F]">
            {isTk
              ? `₹${price.toLocaleString("en-IN")}`
              : formatPrice(price, fm.currency)}
          </p>
          <p className="text-xs text-[#7A6A5E]">
            {pkg?.duration_label}
            {" · "}
            {fm.mode === "chamber"
              ? "Sector 13, Karnal"
              : "Google Meet or Zoom"}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-[#4A3F38]">
            {(pkg?.includes || []).slice(0, 4).map((it) => (
              <li key={it}>
                {"· "}
                {it}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-5 text-[#6B2030]">
            100% immediate refund if the past events do not mathematically
            verify.
          </p>
          <img
            src="/images/book-final.png"
            alt={""}
            className="mt-4 aspect-square w-full rounded-xl object-cover"
          />
        </aside>
      </div>
    </main>
  );
}

function Field({
  label: s,
  error: f,
  children: d,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm text-[#3A2E28]">
      <span className="mb-1.5 block text-[12px] tracking-[0.08em] text-[#7A6A5E]">
        {s}
      </span>
      {d}
      {f && <span className="mt-1 block text-xs text-[#9B3044]">{f}</span>}
    </label>
  );
}

export default BookPage;
