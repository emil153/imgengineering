/**
 * Which form an enquiry came from, by the page the form is on.
 * Add a line here when a form is placed on a new page; unknown pages show as "Друга страница".
 */
export const FORM_NAMES: Record<string, string> = {
  "/poiskayte-oferta/": "Поискайте оферта",
  "/kontakti/": "Контакти",
  "/oferti/podovo-otoplenie/": "Оферта: подово отопление (безплатен оглед)",
  "/oferti/termopompi-igarden/": "Оферта: термопомпи iGarden −25%",
};

/** Normalise a path ("/kontakti" or "/kontakti/?x=1") to a known form path, or null. */
export function formPath(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let p = raw.trim();
  try {
    p = new URL(p, "https://imgengi.com").pathname;
  } catch {
    return null;
  }
  if (!p.endsWith("/")) p += "/";
  return p in FORM_NAMES ? p : null;
}

export const formName = (path: string | null) => (path ? FORM_NAMES[path] : "Друга страница");
