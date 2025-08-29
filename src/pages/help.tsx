import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { 
  HelpCircle, 
  Search, 
  Book, 
  Video, 
  MessageCircle, 
  Mail, 
  FileText,
  Settings,
  Zap,
  Target,
  Download,
  Shield,
  CreditCard
} from "lucide-react";

export default function HelpPage() {
  const faqs = [
    {
      id: "getting-started",
      question: "Comment créer mon premier projet ?",
      answer: "Pour créer votre premier projet, cliquez sur le bouton 'Nouveau projet' depuis le tableau de bord. Donnez-lui un nom, une description, puis uploadez votre template PDF. Vous pourrez ensuite définir vos zones d'intérêt (ROIs) et votre zone de travail."
    },
    {
      id: "roi-setup",
      question: "Comment définir des zones d'intérêt (ROIs) ?",
      answer: "Dans l'éditeur de projet, utilisez l'outil de dessin pour sélectionner les zones sur votre PDF. Chaque ROI peut être nommée, typée (texte, nombre, date, etc.) et associée à un pattern regex pour améliorer l'extraction."
    },
    {
      id: "batch-processing",
      question: "Quelle est la taille maximale d'un lot de traitement ?",
      answer: "La taille maximale dépend de votre abonnement : Plan Free (10 documents), Plan Basic (50 documents), Plan Pro (150 documents). Vous pouvez upgrader votre plan depuis la page Billing."
    },
    {
      id: "ocr-accuracy",
      question: "Comment améliorer la précision de l'OCR ?",
      answer: "Assurez-vous que vos documents sont de bonne qualité (300 DPI minimum), définissez des ROIs précises, utilisez des patterns regex appropriés, et choisissez le bon moteur OCR (Tesseract pour les textes généraux, RapidOCR pour les documents complexes)."
    },
    {
      id: "export-formats",
      question: "Quels formats d'export sont disponibles ?",
      answer: "Actuellement, l'export se fait au format CSV avec toutes les données extraites. D'autres formats (JSON, Excel) seront ajoutés prochainement."
    },
    {
      id: "subscription-limits",
      question: "Que se passe-t-il si je dépasse mes limites ?",
      answer: "Vous recevrez une notification quand vous approchez de vos limites. Une fois atteintes, vous devrez upgrader votre plan ou attendre le renouvellement mensuel."
    },
    {
      id: "data-security",
      question: "Mes données sont-elles sécurisées ?",
      answer: "Oui, toutes vos données sont chiffrées en transit et au repos. Nous utilisons Supabase avec des politiques de sécurité strictes (RLS) et ne conservons vos documents que le temps nécessaire au traitement."
    },
    {
      id: "api-access",
      question: "Puis-je intégrer FormsOCR dans mon application ?",
      answer: "Oui, nous proposons une API REST complète. Vous pouvez générer des clés API depuis vos paramètres et consulter notre documentation technique."
    }
  ];

  const resources = [
    {
      icon: Book,
      title: "Documentation",
      description: "Guide complet d'utilisation",
      link: "/docs"
    },
    {
      icon: Video,
      title: "Tutoriels vidéo",
      description: "Apprenez avec nos vidéos",
      link: "/tutorials"
    },
    {
      icon: FileText,
      title: "API Reference",
      description: "Documentation technique",
      link: "/api-docs"
    },
    {
      icon: MessageCircle,
      title: "Support communauté",
      description: "Forum d'entraide",
      link: "/community"
    }
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Centre d'aide</h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Trouvez des réponses à vos questions et apprenez à tirer le meilleur parti de FormsOCR Studio.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto mb-12">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
          <Input
            placeholder="Rechercher dans l'aide..."
            className="pl-12 py-6 text-lg bg-neutral-900 border-neutral-800 text-white"
            onChange={(e) => {
              // Implement search functionality
              console.log("Searching:", e.target.value);
              // TODO: Add search logic
            }}
          />
          <Button 
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-emerald-500 hover:bg-emerald-600"
            onClick={() => {
              const searchInput = document.querySelector('input[placeholder="Rechercher dans l\'aide..."]') as HTMLInputElement;
              console.log("Search clicked:", searchInput?.value);
              if (searchInput) {
                alert(`Recherche pour : ${searchInput.value}`);
              }
            }}
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - FAQs */}
          <div className="lg:col-span-2">
            <Card className="bg-neutral-900 border-neutral-800 mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center">
                  <MessageCircle className="w-6 h-6 mr-3 text-emerald-400" />
                  Questions fréquemment posées
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id} className="border-neutral-800">
                      <AccordionTrigger className="text-left text-white hover:text-emerald-400">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-300 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card className="bg-gradient-to-br from-emerald-900/20 to-blue-900/20 border-emerald-800/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Mail className="w-5 h-5 mr-2 text-emerald-400" />
                  Besoin d'aide personnalisée ?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-300 mb-6">
                  Notre équipe de support est là pour vous aider. Contactez-nous pour une assistance personnalisée.
                </p>
                <div className="flex space-x-4">
                  <Button 
                    className="bg-emerald-500 hover:bg-emerald-600 text-white"
                    onClick={() => {
                      window.location.href = 'mailto:support@formsocr.com?subject=Demande de support FormsOCR';
                    }}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Contacter le support
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-emerald-600 text-emerald-400"
                    onClick={() => {
                      // Open chat widget or redirect to chat page
                      console.log("Opening live chat...");
                      alert("Fonctionnalité de chat en direct bientôt disponible !");
                    }}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat en direct
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Resources */}
          <div className="space-y-6">
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-white">Ressources utiles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {resources.map((resource, index) => {
                  const Icon = resource.icon;
                  return (
                    <div 
                      key={index} 
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-neutral-800/50 transition-colors cursor-pointer"
                      onClick={() => {
                        console.log("Navigating to:", resource.link);
                        alert(`Navigation vers ${resource.title} - ${resource.link}\n\nCette section sera bientôt disponible !`);
                      }}
                    >
                      <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{resource.title}</h3>
                        <p className="text-sm text-neutral-400">{resource.description}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-white">Liens rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { icon: Settings, label: "Paramètres du compte", href: "/settings" },
                  { icon: CreditCard, label: "Gestion de l'abonnement", href: "/billing" },
                  { icon: Shield, label: "Sécurité et confidentialité", href: "/privacy" },
                  { icon: Download, label: "Téléchargements", href: "/downloads" }
                ].map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start text-neutral-300 hover:text-white hover:bg-neutral-800"
                      onClick={() => {
                        console.log("Navigating to:", link.href);
                        if (link.href === "/settings" || link.href === "/billing") {
                          window.location.href = link.href;
                        } else {
                          alert(`Navigation vers ${link.label} - ${link.href}\n\nCette section sera bientôt disponible !`);
                        }
                      }}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      {link.label}
                    </Button>
                  );
                })}
              </CardContent>
            </Card>

            {/* Status */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                  Statut du service
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400">API</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      Opérationnel
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400">OCR Service</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      Opérationnel
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400">Storage</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      Opérationnel
                    </Badge>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full mt-4 text-emerald-400"
                  onClick={() => {
                    console.log("Opening service status page");
                    alert(`Page de statut détaillée bientôt disponible !\n\nTous les services sont actuellement opérationnels.`);
                  }}
                >
                  Voir tous les statuts
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
