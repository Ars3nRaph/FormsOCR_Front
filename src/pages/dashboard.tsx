
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, FileText, Scan, BarChart3, Plus, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    {
      title: "Projets",
      value: "3 / 10",
      icon: <FolderOpen className="w-6 h-6 text-blue-400" />,
      description: "Nombre total de projets créés"
    },
    {
      title: "Templates",
      value: "7 / 10",
      icon: <FileText className="w-6 h-6 text-purple-400" />,
      description: "Nombre total de templates définis"
    },
    {
      title: "Documents ce mois-ci",
      value: "450 / 2000",
      icon: <Scan className="w-6 h-6 text-emerald-400" />,
      description: "Documents traités dans le cycle actuel"
    },
    {
      title: "Taux de Précision",
      value: "92.8%",
      icon: <BarChart3 className="w-6 h-6 text-amber-400" />,
      description: "Précision moyenne de l'OCR"
    }
  ];

  const recentProjects = [
    {
      name: "Factures Client T1-2024",
      templateCount: 3,
      lastUpdate: "il y a 2 jours",
      status: "active"
    },
    {
      name: "Contrats RH Nouveaux Employés",
      templateCount: 2,
      lastUpdate: "il y a 1 semaine",
      status: "active"
    },
    {
      name: "Formulaires Médicaux - Patient Z",
      templateCount: 2,
      lastUpdate: "il y a 3 semaines",
      status: "archived"
    },
    {
      name: "Notes de frais - Mars 2024",
      templateCount: 1,
      lastUpdate: "il y a 1 mois",
      status: "completed"
    }
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Tableau de bord</h1>
          <p className="text-neutral-400">
            Bienvenue, voici un aperçu de votre activité sur FormsOCR Studio.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-neutral-300">
                  {stat.title}
                </CardTitle>
                {stat.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <p className="text-xs text-neutral-500">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Recent Projects */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-white">Projets Récents</CardTitle>
              <p className="text-sm text-neutral-400">Vos derniers projets modifiés</p>
            </div>
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Nouveau Projet
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-neutral-800 hover:bg-neutral-900">
                  <TableHead className="text-white">Nom du Projet</TableHead>
                  <TableHead className="text-white">Templates</TableHead>
                  <TableHead className="text-white">Statut</TableHead>
                  <TableHead className="text-white">Dernière mise à jour</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentProjects.map((project, index) => (
                  <TableRow key={index} className="border-neutral-800 hover:bg-neutral-800/50">
                    <TableCell className="font-medium text-white">{project.name}</TableCell>
                    <TableCell className="text-neutral-300">{project.templateCount}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={project.status === "active" ? "default" : "secondary"}
                        className={
                          project.status === "active" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                          project.status === "completed" ? "bg-blue-500/20 text-blue-400 border-blue-500/30" :
                          "bg-neutral-700/50 text-neutral-400 border-neutral-600/50"
                        }
                      >
                        {project.status === "active" ? "Actif" : project.status === "completed" ? "Terminé" : "Archivé"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-neutral-400">{project.lastUpdate}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="w-4 h-4 text-neutral-300" />
                      </Button>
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
