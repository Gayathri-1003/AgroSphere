"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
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
  const [language, setLanguage] = useState("english")
  const [loading, setLoading] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate API call for recommendations
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const downloadReport = async () => {
    setIsDownloading(true)

    try {
      const currentContent = content[language as keyof typeof content]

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

      // Create download URL
      const url = URL.createObjectURL(blob)

      // Create temporary download link
      const downloadLink = document.createElement("a")
      downloadLink.href = url
      downloadLink.download = `Crop_Advisory_Report_${new Date().toISOString().split("T")[0]}.txt`
      downloadLink.style.display = "none"

      // Add to DOM, click, and remove
      document.body.appendChild(downloadLink)
      downloadLink.click()
      document.body.removeChild(downloadLink)

      // Clean up the URL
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

  const content = {
    english: {
      title: "Your Crop Recommendations",
      subtitle: "Based on your farm analysis",
      loading: "Analyzing your farm data...",
      tabs: {
        recommendations: "Recommendations",
        weather: "Weather Insights",
        precautions: "Precautions",
      },
      recommendations: {
        title: "Recommended Crops",
        subtitle: "Best crops for your current conditions",
        crops: [
          {
            name: "Tomato",
            yield: "15-20 tons/hectare",
            profit: "₹80,000-₹1,20,000/hectare",
            season: "Rabi Season",
            suitability: 95,
            reasons: [
              "High soil fertility matches tomato requirements",
              "Previous crop rotation supports tomato growth",
              "Current weather conditions favorable",
            ],
          },
          {
            name: "Onion",
            yield: "25-30 tons/hectare",
            profit: "₹60,000-₹90,000/hectare",
            season: "Rabi Season",
            suitability: 88,
            reasons: ["Good market demand", "Suitable for your soil type", "Low water requirement matches your area"],
          },
          {
            name: "Wheat",
            yield: "4-5 tons/hectare",
            profit: "₹40,000-₹60,000/hectare",
            season: "Rabi Season",
            suitability: 82,
            reasons: ["Traditional crop for your region", "Stable market prices", "Good for soil health improvement"],
          },
        ],
      },
      weather: {
        title: "Weather Forecast",
        subtitle: "Next 15 days outlook",
        temperature: "22-28°C",
        rainfall: "Light to moderate",
        humidity: "65-75%",
        conditions: "Favorable for planting",
      },
      precautions: {
        title: "Important Precautions",
        items: [
          {
            type: "warning",
            title: "Pest Management",
            description: "Monitor for early blight in tomatoes. Apply preventive fungicide spray.",
          },
          {
            type: "info",
            title: "Irrigation Schedule",
            description: "Water every 3-4 days initially, then adjust based on plant growth.",
          },
          {
            type: "success",
            title: "Soil Preparation",
            description: "Your soil fertility is good. Add organic compost for better results.",
          },
        ],
      },
      buttons: {
        newAnalysis: "New Analysis",
        backHome: "Back to Home",
        downloadReport: "Download Report",
      },
    },
    telugu: {
      title: "మీ పంట సిఫార్సులు",
      subtitle: "మీ వ్యవసాయ విశ్లేషణ ఆధారంగా",
      loading: "మీ వ్యవసాయ డేటాను విశ్లేషిస్తున్నాము...",
      tabs: {
        recommendations: "సిఫార్సులు",
        weather: "వాతావరణ సమాచారం",
        precautions: "జాగ్రత్తలు",
      },
      recommendations: {
        title: "సిఫార్సు చేయబడిన పంటలు",
        subtitle: "మీ ప్రస్తుత పరిస్థితులకు అనువైన పంటలు",
        crops: [
          {
            name: "టమాటో",
            yield: "15-20 టన్నులు/హెక్టార్",
            profit: "₹80,000-₹1,20,000/హెక్టార్",
            season: "రబీ సీజన్",
            suitability: 95,
            reasons: [
              "అధిక మట్టి సారవంతత టమాటో అవసరాలకు సరిపోతుంది",
              "మునుపటి పంట మార్పిడి టమాటో పెరుగుదలకు మద్దతు ఇస్తుంది",
              "ప్రస్తుత వాతావరణ పరిస్థితులు అనుకూలంగా ఉన్నాయి",
            ],
          },
          {
            name: "ఉల్లిపాయ",
            yield: "25-30 టన్నులు/హెక్టార్",
            profit: "₹60,000-₹90,000/హెక్టార్",
            season: "రబీ సీజన్",
            suitability: 88,
            reasons: ["మంచి మారెట్ డిమాండ్", "మీ మట్టి రకానికి అనుకూలం", "తక్కువ నీటి అవసరం మీ ప్రాంతానికి సరిపోతుంది"],
          },
          {
            name: "గోధుమ",
            yield: "4-5 టన్నులు/హెక్టార్",
            profit: "₹40,000-₹60,000/హెక్టార్",
            season: "రబీ సీజన్",
            suitability: 82,
            reasons: ["మీ ప్రాంతానికి సాంప్రదాయ పంట", "స్థిరమైన మారెట్ ధరలు", "మట్టి ఆరోగ్య మెరుగుదలకు మంచిది"],
          },
        ],
      },
      weather: {
        title: "వాతావరణ అంచనా",
        subtitle: "తదుపరి 15 రోజుల దృక్పథం",
        temperature: "22-28°C",
        rainfall: "తేలికపాటి నుండి మధ్యస్థ",
        humidity: "65-75%",
        conditions: "నాటడానికి అనుకూలం",
      },
      precautions: {
        title: "ముఖ్యమైన జాగ్రత్తలు",
        items: [
          {
            type: "warning",
            title: "కీట నిర్వహణ",
            description: "టమాటోలలో ప్రారంభ వాడిపోవడాన్ని పర్యవేక్షించండి. నివారణ ఫంగిసైడ్ స్ప్రే వేయండి.",
          },
          {
            type: "info",
            title: "నీటిపారుదల షెడ్యూల్",
            description: "మొదట్లో 3-4 రోజులకు ఒకసారి నీరు, తర్వాత మొక్కల పెరుగుదల ఆధారంగా సర్దుబాటు చేయండి.",
          },
          {
            type: "success",
            title: "మట్టి తయారీ",
            description: "మీ మట్టి సారవంతత మంచిది. మెరుగైన ఫలితాల కోసం సేంద్రీయ కంపోస్ట్ జోడించండి.",
          },
        ],
      },
      buttons: {
        newAnalysis: "కొత్త విశ్లేషణ",
        backHome: "హోమ్‌కు తిరిగి",
        downloadReport: "రిపోర్ట్ డౌన్‌లోడ్",
      },
    },
  }

  const currentContent = content[language as keyof typeof content]

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Sprout className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">{currentContent.loading}</h2>
          <Progress value={75} className="w-64 mx-auto" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
        {/* Header */}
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

        {/* Main Content */}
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

        {/* Action Buttons */}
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
