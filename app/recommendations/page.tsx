"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { useSearchParams } from "next/navigation"
import {
  computeRecommendations,
  prettyCropName,
  type AdvisoryInput,
  type Season,
  type Fertility,
  formatYield,
  formatCurrency,
} from "@/lib/recommendations"
import {
  Sprout,
  ArrowLeft,
  TrendingUp,
  Droplets,
  Thermometer,
  AlertTriangle,
  CheckCircle,
  Calendar,
  DollarSign,
  Leaf,
  Download,
} from "lucide-react"
import Link from "next/link"

export default function RecommendationsPage() {
  const searchParams = useSearchParams()
  const initialLang = (searchParams.get("lang") === "te" ? "telugu" : "english") as "english" | "telugu"
  const [language, setLanguage] = useState<"english" | "telugu">(initialLang)
  const [isDownloading, setIsDownloading] = useState(false)
  const { toast } = useToast()

  const input = useMemo<AdvisoryInput>(() => {
    const season = (searchParams.get("season") || "rabi") as Season
    const soilFertility = (searchParams.get("soilFertility") || "medium") as Fertility
    const lastCrop = searchParams.get("lastCrop") || undefined
    const acresStr = searchParams.get("acres") || undefined
    const acres = acresStr ? Number(acresStr) : undefined
    const lang = searchParams.get("lang") === "te" ? "te" : "en"
    const soilType = searchParams.get("soilType") || undefined
    return { season, soilFertility, lastCrop, acres, lang, soilType }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()])

  const result = useMemo(() => computeRecommendations(input), [input])

  const content = useMemo(() => {
    const isEn = language === "english"
    const langKey = isEn ? "en" : "te"
    const seasonLabel = isEn
      ? input.season === "kharif"
        ? "Kharif Season"
        : input.season === "rabi"
          ? "Rabi Season"
          : "Zaid Season"
      : input.season === "kharif"
        ? "ఖరీఫ్ సీజన్"
        : input.season === "rabi"
          ? "రబీ సీజన్"
          : "జైద్ సీజన్"

    const toPercent = (score: number) => {
      const pct = Math.round((Math.max(0, Math.min(8, score)) / 8) * 100)
      return Math.max(0, Math.min(100, pct))
    }

    const localizedCrops = result.top.map((r) => ({
      name: prettyCropName(r.crop, langKey as "en" | "te"),
      yield: formatYield(r.expectedYieldQPerAcre, langKey as "en" | "te"),
      profit: (formatCurrency(r.expectedProfitRsPerAcre, langKey as "en" | "te") +
        (isEn ? " per acre" : " ప్రతి ఎకరానికి")) as string,
      season: seasonLabel,
      suitability: toPercent(r.score),
      reasons: r.reasons[langKey as "en" | "te"],
    }))

    return {
      title: isEn ? "Your Crop Recommendations" : "మీ పంట సిఫార్సులు",
      subtitle: isEn ? "Based on your farm analysis" : "మీ వ్యవసాయ విశ్లేషణ ఆధారంగా",
      loading: isEn ? "Analyzing your farm data..." : "మీ వ్యవసాయ డేటాను విశ్లేషిస్తున్నాము...",
      tabs: {
        recommendations: isEn ? "Recommendations" : "సిఫార్సులు",
        weather: isEn ? "Weather Insights" : "వాతావరణ సమాచారం",
        precautions: isEn ? "Precautions" : "జాగ్రత్తలు",
      },
      recommendations: {
        title: isEn ? "Recommended Crops" : "సిఫార్సు చేయబడిన పంటలు",
        subtitle: isEn ? "Best crops for your current conditions" : "మీ ప్రస్తుత పరిస్థితులకు అనువైన పంటలు",
        crops: localizedCrops,
      },
      weather: {
        title: isEn ? "Weather Forecast" : "వాతావరణ అంచనా",
        subtitle: isEn ? "Next 15 days outlook" : "తదుపరి 15 రోజుల దృక్పథం",
        temperature: isEn ? "—" : "—",
        rainfall: isEn ? "—" : "—",
        humidity: isEn ? "—" : "—",
        conditions: isEn ? "Favorable for planting" : "నాటడానికి అనుకూలం",
      },
      precautions: {
        title: isEn ? "Important Precautions" : "ముఖ్యమైన జాగ్రత్తలు",
        items: [
          {
            type: "info",
            title: isEn ? "Rotation Advice" : "పంటల మార్పిడి సలహా",
            description: (isEn ? result.seasonAdvice.en[0] : result.seasonAdvice.te[0]) || "",
          },
          {
            type: "success",
            title: isEn ? "Soil Nutrition" : "మట్టి పోషణ",
            description: (isEn ? result.soilAdvice.en[0] : result.soilAdvice.te[0]) || "",
          },
          {
            type: "warning",
            title: isEn ? "General Tip" : "సాధారణ సూచన",
            description: (isEn ? result.seasonAdvice.en[1] : result.seasonAdvice.te[1]) || "",
          },
        ],
      },
      buttons: {
        newAnalysis: isEn ? "New Analysis" : "కొత్త విశ్లేషణ",
        backHome: isEn ? "Back to Home" : "హోమ్‌కు తిరిగి",
        downloadReport: isEn ? "Download Report" : "రిపోర్ట్ డౌన్‌లోడ్",
      },
    }
  }, [language, input, result])

  const currentContent = content

  const downloadReport = async () => {
    setIsDownloading(true)

    try {
      toast({
        title: language === "english" ? "Generating Report..." : "రిపోర్ట్ తయారు చేస్తున్నాము...",
        description:
          language === "english"
            ? "Please wait while we prepare your crop advisory report."
            : "మీ పంట సలహా రిపోర్ట్ తయారు చేస్తున్నాము, దయచేసి వేచి ఉండండి.",
      })

      await new Promise((resolve) => setTimeout(resolve, 1500))

      const reportContent = `TEAM AGROSPHERE - SMART CROP ADVISORY REPORT
============================================

${currentContent.title}
${currentContent.subtitle}

RECOMMENDED CROPS:
${currentContent.recommendations.crops
  .map(
    (crop, index) => `
${index + 1}. ${crop.name}
   - Expected Yield: ${crop.yield}
   - Profit Potential: ${crop.profit}
   - Season: ${crop.season}
   - Suitability Score: ${crop.suitability}%
   - Reasons:
     ${crop.reasons.map((reason) => `• ${reason}`).join("\n     ")}
`,
  )
  .join("")}

WEATHER FORECAST:
- Temperature: ${currentContent.weather.temperature}
- Rainfall: ${currentContent.weather.rainfall}
- Humidity: ${currentContent.weather.humidity}
- Conditions: ${currentContent.weather.conditions}

PRECAUTIONS:
${currentContent.precautions.items
  .map(
    (item, index) => `
${index + 1}. ${item.title}
   ${item.description}
`,
  )
  .join("")}

Generated on: ${new Date().toLocaleDateString()}
Report by: Team Agrosphere Smart Crop Advisory System
      `

      const blob = new Blob([reportContent], {
        type: "text/plain;charset=utf-8",
      })

      const url = URL.createObjectURL(blob)

      const downloadLink = document.createElement("a")
      downloadLink.href = url
      downloadLink.download = `Crop_Advisory_Report_${new Date().toISOString().split("T")[0]}.txt`
      downloadLink.style.display = "none"

      document.body.appendChild(downloadLink)
      downloadLink.click()
      document.body.removeChild(downloadLink)

      setTimeout(() => {
        URL.revokeObjectURL(url)
      }, 100)

      toast({
        title: language === "english" ? "Report Downloaded Successfully!" : "రిపోర్ట్ విజయవంతంగా డౌన్‌లోడ్ అయ్యింది!",
        description:
          language === "english"
            ? "Your crop advisory report has been saved to your downloads folder."
            : "మీ పంట సలహా రిపోర్ట్ మీ డౌన్‌లోడ్స్ ఫోల్డర్‌లో సేవ్ చేయబడింది.",
        variant: "default",
      })
    } catch (error) {
      console.error("[v0] Download error:", error)
      toast({
        title: language === "english" ? "Download Failed" : "డౌన్‌లోడ్ విఫలమైంది",
        description:
          language === "english"
            ? "There was an error generating your report. Please try again."
            : "మీ రిపోర్ట్ తయారు చేయడంలో లోపం జరిగింది. దయచేసి మళ్లీ ప్రయత్నించండి.",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
    }
  }

  if (searchParams.get("season") === null || searchParams.get("soilFertility") === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Sprout className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Please provide necessary inputs</h2>
          <Progress value={75} className="w-64 mx-auto" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sprout className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Team Agrosphere</h1>
                <p className="text-sm text-muted-foreground">Smart Crop Advisory</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/advisory">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {currentContent.buttons.newAnalysis}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{currentContent.title}</h1>
              <p className="text-muted-foreground">{currentContent.subtitle}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setLanguage(language === "english" ? "telugu" : "english")}>
                {language === "english" ? "తెలుగు" : "English"}
              </Button>
              <Button variant="outline" onClick={downloadReport} disabled={isDownloading}>
                <Download className={`w-4 h-4 mr-2 ${isDownloading ? "animate-spin" : ""}`} />
                {isDownloading
                  ? language === "english"
                    ? "Generating..."
                    : "తయారు చేస్తున్నాము..."
                  : currentContent.buttons.downloadReport}
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="recommendations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="recommendations">{currentContent.tabs.recommendations}</TabsTrigger>
            <TabsTrigger value="weather">{currentContent.tabs.weather}</TabsTrigger>
            <TabsTrigger value="precautions">{currentContent.tabs.precautions}</TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">{currentContent.recommendations.title}</h2>
              <p className="text-muted-foreground mb-6">{currentContent.recommendations.subtitle}</p>
            </div>

            <div className="grid gap-6">
              {currentContent.recommendations.crops.map((crop, index) => (
                <Card key={index} className="relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant={crop.suitability >= 90 ? "default" : crop.suitability >= 85 ? "secondary" : "outline"}
                    >
                      {crop.suitability}% Match
                    </Badge>
                  </div>

                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Leaf className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{crop.name}</CardTitle>
                        <CardDescription>{crop.season}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Expected Yield</p>
                          <p className="font-semibold">{crop.yield}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Profit Potential</p>
                          <p className="font-semibold">{crop.profit}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Best Season</p>
                          <p className="font-semibold">{crop.season}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="font-medium text-foreground mb-2">Why this crop is recommended:</p>
                      <ul className="space-y-1">
                        {crop.reasons.map((reason, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Suitability Score</span>
                        <span className="text-sm text-muted-foreground">{crop.suitability}%</span>
                      </div>
                      <Progress value={crop.suitability} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="weather" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">{currentContent.weather.title}</h2>
              <p className="text-muted-foreground mb-6">{currentContent.weather.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Temperature</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-foreground">{currentContent.weather.temperature}</p>
                  <p className="text-sm text-muted-foreground">Daily range</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Rainfall</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-foreground">{currentContent.weather.rainfall}</p>
                  <p className="text-sm text-muted-foreground">Expected</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Humidity</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-foreground">{currentContent.weather.humidity}</p>
                  <p className="text-sm text-muted-foreground">Average range</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Conditions</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold text-primary">{currentContent.weather.conditions}</p>
                  <p className="text-sm text-muted-foreground">Overall outlook</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="precautions" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">{currentContent.precautions.title}</h2>
            </div>

            <div className="space-y-4">
              {currentContent.precautions.items.map((item, index) => (
                <Alert
                  key={index}
                  className={
                    item.type === "warning"
                      ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20"
                      : item.type === "success"
                        ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                        : "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
                  }
                >
                  {item.type === "warning" && <AlertTriangle className="h-4 w-4 text-yellow-600" />}
                  {item.type === "success" && <CheckCircle className="h-4 w-4 text-green-600" />}
                  {item.type === "info" && <Droplets className="h-4 w-4 text-blue-600" />}
                  <AlertTitle
                    className={
                      item.type === "warning"
                        ? "text-yellow-800 dark:text-yellow-200"
                        : item.type === "success"
                          ? "text-green-800 dark:text-green-200"
                          : "text-blue-800 dark:text-blue-200"
                    }
                  >
                    {item.title}
                  </AlertTitle>
                  <AlertDescription
                    className={
                      item.type === "warning"
                        ? "text-yellow-700 dark:text-yellow-300"
                        : item.type === "success"
                          ? "text-green-700 dark:text-green-300"
                          : "text-blue-700 dark:text-blue-300"
                    }
                  >
                    {item.description}
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Button size="lg" asChild>
            <Link href="/advisory">{currentContent.buttons.newAnalysis}</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/">{currentContent.buttons.backHome}</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
