import { useOutletContext } from "react-router-dom";
import type { SiteContext } from "./types";

/**
 * The Shell loads `/api/site.json` and hands the ledger to every route through
 * `<Outlet context={site} />`, so pages read it with this hook.
 */
export function useSiteContext(): SiteContext {
  return useOutletContext<SiteContext>();
}
