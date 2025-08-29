
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/layout/Layout";
import PDFViewer from "@/components/pdf/PDFViewer";
import ROIManager from "@/components/roi/ROIManager";
import BatchProcessor from "@/components/ocr/BatchProcessor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Upload, 
  FileText, 
  Settings, 
  Play, 
  Download, 
  ArrowLeft,
  Save,
  Target,
  Zap,
  BarChart3,
  Share2,
  Trash2,
  Square
} from "lucide-react";
import { ROI, Template, Project } from "@/types";

export default function ProjectDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  
  // State for project data
  const [project, setProject] = useState<Project | null>(null);
  const [rois, setROIs] = useState<ROI[]>([]);
  const [workZone, setWorkZone] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [pageScale, setPageScale] = useState(1);
  const [activeTab, setActiveTab] = useState<"setup" | "processing" | "results">("setup");
  const [isDrawingMode, setIsDrawingMode] = useState<"none" | "roi" | "workzone">("none");
  const [currentPDFUrl, setCurrentPDFUrl] = useState<string>("");
  const [currentPDFName, setCurrentPDFName] = useState<string>("");

  // Mock data - in real app, would fetch from API
  useEffect(() => {
    if (id) {
      setProject({
        id: id as string,
        name: "Analyse de Factures",
        description: "Template pour l'extraction automatique de données de factures",
        template_url: "/templates/invoice.pdf",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        user_id: "user123",
        template_count: 1,
        documents_processed: 0
      });
      
      // Mock ROIs
      setROIs([
        {
          id: "roi1",
          template_id: id as string,
          name: "Numéro de facture",
          type: "text",
          category: "financial",
          x: 65,
          y: 15,
          width: 25,
          height: 8,
          regex_pattern: "INV-\\d{4,6}",
          regex_options: []
        },
        {
          id: "roi2", 
          template_id: id as string,
          name: "Montant total",
          type: "number",
          category: "financial",
          x: 70,
          y: 75,
          width: 20,
          height: 6,
          regex_pattern: "\\d+[.,]\\d{2}",
          regex_options: []
        }
      ]);
    }
  }, [id]);

  const handleROICreate = (roi: Omit<ROI, "id">) => {
    const newROI: ROI = {
      ...roi,
      id: `roi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      template_id: id as string
    };
    setROIs(prev => [...prev, newROI]);
  };

  const handleROIUpdate = (updatedROI: ROI) => {
    setROIs(prev => prev.map(roi => roi.id === updatedROI.id ? updatedROI : roi));
  };

  const handleROIDelete = (roiId: string) => {
    setROIs(prev => prev.filter(roi => roi.id !== roiId));
  };

  const handleROIChange = (newROIs: ROI[]) => {
    setROIs(newROIs);
  };

  const handleWorkZoneCreate = (newWorkZone: { x: number; y: number; width: number; height: number }) => {
    setWorkZone(newWorkZone);
    setIsDrawingMode("none");
  };

  const handleWorkZoneDelete = () => {
    setWorkZone(null);
  };

  const handlePDFLoad = (pdfUrl: string, fileName: string) => {
    setCurrentPDFUrl(pdfUrl);
    setCurrentPDFName(fileName);
    
    // Update project data
    if (project) {
      setProject({
        ...project,
        template_url: pdfUrl
      });
    }
  };

  if (!project) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-neutral-400">Chargement du projet...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Project Header */}
        <div className="flex items-center justify-between">
          <div>
            <Button
              variant="ghost"
              onClick={() => router.push("/projects")}
              className="mb-4 text-neutral-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux projets
            </Button>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{project.name}</h1>
                <p className="text-neutral-400">{project.description}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              className="border-neutral-700"
              onClick={() => {
                console.log("Saving project:", project.id);
                // Save project logic - in real app would call API
                alert("Projet sauvegardé avec succès !");
              }}
            >
              <Save className="w-4 h-4 mr-2" />
              Sauvegarder
            </Button>
            <Button 
              variant="outline" 
              className="border-neutral-700"
              onClick={() => {
                console.log("Sharing project:", project.id);
                // Share project logic
                navigator.clipboard.writeText(window.location.href);
                alert("Lien du projet copié dans le presse-papier !");
              }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Partager
            </Button>
            <Button 
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
              onClick={() => {
                console.log("Starting processing for project:", project.id);
                if (rois.length === 0) {
                  alert("Veuillez d'abord définir des ROIs avant de lancer le traitement.");
                  return;
                }
                setActiveTab("processing");
                alert(`Traitement lancé pour ${rois.length} ROI(s) définies !`);
              }}
            >
              <Play className="w-4 h-4 mr-2" />
              Lancer le traitement
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-neutral-900/50 p-1 rounded-lg border border-neutral-800">
          {[
            { id: "setup", label: "Configuration", icon: Settings },
            { id: "processing", label: "Traitement", icon: Zap },
            { id: "results", label: "Résultats", icon: BarChart3 }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 ${activeTab === tab.id ? "bg-emerald-500 hover:bg-emerald-600 text-white" : "text-neutral-400 hover:text-white"}`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </Button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 min-h-[600px]">
          {/* PDF Viewer - Main Panel */}
          <div className="xl:col-span-2">
            <Card className="h-full bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-emerald-400" />
                  Visualiseur PDF avec manipulation interactive
                </CardTitle>
                <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                  Interactif
                </Badge>
              </CardHeader>
              <CardContent className="h-[600px]">
                <PDFViewer
                  pdfUrl={currentPDFUrl || project.template_url}
                  workZone={workZone}
                  onWorkZoneChange={setWorkZone}
                  rois={rois}
                  onROIChange={handleROIChange}
                  pageScale={pageScale}
                  onPageScaleChange={setPageScale}
                  isDrawingMode={isDrawingMode}
                  setDrawingMode={setIsDrawingMode}
                  onROICreate={handleROICreate}
                  onPDFLoad={handlePDFLoad}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Context Dependent */}
          <div className="space-y-6">
            {activeTab === "setup" && (
              <>
                {/* ROI Manager */}
                <ROIManager
                  rois={rois}
                  workZone={workZone || undefined}
                  onROICreate={handleROICreate}
                  onROIUpdate={handleROIUpdate}
                  onROIDelete={handleROIDelete}
                  onWorkZoneCreate={handleWorkZoneCreate}
                  onWorkZoneDelete={handleWorkZoneDelete}
                  isDrawingMode={isDrawingMode}
                  setDrawingMode={setIsDrawingMode}
                />

                {/* WorkZone Info */}
                <Card className="bg-neutral-900 border-neutral-800">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <Square className="w-5 h-5 mr-2 text-blue-400" />
                      Zone de Travail
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {workZone ? (
                      <div className="space-y-3">
                        <div className="p-3 bg-blue-950/30 border border-blue-800/30 rounded-lg">
                          <div className="text-sm text-blue-300 mb-2">Zone définie</div>
                          <div className="text-xs text-neutral-300 space-y-1">
                            <div>Position: {Math.round(workZone.x)}%, {Math.round(workZone.y)}%</div>
                            <div>Taille: {Math.round(workZone.width)}% × {Math.round(workZone.height)}%</div>
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setWorkZone(null)}
                          className="w-full border-red-700 text-red-400 hover:bg-red-900/20"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Supprimer la zone
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-6">
                        <Square className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
                        <p className="text-neutral-400 text-sm mb-3">
                          Aucune zone de travail définie
                        </p>
                        <div className="text-xs text-neutral-500">
                          Utilisez l'outil de dessin carré dans le visualiseur PDF
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Project Stats */}
                <Card className="bg-neutral-900 border-neutral-800">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">Statistiques</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-400">ROIs définies</span>
                        <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400">
                          {rois.length}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-400">Zone de travail</span>
                        <Badge variant="secondary" className={workZone ? "bg-green-500/20 text-green-400" : "bg-neutral-600/20 text-neutral-400"}>
                          {workZone ? "Définie" : "Non définie"}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-400">Échelle page</span>
                        <span className="text-white">{pageScale.toFixed(2)}x</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {activeTab === "processing" && (
              <BatchProcessor
                templateId={project.id}
                rois={rois}
                workZone={workZone}
                onProcessingComplete={(results) => {
                  console.log("Processing complete:", results);
                }}
              />
            )}

            {activeTab === "results" && (
              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-emerald-400" />
                    Résultats d'extraction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BarChart3 className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">Aucun résultat</h3>
                    <p className="text-neutral-400 mb-4">
                      Lancez le traitement pour voir les résultats d'extraction.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}