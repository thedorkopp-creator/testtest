import { ClientOnly } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { AddressSearch } from "@/components/grunnsjekk/address-search";
import { BrandMark } from "@/components/grunnsjekk/brand-mark";
import { HazardCard } from "@/components/grunnsjekk/hazard-card";
import { HAZARDS, type HazardId, type LayerState, type SelectedPlace } from "@/lib/hazards";

const HazardMap = lazy(() => import("@/components/grunnsjekk/hazard-map"));

function MapFallback() {
  return (
    <div className="flex size-full items-center justify-center bg-secondary text-sm text-muted-foreground">
      Laster kart…
    </div>
  );
}

const SHORT_LABELS: Record<HazardId, string> = {
  kvikkleire: "Kvikkleire",
  flom: "Flom",
  radon: "Radon",
  skred: "Skred",
  stoy: "Støy",
  terreng: "Terreng",
};

export function HazardCheck() {
  const [activeHazard, setActiveHazard] = useState<HazardId | null>("kvikkleire");
  const [selected, setSelected] = useState<SelectedPlace | null>(null);
  const [locating, setLocating] = useState(false);

  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const mobileBtnRefs = useRef<Partial<Record<HazardId, HTMLButtonElement | null>>>({});
  const scrollTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const layers: LayerState = {
    kvikkleire: activeHazard === "kvikkleire",
    flom: activeHazard === "flom",
    radon: activeHazard === "radon",
    skred: activeHazard === "skred",
    stoy: activeHazard === "stoy",
    terreng: activeHazard === "terreng",
  };

  const centerMobilePill = (id: HazardId) => {
    const container = mobileScrollRef.current;
    const btn = mobileBtnRefs.current[id];
    if (!container || !btn) return;
    isProgrammaticScrollRef.current = true;
    btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 350);
  };

  const toggleHazard = (id: HazardId) => {
    setActiveHazard((current) => {
      const next = current === id ? null : id;
      if (next) centerMobilePill(next);
      return next;
    });
  };

  const handleMobileSelect = (id: HazardId) => {
    setActiveHazard(id);
    centerMobilePill(id);
  };

  const handleMobileScroll = () => {
    if (isProgrammaticScrollRef.current) return;
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);

    scrollTimerRef.current = window.setTimeout(() => {
      const container = mobileScrollRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;

      let closestId: HazardId | null = null;
      let closestDist = Number.POSITIVE_INFINITY;

      for (const hazard of HAZARDS) {
        const btn = mobileBtnRefs.current[hazard.id];
        if (!btn) continue;
        const bRect = btn.getBoundingClientRect();
        const bCenter = bRect.left + bRect.width / 2;
        const dist = Math.abs(bCenter - centerX);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = hazard.id;
        }
      }

      if (closestId) {
        setActiveHazard(closestId);
      }
    }, 110);
  };

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const locate = () => {
    if (!("geolocation" in navigator)) {
      toast.error("Nettleseren din støtter ikke posisjon.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        setSelected({
          label: "Din posisjon",
          detail: null,
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      () => {
        setLocating(false);
        toast.error("Vi fikk ikke hentet posisjonen din. Sjekk at stedstjenester er slått på.");
      },
      { enableHighAccuracy: true, timeout: 10_000 },
    );
  };

  const currentHazardInfo = HAZARDS.find((h) => h.id === activeHazard);

  return (
    <div className="relative flex min-h-dvh flex-col bg-background lg:grid lg:h-dvh lg:grid-cols-[minmax(400px,480px)_minmax(0,1fr)] lg:overflow-hidden">
      <div className="contents lg:block lg:h-dvh lg:overflow-y-auto lg:border-r lg:border-border">
        <header className="order-1 flex h-14 shrink-0 items-center gap-2.5 px-4 lg:h-auto lg:px-8 lg:pt-8">
          <BrandMark className="size-8" />
          <span className="font-display text-xl font-semibold tracking-tight">Stedssjekk</span>
        </header>

        <div className="order-2 px-4 pt-2 pb-4 lg:px-8 lg:pt-8 lg:pb-0">
          <h1 className="font-display text-2xl font-semibold leading-[1.15] tracking-tight text-balance lg:text-4xl">
            Sjekk en adresse i Norge
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:mt-2.5 lg:text-base">
            Velg en kategori på kartet og søk opp en adresse eller et område for å se offentlige
            kartlag.
          </p>
        </div>

        <div className="hidden lg:block lg:px-8 lg:pt-6">
          <AddressSearch
            locating={locating}
            onLocate={locate}
            onSelect={(hit) =>
              setSelected({ label: hit.label, detail: hit.detail, lat: hit.lat, lon: hit.lon })
            }
          />
        </div>
        <main className="order-4 space-y-4 px-4 pb-6 pt-5 lg:px-8">
          {selected && (
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border border-primary bg-card p-4 shadow-card">
              <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Valgt adresse
                </p>
                <p className="truncate font-medium">{selected.label}</p>
                {selected.detail && (
                  <p className="truncate text-sm text-muted-foreground">{selected.detail}</p>
                )}
              </div>
            </div>
          )}

          {currentHazardInfo ? (
            <HazardCard hazard={currentHazardInfo} />
          ) : (
            <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
              Trykk på en av kategoriene på kartet for å se soner og forklaring.
            </p>
          )}
        </main>

        <footer className="order-5 px-4 pb-8 lg:px-8">
          <div className="rounded-lg border border-border bg-secondary p-4 text-xs leading-relaxed text-muted-foreground">
            <p>
              <span className="font-semibold text-foreground">Kilder:</span> Adressesøk,
              eiendomsgrenser og terrenghelning fra Kartverket. Kvikkleire, flom og skred fra NVE.
              Radon fra NGU. Veitrafikkstøy fra Statens vegvesen. Kartgrunnlag fra OpenStreetMap via
              OpenFreeMap, flyfoto fra Esri.
            </p>
            <p className="mt-2">
              <span className="font-semibold text-foreground">Viktig:</span> Kartene er veiledende
              oversiktskart og viser ikke forholdene for den enkelte eiendom. De erstatter ikke
              tilstandsrapport, radonmåling eller faglig vurdering av grunnforholdene. Stedssjekk
              tar ikke ansvar for beslutninger som tas på bakgrunn av kartene.
            </p>
          </div>
        </footer>
      </div>

      <section
        aria-label="Kart"
        className="relative order-3 h-[500px] shrink-0 lg:order-none lg:h-dvh"
      >
        <div className="absolute inset-x-3 top-3 z-20 lg:hidden">
          <AddressSearch
            locating={locating}
            onLocate={locate}
            onSelect={(hit) =>
              setSelected({ label: hit.label, detail: hit.detail, lat: hit.lat, lon: hit.lon })
            }
          />
        </div>

        {/* Mobil: Horisontal pille-meny med myk fade i kantene og magnet-sentrering */}
        <div className="absolute bottom-10 left-3 right-14 z-20 lg:hidden">
          <div
            className="rounded-full border border-border bg-background/95 p-1 shadow-lg backdrop-blur"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            }}
          >
            <div
              ref={mobileScrollRef}
              onScroll={handleMobileScroll}
              role="group"
              aria-label="Velg kartlag"
              className="flex snap-x snap-mandatory items-center gap-1 overflow-x-auto px-14 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {HAZARDS.map((hazard) => {
                const isActive = activeHazard === hazard.id;
                return (
                  <button
                    key={hazard.id}
                    ref={(el) => {
                      mobileBtnRefs.current[hazard.id] = el;
                    }}
                    type="button"
                    onClick={() => handleMobileSelect(hazard.id)}
                    className={`shrink-0 snap-center rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-foreground/75 hover:text-foreground"
                    }`}
                  >
                    {SHORT_LABELS[hazard.id]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* PC: Alle 6 kategori-knapper på én ren rad øverst til venstre */}
        <div className="hidden lg:absolute lg:top-5 lg:left-4 lg:z-20 lg:flex">
          <div
            role="group"
            aria-label="Velg kartlag"
            className="inline-flex rounded-full border border-border bg-background/95 p-1 shadow-lg backdrop-blur"
          >
            {HAZARDS.map((hazard) => {
              const isActive = activeHazard === hazard.id;
              return (
                <button
                  key={hazard.id}
                  type="button"
                  onClick={() => toggleHazard(hazard.id)}
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {SHORT_LABELS[hazard.id]}
                </button>
              );
            })}
          </div>
        </div>

        <ClientOnly fallback={<MapFallback />}>
          <Suspense fallback={<MapFallback />}>
            <HazardMap layers={layers} selected={selected} />
          </Suspense>
        </ClientOnly>
      </section>
    </div>
  );
}
