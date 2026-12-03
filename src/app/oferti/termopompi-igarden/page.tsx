import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/hub/Breadcrumbs";
import { ModelEnquiryLink } from "@/components/offers/ModelEnquiryLink";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { ArrowIcon, Eyebrow, PhoneIcon, cx } from "@/components/ui";
import { getOffer } from "@/content/offers";
import { DISCOUNT, control, controllerPhoto, eur, gallery, heatPumps, heroPhoto, phaseLabel, promoPrice, seriesFeatures } from "@/content/promo-igarden";
import { company } from "@/content/site";
import { JsonLd } from "@/lib/structured-data";

const PATH = "/oferti/termopompi-igarden/";
const offer = getOffer("termopompi-igarden-25")!;
const fromPrice = Math.min(...heatPumps.map(promoPrice));
const pct = `${Math.round(DISCOUNT * 100)}%`;
const description = `−${pct} на 6 модела термопомпи въздух-вода iGarden R290, 11, 13 и 16 kW, монофазни и трифазни. От ${eur(fromPrice)} без ДДС. 3 години гаранция. До изчерпване на количествата.`;

export const metadata: Metadata = {
  title: { absolute: `Термопомпи iGarden R290 с −${pct} | IMG Engineering` },
  description,
  alternates: { canonical: PATH },
  openGraph: { title: `Термопомпи iGarden R290 с −${pct}`, description, url: PATH },
};

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 h-5 w-5 shrink-0 text-img-green-ink" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

function CallButton({ className, label = `Обадете се: ${company.phone.display}` }: { className?: string; label?: string }) {
  return (
    <a
      href={company.phone.href}
      data-event="click_to_call"
      data-offer={offer.slug}
      className={cx("group inline-flex min-h-12 items-center justify-center gap-3 bg-img-green px-6 font-semibold text-img-black transition-colors hover:bg-img-green-hover", className)}
    >
      <PhoneIcon className="transition-transform group-hover:-rotate-12" />
      {label}
    </a>
  );
}

