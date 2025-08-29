
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { 
  FolderOpen, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Edit2, 
  Trash2, 
  FileText, 
  Calendar,
  ArrowUpRight,
  AlertCircle
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ProjectsPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    description: ""
  });

  // Mock data - will be replaced with actual data from Supabase
  const projects = [
    {
      id: "1",
      name: "Factures Client T1-2024",
      description: "Traitement automatique des factures clients pour le premier trimestre",
      template_count: 3,
      documents_processed: 145,
      created_at: "2024-01-15",
      updated_at: "2024-03-10",
      status: "active"
    },
    {
      id: "2", 
      name: "Contrats RH Nouveaux Employés",
      description: "Extraction des données contractuelles pour les nouveaux employés",
      template_count: 2,
      documents_processed: 67,
      created_at: "2024-02-01",
      updated_at: "2024-03-08",
      status: "active"
    },
    {
      id: "3",
      name: "Formulaires Médicaux - Patient Z", 
      description: "Analyse des formulaires médicaux pour étude clinique",
      template_count: 2,
      documents_processed: 89,
      created_at: "2024-01-20",
      updated_at: "2024-02-15",
      status: "archived"
    },
    {
      id: "4",
      name: "Notes de frais - Mars 2024",
      description: "Extraction automatique des montants et catégories de frais",
      template_count: 1,
      documents_processed: 234,
      created_at: "2024-03-01",
      updated_at: "2024-03-25",
      status: "completed"
    }
  ];

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // TODO: Implement Supabase project creation
      console.log("Creating project:", newProject);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsCreateDialogOpen(false);
      setNewProject({ name: "", description: "" });
    } catch (error) {
      console.error("Error creating project:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      completed: "bg-blue-500/20 text-blue-400 border-blue-500/30", 
      archived: "bg-neutral-700/50 text-neutral-400 border-neutral-600/50"
    };
    
    const labels = {
      active: "Actif",
      completed: "Terminé",
      archived: "Archivé"
    };

    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  // Mock subscription limits - will be replaced with actual user data
  const userLimits = {
    projects: 10,
    currentProjects: projects.length
  };

  const canCreateProject = userLimits.currentProjects < userLimits.projects;

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Projets</h1>
            <p className="text-neutral-400">
              Gérez vos projets OCR et leurs templates de traitement
            </p>
          </div>

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                className="bg-emerald-500 hover:bg-emerald-600 text-white"
                disabled={!canCreateProject}
              >
                <Plus className="w-4 h-4 mr-2" />
                Nouveau Projet
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-neutral-900 border-neutral-800">
              <form onSubmit={handleCreateProject}>
                <DialogHeader>
                  <DialogTitle className="text-white">Créer un nouveau projet</DialogTitle>
                  <DialogDescription className="text-neutral-400">
                    Donnez un nom et une description à votre projet OCR
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-neutral-200">
                      Nom du projet *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Ex: Factures Client 2024"
                      className="bg-neutral-800 border-neutral-700 text-white"
                      value={newProject.name}
                      onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-neutral-200">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Description du projet et des documents à traiter..."
                      className="bg-neutral-800 border-neutral-700 text-white resize-none"
                      rows={3}
                      value={newProject.description}
                      onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                </div>

                <DialogFooter>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setIsCreateDialogOpen(false)}
                    className="text-neutral-400 hover:text-white"
                  >
                    Annuler
                  </Button>
                  <Button 
                    type="submit"
                    className="bg-emerald-500 hover:bg-emerald-600 text-white"
                    disabled={isLoading || !newProject.name.trim()}
                  >
                    {isLoading ? "Création..." : "Créer le projet"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {!canCreateProject && (
          <Alert className="bg-amber-500/10 border-amber-500/20">
            <AlertCircle className="h-4 w-4 text-amber-400" />
            <AlertDescription className="text-amber-300">
              Vous avez atteint votre limite de {userLimits.projects} projets. 
              Mettez à niveau votre abonnement pour créer plus de projets.
            </AlertDescription>
          </Alert>
        )}

        {/* Search and filters */}
        <div className="flex items-center space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Rechercher dans les projets..."
              className="pl-10 bg-neutral-800/50 border-neutral-700 text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="border-neutral-700 text-neutral-300">
            <Filter className="w-4 h-4 mr-2" />
            Filtres
          </Button>
        </div>

        {/* Projects stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-neutral-300 flex items-center">
                <FolderOpen className="w-4 h-4 mr-2 text-blue-400" />
                Projets Actifs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {projects.filter(p => p.status === "active").length}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-neutral-300 flex items-center">
                <FileText className="w-4 h-4 mr-2 text-purple-400" />
                Templates Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {projects.reduce((sum, p) => sum + p.template_count, 0)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-neutral-300 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-emerald-400" />
                Documents Traités
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {projects.reduce((sum, p) => sum + p.documents_processed, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects table */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-lg text-white">
              Tous les projets ({filteredProjects.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <FolderOpen className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">
                  {searchTerm ? "Aucun projet trouvé" : "Aucun projet"}
                </h3>
                <p className="text-neutral-400 mb-4">
                  {searchTerm ? "Essayez de modifier vos critères de recherche." : "Commencez par créer votre premier projet OCR."}
                </p>
                {!searchTerm && canCreateProject && (
                  <Button 
                    className="bg-emerald-500 hover:bg-emerald-600 text-white"
                    onClick={() => setIsCreateDialogOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Créer mon premier projet
                  </Button>
                )}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-neutral-800 hover:bg-neutral-900">
                    <TableHead className="text-white">Nom</TableHead>
                    <TableHead className="text-white">Templates</TableHead>
                    <TableHead className="text-white">Documents</TableHead>
                    <TableHead className="text-white">Statut</TableHead>
                    <TableHead className="text-white">Modifié</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.map((project) => (
                    <TableRow key={project.id} className="border-neutral-800 hover:bg-neutral-800/50">
                      <TableCell>
                        <div>
                          <div className="font-medium text-white">{project.name}</div>
                          {project.description && (
                            <div className="text-sm text-neutral-400 truncate max-w-xs">
                              {project.description}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-neutral-300">
                        {project.template_count}
                      </TableCell>
                      <TableCell className="text-neutral-300">
                        {project.documents_processed}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(project.status)}
                      </TableCell>
                      <TableCell className="text-neutral-400">
                        {project.updated_at}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-neutral-400 hover:text-white"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-neutral-900 border-neutral-800">
                              <DropdownMenuItem className="text-neutral-200 focus:bg-neutral-800">
                                <Edit2 className="w-4 h-4 mr-2" />
                                Modifier
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-400 focus:bg-neutral-800 focus:text-red-400">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Supprimer
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}