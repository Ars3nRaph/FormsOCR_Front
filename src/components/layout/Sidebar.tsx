
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  FolderOpen, 
  FileText, 
  BarChart3, 
  Settings, 
  CreditCard,
  Plus,
  Scan,
  ChevronDown,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(true);

  // Mock data - will be replaced with actual data
  const currentUsage = {
    projects: 3,
    templates: 7,
    monthlyDocs: 450
  };

  const limits = {
    projects: 10,
    templates: 10, 
    monthlyDocs: 2000
  };

  const projects = [
    { id: "1", name: "Factures Client", templateCount: 3 },
    { id: "2", name: "Contrats RH", templateCount: 2 },
    { id: "3", name: "Formulaires Médicaux", templateCount: 2 }
  ];

  const menuItems = [
    { icon: BarChart3, label: "Dashboard", href: "/dashboard", active: false },
    { icon: FolderOpen, label: "Projets", href: "/projects", active: true },
  ];

  const bottomItems = [
    { icon: CreditCard, label: "Facturation", href: "/billing" },
    { icon: Settings, label: "Paramètres", href: "/settings" },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-neutral-950 border-r border-neutral-800/50 flex flex-col">
      {/* Navigation principale */}
      <div className="flex-1 p-4 space-y-2">
        {/* Menu items */}
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className={cn(
                "w-full justify-start text-neutral-300 hover:text-white hover:bg-neutral-800/50",
                item.active && "bg-emerald-500/10 text-emerald-400 hover:text-emerald-300"
              )}
              onClick={() => window.location.href = item.href}
            >
              <item.icon className="w-4 h-4 mr-3" />
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Projets section */}
        <div className="pt-4">
          <Button
            variant="ghost"
            className="w-full justify-between text-neutral-400 hover:text-white text-sm px-2 mb-2"
            onClick={() => setIsProjectsExpanded(!isProjectsExpanded)}
          >
            <span className="flex items-center">
              {isProjectsExpanded ? (
                <ChevronDown className="w-4 h-4 mr-1" />
              ) : (
                <ChevronRight className="w-4 h-4 mr-1" />
              )}
              Mes Projets
            </span>
            <Badge variant="secondary" className="bg-neutral-800 text-neutral-300">
              {projects.length}
            </Badge>
          </Button>

          {isProjectsExpanded && (
            <div className="space-y-1 ml-4">
              {projects.map((project) => (
                <Button
                  key={project.id}
                  variant="ghost"
                  className="w-full justify-start text-neutral-400 hover:text-white hover:bg-neutral-800/50 text-sm py-1.5 h-auto"
                  onClick={() => window.location.href = `/projects/${project.id}`}
                >
                  <div className="flex flex-col items-start">
                    <span className="truncate max-w-32">{project.name}</span>
                    <span className="text-xs text-neutral-500">
                      {project.templateCount} templates
                    </span>
                  </div>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Usage stats */}
      <div className="p-4 border-t border-neutral-800/50">
        <div className="space-y-4 text-sm">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-neutral-400">Projets</span>
              <span className="text-neutral-300">{currentUsage.projects}/{limits.projects}</span>
            </div>
            <Progress 
              value={(currentUsage.projects / limits.projects) * 100} 
              className="h-2 bg-neutral-800"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-neutral-400">Templates</span>
              <span className="text-neutral-300">{currentUsage.templates}/{limits.templates}</span>
            </div>
            <Progress 
              value={(currentUsage.templates / limits.templates) * 100} 
              className="h-2 bg-neutral-800"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-neutral-400">Docs/mois</span>
              <span className="text-neutral-300">{currentUsage.monthlyDocs}/{limits.monthlyDocs}</span>
            </div>
            <Progress 
              value={(currentUsage.monthlyDocs / limits.monthlyDocs) * 100} 
              className="h-2 bg-neutral-800"
            />
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="p-4 border-t border-neutral-800/50 space-y-1">
        {bottomItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="w-full justify-start text-neutral-300 hover:text-white hover:bg-neutral-800/50"
            onClick={() => window.location.href = item.href}
          >
            <item.icon className="w-4 h-4 mr-3" />
            {item.label}
          </Button>
        ))}
      </div>
    </div>
  );
}