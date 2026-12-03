/**
 * −25% promotion on six iGarden R290 heat pumps (client request, 3 Dec 2026).
 * List prices: supplied by the client, WITHOUT VAT, for the unit only.
 * Technical data: partner ORENDA THERM product pages (orenda-therm.com), checked 3 Dec 2026.
 * Only the essentials are shown on purpose (client: "just the essentials").
 */
export type HeatPumpModel = {
  model: string;
  name: string;
  phase: "1" | "3";
  heatingKw: number; // A7/W35, nominal
  coolingKw: number; // A35/W18, nominal
  classW35: string;
  classW55: string;
  listPrice: number; // EUR, without VAT
  /** Product photo in /public/images/oferti/; added when the client supplies the files. */
  image?: { src: string; width: number; height: number };
};

export const DISCOUNT = 0.25;

export const heatPumps: HeatPumpModel[] = [
  { model: "iGXC11", name: "iGarden iGXC11 R290", phase: "1", heatingKw: 11, coolingKw: 10, classW35: "A+++", classW55: "A+++", listPrice: 4398 },
  { model: "iGXC11T", name: "iGarden iGXC11T R290", phase: "3", heatingKw: 11, coolingKw: 10, classW35: "A+++", classW55: "A+++", listPrice: 4673 },
  { model: "iGXC13", name: "iGarden iGXC13 R290", phase: "1", heatingKw: 13, coolingKw: 12, classW35: "A+++", classW55: "A++", listPrice: 5223 },
  { model: "iGXC13T", name: "iGarden iGXC13T R290", phase: "3", heatingKw: 13, coolingKw: 12, classW35: "A+++", classW55: "A++", listPrice: 5498 },
  { model: "iGXC16", name: "iGarden iGXC16 R290", phase: "1", heatingKw: 16, coolingKw: 15, classW35: "A+++", classW55: "A+++", listPrice: 6323 },
  { model: "iGXC16T", name: "iGarden iGXC16T R290", phase: "3", heatingKw: 16, coolingKw: 15, classW35: "A+++", classW55: "A+++", listPrice: 6598 },
];

/** Promo price rounded to the cent. */
export const promoPrice = (m: HeatPumpModel) => Math.round(m.listPrice * (1 - DISCOUNT) * 100) / 100;

/** Bulgarian money format: "3 298,50 €" (whole numbers without decimals: "4 398 €"). */
export const eur = (n: number) =>
  // useGrouping "always": Bulgarian locale data skips the thousands space for 4-digit numbers ("3298,50").
  new Intl.NumberFormat("bg-BG", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2, useGrouping: "always" })
    .format(n)
    .replace(/ /g, " ") + " €";

export const phaseLabel = (p: HeatPumpModel["phase"]) => (p === "1" ? "Монофазна, 230 V" : "Трифазна, 400 V");

/** Shared characteristics of the series (same on all six product pages). */
export const seriesFeatures = [
  { title: "Моноблок", text: "Цялата хладилна част е във външното тяло. Към къщата се свързват само водни тръби и кабел." },
  { title: "Хладилен агент R290", text: "Природен хладилен агент (пропан) с много нисък потенциал за глобално затопляне." },
  { title: "Отопление и охлаждане", text: "Една система за топло през зимата и прохлада през лятото." },
  { title: "Вода до 75 °C", text: "Подходяща за подово отопление, радиатори и вентилаторни конвектори." },
  { title: "Работи до −25 °C", text: "Работен диапазон на външната температура от −25 до +43 °C." },
  { title: "Енергиен клас A+++", text: "При 35 °C (подово отопление) за всички модели." },
];

/** Product photos (client supplied, 3 Dec 2026; manufacturer renders of the series, same casing for all six models). */
export const heroPhoto = { src: "/images/oferti/igarden-r290-otpred.webp", width: 531, height: 501, alt: "Термопомпа въздух-вода iGarden R290, външно тяло отпред" };
export const gallery = [
  { src: "/images/oferti/igarden-r290-otzad.webp", width: 609, height: 536, alt: "Термопомпа iGarden R290, изглед отпред и отстрани с топлообменника" },
  { src: "/images/oferti/igarden-r290-zad.webp", width: 637, height: 501, alt: "Термопомпа iGarden R290, страничен изглед" },
  { src: "/images/oferti/igarden-r290-izhod.webp", width: 534, height: 524, alt: "Термопомпа iGarden R290, изглед отзад с топлообменника" },
];
export const controllerPhoto = { src: "/images/oferti/igarden-kontroler.webp", width: 734, height: 447, alt: "Цветен сензорен контролер за стена на термопомпа iGarden" };

/** How the series is controlled (partner product page, checked 3 Dec 2026). Nothing beyond what the page states. */
export const control = [
  { title: "Цветен сензорен контролер", text: "Монтира се на стената в дома. От него задавате температурата и режима на работа." },
  { title: "Приложение iGarden", text: "Управление от телефона с приложението iGarden, което е на български език." },
];
