"use client"

import { useMemo } from "react"
import { computeRecommendations, type AdvisoryInput, prettyCropName } from "@/lib/recommendations"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

type Props = {
  season: string | null
  lastCrop: string | null
  soilFertility: string | null
  acres: string | null
  lang?: "en" | "te"
}

export function RecommendationResult({ season, lastCrop, soilFertility, acres, lang = "en" }: Props) {
  const { toast } = useToast()
  const input: AdvisoryInput = {
    season: (season as AdvisoryInput["season"]) || "kharif",
    lastCrop: lastCrop || undefined,
    soilFertility: (soilFertility as AdvisoryInput["soilFertility"]) || "medium",
    acres: acres ? Number(acres) : undefined,
    lang,
  }

  const result = useMemo(() => computeRecommendations(input), [season, lastCrop, soilFertility, acres, lang])

  const t = (en: string, te: string) => (lang === "te" ? te : en)

  const reportLines = [
    t("Smart Crop Advisory Report", "స్మార్ట్ పంట సలహా నివేదిక"),
    "----------------------------------------",
    t(`Season: ${input.season}`, `కాలం: ${input.season}`),
    t(`Last Crop: ${lastCrop || "—"}`, `గత పంట: ${lastCrop || "—"}`),
    t(`Soil Fertility: ${input.soilFertility}`, `నేల సారం: ${input.soilFertility}`),
    input.acres ? t(`Acres: ${input.acres}`, `ఎకరాలు: ${input.acres}`) : "",
    "",
    t("Top Recommendations:", "ముఖ్యమైన సిఫారసులు:"),
    ...result.top.map((r, i) => {
      const title = `${i + 1}. ${prettyCropName(r.crop, lang)} (score: ${r.score})`
      const reasons = r.reasons[lang].map((x) => `   - ${x}`)
      return [title, ...reasons].join("\n")
    }),
    "",
    t("Seasonal Precautions:", "కాలానుగుణ జాగ్రత్తలు:"),
    ...result.seasonAdvice[lang],
    "",
    t("Soil Management:", "నేల నిర్వహణ:"),
    ...result.soilAdvice[lang],
  ].filter(Boolean)

  const handleDownload = async () => {
    try {
      const blob = new Blob([reportLines.join("\n")], { type: "text/plain;charset=utf-8" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      const date = new Date().toISOString().slice(0, 10)
      a.href = url
      a.download = `Crop_Advisory_Report_${date}.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      toast({
        title: t("Report downloaded", "నివేదిక డౌన్‌లోడ్ అయింది"),
        description: t("Check your Downloads folder.", "మీ డౌన్‌లోడ్స్ ఫోల్డర్‌ తనిఖీ చేయండి."),
      })
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: t("Download failed", "డౌన్‌లోడ్ విఫలమైంది"),
        description: e?.message || t("Unexpected error", "అనూహ్యమైన లోపం"),
      })
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">{t("Top Crop Recommendations", "ఉత్తమ పంట సిఫారసులు")}</h2>
        <ol className="list-decimal pl-6 mt-3 space-y-3">
          {result.top.map((r, idx) => (
            <li key={r.crop}>
              <div className="font-medium">{prettyCropName(r.crop, lang)}</div>
              <ul className="list-disc pl-5 text-sm text-muted-foreground mt-1">
                {r.reasons[lang].map((reason, i) => (
                  <li key={`${idx}-${i}`}>{reason}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="font-semibold">{t("Seasonal precautions", "కాలానుగుణ జాగ్రత్తలు")}</h3>
        <ul className="list-disc pl-5 text-sm text-muted-foreground mt-2">
          {result.seasonAdvice[lang].map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold">{t("Soil management", "నేల నిర్వహణ")}</h3>
        <ul className="list-disc pl-5 text-sm text-muted-foreground mt-2">
          {result.soilAdvice[lang].map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      </div>

      <div className="pt-2">
        <Button onClick={handleDownload}>{t("Download Report", "నివేదికను డౌన్‌లోడ్ చేయండి")}</Button>
      </div>
    </section>
  )
}

export default RecommendationResult
