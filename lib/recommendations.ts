export type Season = "kharif" | "rabi" | "zaid"
export type Fertility = "very-low" | "low" | "medium" | "high" | "very-high"

export interface AdvisoryInput {
  season: Season
  lastCrop?: string // normalized key (e.g., "rice", "wheat", "maize", "chickpea")
  soilFertility: Fertility
  acres?: number
  lang?: "en" | "te"
  soilType?: string // normalized key (e.g., "black", "red", "alluvial", "laterite", "loam", "clay-loam", "sandy-loam", "saline", "alkaline")
}

type CropKey =
  | "rice"
  | "wheat"
  | "maize"
  | "sorghum"
  | "bajra"
  | "cotton"
  | "soybean"
  | "groundnut"
  | "mustard"
  | "chickpea"
  | "lentil"
  | "barley"
  | "pea"
  | "pigeonPea"
  | "greenGram"
  | "cucumber"
  | "watermelon"
  | "pumpkin"
  | "fodderMaize"

type Demand = "low" | "medium" | "high"
type Family = "cereal" | "legume" | "oilseed" | "fiber" | "cucurbit" | "pulse" // alias for legume pulses

const cropCatalog: Record<
  CropKey,
  {
    family: Family
    demand: Demand
    names: { en: string; te: string }
  }
> = {
  rice: { family: "cereal", demand: "high", names: { en: "Rice (Paddy)", te: "వరి (ప్యాడీ)" } },
  wheat: { family: "cereal", demand: "high", names: { en: "Wheat", te: "గోధుమలు" } },
  maize: { family: "cereal", demand: "medium", names: { en: "Maize", te: "మొక్కజొన్న" } },
  sorghum: { family: "cereal", demand: "low", names: { en: "Sorghum (Jowar)", te: "జొన్న" } },
  bajra: { family: "cereal", demand: "low", names: { en: "Pearl Millet (Bajra)", te: "సజ్జలు" } },
  cotton: { family: "fiber", demand: "high", names: { en: "Cotton", te: "పత్తి" } },
  soybean: { family: "oilseed", demand: "medium", names: { en: "Soybean", te: "సోయాబీన్" } },
  groundnut: { family: "oilseed", demand: "medium", names: { en: "Groundnut", te: "వరుసెనగ" } },
  mustard: { family: "oilseed", demand: "medium", names: { en: "Mustard", te: "ఆవాలు" } },
  chickpea: { family: "pulse", demand: "low", names: { en: "Chickpea (Gram)", te: "సెనగలు" } },
  lentil: { family: "pulse", demand: "low", names: { en: "Lentil", te: "మసూర్ దాల్" } },
  barley: { family: "cereal", demand: "medium", names: { en: "Barley", te: "యవలు" } },
  pea: { family: "pulse", demand: "low", names: { en: "Pea", te: "బటానీలు" } },
  pigeonPea: { family: "pulse", demand: "low", names: { en: "Pigeon Pea (Tur/Red Gram)", te: "కందులు (తూర్ దాల్)" } },
  greenGram: { family: "pulse", demand: "low", names: { en: "Green Gram (Moong)", te: "పెసర్లు (మూంగ్)" } },
  cucumber: { family: "cucurbit", demand: "medium", names: { en: "Cucumber", te: "దోసకాయ" } },
  watermelon: { family: "cucurbit", demand: "medium", names: { en: "Watermelon", te: "పుచ్చకాయ" } },
  pumpkin: { family: "cucurbit", demand: "medium", names: { en: "Pumpkin", te: "గుమ్మడికాయ" } },
  fodderMaize: { family: "cereal", demand: "medium", names: { en: "Fodder Maize", te: "పశువుల కోసం మొక్కజొన్న" } },
}

const seasonCrops: Record<Season, CropKey[]> = {
  kharif: ["rice", "maize", "cotton", "soybean", "groundnut", "bajra", "pigeonPea", "sorghum"],
  rabi: ["wheat", "mustard", "chickpea", "barley", "pea", "lentil"],
  zaid: ["greenGram", "cucumber", "watermelon", "pumpkin", "fodderMaize"],
}

const fertilityAllowance: Record<Fertility, Demand[]> = {
  "very-low": ["low"],
  low: ["low", "medium"], // preferably amend soil
  medium: ["low", "medium"],
  high: ["medium", "high"],
  "very-high": ["high", "medium"],
}

