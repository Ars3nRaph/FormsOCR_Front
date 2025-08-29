
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Scan, 
  FileText, 
  Zap, 
  Shield, 
  ArrowRight, 
  CheckCircle, 
  MousePointer, 
  Sparkles, 
  LogIn, 
  Crosshair, 
  Move, 
  Maximize2,
  BarChart3, 
  Database, 
  Play 
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950/20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-repeat" style={{
            backgroundImage: "url('data:image/svg+xml;utf8,<svg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fillRule=\"evenodd\"><g fill=\"%23ffffff\" fillOpacity=\"0.02\"><circle cx=\"30\" cy=\"30\" r=\"1\"/></g></g></svg>')"
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Manipulation interactive des ROIs avec la souris
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                FormsOCR
              </span>
              <br />
              <span className="text-neutral-200">Studio</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-neutral-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              La plateforme SaaS ultime pour l'extraction automatique de données depuis vos documents PDF. 
              <span className="text-emerald-400 font-medium">Dessinez, déplacez et redimensionnez</span> vos zones d'intérêt directement à la souris.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/auth/register">
                <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1">
                  <Zap className="w-5 h-5 mr-2" />
                  Commencer gratuitement
                </Button>
              </Link>
              
              <Link href="/auth/login">
                <Button variant="outline" size="lg" className="border-2 border-neutral-700 hover:border-emerald-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-emerald-500/10 transition-all duration-300">
                  <LogIn className="w-5 h-5 mr-2" />
                  Se connecter
                </Button>
              </Link>
            </div>
          </div>

          {/* Interactive Demo Preview */}
          <div className="relative max-w-6xl mx-auto">
            <Card className="bg-neutral-900/50 border-neutral-800 p-8 backdrop-blur-sm">
              <div className="text-center mb-8">
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 mb-4">
                  <MousePointer className="w-4 h-4 mr-2" />
                  Manipulation Interactive
                </Badge>
                <h3 className="text-2xl font-bold text-white mb-2">Interface de manipulation directe</h3>
                <p className="text-neutral-400">
                  Créez, déplacez et redimensionnez vos ROIs et zones de travail directement avec la souris
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-6 bg-neutral-800/50 rounded-xl border border-neutral-700">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Crosshair className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Dessin Interactif</h4>
                  <p className="text-sm text-neutral-400">Cliquez-glissez pour créer de nouvelles ROIs directement sur le PDF</p>
                </div>
                
                <div className="text-center p-6 bg-neutral-800/50 rounded-xl border border-neutral-700">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Move className="w-6 h-6 text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Déplacement Fluide</h4>
                  <p className="text-sm text-neutral-400">Déplacez les zones existantes par simple glisser-déposer</p>
                </div>
                
                <div className="text-center p-6 bg-neutral-800/50 rounded-xl border border-neutral-700">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Maximize2 className="w-6 h-6 text-purple-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Redimensionnement</h4>
                  <p className="text-sm text-neutral-400">Poignées de redimensionnement pour ajuster précisément vos zones</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-900/20 to-blue-900/20 border border-emerald-800/30 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-emerald-400 font-medium">Nouveauté</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">
                  Interface révolutionnaire de manipulation des ROIs
                </h4>
                <p className="text-neutral-300 mb-4">
                  Fini les coordonnées manuelles ! Dessinez, déplacez et redimensionnez vos zones d'extraction 
                  directement sur le PDF avec des outils intuitifs et des retours visuels en temps réel.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Dessin par cliquer-glisser",
                    "Déplacement par drag & drop", 
                    "Redimensionnement avec poignées",
                    "Menu contextuel avancé",
                    "Duplication en un clic",
                    "Retours visuels temps réel"
                  ].map((feature, index) => (
                    <Badge key={index} variant="secondary" className="bg-neutral-800 text-neutral-300">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Une plateforme complète pour l'OCR
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            De la configuration interactive au traitement par lots, tout ce dont vous avez besoin pour automatiser l'extraction de données.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <FileText className="w-8 h-8" />,
              title: "Import PDF Multi-pages",
              description: "Supportez tous vos documents PDF avec navigation page par page et zoom avancé.",
              color: "emerald"
            },
            {
              icon: <MousePointer className="w-8 h-8" />,
              title: "ROIs Interactives",
              description: "Créez et manipulez vos zones d'extraction directement à la souris avec une précision parfaite.",
              color: "blue"
            },
            {
              icon: <Zap className="w-8 h-8" />,
              title: "OCR Haute Performance",
              description: "Moteur Tesseract & RapidOCR pour une extraction de données ultra-rapide et précise.",
              color: "purple"
            },
            {
              icon: <BarChart3 className="w-8 h-8" />,
              title: "Traitement par Lots",
              description: "Processez des centaines de documents en une seule fois avec validation automatique.",
              color: "orange"
            },
            {
              icon: <Database className="w-8 h-8" />,
              title: "Export CSV/JSON",
              description: "Exportez vos données extraites dans tous les formats populaires pour vos analyses.",
              color: "teal"
            },
            {
              icon: <Shield className="w-8 h-8" />,
              title: "Sécurité Entreprise",
              description: "Chiffrement de bout en bout et conformité RGPD pour vos données sensibles.",
              color: "red"
            }
          ].map((feature, index) => (
            <Card key={index} className="bg-neutral-900/50 border-neutral-800 hover:border-neutral-700 transition-all duration-300 group hover:-translate-y-2">
              <CardContent className="p-8">
                <div className={`w-16 h-16 bg-${feature.color}-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`text-${feature.color}-400`}>
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Pricing Preview */}
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Tarification transparente et évolutive
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Plans adaptés à votre croissance
          </h2>
          <p className="text-xl text-neutral-400 mb-16 max-w-3xl mx-auto">
            De l'étudiant à l'entreprise, choisissez le plan qui correspond à vos besoins d'extraction de données.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Plan Gratuit */}
            <Card className="relative bg-neutral-800/50 border-neutral-700 hover:border-neutral-600 transition-all duration-300 group">
              <CardHeader className="text-center pb-8">
                <div className="w-12 h-12 bg-neutral-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-6 h-6 text-neutral-400" />
                </div>
                <CardTitle className="text-xl text-white mb-2">Gratuit</CardTitle>
                <div className="text-4xl font-bold text-white mb-1">
                  0€
                  <span className="text-lg text-neutral-400 font-normal">/mois</span>
                </div>
                <p className="text-neutral-500 text-sm">Parfait pour découvrir</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 text-left mb-8">
                  {[
                    "1 projet",
                    "2 templates par projet",
                    "10 documents par lot",
                    "100 documents/mois",
                    "Export CSV"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-neutral-300">
                      <CheckCircle className="w-4 h-4 text-neutral-400 mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-neutral-700 hover:bg-neutral-600 text-white">
                  Commencer gratuitement
                </Button>
              </CardContent>
            </Card>

            {/* Plan Niveau 1 - Populaire */}
            <Card className="relative bg-emerald-950/30 border-emerald-500/50 shadow-emerald-500/20 shadow-xl scale-105 hover:scale-110 transition-all duration-300 group">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-emerald-500 text-white px-4 py-1 text-xs font-semibold">
                  ⭐ POPULAIRE
                </Badge>
              </div>
              <CardHeader className="text-center pb-8 pt-8">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-emerald-400" />
                </div>
                <CardTitle className="text-xl text-white mb-2">Niveau 1</CardTitle>
                <div className="text-4xl font-bold text-white mb-1">
                  4,90€
                  <span className="text-lg text-neutral-400 font-normal">/mois</span>
                </div>
                <p className="text-emerald-400 text-sm">Idéal pour les freelances</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 text-left mb-8">
                  {[
                    "10 projets",
                    "5 templates par projet",
                    "50 documents par lot",
                    "1000 documents/mois",
                    "Export CSV avancé"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-neutral-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg">
                  Choisir Niveau 1
                </Button>
              </CardContent>
            </Card>

            {/* Plan Niveau 2 */}
            <Card className="relative bg-blue-950/30 border-blue-500/50 hover:border-blue-400 transition-all duration-300 group">
              <CardHeader className="text-center pb-8">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-blue-400" />
                </div>
                <CardTitle className="text-xl text-white mb-2">Niveau 2</CardTitle>
                <div className="text-4xl font-bold text-white mb-1">
                  14,90€
                  <span className="text-lg text-neutral-400 font-normal">/mois</span>
                </div>
                <p className="text-blue-400 text-sm">Pour les équipes</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 text-left mb-8">
                  {[
                    "25 projets",
                    "10 templates par projet",
                    "70 documents par lot",
                    "2000 documents/mois",
                    "Export CSV + JSON"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-neutral-300">
                      <CheckCircle className="w-4 h-4 text-blue-400 mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  Choisir Niveau 2
                </Button>
              </CardContent>
            </Card>

            {/* Plan Pro */}
            <Card className="relative bg-purple-950/30 border-purple-500/50 hover:border-purple-400 transition-all duration-300 group">
              <CardHeader className="text-center pb-8">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <CardTitle className="text-xl text-white mb-2">Pro</CardTitle>
                <div className="text-4xl font-bold text-white mb-1">
                  29,90€
                  <span className="text-lg text-neutral-400 font-normal">/mois</span>
                </div>
                <p className="text-purple-400 text-sm">Solution complète</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 text-left mb-8">
                  {[
                    "100 projets",
                    "25 templates par projet",
                    "150 documents par lot",
                    "10000 documents/mois",
                    "Export multi-formats",
                    "Fonctionnalités avancées"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-neutral-300">
                      <CheckCircle className="w-4 h-4 text-purple-400 mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                  Choisir Pro
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Fonctionnalités communes */}
          <div className="mt-16 p-8 bg-gradient-to-r from-neutral-800/50 to-neutral-700/50 rounded-2xl border border-neutral-700">
            <h3 className="text-xl font-bold text-white mb-6">
              ✨ Toutes les fonctionnalités incluent
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-neutral-300">
              {[
                "🎯 ROIs interactives",
                "📄 Multi-format PDF",
                "⚡ OCR temps réel", 
                "🔒 Sécurité SSL",
                "📊 Analytics détaillés",
                "🌍 Interface multilingue",
                "💾 Historique complet",
                "🔄 Sauvegardes auto"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center">
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link href="/billing">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3">
                <ArrowRight className="w-5 h-5 mr-2" />
                Comparer tous les plans
              </Button>
            </Link>
          </div>

          <div className="mt-8 text-sm text-neutral-500">
            🔄 Changement de plan à tout moment • 💳 Sans engagement • 🎯 Support inclus
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="bg-gradient-to-r from-emerald-950/50 to-blue-950/50 border border-emerald-800/30 rounded-3xl p-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Prêt à révolutionner votre traitement de documents ?
          </h2>
          <p className="text-xl text-neutral-300 mb-8 max-w-3xl mx-auto">
            Rejoignez des milliers d'entreprises qui ont déjà automatisé leur extraction de données avec FormsOCR Studio.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/auth/register">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 text-lg">
                <Sparkles className="w-5 h-5 mr-2" />
                Essai gratuit 14 jours
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" size="lg" className="border-neutral-700 hover:border-emerald-500 text-white px-8 py-4 text-lg">
                <Play className="w-5 h-5 mr-2" />
                Voir la démo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}