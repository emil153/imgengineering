import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/hub/Breadcrumbs";
import { OfferCard } from "@/components/offers/OfferCard";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FreeVisitCard } from "@/components/sections/OffersTeaser";
import { Eyebrow, cx, tone } from "@/components/ui";
import { currentSeasonKey, seasons, visibleOffers } from "@/content/offers";

export const revalidate = 86400; // daily, so the highlighted season follows the calendar

const description =
  "Актуални оферти на IMG Engineering: водно подово отопление от 22 € / m² без ДДС с доставка и монтаж и −25% на термопомпи iGarden R290. Безплатен оглед или изчисление на отоплението.";

export const metadata: Metadata = {
  title: { absolute: "Оферти: подово отопление и термопомпи | IMG Engineering" },
  description,
  alternates: { canonical: "/oferti/" },
  openGraph: { title: "Актуални оферти на IMG Engineering", description, url: "/oferti/", images: [{ url: "/images/dom-podovo-otoplenie-kragove.webp" }] },
};

export default function OffersIndexPage() {
  const seasonKey = currentSeasonKey();
  const season = seasons.find((s) => s.key === seasonKey)!;
  return (
    <>
      <section aria-labelledby="offers-title" className="border-b border-black/10 bg-img-yellow-soft">
        <div className="container-x pt-8 md:pt-10">
          <Breadcrumbs items={[{ label: "Оферти", href: "/oferti/" }]} />
        </div>
        <div className="container-x pb-12 pt-10 md:pb-16 md:pt-14">
          <Eyebrow>Оферти</Eyebrow>
          <h1 id="offers-title" className="mt-5 max-w-3xl text-balance text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
            Актуални оферти
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-img-grey-dark">
            Подово отопление с доставка и монтаж и термопомпи iGarden с 25% отстъпка. Изберете офертата, за да видите подробностите и да изпратите запитване.
          </p>
        </div>
      </section>

      <section aria-label="Списък с оферти" className="py-16 md:py-24">
        <div className="container-x">
          <ul data-stagger className="grid gap-6 md:grid-cols-2">
            {visibleOffers.map((o) => (
              <li key={o.slug}>
                <OfferCard offer={o} headingLevel="h2" />
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <FreeVisitCard />
          </div>
        </div>
      </section>

      {/* Season calendar: advice, not offers */}
      <section aria-labelledby="season-calendar" className="border-t border-black/10 py-16 md:py-24">
        <div className="container-x">
          <Eyebrow index="01">Сезонен календар</Eyebrow>
          <h2 id="season-calendar" className="mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.02em] md:text-[2.75rem]">
            Кога е най-подходящо да планирате
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-img-grey-dark">
            Сега: <span className="font-semibold text-img-black">{season.title.toLowerCase()}</span>.
          </p>
          <ol data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {seasons.map((s) => {
              const current = s.key === seasonKey;
              return (
                <li key={s.key} className={cx("relative flex flex-col p-6 transition-colors", current ? cx(tone[s.tone].soft, "ring-2 ring-img-black") : cx("border border-black/10 bg-white", tone[s.tone].hoverSoft))}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-img-grey-dark">{s.name}</span>
                    {current && <span className="bg-img-black px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white">Сега</span>}
                  </div>
                  <span aria-hidden="true" className={cx("mt-4 block h-1 w-10", tone[s.tone].solid)} />
                  <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-img-grey-dark">{s.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <ContactCTA index="02" title="Имате въпроси за офертите?" text="Обадете се или изпратете запитване и ще подготвим предложение за вашия обект." />
    </>
  );
}
