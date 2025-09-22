"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sprout, Users, TrendingUp, Shield, Globe, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [language, setLanguage] = useState("english")

  const content = {
    english: {
      header: {
        title: "Team Agrosphere",
        subtitle: "Smart Crop Advisory",
        getStarted: "Get Started",
      },
      hero: {
        badge: "Empowering Small & Marginal Farmers",
        title: "Smart Crop Advisory for",
        titleHighlight: "Better Yields",
        description:
          "Get personalized crop recommendations based on your field conditions, soil fertility, and farming history. Make informed decisions with our AI-powered advisory system.",
        startAdvisory: "Start Advisory",
        learnMore: "Learn More",
      },
      features: {
        title: "Our Smart Advisory Process",
        description: "Simple steps to get personalized crop recommendations tailored to your farm",
        step1: {
          title: "Farm Details",
          description: "Tell us about your farm size in acres and upload field pictures",
        },
        step2: {
          title: "Soil Analysis",
          description: "Share your soil fertility information and nutrient levels",
        },
        step3: {
          title: "Crop History",
          description: "Provide details about your previous crop and farming practices",
        },
        step4: {
          title: "Get Recommendations",
          description: "Receive personalized crop suggestions with yield predictions",
        },
      },
      benefits: {
        title: "Why Choose Team Agrosphere?",
        yield: {
          title: "Increased Yields",
          description: "Our AI-powered recommendations help optimize crop selection for maximum productivity",
        },
        risk: {
          title: "Risk Management",
          description: "Get weather insights and precautionary measures to protect your crops",
        },
        farmer: {
          title: "Farmer-Focused",
          description: "Designed specifically for small and marginal farmers with simple, actionable advice",
        },
      },
      cta: {
        title: "Ready to Optimize Your Farming?",
        description: "Join thousands of farmers who trust Team Agrosphere for better crop decisions",
        button: "Start Your Advisory",
      },
      footer: {
        description: "Empowering farmers with smart crop advisory solutions",
      },
    },
    telugu: {
      header: {
        title: "టీమ్ అగ్రోస్పియర్",
        subtitle: "స్మార్ట్ పంట సలహా",
        getStarted: "ప్రారంభించండి",
      },
      hero: {
        badge: "చిన్న మరియు సామాన్య రైతులను శక్తివంతం చేయడం",
        title: "మెరుగైన దిగుబడి కోసం",
        titleHighlight: "స్మార్ట్ పంట సలహా",
        description:
          "మీ పొలం పరిస్థితులు, మట్టి సారవంతత మరియు వ్యవసాయ చరిత్ర ఆధారంగా వ్యక్తిగత పంట సిఫార్సులు పొందండి. మా AI-శక్తితో కూడిన సలహా వ్యవస్థతో సమాచార ఆధారిత నిర్ణయాలు తీసుకోండి.",
        startAdvisory: "సలహా ప్రారంభించండి",
        learnMore: "మరింత తెలుసుకోండి",
      },
      features: {
        title: "మా స్మార్ట్ సలహా ప్రక్రియ",
        description: "మీ వ్యవసాయ క్షేత్రానికి అనుకూలమైన వ్యక్తిగత పంట సిఫార్సులు పొందడానికి సులభమైన దశలు",
        step1: {
          title: "వ్యవసాయ వివరాలు",
          description: "మీ వ్యవసాయ క్షేత్రం ఎకరాలలో మరియు పొలం చిత్రాలను అప్‌లోడ్ చేయండి",
        },
        step2: {
          title: "మట్టి విశ్లేషణ",
          description: "మీ మట్టి సారవంతత సమాచారం మరియు పోషక స్థాయిలను పంచుకోండి",
        },
        step3: {
          title: "పంట చరిత్ర",
          description: "మీ మునుపటి పంట మరియు వ్యవసాయ పద్ధతుల వివరాలను అందించండి",
        },
        step4: {
          title: "సిఫార్సులు పొందండి",
          description: "దిగుబడి అంచనాలతో వ్యక్తిగత పంట సూచనలను స్వీకరించండి",
        },
      },
      benefits: {
        title: "టీమ్ అగ్రోస్పియర్‌ను ఎందుకు ఎంచుకోవాలి?",
        yield: {
          title: "పెరిగిన దిగుబడులు",
          description: "మా AI-శక్తితో కూడిన సిఫార్సులు గరిష్ట ఉత్పాదకత కోసం పంట ఎంపికను అనుకూలీకరించడంలో సహాయపడతాయి",
        },
        risk: {
          title: "రిస్క్ మేనేజ్‌మెంట్",
          description: "మీ పంటలను రక్షించడానికి వాతావరణ అంతర్దృష్టులు మరియు ముందుజాగ్రత్త చర్యలను పొందండి",
        },
        farmer: {
          title: "రైతు-కేంద్రీకృత",
          description: "సరళమైన, చర్య తీసుకోదగిన సలహాతో చిన్న మరియు సామాన్య రైతుల కోసం ప్రత్యేకంగా రూపొందించబడింది",
        },
      },
      cta: {
        title: "మీ వ్యవసాయాన్ని అనుకూలీకరించడానికి సిద్ధంగా ఉన్నారా?",
        description: "మెరుగైన పంట నిర్ణయాల కోసం టీమ్ అగ్రోస్పియర్‌ను విశ్వసించే వేలాది మంది రైతులతో చేరండి",
        button: "మీ సలహా ప్రారంభించండి",
      },
      footer: {
        description: "స్మార్ట్ పంట సలహా పరిష్కారాలతో రైతులను శక్తివంతం చేయడం",
      },
    },
  }

  const currentContent = content[language as keyof typeof content]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Sprout className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">{currentContent.header.title}</h1>
              <p className="text-sm text-muted-foreground">{currentContent.header.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-32">
                <Globe className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="telugu">తెలుగు</SelectItem>
              </SelectContent>
            </Select>
            <Button asChild>
              <Link href="/advisory">{currentContent.header.getStarted}</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-6">
            {currentContent.hero.badge}
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6 text-foreground">
            {currentContent.hero.title} <span className="text-primary">{currentContent.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 leading-relaxed">
            {currentContent.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="/advisory">
                {currentContent.hero.startAdvisory} <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              {currentContent.hero.learnMore}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">{currentContent.features.title}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{currentContent.features.description}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <CardTitle className="text-lg">{currentContent.features.step1.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{currentContent.features.step1.description}</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <CardTitle className="text-lg">{currentContent.features.step2.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{currentContent.features.step2.description}</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <CardTitle className="text-lg">{currentContent.features.step3.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{currentContent.features.step3.description}</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">4</span>
                </div>
                <CardTitle className="text-lg">{currentContent.features.step4.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{currentContent.features.step4.description}</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">{currentContent.benefits.title}</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{currentContent.benefits.yield.title}</h3>
                    <p className="text-muted-foreground">{currentContent.benefits.yield.description}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{currentContent.benefits.risk.title}</h3>
                    <p className="text-muted-foreground">{currentContent.benefits.risk.description}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{currentContent.benefits.farmer.title}</h3>
                    <p className="text-muted-foreground">{currentContent.benefits.farmer.description}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/indian-farmer-in-green-field-with-crops-and-modern.jpg"
                alt="Farmer using smart technology in field"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{currentContent.cta.title}</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">{currentContent.cta.description}</p>
          <Button size="lg" variant="secondary" asChild className="text-lg px-8">
            <Link href="/advisory">
              {currentContent.cta.button} <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Sprout className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">{currentContent.header.title}</span>
          </div>
          <p className="text-muted-foreground">{currentContent.footer.description}</p>
        </div>
      </footer>
    </div>
  )
}
