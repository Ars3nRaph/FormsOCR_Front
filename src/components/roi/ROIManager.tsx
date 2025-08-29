
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Target, 
  Type, 
  Hash, 
  Calendar, 
  Mail, 
  Phone,
  Settings,
  MousePointer,
  Info,
  Square,
  AlertTriangle
} from "lucide-react";
import { ROI, ROIType, ROICategory, WorkZone } from "@/types";

interface ROIManagerProps {
  rois: ROI[];
  workZone?: WorkZone;
  onROICreate: (roi: Omit<ROI, "id">) => void;
  onROIUpdate: (roi: ROI) => void;
  onROIDelete: (roiId: string) => void;
  onWorkZoneCreate: (workZone: WorkZone) => void;
  onWorkZoneDelete: () => void;
  isDrawingMode: "none" | "roi" | "workzone";
  setDrawingMode: (mode: "none" | "roi" | "workzone") => void;
}

export default function ROIManager({ 
  rois, 
  workZone,
  onROICreate, 
  onROIUpdate, 
  onROIDelete,
  onWorkZoneCreate,
  onWorkZoneDelete,
  isDrawingMode,
  setDrawingMode
}: ROIManagerProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingROI, setEditingROI] = useState<ROI | null>(null);
  const [newROI, setNewROI] = useState<Partial<ROI>>({
    name: "",
    type: "text",
    category: "other",
    x: workZone ? workZone.x + 5 : 10,
    y: workZone ? workZone.y + 5 : 10,
    width: 20,
    height: 10,
    regex_pattern: "",
    regex_options: []
  });

  const roiTypes: { value: ROIType; label: string; icon: React.ReactNode }[] = [
    { value: "text", label: "Texte", icon: <Type className="w-4 h-4" /> },
    { value: "number", label: "Nombre", icon: <Hash className="w-4 h-4" /> },
    { value: "date", label: "Date", icon: <Calendar className="w-4 h-4" /> },
    { value: "email", label: "Email", icon: <Mail className="w-4 h-4" /> },
    { value: "phone", label: "Téléphone", icon: <Phone className="w-4 h-4" /> },
    { value: "custom", label: "Personnalisé", icon: <Settings className="w-4 h-4" /> }
  ];

  const roiCategories: { value: ROICategory; label: string }[] = [
    { value: "personal", label: "Personnel" },
    { value: "address", label: "Adresse" },
    { value: "financial", label: "Financier" },
    { value: "medical", label: "Médical" },
    { value: "legal", label: "Légal" },
    { value: "other", label: "Autre" }
  ];

  const defaultRegexPatterns: Record<ROIType, string> = {
    text: "",
    number: "\\d+",
    date: "\\d{1,2}/\\d{1,2}/\\d{4}",
    email: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
    phone: "(?:\\+33|0)[1-9](?:[0-9]{8})",
    custom: ""
  };

  const handleCreateROI = () => {
    if (newROI.name && newROI.type) {
      // Constrain ROI to WorkZone if it exists
      const constrainedROI = { ...newROI } as Omit<ROI, "id">;
      
      if (workZone) {
        // Ensure ROI is within WorkZone bounds
        constrainedROI.x = Math.max(workZone.x, Math.min(workZone.x + workZone.width - constrainedROI.width!, constrainedROI.x!));
        constrainedROI.y = Math.max(workZone.y, Math.min(workZone.y + workZone.height - constrainedROI.height!, constrainedROI.y!));
        
        // Adjust size if needed
        if (constrainedROI.x! + constrainedROI.width! > workZone.x + workZone.width) {
          constrainedROI.width = workZone.x + workZone.width - constrainedROI.x!;
        }
        if (constrainedROI.y! + constrainedROI.height! > workZone.y + workZone.height) {
          constrainedROI.height = workZone.y + workZone.height - constrainedROI.y!;
        }
      }

      onROICreate({
        ...constrainedROI,
        template_id: ""
      });
      
      setNewROI({
        name: "",
        type: "text",
        category: "other",
        x: workZone ? workZone.x + 5 : 10,
        y: workZone ? workZone.y + 5 : 10,
        width: 20,
        height: 10,
        regex_pattern: "",
        regex_options: []
      });
      setIsCreateDialogOpen(false);
    }
  };

  const handleTypeChange = (type: ROIType) => {
    setNewROI(prev => ({
      ...prev,
      type,
      regex_pattern: defaultRegexPatterns[type]
    }));
  };

  const getTypeIcon = (type: ROIType) => {
    return roiTypes.find(t => t.value === type)?.icon || <Type className="w-4 h-4" />;
  };

  const getCategoryBadgeColor = (category: ROICategory) => {
    const colors: Record<ROICategory, string> = {
      personal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      address: "bg-green-500/20 text-green-400 border-green-500/30",
      financial: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      medical: "bg-red-500/20 text-red-400 border-red-500/30",
      legal: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      other: "bg-neutral-600/20 text-neutral-400 border-neutral-600/30"
    };
    return colors[category];
  };

  // Check if ROI is within WorkZone
  const isROIInWorkZone = (roi: ROI): boolean => {
    if (!workZone) return true;
    return (
      roi.x >= workZone.x &&
      roi.y >= workZone.y &&
      roi.x + roi.width <= workZone.x + workZone.width &&
      roi.y + roi.height <= workZone.y + workZone.height
    );
  };

  return (
    <Card className="bg-neutral-900 border-neutral-800">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg text-white flex items-center">
          <Target className="w-5 h-5 mr-2 text-emerald-400" />
          Zones d'Intérêt (ROI)
        </CardTitle>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter ROI
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-neutral-900 border-neutral-800 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-white">Créer une nouvelle ROI</DialogTitle>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Basic Information */}
              <div className="space-y-4">
                <div>
                  <Label className="text-neutral-200">Nom de la ROI *</Label>
                  <Input
                    placeholder="Ex: Nom du client"
                    className="bg-neutral-800 border-neutral-700 text-white"
                    value={newROI.name}
                    onChange={(e) => setNewROI(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div>
                  <Label className="text-neutral-200">Type de données *</Label>
                  <Select value={newROI.type} onValueChange={handleTypeChange}>
                    <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-800 border-neutral-700">
                      {roiTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value} className="text-white">
                          <div className="flex items-center">
                            {type.icon}
                            <span className="ml-2">{type.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-neutral-200">Catégorie</Label>
                  <Select value={newROI.category} onValueChange={(value: ROICategory) => setNewROI(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-800 border-neutral-700">
                      {roiCategories.map((category) => (
                        <SelectItem key={category.value} value={category.value} className="text-white">
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Position and Size */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-neutral-200">Position X (%)</Label>
                    <Input
                      type="number"
                      className="bg-neutral-800 border-neutral-700 text-white"
                      value={newROI.x}
                      onChange={(e) => setNewROI(prev => ({ ...prev, x: Number(e.target.value) }))}
                    />
                  </div>
                  <div>
                    <Label className="text-neutral-200">Position Y (%)</Label>
                    <Input
                      type="number"
                      className="bg-neutral-800 border-neutral-700 text-white"
                      value={newROI.y}
                      onChange={(e) => setNewROI(prev => ({ ...prev, y: Number(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-neutral-200">Largeur (%)</Label>
                    <Input
                      type="number"
                      className="bg-neutral-800 border-neutral-700 text-white"
                      value={newROI.width}
                      onChange={(e) => setNewROI(prev => ({ ...prev, width: Number(e.target.value) }))}
                    />
                  </div>
                  <div>
                    <Label className="text-neutral-200">Hauteur (%)</Label>
                    <Input
                      type="number"
                      className="bg-neutral-800 border-neutral-700 text-white"
                      value={newROI.height}
                      onChange={(e) => setNewROI(prev => ({ ...prev, height: Number(e.target.value) }))}
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-neutral-200">Pattern Regex</Label>
                  <Textarea
                    placeholder="Expression régulière pour valider les données extraites"
                    className="bg-neutral-800 border-neutral-700 text-white resize-none"
                    rows={3}
                    value={newROI.regex_pattern}
                    onChange={(e) => setNewROI(prev => ({ ...prev, regex_pattern: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="ghost" onClick={() => setIsCreateDialogOpen(false)} className="text-neutral-400">
                Annuler
              </Button>
              <Button onClick={handleCreateROI} className="bg-emerald-500 hover:bg-emerald-600 text-white">
                Créer la ROI
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent>
        {/* WorkZone Management Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-white flex items-center">
              <Square className="w-4 h-4 mr-2 text-blue-400" />
              Zone de Travail
            </h3>
            <div className="flex items-center space-x-2">
              {!workZone ? (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setDrawingMode(isDrawingMode === "workzone" ? "none" : "workzone")}
                  className={`border-blue-700 ${isDrawingMode === "workzone" ? "bg-blue-900/20 text-blue-300" : "text-blue-400"}`}
                >
                  <Square className="w-3 h-3 mr-2" />
                  {isDrawingMode === "workzone" ? "Annuler" : "Créer Zone"}
                </Button>
              ) : (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={onWorkZoneDelete}
                  className="border-red-700 text-red-400 hover:bg-red-900/20"
                >
                  <Trash2 className="w-3 h-3 mr-2" />
                  Supprimer Zone
                </Button>
              )}
            </div>
          </div>

          {workZone ? (
            <div className="p-3 bg-blue-950/20 border border-blue-800/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-blue-300">Zone définie</div>
                  <div className="text-xs text-neutral-400 mt-1">
                    Position: {Math.round(workZone.x)}%, {Math.round(workZone.y)}% - 
                    Taille: {Math.round(workZone.width)}% × {Math.round(workZone.height)}%
                  </div>
                </div>
                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                  Actif
                </Badge>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-neutral-800/30 border border-neutral-700/50 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-amber-400 mb-1">Aucune zone de travail définie</div>
                  <div className="text-xs text-neutral-400 leading-relaxed">
                    Définissez une zone de travail pour contraindre le placement des ROIs. 
                    Les ROIs ne pourront être créées qu'à l'intérieur de cette zone.
                  </div>
                </div>
              </div>
            </div>
          )}

          {isDrawingMode === "workzone" && (
            <div className="mt-3 p-3 bg-blue-950/30 border border-blue-800/30 rounded-lg">
              <div className="flex items-center space-x-2 text-sm text-blue-300">
                <MousePointer className="w-4 h-4" />
                <span>Cliquez et glissez dans le visualiseur PDF pour définir la zone de travail</span>
              </div>
            </div>
          )}
        </div>

        <Separator className="bg-neutral-800 mb-4" />

        {/* ROI Drawing Tools */}
        <div className="mb-4 p-3 bg-emerald-950/30 border border-emerald-800/30 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-emerald-400">Outils de Dessin ROI</h4>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => setDrawingMode(isDrawingMode === "roi" ? "none" : "roi")}
              className={`border-emerald-700 ${isDrawingMode === "roi" ? "bg-emerald-900/20 text-emerald-300" : "text-emerald-400"}`}
            >
              <Target className="w-3 h-3 mr-2" />
              {isDrawingMode === "roi" ? "Arrêter" : "Mode Dessin"}
            </Button>
          </div>
          
          <div className="text-xs text-neutral-300 leading-relaxed">
            <div className="flex items-start space-x-3">
              <MousePointer className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Manipulation Interactive:</strong> Activez le mode dessin puis cliquez-glissez dans le PDF. 
                Les ROIs existantes sont déplaçables et redimensionnables directement avec la souris.
                {workZone && (
                  <div className="mt-1 text-blue-300">
                    ⚠️ Les ROIs seront automatiquement contraintes à la zone de travail définie.
                  </div>
                )}
              </div>
            </div>
          </div>

          {isDrawingMode === "roi" && (
            <div className="mt-3 p-2 bg-emerald-950/50 border border-emerald-800/50 rounded text-xs text-emerald-300">
              Mode dessin actif - Cliquez et glissez dans le visualiseur pour créer une ROI
            </div>
          )}
        </div>

        <Separator className="bg-neutral-800 mb-4" />

        {rois.length === 0 ? (
          <div className="text-center py-8">
            <Target className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Aucune ROI définie</h3>
            <p className="text-neutral-400 mb-4">
              Définissez des zones d'intérêt pour extraire automatiquement les données.
            </p>
            <div className="space-y-2">
              <Button onClick={() => setIsCreateDialogOpen(true)} className="bg-emerald-500 hover:bg-emerald-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Créer ma première ROI
              </Button>
              <div className="flex items-center justify-center space-x-2 text-xs text-neutral-500">
                <Info className="w-3 h-3" />
                <span>Ou utilisez les outils de dessin dans le visualiseur PDF</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {rois.map((roi) => {
              const isOutsideWorkZone = workZone && !isROIInWorkZone(roi);
              
              return (
                <div key={roi.id} className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                  isOutsideWorkZone 
                    ? "bg-red-950/20 border-red-800/30 hover:bg-red-950/30" 
                    : "bg-neutral-800/50 border-neutral-700 hover:bg-neutral-800/70"
                }`}>
                  <div className="flex items-center space-x-3">
                    <div className={`flex items-center justify-center w-8 h-8 rounded ${
                      isOutsideWorkZone ? "bg-red-900/50" : "bg-neutral-700"
                    }`}>
                      {isOutsideWorkZone && <AlertTriangle className="w-4 h-4 text-red-400" />}
                      {!isOutsideWorkZone && getTypeIcon(roi.type)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className={`font-medium ${isOutsideWorkZone ? "text-red-300" : "text-white"}`}>
                          {roi.name}
                        </h4>
                        {isOutsideWorkZone && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs">
                            Hors Zone
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge className={getCategoryBadgeColor(roi.category)}>
                          {roiCategories.find(c => c.value === roi.category)?.label}
                        </Badge>
                        <span className="text-xs text-neutral-400">
                          {Math.round(roi.x)}%, {Math.round(roi.y)}% - {Math.round(roi.width)}×{Math.round(roi.height)}%
                        </span>
                      </div>
                      {isOutsideWorkZone && (
                        <div className="text-xs text-red-400 mt-1">
                          Cette ROI se trouve en dehors de la zone de travail
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-red-400 hover:text-red-300"
                      onClick={() => onROIDelete(roi.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
            
            <div className="mt-4 p-3 bg-blue-950/20 border border-blue-800/30 rounded-lg">
              <div className="text-xs text-blue-300">
                💡 Astuce: Double-cliquez sur une ROI dans le visualiseur pour la modifier rapidement
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}