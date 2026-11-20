import * as React from "react";
import { Link } from "react-router-dom";
import type { Asset } from "../lib/types";

function AssetsPage() {
  const [s, f] = React.useState<Asset[]>([]),
    [d, o] = React.useState(!0),
    [g, m] = React.useState(""),
    [E, O] = React.useState("All"),
    [R, z] = React.useState<Asset | null>(null),
    [A, h] = React.useState("");
  React.useEffect(() => {
    let w = !0;
    return (
      (async () => {
        try {
          const Y = await fetch("/api/assets.json");
          let M = null;
          try {
            M = await Y.json();
          } catch (pe) {
            throw new Error(
              "The archive is warming up. Please try again in a moment.",
            );
          }
          if (!Y.ok)
            throw new Error(
              (M && M.error) || "The archive could not be opened.",
            );
          w && f(M);
        } catch (Y) {
          w &&
            m(
              Y instanceof Error
                ? Y.message
                : "The archive could not be opened.",
            );
        } finally {
          w && o(!1);
        }
      })(),
      () => {
        w = !1;
      }
    );
  }, []);
  const j = React.useMemo(
      () => ["All", ...Array.from(new Set(s.map((w) => w.category)))],
      [s],
    ),
    q = s.filter((w) => {
      const Y = E === "All" || w.category === E,
        M = A.trim().toLowerCase(),
        J = !M || `${w.title} ${w.summary} ${w.code}`.toLowerCase().includes(M);
      return Y && J;
    });
  return (
    <main className="mx-auto max-w-[1180px] px-4 py-12 md:px-6">
      <p className="text-[11px] tracking-[0.24em] text-[#8D7040]">
        THE THIRTY-ASSET CHAMBER
      </p>
      <h1 className="mt-2 font-display text-4xl text-[#6B2030] md:text-6xl">
        All 30+ Assets
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5E5148]">
        Every instrument used inside a Saatvik sitting — from Nadi cusps to palm
        impressions — is catalogued here. Nothing is sold. Nothing is used to
        frighten. Open any asset to read how it is applied, then reserve the
        reading that uses it.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          className="field sm:max-w-xs"
          placeholder="Search the archive"
          value={A}
          onChange={(w) => h(w.target.value)}
          aria-label="Search assets"
        />
        <div className="flex flex-wrap gap-2">
          {j.map((w) => (
            <button
              key={w}
              onClick={() => O(w)}
              className={`rounded-full px-3 py-1.5 text-sm ${E === w ? "bg-[#6B2030] text-white" : "border border-[#E3D2B2] bg-white text-[#6B2030]"}`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
      {d && (
        <p className="mt-12 text-sm tracking-[0.16em] text-[#8D7040]">
          UNROLLING THE ARCHIVE…
        </p>
      )}
      {g && (
        <p className="mt-8 rounded-xl border border-[#E7D3D6] bg-white px-4 py-3 text-sm text-[#9B3044]">
          {g}
        </p>
      )}
      {!d && !g && (
        <p className="mt-6 text-xs tracking-[0.14em] text-[#8A7768]">
          {q.length}
          {" ASSETS IN VIEW"}
        </p>
      )}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {q.map((w) => (
          <button
            key={w.id}
            onClick={() => z(w)}
            className="gold-card overflow-hidden text-left"
          >
            <img src={w.image} alt={""} className="h-40 w-full object-cover" />
            <div className="p-4">
              <div className="flex items-center justify-between text-[11px] tracking-[0.14em] text-[#8D7040]">
                <span>{w.code}</span>
                <span>{w.category}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl text-[#2C241F]">
                {w.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#5E5148]">
                {w.summary}
              </p>
            </div>
          </button>
        ))}
      </div>
      {!d && q.length === 0 && (
        <p className="mt-8 text-sm text-[#5E5148]">
          No asset matches that search. Clear the filter to see the full
          chamber.
        </p>
      )}
      {R && (
        <div
          className="fixed inset-0 z-50 grid place-items-end bg-[#2C241F]/40 p-3 sm:place-items-center"
          onClick={() => z(null)}
        >
          <article
            className="max-h-[90vh] w-full max-w-xl overflow-auto rounded-3xl bg-[#FFFCF7] p-5 shadow-2xl"
            onClick={(w) => w.stopPropagation()}
          >
            <img
              src={R.image}
              alt={""}
              className="h-48 w-full rounded-2xl object-cover"
            />
            <p className="mt-4 text-[11px] tracking-[0.16em] text-[#8D7040]">
              {R.code}
              {" · "}
              {R.category}
            </p>
            <h2 className="mt-1 font-display text-3xl text-[#6B2030]">
              {R.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#4A3F38]">{R.body}</p>
            <div className="mt-5 flex gap-2">
              <Link to="/book" className="btn-maroon">
                Reserve a sitting
              </Link>
              <button className="btn-line" onClick={() => z(null)}>
                Close
              </button>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

export default AssetsPage;
