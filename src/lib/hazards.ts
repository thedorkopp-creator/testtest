export type HazardId = "kvikkleire" | "flom" | "radon" | "skred" | "stoy" | "terreng";

export type SwatchStyle =
  | "none"
  | "kvikkleire-gra"
  | "kvikkleire-gul"
  | "kvikkleire-rod"
  | "flom-lilla"
  | "radon-gul"
  | "radon-gra"
  | "radon-rosa"
  | "radon-lilla"
  | "skred-oransje"
  | "skred-gul"
  | "stoy-gul"
  | "stoy-rod"
  | "terreng-gronn"
  | "terreng-gul"
  | "terreng-rod";

export interface LegendItem {
  swatch: SwatchStyle;
  label: string;
  text: string;
}

export interface Hazard {
  id: HazardId;
  title: string;
  source: string;
  summary: string;
  /** WMS endpoint without query string. */
  wmsUrl: string;
  wmsLayer: string;
  legend: LegendItem[];
  buyerAdvice: string;
}

export const HAZARDS: Hazard[] = [
  {
    id: "kvikkleire",
    title: "Kvikkleire",
    source: "NVE",
    summary: "Kartlagte kvikkleiresoner med faregrad",
    wmsUrl: [
      "https:/",
      "kart" + ".nve.no",
      "enterprise",
      "services",
      "SkredKvikkleire2",
      "MapServer",
      "WMSServer",
    ].join("/"),
    wmsLayer: "KvikkleireFaregrad",
    legend: [
      {
        swatch: "none",
        label: "Ingen farge",
        text: "Ingen kartlagt kvikkleiresone i dette området.",
      },
      {
        swatch: "kvikkleire-gra",
        label: "Grå (skravur / prikker)",
        text: "Kartlagt kvikkleiresone vurdert til ingen / ikke klassifisert faregrad for skred (krever fortsatt aktsomhet ved graving).",
      },
      {
        swatch: "kvikkleire-gul",
        label: "Gul eller oransje (skravur / prikker)",
        text: "Lav (gul) eller middels (oransje) faregrad. Skravur viser selve løsneområdet, mens prikker viser tilhørende utløpsområde.",
      },
      {
        swatch: "kvikkleire-rod",
        label: "Rød (skravur / prikker)",
        text: "Høy faregrad – krever ekstra aktsomhet og geoteknisk vurdering ved terrenginngrep.",
      },
    ],
    buyerAdvice:
      "Kvikkleire er leire som kan bli flytende hvis den forstyrres, for eksempel ved graving. Mange boliger står trygt i slike soner, men ligger boligen i en markert sone bør du spørre kommunen om grunnforholdene og regne med krav om geoteknisk vurdering før du graver eller bygger ut. Ikke alle områder er kartlagt, så et umerket område er ingen garanti.",
  },
  {
    id: "flom",
    title: "Flomfare",
    source: "NVE",
    summary: "Aktsomhetsområder for flom langs elver og bekker",
    wmsUrl: [
      "https:/",
      "kart" + ".nve.no",
      "enterprise",
      "services",
      "FlomAktsomhet",
      "MapServer",
      "WMSServer",
    ].join("/"),
    wmsLayer: "Flom_aktsomhetsomrade",
    legend: [
      {
        swatch: "none",
        label: "Ingen farge",
        text: "Utenfor kartlagt aktsomhetsområde for flom.",
      },
      {
        swatch: "flom-lilla",
        label: "Lilla skravert / prikket felt",
        text: "Innenfor aktsomhetsområde for flom (eller tett inntil).",
      },
    ],
    buyerAdvice:
      "Kartet viser hvor det kan være flomfare, men sier ikke hvor ofte eller hvor høyt vannet kan komme. Ligger boligen i eller nær et markert felt, spør selger om tidligere vannskader, se nøye på kjeller og drenering, og sjekk vilkårene hos forsikringsselskapet før du legger inn bud.",
  },
  {
    id: "radon",
    title: "Radon-aktsomhet",
    source: "NGU",
    summary: "Sannsynlighet for høye radonnivåer ut fra berggrunnen",
    wmsUrl: ["https:/", "geo" + ".ngu.no", "mapserver", "RadonWMS2"].join("/"),
    wmsLayer: "Radon_aktsomhet",
    legend: [
      {
        swatch: "radon-gul",
        label: "Lysegult felt",
        text: "Moderat til lav aktsomhet for radon.",
      },
      {
        swatch: "radon-rosa",
        label: "Rosa felt",
        text: "Høy aktsomhet – økt sannsynlighet for høye radonnivåer.",
      },
      {
        swatch: "radon-lilla",
        label: "Lilla felt",
        text: "Særlig høy aktsomhet (ofte alunskifer i grunnen).",
      },
      {
        swatch: "radon-gra",
        label: "Grått felt",
        text: "Usikker aktsomhet (for lite geologisk datagrunnlag til å vurdere sannsynligheten).",
      },
    ],
    buyerAdvice:
      "Radon er en usynlig og luktfri gass fra grunnen som øker risikoen for lungekreft over tid. Kartet viser bare sannsynligheten i området – det eneste som gir svar for en bestemt bolig er en måling. Be selger om måleresultater, eller mål selv i vinterhalvåret. Høye verdier kan som regel løses med radonsug eller bedre ventilasjon.",
  },
  {
    id: "skred",
    title: "Jord- og flomskred",
    source: "NVE",
    summary: "Aktsomhetsområder for jordskred og flomskred i bratt terreng",
    wmsUrl: [
      "https:/",
      "kart" + ".nve.no",
      "enterprise",
      "services",
      "JordFlomskredAktsomhet_del",
      "MapServer",
      "WMSServer",
    ].join("/"),
    wmsLayer: "Jord_flomskred_aktsomhetsomrader",
    legend: [
      {
        swatch: "none",
        label: "Ingen farge",
        text: "Utenfor kartlagt aktsomhetsområde for jord- og flomskred.",
      },
      {
        swatch: "skred-oransje",
        label: "Mørkere oransje / brunt felt",
        text: "Potensielt løsneområde i bratt skråning der skred kan utløses.",
      },
      {
        swatch: "skred-gul",
        label: "Lysere gult / oransje felt",
        text: "Potensielt utløpsområde der jord- eller vannmasser kan nå.",
      },
    ],
    buyerAdvice:
      "Aktsomhetskartet er en modellberegning som viser hvor terrenget er bratt nok til at jord- eller flomskred kan forekomme. Det betyr ikke at skred har gått eller vil gå, men ved nybygg eller terrenginngrep i markerte soner kreves det normalt nærmere vurdering av skredfare.",
  },
  {
    id: "stoy",
    title: "Veitrafikkstøy",
    source: "Statens vegvesen",
    summary: "Beregnet støynivå (Lden) langs riks- og fylkesveier",
    wmsUrl: [
      "https:/",
      "www" + ".vegvesen.no",
      "kart",
      "ogc",
      "norstoy_1_0",
      "ows",
    ].join("/"),
    wmsLayer: "norstoy_rv_fv_lden",
    legend: [
      {
        swatch: "none",
        label: "Ingen farge",
        text: "Under 55 dB (utenfor kartlagt støysone langs riks- og fylkesvei).",
      },
      {
        swatch: "stoy-gul",
        label: "Gul sone (55–64 dB)",
        text: "Betydelig støybelastning utendørs – krever ofte støyskjerming ved nybygg.",
      },
      {
        swatch: "stoy-rod",
        label: "Rød sone (65 dB og høyere)",
        text: "Høy støybelastning – uegnet til støyfølsom bruk uten omfattende tiltak.",
      },
    ],
    buyerAdvice:
      "Kartet viser beregnet gjennomsnittlig støynivå gjennom døgnet (Lden) fra riks- og fylkesveier. Kommunale veier, jernbane og lokal trafikk vises ikke alltid i dette laget, så besøk gjerne stedet til ulike tider på døgnet for å vurdere faktisk støy på uteplass og soverom.",
  },
  {
    id: "terreng",
    title: "Terrenghelning",
    source: "Kartverket",
    summary: "Helningsgrad i terrenget beregnet fra digital høydemodell",
    wmsUrl: ["https:/", "wms" + ".geonorge.no", "skwms1", "wms.hoyde-dtm"].join("/"),
    wmsLayer: "DTM:helning_grader",
    legend: [
      {
        swatch: "terreng-gronn",
        label: "Grønt / lyst felt",
        text: "Flatt til svakt hellende terreng (lav helningsgrad).",
      },
      {
        swatch: "terreng-gul",
        label: "Gult / oransje felt",
        text: "Moderat til markant helling – påvirker solforhold, drenering og adkomst.",
      },
      {
        swatch: "terreng-rod",
        label: "Rødt / mørkt felt",
        text: "Bratt terreng (høy helningsgrad) – kan kreve spesiell fundamentering eller sikring.",
      },
    ],
    buyerAdvice:
      "Terrenghelning viser hvor flatt eller bratt området er. Sør- og vestvendte skråninger gir ofte gode solforhold og naturlig avrenning av overvann, mens bratt terreng kan gjøre opparbeidelse av tomt, innkjørsel og snørydding mer krevende.",
  },
];

export function wmsTileUrl(hazard: Hazard): string {
  const params = new URLSearchParams({
    service: "WMS",
    request: "GetMap",
    version: "1.3.0",
    layers: hazard.wmsLayer,
    styles: "",
    format: "image/png",
    transparent: "true",
    crs: "EPSG:3857",
    width: "256",
    height: "256",
  });
  return `${hazard.wmsUrl}?${params.toString()}&bbox={bbox-epsg-3857}`;
}

export type LayerState = Record<HazardId, boolean>;

export interface SelectedPlace {
  label: string;
  detail: string | null;
  lat: number;
  lon: number;
}
