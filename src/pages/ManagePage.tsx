import * as React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Phone } from "lucide-react";
import { openSitting, updateSitting, releaseSitting } from "../lib/api";
import type { Sitting } from "../lib/types";

function ManagePage() {
  const [s] = useSearchParams(),
    [f, d] = React.useState(s.get("reference") || ""),
    [o, g] = React.useState(s.get("email") || ""),
    [m, E] = React.useState<Sitting | null>(null),
    [O, R] = React.useState(!1),
    [z, A] = React.useState(""),
    [h, j] = React.useState(""),
    [q, w] = React.useState(""),
    [Y, M] = React.useState(""),
    [J, W] = React.useState(""),
    [F, be] = React.useState(""),
    [ie, _e] = React.useState(!1);
  async function X(B = f, ee = o) {
    if ((A(""), j(""), !B.trim() || !ee.trim())) {
      A("Both the reference and the email on the sitting are required.");
      return;
    }
    R(!0);
    try {
      const ze = await openSitting(B, ee);
      E(ze);
      w(ze.preferred_date || "");
      M(ze.phone || "");
      W(ze.focus || "");
      be(ze.notes || "");
    } catch (me) {
      E(null);
      A(me instanceof Error ? me.message : "The sitting could not be opened.");
    } finally {
      R(!1);
    }
  }
  React.useEffect(() => {
    s.get("reference") &&
      s.get("email") &&
      X(s.get("reference") || "", s.get("email") || "");
  }, []);
  async function ne(B: React.FormEvent<HTMLFormElement>) {
    B.preventDefault();
    await X();
  }
  async function Ve(B: React.FormEvent<HTMLFormElement>) {
    if ((B.preventDefault(), !!m)) {
      if (Y.replace(/\D/g, "").length < 8) {
        A("Enter a reachable phone number.");
        return;
      }
      if (!q) {
        A("A preferred date is required.");
        return;
      }
      R(!0);
      A("");
      try {
        const me = await updateSitting({
          reference: m.reference,
          email: m.email,
          preferred_date: q,
          phone: Y,
          focus: J,
          notes: F,
        });
        E(me);
        j(
          "The ledger has been rewritten. The chamber will confirm the new window.",
        );
      } catch (ee) {
        A(
          ee instanceof Error
            ? ee.message
            : "The sitting could not be updated.",
        );
      } finally {
        R(!1);
      }
    }
  }
  async function Qe() {
    if (m) {
      R(!0);
      A("");
      try {
        await releaseSitting(m.reference, m.email);
        E(null);
        _e(!1);
        j(`${m.reference} has been released from the ledger.`);
        d("");
      } catch (B) {
        A(
          B instanceof Error ? B.message : "The sitting could not be released.",
        );
      } finally {
        R(!1);
      }
    }
  }
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <p className="text-[11px] tracking-[0.22em] text-[#8D7040]">
        SITTING LEDGER
      </p>
      <h1 className="mt-2 font-display text-4xl text-[#6B2030] md:text-5xl">
        Open an Existing Sitting
      </h1>
      <p className="mt-3 text-sm leading-7 text-[#5E5148]">
        A reference without the email on the booking will not open. This keeps
        birth details and palm impressions from being read by anyone else.
      </p>
      <form
        onSubmit={ne}
        className="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
      >
        <input
          className="field"
          placeholder="SJ-2026-0000"
          value={f}
          onChange={(B) => d(B.target.value)}
          aria-label="Reference"
        />
        <input
          className="field"
          type="email"
          placeholder="Email on the sitting"
          value={o}
          onChange={(B) => g(B.target.value)}
          aria-label="Email"
        />
        <button className="btn-maroon" disabled={O}>
          {O ? "Opening…" : "Open"}
        </button>
      </form>
      {z && (
        <p className="mt-4 rounded-xl border border-[#E7D3D6] bg-white px-4 py-3 text-sm text-[#9B3044]">
          {z}
        </p>
      )}
      {h && (
        <p className="mt-4 rounded-xl border border-[#D7E6D4] bg-white px-4 py-3 text-sm text-[#2F7A4A]">
          {h}
        </p>
      )}
      {m && (
        <form onSubmit={Ve} className="gold-card mt-6 space-y-4 p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] tracking-[0.16em] text-[#8D7040]">
                {m.reference}
              </p>
              <h2 className="font-display text-3xl text-[#2C241F]">
                {m.package_name}
              </h2>
            </div>
            <span className="rounded-full border border-[#E3D2B2] px-3 py-1 text-xs tracking-[0.12em] text-[#6B2030]">
              {m.status.toUpperCase()}
              {" · "}
              {m.currency} {m.amount.toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-[#5E5148]">
            {m.full_name}
            {" · born "}
            {m.birth_date}
            {m.birth_time ? ` at ${m.birth_time}` : ""}
            {" · "}
            {m.birth_place}
          </p>
          {m.palm_url && (
            <img
              src={m.palm_url}
              alt="Palm impression on file"
              className="h-36 w-full rounded-xl object-cover"
            />
          )}
          <label className="block text-sm">
            <span className="mb-1 block text-xs tracking-[0.08em] text-[#7A6A5E]">
              Preferred date
            </span>
            <input
              type="date"
              className="field"
              value={q}
              onChange={(B) => w(B.target.value)}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-xs tracking-[0.08em] text-[#7A6A5E]">
              Phone
            </span>
            <input
              className="field"
              value={Y}
              onChange={(B) => M(B.target.value)}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-xs tracking-[0.08em] text-[#7A6A5E]">
              Question
            </span>
            <textarea
              className="field min-h-24"
              value={J}
              onChange={(B) => W(B.target.value)}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-xs tracking-[0.08em] text-[#7A6A5E]">
              Notes
            </span>
            <textarea
              className="field min-h-20"
              value={F}
              onChange={(B) => be(B.target.value)}
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button className="btn-maroon" disabled={O} type="submit">
              Save changes
            </button>
            {ie ? (
              <button
                type="button"
                className="btn-maroon !bg-[#9B3044]"
                onClick={Qe}
              >
                Confirm release
              </button>
            ) : (
              <button type="button" className="btn-line" onClick={() => _e(!0)}>
                Release this sitting
              </button>
            )}
            <Link to="/book" className="btn-line">
              Book another
            </Link>
          </div>
        </form>
      )}
    </main>
  );
}

export default ManagePage;
