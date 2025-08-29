
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Mail, 
  Shield, 
  Key, 
  Save, 
  Upload,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Jean Dupont",
    email: "jean.dupont@example.com",
    company: "Entreprise SARL",
    phone: "+33 1 23 45 67 89",
    bio: "Responsable digital chez Entreprise SARL, spécialisé dans l'automatisation des processus documentaires."
  });

  const [passwordData, setPasswordData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: ""
  });

  // Mock user data - will be replaced with Supabase data
  const user = {
    id: "user_123",
    avatar_url: null,
    created_at: "2024-01-15T10:00:00Z",
    last_login: "2024-03-25T14:30:00Z",
    subscription_plan: "niv1",
    email_verified: true
  };

  // Handle client-side mounting to prevent hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // TODO: Update user profile in Supabase
      console.log("Updating profile:", profileData);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      alert("Profil mis à jour avec succès");
    } catch (error) {
      console.error("Profile update error:", error);
      alert("Erreur lors de la mise à jour du profil");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.new_password !== passwordData.confirm_password) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    if (passwordData.new_password.length < 8) {
      alert("Le mot de passe doit contenir au moins 8 caractères");
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Update password with Supabase Auth
      console.log("Updating password");
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setPasswordData({
        current_password: "",
        new_password: "",
        confirm_password: ""
      });
      
      alert("Mot de passe mis à jour avec succès");
    } catch (error) {
      console.error("Password update error:", error);
      alert("Erreur lors de la mise à jour du mot de passe");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Veuillez sélectionner une image");
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Upload avatar to Supabase Storage
      console.log("Uploading avatar:", file);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      alert("Photo de profil mise à jour");
    } catch (error) {
      console.error("Avatar upload error:", error);
      alert("Erreur lors du téléchargement");
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    // Only format dates on client-side to prevent hydration mismatch
    if (!isClient) return "Loading...";
    
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Profil utilisateur</h1>
            <p className="text-neutral-400">
              Gérez vos informations personnelles et préférences
            </p>
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-neutral-900 border border-neutral-800">
            <TabsTrigger value="profile" className="data-[state=active]:bg-neutral-800 text-neutral-400 data-[state=active]:text-white">
              <User className="w-4 h-4 mr-2" />
              Profil
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-neutral-800 text-neutral-400 data-[state=active]:text-white">
              <Shield className="w-4 h-4 mr-2" />
              Sécurité
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            {/* Profile info */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white">Informations personnelles</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center space-x-6">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={user.avatar_url || undefined} />
                      <AvatarFallback className="bg-neutral-700 text-white text-xl">
                        {profileData.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                        id="avatar-upload"
                      />
                      <label htmlFor="avatar-upload">
                        <Button asChild className="bg-blue-500 hover:bg-blue-600 text-white">
                          <span>
                            <Upload className="w-4 h-4 mr-2" />
                            Changer la photo
                          </span>
                        </Button>
                      </label>
                      <p className="text-xs text-neutral-400 mt-2">
                        JPG, PNG ou GIF. Maximum 5MB.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-neutral-200">Nom complet</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                        className="bg-neutral-800 border-neutral-700 text-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-neutral-200">
                        Email
                        {user.email_verified && (
                          <CheckCircle className="inline w-4 h-4 ml-1 text-emerald-400" />
                        )}
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        className="bg-neutral-800 border-neutral-700 text-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="company" className="text-neutral-200">Entreprise</Label>
                      <Input
                        id="company"
                        value={profileData.company}
                        onChange={(e) => setProfileData(prev => ({ ...prev, company: e.target.value }))}
                        className="bg-neutral-800 border-neutral-700 text-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-neutral-200">Téléphone</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                        className="bg-neutral-800 border-neutral-700 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio" className="text-neutral-200">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                      className="bg-neutral-800 border-neutral-700 text-white resize-none"
                      rows={4}
                      placeholder="Décrivez-vous en quelques mots..."
                    />
                  </div>

                  <Button type="submit" disabled={isLoading} className="bg-emerald-500 hover:bg-emerald-600 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    {isLoading ? "Sauvegarde..." : "Sauvegarder les modifications"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Account info */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white">Informations du compte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-neutral-400">ID utilisateur</div>
                    <div className="text-white font-mono">{user.id}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400">Plan d'abonnement</div>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                      {user.subscription_plan === "niv1" ? "Niveau 1" : user.subscription_plan}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400">Membre depuis</div>
                    <div className="text-white">{formatDate(user.created_at)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400">Dernière connexion</div>
                    <div className="text-white">{formatDate(user.last_login)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            {/* Change password */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center">
                  <Key className="w-5 h-5 mr-2 text-amber-400" />
                  Changer le mot de passe
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePasswordUpdate} className="space-y-4">
                  <div>
                    <Label htmlFor="current_password" className="text-neutral-200">
                      Mot de passe actuel
                    </Label>
                    <div className="relative">
                      <Input
                        id="current_password"
                        type={showCurrentPassword ? "text" : "password"}
                        value={passwordData.current_password}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, current_password: e.target.value }))}
                        className="bg-neutral-800 border-neutral-700 text-white pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 text-neutral-400 hover:text-white"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      >
                        {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="new_password" className="text-neutral-200">
                      Nouveau mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="new_password"
                        type={showNewPassword ? "text" : "password"}
                        value={passwordData.new_password}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, new_password: e.target.value }))}
                        className="bg-neutral-800 border-neutral-700 text-white pr-10"
                        required
                        minLength={8}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 text-neutral-400 hover:text-white"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="confirm_password" className="text-neutral-200">
                      Confirmer le nouveau mot de passe
                    </Label>
                    <Input
                      id="confirm_password"
                      type="password"
                      value={passwordData.confirm_password}
                      onChange={(e) => setPasswordData(prev => ({ ...prev, confirm_password: e.target.value }))}
                      className="bg-neutral-800 border-neutral-700 text-white"
                      required
                      minLength={8}
                    />
                  </div>

                  {passwordData.new_password && passwordData.confirm_password && 
                   passwordData.new_password !== passwordData.confirm_password && (
                    <Alert className="bg-red-500/10 border-red-500/20">
                      <AlertCircle className="h-4 w-4 text-red-400" />
                      <AlertDescription className="text-red-300">
                        Les mots de passe ne correspondent pas
                      </AlertDescription>
                    </Alert>
                  )}

                  <Button type="submit" disabled={isLoading} className="bg-amber-500 hover:bg-amber-600 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    {isLoading ? "Mise à jour..." : "Mettre à jour le mot de passe"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Two-factor auth */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-emerald-400" />
                  Authentification à deux facteurs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white">Sécurisez votre compte avec l'A2F</p>
                    <p className="text-sm text-neutral-400">
                      Ajoutez une couche de sécurité supplémentaire à votre compte
                    </p>
                  </div>
                  <Button variant="outline" className="border-neutral-700 text-neutral-300">
                    Configurer l'A2F
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}