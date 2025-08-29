import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Database,
  Key,
  Mail,
  Globe,
  Save,
  Trash2,
  AlertTriangle
} from "lucide-react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    processing: true,
    errors: true,
    marketing: false
  });

  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    company: "ACME Corp",
    timezone: "Europe/Paris"
  });

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Paramètres</h1>
          <p className="text-neutral-400">
            Gérez vos préférences et configurations du compte.
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile" className="flex items-center">
              <User className="w-4 h-4 mr-2" />
              Profil
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Sécurité
            </TabsTrigger>
            <TabsTrigger value="api" className="flex items-center">
              <Key className="w-4 h-4 mr-2" />
              API
            </TabsTrigger>
            <TabsTrigger value="advanced" className="flex items-center">
              <Settings className="w-4 h-4 mr-2" />
              Avancé
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-white">Informations du profil</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">Nom complet</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-white">Société</Label>
                    <Input
                      id="company"
                      value={profile.company}
                      onChange={(e) => setProfile({...profile, company: e.target.value})}
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone" className="text-white">Fuseau horaire</Label>
                    <Select value={profile.timezone} onValueChange={(value) => setProfile({...profile, timezone: value})}>
                      <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/Paris">Europe/Paris</SelectItem>
                        <SelectItem value="Europe/London">Europe/London</SelectItem>
                        <SelectItem value="America/New_York">America/New_York</SelectItem>
                        <SelectItem value="Asia/Tokyo">Asia/Tokyo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder les modifications
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-white">Préférences de notification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-white">Notifications par email</Label>
                      <p className="text-sm text-neutral-400">Recevoir des notifications par email</p>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                    />
                  </div>

                  <Separator className="bg-neutral-800" />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-white">Fin de traitement</Label>
                      <p className="text-sm text-neutral-400">Notifier quand un lot est terminé</p>
                    </div>
                    <Switch
                      checked={notifications.processing}
                      onCheckedChange={(checked) => setNotifications({...notifications, processing: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-white">Erreurs de traitement</Label>
                      <p className="text-sm text-neutral-400">Notifier en cas d'erreur</p>
                    </div>
                    <Switch
                      checked={notifications.errors}
                      onCheckedChange={(checked) => setNotifications({...notifications, errors: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-white">Marketing</Label>
                      <p className="text-sm text-neutral-400">Recevoir nos newsletters</p>
                    </div>
                    <Switch
                      checked={notifications.marketing}
                      onCheckedChange={(checked) => setNotifications({...notifications, marketing: checked})}
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder les préférences
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <div className="space-y-6">
              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader>
                  <CardTitle className="text-white">Changer le mot de passe</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password" className="text-white">Mot de passe actuel</Label>
                    <Input
                      id="current-password"
                      type="password"
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password" className="text-white">Nouveau mot de passe</Label>
                    <Input
                      id="new-password"
                      type="password"
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password" className="text-white">Confirmer le mot de passe</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>
                  <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                    Mettre à jour le mot de passe
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-red-950/20 border-red-800/30">
                <CardHeader>
                  <CardTitle className="text-red-400 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Zone de danger
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-neutral-400 mb-4">
                    Supprimer définitivement votre compte et toutes vos données.
                  </p>
                  <Button variant="destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Supprimer le compte
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="api">
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-white">Clés API</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-neutral-400">
                  Gérez vos clés API pour intégrer FormsOCR à vos applications.
                </p>
                <div className="space-y-4">
                  <div className="p-4 bg-neutral-800/50 border border-neutral-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white">Clé de production</span>
                      <Button variant="outline" size="sm" className="border-neutral-600">
                        Régénérer
                      </Button>
                    </div>
                    <code className="text-sm text-neutral-300 font-mono">sk_live_••••••••••••••••</code>
                  </div>
                </div>
                <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                  <Key className="w-4 h-4 mr-2" />
                  Créer une nouvelle clé
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced">
            <div className="space-y-6">
              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader>
                  <CardTitle className="text-white">Paramètres avancés</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="ocr-engine" className="text-white">Moteur OCR par défaut</Label>
                    <Select defaultValue="tesseract">
                      <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tesseract">Tesseract</SelectItem>
                        <SelectItem value="rapidocr">RapidOCR</SelectItem>
                        <SelectItem value="hybrid">Hybride (Tesseract + RapidOCR)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quality" className="text-white">Qualité d'extraction</Label>
                    <Select defaultValue="high">
                      <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fast">Rapide</SelectItem>
                        <SelectItem value="balanced">Équilibrée</SelectItem>
                        <SelectItem value="high">Haute qualité</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timeout" className="text-white">Timeout (secondes)</Label>
                    <Input
                      id="timeout"
                      type="number"
                      defaultValue="120"
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>

                  <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder les paramètres
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}