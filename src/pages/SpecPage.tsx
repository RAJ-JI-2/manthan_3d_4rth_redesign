import { Link } from "react-router-dom";
import { useSiteContext } from "../lib/context";

function SpecPage() {
  const s = useSiteContext();
  return (
    <main className="mx-auto max-w-[980px] px-4 py-12 md:px-6">
      <p className="text-[11px] tracking-[0.24em] text-[#8D7040]">
        CONCEPT A · SPEC BOOK
      </p>
      <h1 className="mt-2 font-display text-4xl text-[#6B2030] md:text-6xl">
        The Method, Written Down.
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5E5148]">
        This is the public specification of a Saatvik sitting: what is
        calculated, what is refused, and what you may demand back if the past
        does not lock. It is the same standard applied in the Karnal office and
        on an encrypted call.
      </p>
      <img
        src="/images/manuscript.jpg"
        alt="Bound research folios of the lineage"
        className="mt-8 h-64 w-full rounded-[24px] object-cover"
      />
      <ol className="mt-8 space-y-4">
        {s.spec_sections.map((f) => (
          <li
            key={f.id}
            className="gold-card grid gap-3 p-5 sm:grid-cols-[72px_1fr]"
          >
            <span className="font-deva text-3xl text-[#6B2030]">
              {f.numeral}
            </span>
            <div>
              <h2 className="font-display text-2xl text-[#2C241F]">
                {f.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#5E5148]">{f.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/book?package=trikal-darshan" className="btn-maroon">
          Book against this spec
        </Link>
        <Link to="/assets" className="btn-line">
          Read the 30+ assets
        </Link>
      </div>
      {s.ledger.length > 0 && (
        <aside className="mt-10 rounded-[22px] border border-[#E3D2B2] bg-white p-5">
          <p className="text-[11px] tracking-[0.18em] text-[#8D7040]">
            {"RECENT LEDGER · "}
            {s.ledger_count}
            {" SITTINGS ON RECORD"}
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#4A3F38]">
            {s.ledger.map((f) => (
              <li
                key={f.public_label}
                className="flex items-center justify-between gap-3 border-b border-[#F0E6D6] py-2"
              >
                <span>{f.public_label}</span>
                <span className="text-[11px] tracking-[0.12em] text-[#8D7040]">
                  {f.status.toUpperCase()}
                  {" · "}
                  {f.mode.toUpperCase()}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </main>
  );
}

export default SpecPage;