function schema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Термопомпи iGarden R290 с −${pct}`,
    url: `${company.url}${PATH}`,
    itemListElement: heatPumps.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: `Термопомпа въздух-вода ${m.name}`,
        brand: { "@type": "Brand", name: "iGarden" },
        model: m.model,
        description: `Моноблок термопомпа въздух-вода, ${m.heatingKw} kW отопление, ${m.coolingKw} kW охлаждане, ${phaseLabel(m.phase).toLowerCase()}, хладилен агент R290.`,
        offers: {
          "@type": "Offer",
          price: promoPrice(m).toFixed(2),
          priceCurrency: "EUR",
          priceSpecification: { "@type": "UnitPriceSpecification", price: promoPrice(m).toFixed(2), priceCurrency: "EUR", valueAddedTaxIncluded: false },
          availability: "https://schema.org/LimitedAvailability",
          seller: { "@type": "Organization", name: company.legalName, url: company.url },
          url: `${company.url}${PATH}`,
        },
      },
    })),
  };
}

export default function HeatPumpOfferPage() {
  const heroImage = heroPhoto;
  return (
    <>
      <JsonLd data={schema()} />

      {/* Hero */}
      <section aria-labelledby="offer-title" className="relative overflow-hidden border-b border-black/10 bg-img-blue-soft">
        <span aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-img-blue-tint/60" />
        <div className="container-x relative pt-8 md:pt-10">
          <Breadcrumbs items={[{ label: "Оферти", href: "/oferti/" }, { label: "Термопомпи iGarden", href: PATH }]} />
        </div>
        <div className="container-x relative grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-7">
            <span className="bg-img-red px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white">Промоция · −{pct}</span>
            <h1 id="offer-title" className="mt-6 text-balance text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
              Термопомпи iGarden R290 с {pct} отстъпка.
            </h1>
            <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
              <span className="text-2xl text-img-grey-dark">от</span>
              <span className="text-6xl font-semibold tracking-[-0.04em] md:text-7xl">{eur(fromPrice)}</span>
              <span className="w-full text-[15px] text-img-grey-dark">без ДДС, цена на агрегата</span>
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-img-grey-dark">{offer.lead}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["3 години гаранция", "11, 13 и 16 kW", "До изчерпване на количествата"].map((t) => (
                <li key={t} className="border border-black/15 bg-white px-3 py-1.5 text-sm font-medium">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <a href="#zapitvane" className="group inline-flex min-h-12 items-center justify-center gap-3 border border-img-black px-6 font-medium transition-colors hover:bg-img-black hover:text-white">
                Изпратете запитване
                <ArrowIcon className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-img-grey-dark">{company.hours.display}</p>
          </div>
          <div className="lg:col-span-5">
            {heroImage ? (
              <div className="relative">
                <Image src={heroImage.src} alt={heroImage.alt} width={heroImage.width} height={heroImage.height} priority sizes="(min-width: 1024px) 40vw, 90vw" className="mx-auto h-auto w-full max-w-[520px] drop-shadow-[0_30px_40px_rgb(0_0_0/0.18)]" />
                <span className="absolute right-0 top-4 bg-img-red px-4 py-2 text-2xl font-semibold text-white md:text-3xl">−{pct}</span>
              </div>
            ) : (
              <dl className="grid grid-cols-2 gap-px bg-black/10 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]">
                {[
                  ["Отстъпка", `−${pct}`],
                  ["Гаранция", "3 години"],
                  ["Мощност", "11–16 kW"],
                  ["Енергиен клас", "A+++"],
                  ["Вода до", "75 °C"],
                  ["Работи до", "−25 °C"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-white p-6">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-img-grey-dark">{k}</dt>
                    <dd className="mt-2 text-3xl font-semibold tracking-[-0.02em]">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {/* Models and prices */}
      <section aria-labelledby="models-title" className="py-16 md:py-24">
        <div className="container-x">
          <Eyebrow index="01">Модели и цени</Eyebrow>
          <h2 id="models-title" className="mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.02em] md:text-[2.75rem]">
            Изберете мощност и захранване
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-img-grey-dark">
            Моделите с „T“ са трифазни. Не сте сигурни коя мощност ви трябва? Обадете се и ще ви помогнем да изберете според обекта.
          </p>
          <ul data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {heatPumps.map((m) => (
              <li key={m.model} className="lift flex flex-col border border-black/10 bg-white">
                {m.image && (
                  <div className="relative aspect-[4/3] bg-img-blue-soft">
                    <Image src={m.image.src} alt={`Термопомпа ${m.name}`} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-6" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold leading-tight">{m.name}</h3>
                    <span className="shrink-0 bg-img-red px-2 py-1 font-mono text-[11px] font-medium text-white">−{pct}</span>
                  </div>
                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-black/10 pt-5 text-[15px]">
                    <dt className="text-img-grey-dark">Отопление</dt>
                    <dd className="font-medium">{m.heatingKw} kW</dd>
                    <dt className="text-img-grey-dark">Охлаждане</dt>
                    <dd className="font-medium">{m.coolingKw} kW</dd>
                    <dt className="text-img-grey-dark">Захранване</dt>
                    <dd className="font-medium">{phaseLabel(m.phase)}</dd>
                    <dt className="text-img-grey-dark">Клас 35 / 55 °C</dt>
                    <dd className="font-medium">
                      {m.classW35} / {m.classW55}
                    </dd>
                  </dl>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-3 border-t border-black/10 pt-5">
                    <span className="text-3xl font-semibold tracking-[-0.02em]">{eur(promoPrice(m))}</span>
                    <s className="text-img-grey-dark">
                      <span className="sr-only">Стара цена: </span>
                      {eur(m.listPrice)}
                    </s>
                    <span className="w-full text-sm text-img-grey-dark">без ДДС, цена на агрегата</span>
                  </p>
                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <ModelEnquiryLink model={m.model} className="group inline-flex min-h-11 items-center justify-center gap-3 bg-img-black px-5 text-[15px] font-medium text-white transition-colors hover:bg-img-green hover:text-img-black">
                      Запитване за {m.model}
                      <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
                    </ModelEnquiryLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-img-grey-dark">Енергийният клас е за сезонно отопление при средни климатични условия: 35 °C за подово отопление, 55 °C за радиатори.</p>
        </div>
      </section>

      {/* Gallery */}
      <section aria-label="Снимки на термопомпата" className="pb-16 md:pb-24">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-3">
            {gallery.map((g) => (
              <li key={g.src} className="flex aspect-[4/3] items-center justify-center bg-img-blue-soft p-6">
                <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 640px) 30vw, 90vw" className="h-full w-auto object-contain" />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-img-grey-dark">Снимките са на серията. Шестте модела са в еднакъв корпус.</p>
        </div>
      </section>

      {/* Shared features */}
      <section aria-labelledby="features-title" className="bg-img-blue-soft py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="02">Серията</Eyebrow>
            <h2 id="features-title" className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] md:text-[2.75rem]">
              Общо за всички модели
            </h2>
          </div>
          <ul data-stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {seriesFeatures.map((f) => (
              <li key={f.title} className="flex gap-3 bg-white p-6">
                <Check />
                <span>
                  <span className="block font-semibold">{f.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-img-grey-dark">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Control */}
      <section aria-labelledby="control-title" className="py-16 md:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="03">Управление</Eyebrow>
            <h2 id="control-title" className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] md:text-[2.75rem]">
              От стената или от телефона
            </h2>
            <ul className="mt-8 space-y-5">
              {control.map((c) => (
                <li key={c.title} className="flex gap-3">
                  <Check />
                  <span>
                    <span className="block text-lg font-semibold">{c.title}</span>
                    <span className="mt-1 block leading-relaxed text-img-grey-dark">{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Image src={controllerPhoto.src} alt={controllerPhoto.alt} width={controllerPhoto.width} height={controllerPhoto.height} sizes="(min-width: 1024px) 55vw, 100vw" className="h-auto w-full bg-[#f7f7f7]" />
          </div>
        </div>
      </section>

      {/* Enquiry: call or form */}
      <section id="zapitvane" aria-labelledby="enquiry-title" className="scroll-mt-28 py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow index="04">Запитване</Eyebrow>
              <h2 id="enquiry-title" className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
                Обадете се или <span className="text-img-green-ink">изпратете запитване</span>.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-img-grey-dark">Ще потвърдим наличността на модела и ще ви изпратим оферта, а при желание и за монтаж.</p>
              <CallButton className="mt-8 w-full sm:w-auto" />
              <div className="mt-8 border-t border-black/10 pt-5 text-[15px] leading-relaxed text-img-grey-dark">
                <p className="font-medium text-img-black">Условия</p>
                {offer.conditions.map((c) => (
                  <p key={c} className="mt-1">
                    {c}
                  </p>
                ))}
                <p className="mt-1">Гаранция: 3 години.</p>
                <p className="mt-1">Валидност: {offer.validity}</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <QuoteForm offer={offer.slug} serviceDefault="termopompi" />
          </div>
        </div>
      </section>

    </>
  );
}