function normalizeCropKey(raw?: string): CropKey | undefined {
  if (!raw) return undefined
  const s = raw.toLowerCase().replace(/\s+/g, "")
  const map: Record<string, CropKey> = {
    rice: "rice",
    paddy: "rice",
    wheat: "wheat",
    maize: "maize",
    corn: "maize",
    sorghum: "sorghum",
    jowar: "sorghum",
    bajra: "bajra",
    millet: "bajra",
    cotton: "cotton",
    soybean: "soybean",
    soya: "soybean",
    groundnut: "groundnut",
    peanut: "groundnut",
    mustard: "mustard",
    chickpea: "chickpea",
    gram: "chickpea",
    lentil: "lentil",
    barley: "barley",
    pea: "pea",
    pigeonpea: "pigeonPea",
    tur: "pigeonPea",
    redgram: "pigeonPea",
    greengram: "greenGram",
    moong: "greenGram",
    cucumber: "cucumber",
    watermelon: "watermelon",
    pumpkin: "pumpkin",
    foddermaize: "fodderMaize",
  }
  return map[s]
}

type SoilKey = "black" | "red" | "alluvial" | "laterite" | "loam" | "clay-loam" | "sandy-loam" | "saline" | "alkaline"

function normalizeSoilType(raw?: string): SoilKey | undefined {
  if (!raw) return undefined
  const s = raw.toLowerCase().trim().replace(/\s+/g, " ")
  if (/(black|regur)/.test(s)) return "black"
  if (/red/.test(s)) return "red"
  if (/alluvial|silt/.test(s)) return "alluvial"
  if (/laterite/.test(s)) return "laterite"
  if (/(clay\s*loam|loamy\s*clay)/.test(s)) return "clay-loam"
  if (/(sandy\s*loam)/.test(s)) return "sandy-loam"
  if (/loam/.test(s)) return "loam"
  if (/saline|salt/.test(s)) return "saline"
  if (/alkaline|sodic/.test(s)) return "alkaline"
  return undefined
}

const cropSoilPreferences: Record<CropKey, { preferred: SoilKey[]; avoid?: SoilKey[] }> = {
  rice: { preferred: ["clay-loam", "alluvial", "loam"], avoid: ["sandy-loam", "saline", "alkaline"] },
  wheat: { preferred: ["loam", "clay-loam", "alluvial"], avoid: ["sandy-loam", "saline"] },
  maize: { preferred: ["loam", "alluvial", "clay-loam"], avoid: ["saline", "alkaline"] },
  sorghum: { preferred: ["red", "sandy-loam", "loam"] },
  bajra: { preferred: ["sandy-loam", "red", "loam"] },
  cotton: { preferred: ["black", "clay-loam"], avoid: ["saline", "alkaline"] },
  soybean: { preferred: ["loam", "clay-loam", "black"], avoid: ["sandy-loam"] },
  groundnut: { preferred: ["sandy-loam", "red", "loam"], avoid: ["clay-loam"] },
  mustard: { preferred: ["loam", "alluvial", "clay-loam"] },
  chickpea: { preferred: ["loam", "clay-loam"] },
  lentil: { preferred: ["loam", "alluvial"] },
  barley: { preferred: ["loam", "alluvial"] },
  pea: { preferred: ["loam", "clay-loam"] },
  pigeonPea: { preferred: ["black", "clay-loam", "loam"] },
  greenGram: { preferred: ["sandy-loam", "loam", "red"] },
  cucumber: { preferred: ["sandy-loam", "loam"] },
  watermelon: { preferred: ["sandy-loam", "loam"] },
  pumpkin: { preferred: ["sandy-loam", "loam"] },
  fodderMaize: { preferred: ["loam", "alluvial"] },
}

export interface Recommendation {
  crop: CropKey
  score: number
  reasons: { en: string[]; te: string[] }
  expectedYieldQPerAcre: number
  expectedProfitRsPerAcre: number
}

export interface AdvisoryResult {
  top: Recommendation[]
  seasonAdvice: { en: string[]; te: string[] }
  soilAdvice: { en: string[]; te: string[] }
}

const baseYieldQ: Record<CropKey, number> = {
  rice: 22,
  wheat: 20,
  maize: 18,
  sorghum: 10,
  bajra: 8,
  cotton: 8, // seed cotton
  soybean: 7,
  groundnut: 8,
  mustard: 6,
  chickpea: 7,
  lentil: 6,
  barley: 16,
  pea: 8,
  pigeonPea: 6,
  greenGram: 6,
  cucumber: 90,
  watermelon: 110,
  pumpkin: 100,
  fodderMaize: 140,
}

const pricePerQ: Record<CropKey, number> = {
  rice: 2200,
  wheat: 2100,
  maize: 1800,
  sorghum: 1800,
  bajra: 1850,
  cotton: 6500, // per q of seed cotton
  soybean: 4200,
  groundnut: 5500,
  mustard: 5400,
  chickpea: 5200,
  lentil: 5600,
  barley: 1800,
  pea: 4200,
  pigeonPea: 5600,
  greenGram: 6500,
  cucumber: 900, // veg/fruit have higher yield but lower price per q
  watermelon: 700,
  pumpkin: 600,
  fodderMaize: 400, // fodder economics differ; indicative
}

