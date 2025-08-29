
import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Crosshair, Square, MousePointer, Pencil, Trash2, AlertTriangle } from "lucide-react";
import { ROI, ROIType, WorkZone } from "@/types";

interface DrawingCanvasProps {
  children: React.ReactNode;
  onROICreate: (roi: Omit<ROI, "id" | "template_id">) => void;
  onWorkZoneCreate: (workZone: WorkZone) => void;
  isDrawingMode: "none" | "roi" | "workzone";
  setDrawingMode: (mode: "none" | "roi" | "workzone") => void;
  scale: number;
  workZone?: WorkZone;
}

interface DrawingState {
  isDrawing: boolean;
  startPoint: { x: number; y: number };
  currentRect: { x: number; y: number; width: number; height: number } | null;
}

export default function DrawingCanvas({
  children,
  onROICreate,
  onWorkZoneCreate,
  isDrawingMode,
  setDrawingMode,
  scale,
  workZone
}: DrawingCanvasProps) {
  const [drawingState, setDrawingState] = useState<DrawingState>({
    isDrawing: false,
    startPoint: { x: 0, y: 0 },
    currentRect: null
  });
  const [isROIDialogOpen, setIsROIDialogOpen] = useState(false);
  const [pendingROI, setPendingROI] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [newROIData, setNewROIData] = useState({
    name: "",
    type: "text" as ROIType,
    category: "other" as const
  });
  const [constraintWarning, setConstraintWarning] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Check if a rectangle is within WorkZone
  const isWithinWorkZone = useCallback((rect: { x: number; y: number; width: number; height: number }): boolean => {
    if (!workZone) return true;
    
    return (
      rect.x >= workZone.x &&
      rect.y >= workZone.y &&
      rect.x + rect.width <= workZone.x + workZone.width &&
      rect.y + rect.height <= workZone.y + workZone.height
    );
  }, [workZone]);

  // Constrain rectangle to WorkZone
  const constrainToWorkZone = useCallback((rect: { x: number; y: number; width: number; height: number }): { x: number; y: number; width: number; height: number } => {
    if (!workZone) return rect;

    const constrained = { ...rect };
    
    // Constrain position
    constrained.x = Math.max(workZone.x, Math.min(workZone.x + workZone.width - constrained.width, constrained.x));
    constrained.y = Math.max(workZone.y, Math.min(workZone.y + workZone.height - constrained.height, constrained.y));
    
    // Constrain size if needed
    if (constrained.x + constrained.width > workZone.x + workZone.width) {
      constrained.width = workZone.x + workZone.width - constrained.x;
    }
    if (constrained.y + constrained.height > workZone.y + workZone.height) {
      constrained.height = workZone.y + workZone.height - constrained.y;
    }

    return constrained;
  }, [workZone]);

  const getRelativePosition = useCallback((clientX: number, clientY: number) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    
    return { 
      x: Math.max(0, Math.min(100, x)), 
      y: Math.max(0, Math.min(100, y)) 
    };
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (isDrawingMode === "none") return;
    
    e.preventDefault();
    e.stopPropagation();
    
    const position = getRelativePosition(e.clientX, e.clientY);
    
    setDrawingState({
      isDrawing: true,
      startPoint: position,
      currentRect: null
    });
  }, [isDrawingMode, getRelativePosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!drawingState.isDrawing || isDrawingMode === "none") return;
    
    const currentPosition = getRelativePosition(e.clientX, e.clientY);
    
    const x = Math.min(drawingState.startPoint.x, currentPosition.x);
    const y = Math.min(drawingState.startPoint.y, currentPosition.y);
    const width = Math.abs(currentPosition.x - drawingState.startPoint.x);
    const height = Math.abs(currentPosition.y - drawingState.startPoint.y);
    
    // Minimum size constraint
    if (width < 2 || height < 2) return;
    
    setDrawingState(prev => ({
      ...prev,
      currentRect: { x, y, width, height }
    }));
  }, [drawingState.isDrawing, drawingState.startPoint, isDrawingMode, getRelativePosition]);

  const handleMouseUp = useCallback(() => {
    if (!drawingState.isDrawing || !drawingState.currentRect || isDrawingMode === "none") return;
    
    let rect = drawingState.currentRect;
    
    // Minimum size check
    if (rect.width < 3 || rect.height < 3) {
      setDrawingState({
        isDrawing: false,
        startPoint: { x: 0, y: 0 },
        currentRect: null
      });
      return;
    }
    
    if (isDrawingMode === "workzone") {
      onWorkZoneCreate(rect);
      setDrawingMode("none");
    } else if (isDrawingMode === "roi") {
      // Apply WorkZone constraints for ROI
      if (workZone) {
        const wasConstrained = !isWithinWorkZone(rect);
        rect = constrainToWorkZone(rect);
        
        if (wasConstrained) {
          setConstraintWarning(true);
          setTimeout(() => setConstraintWarning(false), 3000);
        }
        
        // Check if constrained ROI is still viable
        if (rect.width < 3 || rect.height < 3) {
          setDrawingState({
            isDrawing: false,
            startPoint: { x: 0, y: 0 },
            currentRect: null
          });
          return;
        }
      }
      
      setPendingROI(rect);
      setIsROIDialogOpen(true);
    }
    
    setDrawingState({
      isDrawing: false,
      startPoint: { x: 0, y: 0 },
      currentRect: null
    });
  }, [drawingState.isDrawing, drawingState.currentRect, isDrawingMode, onWorkZoneCreate, setDrawingMode, workZone, isWithinWorkZone, constrainToWorkZone]);

  const handleROICreate = () => {
    if (!pendingROI) return;
    
    onROICreate({
      ...newROIData,
      ...pendingROI,
      regex_pattern: "",
      regex_options: []
    });
    
    setIsROIDialogOpen(false);
    setPendingROI(null);
    setNewROIData({
      name: "",
      type: "text",
      category: "other"
    });
    setDrawingMode("none");
  };

  const cancelDrawing = () => {
    setDrawingState({
      isDrawing: false,
      startPoint: { x: 0, y: 0 },
      currentRect: null
    });
    setDrawingMode("none");
  };

  const getDrawingCursor = () => {
    switch (isDrawingMode) {
      case "roi":
        return "crosshair";
      case "workzone":
        return "crosshair";
      default:
        return "default";
    }
  };

  const getDrawingColor = () => {
    switch (isDrawingMode) {
      case "roi":
        return "border-emerald-400 bg-emerald-400/20";
      case "workzone":
        return "border-blue-400 bg-blue-400/20";
      default:
        return "";
    }
  };

  return (
    <>
      {/* Drawing Mode Toolbar */}
      <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
        <Badge 
          variant={isDrawingMode === "none" ? "default" : "secondary"}
          className="bg-neutral-800 border-neutral-700"
        >
          <MousePointer className="w-3 h-3 mr-1" />
          {isDrawingMode === "none" ? "Sélection" : 
           isDrawingMode === "roi" ? "Dessin ROI" : "Dessin Zone"}
        </Badge>

        <div className="flex items-center space-x-1">
          <Button
            variant={isDrawingMode === "roi" ? "default" : "outline"}
            size="sm"
            onClick={() => setDrawingMode(isDrawingMode === "roi" ? "none" : "roi")}
            className="border-neutral-700"
          >
            <Crosshair className="w-4 h-4" />
          </Button>
          
          <Button
            variant={isDrawingMode === "workzone" ? "default" : "outline"}
            size="sm"
            onClick={() => setDrawingMode(isDrawingMode === "workzone" ? "none" : "workzone")}
            className="border-neutral-700"
          >
            <Square className="w-4 h-4" />
          </Button>

          {isDrawingMode !== "none" && (
            <Button
              variant="outline"
              size="sm"
              onClick={cancelDrawing}
              className="border-red-700 text-red-400 hover:bg-red-900/20"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* WorkZone Overlay */}
      {workZone && (
        <div
          className="absolute border-2 border-dashed border-blue-400 bg-blue-400/10 pointer-events-none"
          style={{
            left: `${workZone.x}%`,
            top: `${workZone.y}%`,
            width: `${workZone.width}%`,
            height: `${workZone.height}%`,
            zIndex: 5
          }}
        >
          <div className="absolute -top-6 left-0 text-xs bg-blue-900 text-blue-200 px-2 py-1 rounded border border-blue-700">
            Zone de Travail
            <span className="ml-2 text-blue-300">
              {Math.round(workZone.width)}×{Math.round(workZone.height)}%
            </span>
          </div>
        </div>
      )}

      {/* Drawing Instructions */}
      {isDrawingMode !== "none" && (
        <div className="absolute top-16 left-4 z-20 bg-neutral-900/90 border border-neutral-700 rounded-lg p-3 text-sm text-neutral-300">
          <div className="flex items-center space-x-2">
            <Pencil className="w-4 h-4 text-emerald-400" />
            <span>
              {isDrawingMode === "roi" 
                ? workZone 
                  ? "Cliquez et glissez dans la zone bleue pour créer une ROI"
                  : "Cliquez et glissez pour créer une ROI"
                : "Cliquez et glissez pour définir la zone de travail"
              }
            </span>
          </div>
          {isDrawingMode === "roi" && workZone && (
            <div className="text-xs text-blue-300 mt-1">
              ⚠️ Les ROIs sont contraintes à la zone de travail
            </div>
          )}
        </div>
      )}

      {/* Constraint Warning */}
      {constraintWarning && (
        <div className="absolute top-32 left-4 z-30 bg-orange-900 border border-orange-700 rounded-lg p-3 text-orange-200 text-sm">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-orange-400" />
            <span>ROI ajustée pour rester dans la zone de travail</span>
          </div>
        </div>
      )}

      {/* Canvas Overlay */}
      <div
        ref={canvasRef}
        className="absolute inset-0 z-10"
        style={{ cursor: getDrawingCursor() }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          if (drawingState.isDrawing) {
            setDrawingState(prev => ({ ...prev, isDrawing: false, currentRect: null }));
          }
        }}
      >
        {/* Current Drawing Rectangle */}
        {drawingState.currentRect && isDrawingMode !== "none" && (
          <div
            className={`absolute border-2 border-dashed transition-all ${getDrawingColor()}`}
            style={{
              left: `${drawingState.currentRect.x}%`,
              top: `${drawingState.currentRect.y}%`,
              width: `${drawingState.currentRect.width}%`,
              height: `${drawingState.currentRect.height}%`,
              pointerEvents: "none"
            }}
          >
            <div className="absolute -top-6 left-0 text-xs bg-neutral-900 text-white px-2 py-1 rounded border border-neutral-700">
              {isDrawingMode === "roi" ? "Nouvelle ROI" : "Zone de Travail"}
              <span className="ml-2 text-neutral-400">
                {Math.round(drawingState.currentRect.width)}×{Math.round(drawingState.currentRect.height)}%
              </span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="relative w-full h-full" style={{ pointerEvents: isDrawingMode !== "none" ? "none" : "auto" }}>
          {children}
        </div>
      </div>

      {/* ROI Creation Dialog */}
      <Dialog open={isROIDialogOpen} onOpenChange={setIsROIDialogOpen}>
        <DialogContent className="bg-neutral-900 border-neutral-800">
          <DialogHeader>
            <DialogTitle className="text-white">Créer une nouvelle ROI</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-neutral-200 mb-2 block">Nom de la ROI</label>
              <Input
                placeholder="Ex: Nom du client"
                className="bg-neutral-800 border-neutral-700 text-white"
                value={newROIData.name}
                onChange={(e) => setNewROIData(prev => ({ ...prev, name: e.target.value }))}
                autoFocus
              />
            </div>

            <div>
              <label className="text-sm text-neutral-200 mb-2 block">Type de données</label>
              <Select 
                value={newROIData.type} 
                onValueChange={(value: ROIType) => setNewROIData(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-neutral-800 border-neutral-700">
                  <SelectItem value="text" className="text-white">Texte</SelectItem>
                  <SelectItem value="number" className="text-white">Nombre</SelectItem>
                  <SelectItem value="date" className="text-white">Date</SelectItem>
                  <SelectItem value="email" className="text-white">Email</SelectItem>
                  <SelectItem value="phone" className="text-white">Téléphone</SelectItem>
                  <SelectItem value="custom" className="text-white">Personnalisé</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {pendingROI && (
              <div className="bg-neutral-800/50 rounded-lg p-3 border border-neutral-700">
                <div className="text-xs text-neutral-400 mb-1">Position et taille</div>
                <div className="text-sm text-neutral-200">
                  Position: {Math.round(pendingROI.x)}%, {Math.round(pendingROI.y)}%
                </div>
                <div className="text-sm text-neutral-200">
                  Taille: {Math.round(pendingROI.width)}% × {Math.round(pendingROI.height)}%
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button 
              variant="ghost" 
              onClick={() => setIsROIDialogOpen(false)}
              className="text-neutral-400"
            >
              Annuler
            </Button>
            <Button 
              onClick={handleROICreate}
              disabled={!newROIData.name}
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              Créer la ROI
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}