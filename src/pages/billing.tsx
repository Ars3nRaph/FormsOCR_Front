
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  CreditCard, 
  Crown, 
  Check, 
  X, 
  Calendar, 
  Download,
  ExternalLink,
  AlertCircle,
  TrendingUp,
  FileText,
  Zap
} from "lucide-react";
import { getSubscriptionLimits } from "@/lib/subscription-limits";

export default function BillingPage() {
  const [isLoading, setIsLoading] = useState(false);
  
  // Mock user subscription data - will be replaced with Supabase data
  const userSubscription = {
    plan: "free",
    status: "active",
    current_period_start: "2024-03-01T00:00:00Z",
    current_period_end: "2024-04-01T00:00:00Z",
    cancel_at_period_end: false,
    stripe_customer_id: "cus_mock123",
    stripe_subscription_id: "sub_mock123"
  };

  // Mock usage data - will be replaced with Supabase data
  const usage = {
    projects: 1,
    templates: 3,
    monthly_docs: 145,
    current_batch_size: 10
  };

  const currentLimits = getSubscriptionLimits(userSubscription.plan as any);
  
  const plans = [
    {
      id: "free",
      name: "Gratuit",
      price: 0,
      period: "mois",
      description: "Parfait pour découvrir FormsOCR",
      features: [
        "1 projet",
        "2 templates par projet",
        "10 documents par lot",
        "100 documents/mois",
        "Export CSV"
      ],
      limits: getSubscriptionLimits("free"),
      popular: false
    },
    {
      id: "niv1", 
      name: "Niveau 1",
      price: 4.90,
      period: "mois",
      description: "Idéal pour les petites équipes",
      features: [
        "10 projets",
        "5 templates par projet", 
        "50 documents par lot",
        "1000 documents/mois",
        "Export CSV avancé"
      ],
      limits: getSubscriptionLimits("niv1"),
      popular: false
    },
    {
      id: "niv2",
      name: "Niveau 2", 
      price: 14.90,
      period: "mois",
      description: "Pour les équipes en croissance",
      features: [
        "25 projets",
        "10 templates par projet",
        "70 documents par lot", 
        "2000 documents/mois",
        "Export CSV + JSON"
      ],
      limits: getSubscriptionLimits("niv2"),
      popular: true
    },
    {
      id: "pro",
      name: "Professionnel",
      price: 29.90,
      period: "mois", 
      description: "Solution enterprise complète",
      features: [
        "100 projets",
        "25 templates par projet",
        "150 documents par lot",
        "10000 documents/mois",
        "Export multi-formats",
        "Fonctionnalités avancées"
      ],
      limits: getSubscriptionLimits("pro"),
      popular: false
    }
  ];

  // Mock invoices - will be replaced with Stripe data
  const invoices = [
    {
      id: "in_mock1",
      date: "2024-03-01T00:00:00Z", 
      amount: 490,
      status: "paid",
      plan: "Niveau 1",
      pdf_url: "/invoice-mock1.pdf"
    },
    {
      id: "in_mock2",
      date: "2024-02-01T00:00:00Z",
      amount: 490, 
      status: "paid",
      plan: "Niveau 1",
      pdf_url: "/invoice-mock2.pdf"
    },
    {
      id: "in_mock3",
      date: "2024-01-01T00:00:00Z",
      amount: 0,
      status: "paid", 
      plan: "Gratuit",
      pdf_url: null
    }
  ];

  const handleSubscribe = async (planId: string) => {
    setIsLoading(true);
    try {
      // TODO: Create Stripe Checkout Session
      console.log("Subscribing to plan:", planId);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Redirect to Stripe Checkout would happen here
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleManageSubscription = async () => {
    setIsLoading(true);
    try {
      // TODO: Create Stripe Customer Portal Session
      console.log("Opening customer portal...");
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Redirect to Stripe Customer Portal would happen here
    } catch (error) {
      console.error("Portal error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR"
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  const getUsagePercentage = (used: number, limit: number) => {
    return limit === -1 ? 0 : Math.min((used / limit) * 100, 100);
  };

  const currentPlan = plans.find(p => p.id === userSubscription.plan);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Facturation</h1>
            <p className="text-neutral-400">
              Gérez votre abonnement et consultez vos factures
            </p>
          </div>

          {userSubscription.plan !== "free" && (
            <Button 
              onClick={handleManageSubscription}
              disabled={isLoading}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Gérer l'abonnement
            </Button>
          )}
        </div>

        {/* Current subscription status */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center">
              <CreditCard className="w-5 h-5 mr-2 text-emerald-400" />
              Abonnement actuel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                    {currentPlan?.name}
                  </Badge>
                  {userSubscription.plan === "niv2" && (
                    <Crown className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <p className="text-2xl font-bold text-white">
                  {currentPlan?.price === 0 ? "Gratuit" : formatPrice(currentPlan?.price || 0)}
                  {currentPlan?.price !== 0 && <span className="text-sm text-neutral-400">/{currentPlan?.period}</span>}
                </p>
                <p className="text-sm text-neutral-400 mt-1">
                  Période: {formatDate(userSubscription.current_period_start)} - {formatDate(userSubscription.current_period_end)}
                </p>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-neutral-300">Projets</span>
                      <span className="text-white">
                        {usage.projects} / {currentLimits.projects === -1 ? "∞" : currentLimits.projects}
                      </span>
                    </div>
                    <Progress value={getUsagePercentage(usage.projects, currentLimits.projects)} />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-neutral-300">Templates</span>
                      <span className="text-white">
                        {usage.templates} / {currentLimits.templates === -1 ? "∞" : currentLimits.templates}
                      </span>
                    </div>
                    <Progress value={getUsagePercentage(usage.templates, currentLimits.templates)} />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-neutral-300">Documents ce mois</span>
                      <span className="text-white">
                        {usage.monthly_docs} / {currentLimits.monthly_docs}
                      </span>
                    </div>
                    <Progress value={getUsagePercentage(usage.monthly_docs, currentLimits.monthly_docs)} />
                  </div>
                </div>
              </div>
            </div>

            {userSubscription.cancel_at_period_end && (
              <Alert className="mt-4 bg-amber-500/10 border-amber-500/20">
                <AlertCircle className="h-4 w-4 text-amber-400" />
                <AlertDescription className="text-amber-300">
                  Votre abonnement sera annulé le {formatDate(userSubscription.current_period_end)}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Pricing plans */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
              Plans tarifaires
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan) => (
                <Card 
                  key={plan.id}
                  className={`bg-neutral-800 border relative ${
                    plan.popular ? "border-emerald-500" : "border-neutral-700"
                  } ${
                    userSubscription.plan === plan.id ? "ring-2 ring-blue-500" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-emerald-500 text-white">
                        Populaire
                      </Badge>
                    </div>
                  )}

                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                      <div className="text-3xl font-bold text-white">
                        {plan.price === 0 ? "Gratuit" : formatPrice(plan.price)}
                      </div>
                      {plan.price !== 0 && (
                        <div className="text-sm text-neutral-400">par {plan.period}</div>
                      )}
                    </div>

                    <p className="text-sm text-neutral-400 text-center mb-4">
                      {plan.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                          <span className="text-neutral-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={isLoading || userSubscription.plan === plan.id}
                      className={`w-full ${
                        userSubscription.plan === plan.id
                          ? "bg-neutral-700 text-neutral-400 cursor-not-allowed"
                          : plan.popular
                          ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                          : "bg-blue-500 hover:bg-blue-600 text-white"
                      }`}
                    >
                      {userSubscription.plan === plan.id ? "Plan actuel" : "Souscrire"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Invoice history */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center">
              <FileText className="w-5 h-5 mr-2 text-blue-400" />
              Historique des factures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-neutral-800">
                  <TableHead className="text-white">Date</TableHead>
                  <TableHead className="text-white">Plan</TableHead>
                  <TableHead className="text-white">Montant</TableHead>
                  <TableHead className="text-white">Statut</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id} className="border-neutral-800 hover:bg-neutral-800/50">
                    <TableCell className="text-neutral-300">
                      {formatDate(invoice.date)}
                    </TableCell>
                    <TableCell className="text-neutral-300">
                      {invoice.plan}
                    </TableCell>
                    <TableCell className="text-white">
                      {invoice.amount === 0 ? "Gratuit" : formatPrice(invoice.amount / 100)}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                        Payé
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {invoice.pdf_url && (
                        <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white">
                          <Download className="w-4 h-4" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
