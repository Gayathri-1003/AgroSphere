"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Upload, ArrowLeft, ArrowRight, Sprout } from "lucide-react"
import Link from "next/link"

export default function AdvisoryPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    acres: "",
    customAcres: "", // Added field for custom acres input
    fieldImage: null as File | null,
    soilFertility: "",
    lastCrop: "",
    otherCrop: "",
    lastFarmingYear: "",
    farmingSeason: "",
    language: "english",
  })

  const acreOptions = [
    { value: "0.5", label: "0.5 acres" },
    { value: "1", label: "1 acre" },
    { value: "1.5", label: "1.5 acres" },
    { value: "2", label: "2 acres" },
    { value: "2.5", label: "2.5 acres" },
    { value: "3", label: "3 acres" },
    { value: "4", label: "4 acres" },
    { value: "5", label: "5 acres" },
    { value: "other", label: "Other / ఇతర" },
  ]

  const soilFertilityOptions = [
    { value: "high", label: "High / అధిక" },
    { value: "medium", label: "Medium / మధ్యమ" },
    { value: "low", label: "Low / తక్కువ" },
    { value: "very-high", label: "Very High / చాలా అధిక" },
    { value: "very-low", label: "Very Low / చాలా తక్కువ" },
  ]

  const cropOptions = [
    { value: "rice", label: "Rice / వరి" },
    { value: "wheat", label: "Wheat / గోధుమ" },
    { value: "cotton", label: "Cotton / పత్తి" },
    { value: "maize", label: "Maize / మొక్కజొన్న" },
    { value: "sugarcane", label: "Sugarcane / చెరకు" },
    { value: "groundnut", label: "Groundnut / వేరుశనగ" },
    { value: "soybean", label: "Soybean / సోయాబీన్" },
    { value: "tomato", label: "Tomato / టమాటో" },
    { value: "onion", label: "Onion / ఉల్లిపాయ" },
    { value: "chili", label: "Chili / మిర్చి" },
    { value: "turmeric", label: "Turmeric / పసుపు" },
    { value: "other", label: "Other / ఇతర" },
  ]

  const yearOptions = Array.from({ length: 10 }, (_, i) => {
    const year = new Date().getFullYear() - i
    return { value: year.toString(), label: year.toString() }
  })

  const seasonOptions = [
    { value: "kharif", label: "Kharif (Monsoon) / ఖరీఫ్ (వర్షాకాలం)" },
    { value: "rabi", label: "Rabi (Winter) / రబీ (శీతాకాలం)" },
    { value: "zaid", label: "Zaid (Summer) / జైద్ (వేసవి)" },
  ]

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({ ...formData, fieldImage: file })
    }
  }

  const content = {
    english: {
      title: "Smart Crop Advisory",
      subtitle: "Get personalized recommendations for your farm",
      step1: {
        title: "Farm Information",
        acresLabel: "How many acres do you have?",
        acresPlaceholder: "Select your farm size",
        customAcresLabel: "Please specify the acres", // Added label for custom acres
        customAcresPlaceholder: "Enter the number of acres",
        imageLabel: "Upload Field Picture",
        imageText: "Click to upload or drag and drop your field image",
      },
      step2: {
        title: "Soil Information",
        fertilityLabel: "Soil Fertility Level",
        fertilityPlaceholder: "Select your soil fertility level", // Updated placeholder
      },
      step3: {
        title: "Crop History & Season",
        lastCropLabel: "Last Crop Grown",
        lastCropPlaceholder: "Select the last crop you grew",
        otherCropLabel: "Please specify the crop",
        otherCropPlaceholder: "Enter the crop name",
        yearLabel: "When did you last do farming?",
        yearPlaceholder: "Select the year",
        seasonLabel: "Which season do you want to farm?",
        seasonPlaceholder: "Select farming season",
      },
      step4: {
        title: "Review & Submit",
        reviewText: "Please review your information before getting recommendations",
      },
      buttons: {
        next: "Next Step",
        previous: "Previous",
        submit: "Get Recommendations",
        backHome: "Back to Home",
      },
    },
    telugu: {
      title: "స్మార్ట్ పంట సలహా",
      subtitle: "మీ వ్యవసాయ క్షేత్రానికి వ్యక్తిగత సిఫార్సులు పొందండి",
      step1: {
        title: "వ్యవసాయ సమాచారం",
        acresLabel: "మీకు ఎన్ని ఎకరాలు ఉన్నాయి?",
        acresPlaceholder: "మీ వ్యవసాయ క్షేత్ర పరిమాణం ఎంచుకోండి",
        customAcresLabel: "దయచేసి ఎకరాల సంఖ్య పేర్కొనండి", // Added Telugu label for custom acres
        customAcresPlaceholder: "ఎకరాల సంఖ్య నమోదు చేయండి",
        imageLabel: "పొలం చిత్రం అప్‌లోడ్ చేయండి",
        imageText: "అప్‌లోడ్ చేయడానికి క్లిక్ చేయండి లేదా మీ పొలం చిత్రాన్ని లాగి వదలండి",
      },
      step2: {
        title: "మట్టి సమాచారం",
        fertilityLabel: "మట్టి సారవంతత స్థాయి",
        fertilityPlaceholder: "మీ మట్టి సారవంతత స్థాయి ఎంచుకోండి", // Updated Telugu placeholder
      },
      step3: {
        title: "పంట చరిత్ర & కాలం",
        lastCropLabel: "చివరిగా పండించిన పంట",
        lastCropPlaceholder: "మీరు చివరిగా పండించిన పంట ఎంచుకోండి",
        otherCropLabel: "దయచేసి పంట పేరు పేర్కొనండి",
        otherCropPlaceholder: "పంట పేరు నమోదు చేయండి",
        yearLabel: "మీరు చివరిగా వ్యవసాయం ఎప్పుడు చేశారు?",
        yearPlaceholder: "సంవత్సరం ఎంచుకోండి",
        seasonLabel: "మీరు ఏ కాలంలో వ్యవసాయం చేయాలనుకుంటున్నారు?",
        seasonPlaceholder: "వ్యవసాయ కాలం ఎంచుకోండి",
      },
      step4: {
        title: "సమీక్ష & సమర్పణ",
        reviewText: "సిఫార్సులు పొందే ముందు దయచేసి మీ సమాచారాన్ని సమీక్షించండి",
      },
      buttons: {
        next: "తదుపరి దశ",
        previous: "మునుపటి",
        submit: "సిఫార్సులు పొందండి",
        backHome: "హోమ్‌కు తిరిగి",
      },
    },
  }

  const currentContent = content[formData.language as keyof typeof content]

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
            <Select value={formData.language} onValueChange={(value) => setFormData({ ...formData, language: value })}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="telugu">తెలుగు</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" asChild>
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {currentContent.buttons.backHome}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-foreground">{currentContent.title}</h1>
            <Badge variant="secondary">Step {currentStep} of 4</Badge>
          </div>
          <p className="text-muted-foreground mb-6">{currentContent.subtitle}</p>

          <div className="flex gap-2">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-2 flex-1 rounded-full ${step <= currentStep ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>
        </div>

        {/* Form Steps */}
        <Card>
          <CardHeader>
            <CardTitle>
              {currentStep === 1 && currentContent.step1.title}
              {currentStep === 2 && currentContent.step2.title}
              {currentStep === 3 && currentContent.step3.title}
              {currentStep === 4 && currentContent.step4.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentStep === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="acres">{currentContent.step1.acresLabel}</Label>
                  <Select
                    value={formData.acres}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        acres: value,
                        customAcres: value === "other" ? formData.customAcres : "", // Reset custom acres when not other
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={currentContent.step1.acresPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {acreOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {formData.acres === "other" && (
                  <div className="space-y-2">
                    <Label htmlFor="customAcres">{currentContent.step1.customAcresLabel}</Label>
                    <Input
                      id="customAcres"
                      type="number"
                      placeholder={currentContent.step1.customAcresPlaceholder}
                      value={formData.customAcres}
                      onChange={(e) => setFormData({ ...formData, customAcres: e.target.value })}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label>{currentContent.step1.imageLabel}</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">{currentContent.step1.imageText}</p>
                    <Input type="file" accept="image/*" onChange={handleFileUpload} className="max-w-xs mx-auto" />
                    {formData.fieldImage && (
                      <p className="text-sm text-primary mt-2">File selected: {formData.fieldImage.name}</p>
                    )}
                  </div>
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="fertility">{currentContent.step2.fertilityLabel}</Label>
                  <Select
                    value={formData.soilFertility}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        soilFertility: value,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={currentContent.step2.fertilityPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {soilFertilityOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {currentStep === 3 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="lastCrop">{currentContent.step3.lastCropLabel}</Label>
                  <Select
                    value={formData.lastCrop}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        lastCrop: value,
                        otherCrop: value === "other" ? formData.otherCrop : "",
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={currentContent.step3.lastCropPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {cropOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {formData.lastCrop === "other" && (
                  <div className="space-y-2">
                    <Label htmlFor="otherCrop">{currentContent.step3.otherCropLabel}</Label>
                    <Input
                      id="otherCrop"
                      placeholder={currentContent.step3.otherCropPlaceholder}
                      value={formData.otherCrop}
                      onChange={(e) => setFormData({ ...formData, otherCrop: e.target.value })}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="lastFarmingYear">{currentContent.step3.yearLabel}</Label>
                  <Select
                    value={formData.lastFarmingYear}
                    onValueChange={(value) => setFormData({ ...formData, lastFarmingYear: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={currentContent.step3.yearPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {yearOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farmingSeason">{currentContent.step3.seasonLabel}</Label>
                  <Select
                    value={formData.farmingSeason}
                    onValueChange={(value) => setFormData({ ...formData, farmingSeason: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={currentContent.step3.seasonPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {seasonOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <p className="text-muted-foreground">{currentContent.step4.reviewText}</p>

                <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                  <div>
                    <span className="font-medium">Farm Size:</span>{" "}
                    {formData.acres === "other" ? `${formData.customAcres} acres` : `${formData.acres} acres`}{" "}
                    {/* Updated to show custom acres */}
                  </div>
                  <div>
                    <span className="font-medium">Field Image:</span>{" "}
                    {formData.fieldImage ? "Uploaded" : "Not uploaded"}
                  </div>
                  <div>
                    <span className="font-medium">Soil Fertility:</span>{" "}
                    {soilFertilityOptions.find((fertility) => fertility.value === formData.soilFertility)?.label ||
                      "Not provided"}
                  </div>
                  <div>
                    <span className="font-medium">Last Crop:</span>{" "}
                    {formData.lastCrop === "other"
                      ? formData.otherCrop || "Not specified"
                      : cropOptions.find((crop) => crop.value === formData.lastCrop)?.label || "Not provided"}
                  </div>
                  <div>
                    <span className="font-medium">Last Farming Year:</span> {formData.lastFarmingYear || "Not provided"}
                  </div>
                  <div>
                    <span className="font-medium">Farming Season:</span>{" "}
                    {seasonOptions.find((season) => season.value === formData.farmingSeason)?.label || "Not provided"}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            {currentContent.buttons.previous}
          </Button>

          {currentStep < 4 ? (
            <Button onClick={handleNext}>
              {currentContent.buttons.next}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button asChild>
              {(() => {
                const season = formData.farmingSeason || ""
                const soil = formData.soilFertility || ""
                const last = formData.lastCrop === "other" ? (formData.otherCrop || "").trim() : formData.lastCrop || ""
                const acres = formData.acres === "other" ? formData.customAcres || "" : formData.acres || ""
                const lang = formData.language === "telugu" ? "te" : "en"
                const params = new URLSearchParams({
                  season,
                  soilFertility: soil,
                  lastCrop: last,
                  acres,
                  lang,
                })
                return (
                  <Link href={`/recommendations?${params.toString()}`}>
                    {currentContent.buttons.submit}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                )
              })()}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
