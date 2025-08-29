
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users,
  CreditCard,
  Server,
  Database,
  Settings,
  TrendingUp,
  FileText,
  Search,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Activity,
  DollarSign,
  UserCheck,
  Zap
} from "lucide-react";

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock admin stats - will be replaced with real data from Supabase
  const stats = {
    totalUsers: 1247,
    activeSubscriptions: 394,
    monthlyRevenue: 18650,
    totalDocuments: 89451,
    systemHealth: 99.2,
    storageUsed: 2847, // GB
    apiCalls: 145920
  };

  // Mock user data - will be replaced with Supabase data
  const users = [
    {
      id: "user_1",
      name: "Jean Dupont",
      email: "jean.dupont@example.com",
      plan: "niv1",
      status: "active",
      created_at: "2024-01-15T10:00:00Z",
      last_login: "2024-03-25T14:30:00Z",
      documents_processed: 245,
      monthly_usage: 145
    },
    {
      id: "user_2",
      name: "Marie Martin",
      email: "marie.martin@corp.com",
      plan: "pro",
      status: "active",
      created_at: "2023-11-20T09:15:00Z",
      last_login: "2024-03-24T16:45:00Z",
      documents_processed: 3892,
      monthly_usage: 1250
    },
    {
      id: "user_3",
      name: "Pierre Legrand",
      email: "p.legrand@startup.fr",
      plan: "free",
      status: "suspended",
      created_at: "2024-02-28T11:30:00Z",
      last_login: "2024-03-20T08:20:00Z",
      documents_processed: 89,
      monthly_usage: 89
    }
  ];

  // Mock subscription data
  const subscriptions = [
    {
      id: "sub_1",
      user_email: "jean.dupont@example.com",
      plan: "niv1",
      status: "active",
      amount: 29,
      created_at: "2024-01-15T10:00:00Z",
      current_period_end: "2024-04-15T10:00:00Z",
      cancel_at_period_end: false
    },
    {
      id: "sub_2",
      user_email: "marie.martin@corp.com",
      plan: "pro",
      status: "active",
      amount: 149,
      created_at: "2023-11-20T09:15:00Z",
      current_period_end: "2024-04-20T09:15:00Z",
      cancel_at_period_end: false
    }
  ];

  // Mock system metrics
  const systemMetrics = [
    { name: "API Latency", value: "124ms", status: "good", trend: "stable" },
    { name: "Error Rate", value: "0.02%", status: "good", trend: "down" },
    { name: "OCR Success Rate", value: "98.7%", status: "good", trend: "up" },
    { name: "Storage Usage", value: "68%", status: "warning", trend: "up" },
    { name: "Database Load", value: "45%", status: "good", trend: "stable" },
    { name: "Active Sessions", value: "127", status: "good", trend: "up" }
  ];

  const handleSuspendUser = (userId: string) => {
    console.log("Suspending user:", userId);
    // TODO: Implement user suspension
  };

  const handleActivateUser = (userId: string) => {
    console.log("Activating user:", userId);
    // TODO: Implement user activation
  };

  const handleRefundSubscription = (subscriptionId: string) => {
    console.log("Refunding subscription:", subscriptionId);
    // TODO: Implement refund via Stripe
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR"
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      suspended: "bg-red-500/20 text-red-400 border-red-500/30",
      canceled: "bg-neutral-500/20 text-neutral-400 border-neutral-500/30"
    };

    return (
      <Badge className={variants[status as keyof typeof variants] || variants.active}>
        {status === "active" ? "Actif" : status === "suspended" ? "Suspendu" : "Annulé"}
      </Badge>
    );
  };

  const getPlanBadge = (plan: string) => {
    const variants = {
      free: "bg-neutral-500/20 text-neutral-400 border-neutral-500/30",
      niv1: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      niv2: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      pro: "bg-amber-500/20 text-amber-400 border-amber-500/30"
    };

    const labels = {
      free: "Gratuit",
      niv1: "Niveau 1",
      niv2: "Niveau 2",
      pro: "Pro"
    };

    return (
      <Badge className={variants[plan as keyof typeof variants] || variants.free}>
        {labels[plan as keyof typeof labels] || plan}
      </Badge>
    );
  };

  const getMetricIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case "error":
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Activity className="w-4 h-4 text-neutral-400" />;
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Administration</h1>
            <p className="text-neutral-400">
              Panneau d'administration FormsOCR Studio
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" className="border-neutral-700 text-neutral-300">
              <Settings className="w-4 h-4 mr-2" />
              Configuration
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-neutral-900 border-neutral-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-neutral-400 text-sm">Utilisateurs totaux</p>
                  <p className="text-2xl font-bold text-white">{stats.totalUsers.toLocaleString()}</p>
                  <p className="text-xs text-emerald-400">+12% ce mois</p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-neutral-400 text-sm">Abonnements actifs</p>
                  <p className="text-2xl font-bold text-white">{stats.activeSubscriptions}</p>
                  <p className="text-xs text-emerald-400">+8% ce mois</p>
                </div>
                <CreditCard className="w-8 h-8 text-emerald-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-neutral-400 text-sm">Revenus mensuels</p>
                  <p className="text-2xl font-bold text-white">{formatCurrency(stats.monthlyRevenue)}</p>
                  <p className="text-xs text-emerald-400">+15% ce mois</p>
                </div>
                <DollarSign className="w-8 h-8 text-amber-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-neutral-400 text-sm">Documents traités</p>
                  <p className="text-2xl font-bold text-white">{stats.totalDocuments.toLocaleString()}</p>
                  <p className="text-xs text-emerald-400">+23% ce mois</p>
                </div>
                <FileText className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="bg-neutral-900 border border-neutral-800">
            <TabsTrigger value="users" className="data-[state=active]:bg-neutral-800 text-neutral-400 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Utilisateurs
            </TabsTrigger>
            <TabsTrigger value="subscriptions" className="data-[state=active]:bg-neutral-800 text-neutral-400 data-[state=active]:text-white">
              <CreditCard className="w-4 h-4 mr-2" />
              Abonnements
            </TabsTrigger>
            <TabsTrigger value="system" className="data-[state=active]:bg-neutral-800 text-neutral-400 data-[state=active]:text-white">
              <Server className="w-4 h-4 mr-2" />
              Système
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            {/* User management */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center justify-between">
                  <div className="flex items-center">
                    <UserCheck className="w-5 h-5 mr-2 text-blue-400" />
                    Gestion des utilisateurs ({filteredUsers.length})
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" />
                      <Input
                        placeholder="Rechercher un utilisateur..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-neutral-800 border-neutral-700 text-white w-64"
                      />
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-neutral-800">
                      <TableHead className="text-white">Utilisateur</TableHead>
                      <TableHead className="text-white">Plan</TableHead>
                      <TableHead className="text-white">Statut</TableHead>
                      <TableHead className="text-white">Usage mensuel</TableHead>
                      <TableHead className="text-white">Inscription</TableHead>
                      <TableHead className="text-white">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id} className="border-neutral-800 hover:bg-neutral-800/50">
                        <TableCell>
                          <div>
                            <div className="text-white font-medium">{user.name}</div>
                            <div className="text-sm text-neutral-400">{user.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>{getPlanBadge(user.plan)}</TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell className="text-neutral-300">
                          <div>{user.monthly_usage} docs</div>
                          <div className="text-xs text-neutral-500">
                            Total: {user.documents_processed}
                          </div>
                        </TableCell>
                        <TableCell className="text-neutral-300">
                          {formatDate(user.created_at)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {user.status === "active" ? (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-red-400 hover:text-red-300"
                                onClick={() => handleSuspendUser(user.id)}
                              >
                                <Ban className="w-4 h-4" />
                              </Button>
                            ) : (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-emerald-400 hover:text-emerald-300"
                                onClick={() => handleActivateUser(user.id)}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subscriptions" className="space-y-6">
            {/* Subscription management */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-emerald-400" />
                  Gestion des abonnements ({subscriptions.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-neutral-800">
                      <TableHead className="text-white">Utilisateur</TableHead>
                      <TableHead className="text-white">Plan</TableHead>
                      <TableHead className="text-white">Montant</TableHead>
                      <TableHead className="text-white">Statut</TableHead>
                      <TableHead className="text-white">Prochaine facturation</TableHead>
                      <TableHead className="text-white">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subscriptions.map((subscription) => (
                      <TableRow key={subscription.id} className="border-neutral-800 hover:bg-neutral-800/50">
                        <TableCell className="text-white">
                          {subscription.user_email}
                        </TableCell>
                        <TableCell>{getPlanBadge(subscription.plan)}</TableCell>
                        <TableCell className="text-white">
                          {formatCurrency(subscription.amount)}
                        </TableCell>
                        <TableCell>{getStatusBadge(subscription.status)}</TableCell>
                        <TableCell className="text-neutral-300">
                          {formatDate(subscription.current_period_end)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-amber-400 hover:text-amber-300"
                              onClick={() => handleRefundSubscription(subscription.id)}
                            >
                              Rembourser
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            {/* System health */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-emerald-400" />
                    Santé du système
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-white">Disponibilité globale</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-emerald-400 font-bold">{stats.systemHealth}%</span>
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                    <Progress value={stats.systemHealth} className="w-full" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center">
                    <Database className="w-5 h-5 mr-2 text-blue-400" />
                    Ressources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-neutral-300">Stockage utilisé</span>
                        <span className="text-white">{stats.storageUsed} GB</span>
                      </div>
                      <Progress value={68} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-neutral-300">Appels API (24h)</span>
                        <span className="text-white">{stats.apiCalls.toLocaleString()}</span>
                      </div>
                      <Progress value={73} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* System metrics */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-amber-400" />
                  Métriques système
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {systemMetrics.map((metric, index) => (
                    <Card key={index} className="bg-neutral-800/50 border-neutral-700">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-white font-medium">{metric.name}</div>
                            <div className="text-lg text-white">{metric.value}</div>
                            <div className={`text-xs ${
                              metric.trend === "up" ? "text-emerald-400" : 
                              metric.trend === "down" ? "text-red-400" : "text-neutral-400"
                            }`}>
                              Tendance: {metric.trend === "up" ? "↗" : metric.trend === "down" ? "↘" : "→"}
                            </div>
                          </div>
                          {getMetricIcon(metric.status)}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
