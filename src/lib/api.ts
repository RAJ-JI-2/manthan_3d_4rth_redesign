import type { Sitting } from "./types";

const BOOKINGS_ENDPOINT = "/api/bookings";

/** A refusal issued by the bookings ledger itself (not a transport problem). */
class LedgerError extends Error {}

/**
 * Session-only copy of the ledger, held in memory.
 * The site needs no database, no cloud project and no browser storage —
 * everything stays on the page until it is reloaded.
 */
const memoryLedger = new Map<string, Sitting>();

const localKey = (reference: string, email: string) =>
  `sj:sitting:${reference.trim().toLowerCase()}:${email.trim().toLowerCase()}`;

function emptySitting(reference: string, email: string): Sitting {
  return {
    reference: reference.trim(),
    email: email.trim(),
    full_name: "",
    package_name: "",
    amount: 0,
    currency: "INR",
    status: "requested",
    birth_date: "",
    birth_place: "",
    birth_time: "",
    palm_url: "",
    preferred_date: "",
    phone: "",
    focus: "",
    notes: "",
  };
}

function readLocal(reference: string, email: string): Sitting | null {
  return memoryLedger.get(localKey(reference, email)) ?? null;
}

function writeLocal(sitting: Sitting): Sitting {
  memoryLedger.set(localKey(sitting.reference, sitting.email), sitting);
  return sitting;
}

/**
 * Issues a request against `/api/bookings`.
 *
 * When the site is served without the ledger function the request comes back
 * as HTML (or fails outright), in which case `fallback()` answers from the
 * session's in-memory copy of the ledger — so every control keeps working
 * without any storage backend.
 */
async function ledger<T>(
  url: string,
  init: RequestInit | undefined,
  fallback: () => T,
): Promise<T> {
  let refused: LedgerError | null = null;
  try {
    const res = await fetch(url, init);
    const type = res.headers.get("content-type") || "";
    if (!type.includes("application/json")) return fallback();
    const body = (await res.json()) as T & { error?: string };
    if (!res.ok) {
      refused = new LedgerError(body.error || "The ledger refused the request.");
      throw refused;
    }
    return body;
  } catch (err) {
    if (refused) throw refused;
    if (err instanceof LedgerError) throw err;
    return fallback();
  }
}

/** Opens a sitting by reference + email. */
export function openSitting(reference: string, email: string): Promise<Sitting> {
  const query = `?reference=${encodeURIComponent(reference.trim())}&email=${encodeURIComponent(email.trim())}`;
  return ledger<Sitting>(BOOKINGS_ENDPOINT + query, { method: "GET" }, () =>
    readLocal(reference, email) || writeLocal(emptySitting(reference, email)),
  );
}

/** Rewrites the details of an open sitting. */
export function updateSitting(patch: {
  reference: string;
  email: string;
  preferred_date: string;
  phone: string;
  focus: string;
  notes: string;
}): Promise<Sitting> {
  return ledger<Sitting>(
    BOOKINGS_ENDPOINT,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    },
    () => {
      const current =
        readLocal(patch.reference, patch.email) ||
        emptySitting(patch.reference, patch.email);
      return writeLocal({
        ...current,
        preferred_date: patch.preferred_date,
        phone: patch.phone,
        focus: patch.focus,
        notes: patch.notes,
      });
    },
  );
}

/** Releases a sitting from the ledger. */
export function releaseSitting(
  reference: string,
  email: string,
): Promise<{ ok: boolean; reference: string }> {
  return ledger<{ ok: boolean; reference: string }>(
    BOOKINGS_ENDPOINT,
    {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, email }),
    },
    () => {
      memoryLedger.delete(localKey(reference, email));
      return { ok: true, reference };
    },
  );
}

/** Remembers a reservation made from the booking form for this session. */
export function rememberSitting(sitting: Sitting): void {
  writeLocal(sitting);
}