export function computeRecommendations(input: AdvisoryInput): AdvisoryResult {
  const lang = input.lang ?? "en"
  const last = normalizeCropKey(input.lastCrop)
  const allowedDemands = fertilityAllowance[input.soilFertility]
  const candidates = seasonCrops[input.season]
  const soil = normalizeSoilType(input.soilType)

  const scored: Recommendation[] = candidates.map((crop) => {
    const meta = cropCatalog[crop]
    let score = 0
    const reasonsEn: string[] = []
    const reasonsTe: string[] = []

    // Season fit
    score += 3
    reasonsEn.push("Suitable for the selected season.")
    reasonsTe.push("ఎంచుకున్న కాలానికి అనుకూలమైన పంట.")

    // Fertility match
    if (allowedDemands.includes(meta.demand)) {
      score += 2
      reasonsEn.push("Matches soil fertility.")
      reasonsTe.push("నేల సారానికి అనుగుణంగా ఉంది.")
    } else {
      score -= 2
      reasonsEn.push("Higher nutrient demand than current soil fertility.")
      reasonsTe.push("ప్రస్తుతం నేల సారానికి కంటే ఎక్కువ పోషకాలు అవసరం.")
    }

    // Rotation
    let rotationFactor = 1
    if (last) {
      const lastMeta = cropCatalog[last]
      if (lastMeta && lastMeta.family !== meta.family) {
        score += 2
        rotationFactor = 1.05
        reasonsEn.push("Improves rotation (different crop family than last crop).")
        reasonsTe.push("పంటల మార్పిడికి అనుకూలం (గత పంట కుటుంబానికి భిన్నం).")
      } else {
        score -= 1
        rotationFactor = 0.95
        reasonsEn.push("Same family as last crop; consider rotation for soil health.")
        reasonsTe.push("గత పంట కుటుంబమే; నేల ఆరోగ్యానికి మార్పిడి పంటను పరిగణించండి.")
      }
    }

    let soilFactor = 1
    if (soil) {
      const pref = cropSoilPreferences[crop]
      if (pref.preferred.includes(soil)) {
        score += 1
        soilFactor *= 1.05
        reasonsEn.push("Good match for your soil type.")
        reasonsTe.push("మీ మట్టి రకానికి అనుకూలం.")
      } else if (pref.avoid?.includes(soil)) {
        score -= 1
        soilFactor *= 0.95
        reasonsEn.push("Less suitable for your soil type.")
        reasonsTe.push("మీ మట్టి రకానికి తక్కువగా సరిపోతుంది.")
      }
    }

    // Farm size nuance
    if (typeof input.acres === "number") {
      if (
        input.acres <= 1 &&
        (crop === "cucumber" || crop === "watermelon" || crop === "pumpkin" || crop === "greenGram")
      ) {
        score += 1
      }
    }

    const base = baseYieldQ[crop]
    const fertFactor =
      input.soilFertility === "very-low"
        ? 0.6
        : input.soilFertility === "low"
          ? 0.8
          : input.soilFertility === "medium"
            ? 1.0
            : input.soilFertility === "high"
              ? 1.1
              : 1.15
    const expectedYieldQPerAcre = Math.max(0, Math.round(base * fertFactor * rotationFactor * soilFactor))
    const expectedProfitRsPerAcre = Math.max(0, Math.round(expectedYieldQPerAcre * pricePerQ[crop]))

    return {
      crop,
      score,
      reasons: { en: reasonsEn, te: reasonsTe },
      expectedYieldQPerAcre,
      expectedProfitRsPerAcre,
    }
  })

  scored.sort((a, b) => b.score - a.score)
  const top = scored.slice(0, 3)

  const seasonAdvice =
    input.season === "kharif"
      ? {
          en: [
            "Ensure proper field drainage to manage heavy monsoon rains.",
            "Use seed treatment to prevent early-season pests and diseases.",
            "Opt for timely sowing (June–July) based on monsoon onset.",
          ],
          te: [
            "భారీ వర్షాలకు క్షేత్రంలో నీటి పారుదల సక్రమంగా ఉండేలా చూడండి.",
            "కాలం మొదట్లో కీటకాలు/రోగాల నివారణకు విత్తన శుద్ధి చేయండి.",
            "మాన్సూన్ ప్రారంభాన్ని బట్టి సమయానికి విత్తండి (జూన్–జూలై).",
          ],
        }
      : input.season === "rabi"
        ? {
            en: [
              "Conserve soil moisture after monsoon; prepare a good seedbed.",
              "Watch for frost in sensitive areas and irrigate to reduce stress.",
              "Sow on time (Oct–Nov) to capture residual moisture.",
            ],
            te: [
              "వానలు తగ్గిన తర్వాత నేల తేమను కాపాడండి; మంచి విత్తన మంచం సిద్ధం చేయండి.",
              "చలికి సున్నితమైన ప్రాంతాల్లో పళ్ళు/చలి ప్రభావం పట్ల జాగ్రత్తగా ఉండండి; నీరు పెట్టడం ద్వారా ఒత్తిడిని తగ్గించవచ్చు.",
              "మిగిలిన తేమను ఉపయోగించుకునేలా సమయానికి విత్తండి (అక్టో–నవం).",
            ],
          }
        : {
            en: [
              "Plan assured irrigation; summer crops need frequent watering.",
              "Mulch to reduce evaporation and manage weeds.",
              "Sow early (Mar–Apr) to avoid peak heat stress.",
            ],
            te: [
              "నీటి సదుపాయం ఖచ్చితంగా ఉండేలా ప్లాన్ చేయండి; వేసవి పంటలకు తరచుగా నీరు అవసరం.",
              "ఆవిరీభవనాన్ని తగ్గించడానికి మల్చింగ్ చేయండి మరియు కలుపు నియంత్రించండి.",
              "ఉష్ణ ఒత్తిడిని తగ్గించేందుకు ముందుగానే (మార్చి–ఏప్రిల్) విత్తండి.",
            ],
          }

  const soilAdvice =
    input.soilFertility === "very-low" || input.soilFertility === "low"
      ? {
          en: [
            "Incorporate 2–3 tons/acre of well-decomposed FYM/compost.",
            "Prefer pulses/millets; avoid very high nutrient-demanding crops.",
            "Do a soil test and apply balanced NPK with micronutrients.",
          ],
          te: [
            "బాగా కుళ్లిన FYM/కంపోస్ట్ ను ఎకరానికి 2–3 టన్నులు కలపండి.",
            "పప్పుదినుసులు/మిల్లెట్స్ ను ప్రాధాన్యం ఇవ్వండి; అధిక పోషకాల పంటలను నివారించండి.",
            "నేల పరీక్ష చేసి సమతుల్య NPK తో సూక్ష్మపోషకాలు కూడా ఇవ్వండి.",
          ],
        }
      : input.soilFertility === "very-high" || input.soilFertility === "high"
        ? {
            en: [
              "High fertility supports nutrient-demanding crops with proper management.",
              "Split nitrogen applications and monitor lodging risk.",
              "Use site-specific nutrient management to avoid wastage.",
            ],
            te: [
              "అధిక సారం సరైన నిర్వహణతో అధిక పోషక అవసరమైన పంటలకు అనుకూలం.",
              "నైట్రోజన్ ను విడతలవారీగా ఇవ్వండి; పడిపోవుట (లాడ్జింగ్) ప్రమాదాన్ని గమనించండి.",
              "స్థలానికి తగిన పోషక నిర్వహణతో వృథాను నివారించండి.",
            ],
          }
        : {
            en: [
              "Maintain balanced fertilization and organic matter levels.",
              "Rotate cereals with pulses/oilseeds to keep soil healthy.",
            ],
            te: ["సమతుల్య ఎరువుల వినియోగం మరియు సేంద్రీయ పదార్థాన్ని నిలుపుకోండి.", "నేల ఆరోగ్యానికి ధాన్యాలు–పప్పులు/నూనెగింజల మార్పిడిని పాటించండి."],
          }

  // Translate reasons crop names inline if needed
  const localizedTop = top.map((r) => ({
    ...r,
    reasons: {
      en: r.reasons.en,
      te: r.reasons.te,
    },
  }))

  return { top: localizedTop, seasonAdvice, soilAdvice }
}

export function prettyCropName(key: CropKey, lang: "en" | "te" = "en") {
  return cropCatalog[key].names[lang]
}

export function formatYield(qPerAcre: number, lang: "en" | "te" = "en") {
  const num = new Intl.NumberFormat(lang === "en" ? "en-IN" : "te-IN", {
    maximumFractionDigits: 0,
  }).format(qPerAcre)
  return lang === "en" ? `${num} q/acre` : `${num} q/ఎకరం`
}

export function formatCurrency(rsPerAcre: number, lang: "en" | "te" = "en") {
  const fmt = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    rsPerAcre,
  )
  return lang === "en" ? fmt : fmt // currency format is same; suffix handled in UI
}
