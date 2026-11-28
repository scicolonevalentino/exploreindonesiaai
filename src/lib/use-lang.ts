import { useRouterState } from "@tanstack/react-router";
import { langFromPath, type Lang } from "@/lib/i18n";

/** Current UI language, derived from the URL (/id/* is Indonesian). */
export function useLang(): Lang {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return langFromPath(pathname);
}
