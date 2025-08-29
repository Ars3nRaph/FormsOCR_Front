
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Bell, Settings, LogOut, User, CreditCard, Scan } from "lucide-react";

export function Header() {
  // Mock user data - will be replaced with actual auth context
  const user = {
    name: "John Doe",
    email: "john@example.com",
    avatar_url: "",
    subscription_tier: "niv2" as const
  };

  const tierLabels = {
    free: "Free",
    niv1: "Niveau 1", 
    niv2: "Niveau 2",
    pro: "Pro"
  };

  const tierColors = {
    free: "bg-neutral-600",
    niv1: "bg-blue-500",
    niv2: "bg-emerald-500", 
    pro: "bg-purple-500"
  };

  return (
    <header className="h-16 border-b border-neutral-800/50 bg-neutral-950/80 backdrop-blur-sm">
      <div className="flex items-center justify-between h-full px-6">
        {/* Logo */}
        <div className="flex items-center">
          <Button
            variant="ghost"
            className="p-0 h-auto hover:bg-transparent"
            onClick={() => window.location.href = '/'}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              FormsOCR
            </span>
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <Badge className={`${tierColors[user.subscription_tier]} hover:${tierColors[user.subscription_tier]} text-white text-xs`}>
            {tierLabels[user.subscription_tier]}
          </Badge>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="text-neutral-300 hover:text-white">
            <Bell className="w-4 h-4" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 px-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={user.avatar_url} alt={user.name} />
                  <AvatarFallback className="bg-neutral-700 text-neutral-200">
                    {user.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-white hidden md:inline">{user.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-neutral-900 border-neutral-800">
              <div className="px-2 py-2">
                <p className="text-sm text-white">{user.name}</p>
                <p className="text-xs text-neutral-400">{user.email}</p>
              </div>
              <DropdownMenuSeparator className="bg-neutral-800" />
              <DropdownMenuItem 
                className="text-neutral-200 focus:bg-neutral-800 cursor-pointer"
                onClick={() => window.location.href = '/profile'}
              >
                <User className="w-4 h-4 mr-2" />
                Profil
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-neutral-200 focus:bg-neutral-800 cursor-pointer"
                onClick={() => window.location.href = '/billing'}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Facturation
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-neutral-200 focus:bg-neutral-800 cursor-pointer"
                onClick={() => window.location.href = '/settings'}
              >
                <Settings className="w-4 h-4 mr-2" />
                Paramètres
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-neutral-800" />
              <DropdownMenuItem 
                className="text-red-400 focus:bg-neutral-800 focus:text-red-400 cursor-pointer"
                onClick={() => {
                  // Clear authentication data
                  localStorage.removeItem('auth_token');
                  localStorage.removeItem('user_data');
                  // Redirect to login page
                  window.location.href = '/auth/login';
                }}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}