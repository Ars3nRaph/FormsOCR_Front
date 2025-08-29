import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";
import { Edit2, Trash2, Move, Copy, AlertTriangle } from "lucide-react";
import { ROI, ROIType, ROICategory, WorkZone } from "@/types";

interface InteractiveROIProps {
  roi: ROI;
  scale: number;
  onUpdate: (roi: ROI) => void;
  onDelete: (roiId: string) => void;
  onDuplicate: (roi: ROI) => void;
  containerRef: React.RefObject<HTMLDivElement>;
  workZone?: WorkZone;
}

interface ResizeHandle {
  position: "nw" | "ne" | "sw" | "se" | "n" | "s" | "e" | "w";
  cursor: string;
}

const resizeHandles: ResizeHandle[] = [
  { position: "nw", cursor: "nw-resize" },
  { position: "ne", cursor: "ne-resize" },
  { position: "sw", cursor: "sw-resize" },
  { position: "se", cursor: "se-resize" },
  { position: "n", cursor: "n-resize" },
  { position: "s", cursor: "s-resize" },
  { position: "e", cursor: "e-resize" },
  { position: "w", cursor: "w-resize" }
];

export default function InteractiveROI({ 
  roi, 
  scale, 
  onUpdate, 
  onDelete, 
  onDuplicate, 
  containerRef,
  workZone
}: InteractiveROIProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialROI, setInitialROI] = useState<ROI | null>(null);
  const [activeHandle, setActiveHandle] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingROI, setEditingROI] = useState<ROI>(roi);
  const [showConstraintWarning, setShowConstraintWarning] = useState(false);

  const roiRef = useRef<HTMLDivElement>(null);

  // Check if ROI is within WorkZone
  const isWithinWorkZone = useCallback((testROI: ROI): boolean => {
    if (!workZone) return true; // No workzone = no constraints
    
    return (
      testROI.x >= workZone.x &&
      testROI.y >= workZone.y &&
      testROI.x + testROI.width <= workZone.x + workZone.width &&
      testROI.y + testROI.height <= workZone.y + workZone.height
    );
  }, [workZone]);

  // Constrain ROI to WorkZone
  const constrainToWorkZone = useCallback((testROI: ROI): ROI => {
    if (!workZone) return testROI;

    const constrained = { ...testROI };
    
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

  const getContainerRect = useCallback(() => {
    return containerRef.current?.getBoundingClientRect() || { left: 0, top: 0, width: 1, height: 1 };
  }, [containerRef]);

  const handleMouseDown = (e: React.MouseEvent, action: "drag" | "resize", handle?: string) => {
    e.preventDefault();
    e.stopPropagation();

    const containerRect = getContainerRect();
    
    setDragStart({
      x: e.clientX,
      y: e.clientY
    });
    
    setInitialROI({ ...roi });
    
    if (action === "drag") {
      setIsDragging(true);
    } else if (action === "resize") {
      setIsResizing(true);
      setActiveHandle(handle || null);
    }

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!containerRef.current || !initialROI) return;

      const deltaX = moveEvent.clientX - dragStart.x;
      const deltaY = moveEvent.clientY - dragStart.y;
      
      const percentDeltaX = (deltaX / containerRect.width) * 100;
      const percentDeltaY = (deltaY / containerRect.height) * 100;

      const newROI = { ...initialROI };

      if (action === "drag") {
        newROI.x = initialROI.x + percentDeltaX;
        newROI.y = initialROI.y + percentDeltaY;
      } else if (action === "resize" && handle) {
        switch (handle) {
          case "nw":
            newROI.x = initialROI.x + percentDeltaX;
            newROI.y = initialROI.y + percentDeltaY;
            newROI.width = Math.max(5, initialROI.width - percentDeltaX);
            newROI.height = Math.max(5, initialROI.height - percentDeltaY);
            break;
          case "ne":
            newROI.y = initialROI.y + percentDeltaY;
            newROI.width = Math.max(5, initialROI.width + percentDeltaX);
            newROI.height = Math.max(5, initialROI.height - percentDeltaY);
            break;
          case "sw":
            newROI.x = initialROI.x + percentDeltaX;
            newROI.width = Math.max(5, initialROI.width - percentDeltaX);
            newROI.height = Math.max(5, initialROI.height + percentDeltaY);
            break;
          case "se":
            newROI.width = Math.max(5, initialROI.width + percentDeltaX);
            newROI.height = Math.max(5, initialROI.height + percentDeltaY);
            break;
          case "n":
            newROI.y = initialROI.y + percentDeltaY;
            newROI.height = Math.max(5, initialROI.height - percentDeltaY);
            break;
          case "s":
            newROI.height = Math.max(5, initialROI.height + percentDeltaY);
            break;
          case "e":
            newROI.width = Math.max(5, initialROI.width + percentDeltaX);
            break;
          case "w":
            newROI.x = initialROI.x + percentDeltaX;
            newROI.width = Math.max(5, initialROI.width - percentDeltaX);
            break;
        }
      }

      // Ensure ROI stays within document bounds
      newROI.x = Math.max(0, Math.min(100 - newROI.width, newROI.x));
      newROI.y = Math.max(0, Math.min(100 - newROI.height, newROI.y));

      if (newROI.x + newROI.width > 100) {
        newROI.width = 100 - newROI.x;
      }
      if (newROI.y + newROI.height > 100) {
        newROI.height = 100 - newROI.y;
      }

      // Apply WorkZone constraints
      const constrainedROI = constrainToWorkZone(newROI);
      
      // Show warning if constrained
      if (workZone && !isWithinWorkZone(newROI)) {
        setShowConstraintWarning(true);
        setTimeout(() => setShowConstraintWarning(false), 2000);
      }

      onUpdate(constrainedROI);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      setActiveHandle(null);
      setInitialROI(null);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleEditSave = () => {
    const constrainedROI = constrainToWorkZone(editingROI);
    onUpdate(constrainedROI);
    setIsEditDialogOpen(false);
  };

  const getTypeColor = (type: ROIType) => {
    const colors: Record<ROIType, string> = {
      text: "border-blue-400 bg-blue-400/20",
      number: "border-green-400 bg-green-400/20",
      date: "border-purple-400 bg-purple-400/20",
      email: "border-orange-400 bg-orange-400/20",
      phone: "border-pink-400 bg-pink-400/20",
      custom: "border-emerald-400 bg-emerald-400/20"
    };
    return colors[type] || "border-emerald-400 bg-emerald-400/20";
  };

  const isOutsideWorkZone = workZone && !isWithinWorkZone(roi);

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger>
          <div
            ref={roiRef}
            className={`absolute group transition-all duration-200 ${getTypeColor(roi.type)} ${
              isHovered || isDragging || isResizing ? "border-2 shadow-lg" : "border border-dashed"
            } ${isOutsideWorkZone ? "border-red-400 bg-red-400/20" : ""}`}
            style={{
              left: `${roi.x}%`,
              top: `${roi.y}%`,
              width: `${roi.width}%`,
              height: `${roi.height}%`,
              cursor: isDragging ? "grabbing" : "grab",
              zIndex: isDragging || isResizing ? 50 : 10
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseDown={(e) => handleMouseDown(e, "drag")}
          >
            {/* ROI Label */}
            <div className={`absolute -top-6 left-0 text-xs px-2 py-1 rounded shadow-md border whitespace-nowrap ${
              isOutsideWorkZone 
                ? "bg-red-900 text-red-200 border-red-700" 
                : "bg-neutral-900 text-white border-neutral-700"
            }`}>
              {roi.name} ({roi.type})
              {isOutsideWorkZone && (
                <AlertTriangle className="inline w-3 h-3 ml-1 text-red-400" />
              )}
            </div>

            {/* Center Move Handle */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-6 h-6 bg-white rounded-full shadow-md border border-neutral-300 flex items-center justify-center cursor-grab hover:bg-neutral-100">
                <Move className="w-3 h-3 text-neutral-600" />
              </div>
            </div>

            {/* Resize Handles */}
            {(isHovered || isResizing) && resizeHandles.map((handle) => (
              <div
                key={handle.position}
                className={`absolute w-3 h-3 bg-white border-2 border-blue-500 rounded-sm hover:bg-blue-100 ${
                  activeHandle === handle.position ? "bg-blue-200" : ""
                }`}
                style={{
                  cursor: handle.cursor,
                  left: handle.position.includes("w") ? "-6px" : 
                        handle.position.includes("e") ? "calc(100% - 6px)" : "calc(50% - 6px)",
                  top: handle.position.includes("n") ? "-6px" : 
                       handle.position.includes("s") ? "calc(100% - 6px)" : "calc(50% - 6px)",
                  zIndex: 60
                }}
                onMouseDown={(e) => handleMouseDown(e, "resize", handle.position)}
              />
            ))}

            {/* Selection Outline */}
            {(isDragging || isResizing) && (
              <div className="absolute inset-0 border-2 border-blue-500 bg-blue-500/10 pointer-events-none" />
            )}
          </div>
        </ContextMenuTrigger>
        
        <ContextMenuContent className="bg-neutral-900 border-neutral-700">
          <ContextMenuItem 
            onClick={() => setIsEditDialogOpen(true)}
            className="text-white hover:bg-neutral-800"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Modifier
          </ContextMenuItem>
          <ContextMenuItem 
            onClick={() => onDuplicate(roi)}
            className="text-white hover:bg-neutral-800"
          >
            <Copy className="w-4 h-4 mr-2" />
            Dupliquer
          </ContextMenuItem>
          <ContextMenuItem 
            onClick={() => onDelete(roi.id)}
            className="text-red-400 hover:bg-neutral-800"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Supprimer
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      {/* Constraint Warning */}
      {showConstraintWarning && (
        <div className="absolute top-4 right-4 z-50 bg-orange-900 border border-orange-700 rounded-lg p-3 text-orange-200 text-sm">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-orange-400" />
            <span>ROI contrainte à la zone de travail</span>
          </div>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-neutral-900 border-neutral-800 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Modifier la ROI</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label className="text-neutral-200">Nom</Label>
              <Input
                className="bg-neutral-800 border-neutral-700 text-white"
                value={editingROI.name}
                onChange={(e) => setEditingROI(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div>
              <Label className="text-neutral-200">Type</Label>
              <Select 
                value={editingROI.type} 
                onValueChange={(value: ROIType) => setEditingROI(prev => ({ ...prev, type: value }))}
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

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-neutral-200">X (%)</Label>
                <Input
                  type="number"
                  className="bg-neutral-800 border-neutral-700 text-white"
                  value={Math.round(editingROI.x * 100) / 100}
                  onChange={(e) => setEditingROI(prev => ({ ...prev, x: Number(e.target.value) }))}
                />
              </div>
              <div>
                <Label className="text-neutral-200">Y (%)</Label>
                <Input
                  type="number"
                  className="bg-neutral-800 border-neutral-700 text-white"
                  value={Math.round(editingROI.y * 100) / 100}
                  onChange={(e) => setEditingROI(prev => ({ ...prev, y: Number(e.target.value) }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-neutral-200">Largeur (%)</Label>
                <Input
                  type="number"
                  className="bg-neutral-800 border-neutral-700 text-white"
                  value={Math.round(editingROI.width * 100) / 100}
                  onChange={(e) => setEditingROI(prev => ({ ...prev, width: Number(e.target.value) }))}
                />
              </div>
              <div>
                <Label className="text-neutral-200">Hauteur (%)</Label>
                <Input
                  type="number"
                  className="bg-neutral-800 border-neutral-700 text-white"
                  value={Math.round(editingROI.height * 100) / 100}
                  onChange={(e) => setEditingROI(prev => ({ ...prev, height: Number(e.target.value) }))}
                />
              </div>
            </div>

            {workZone && (
              <div className="bg-blue-950/20 border border-blue-800/30 rounded-lg p-3 text-xs text-blue-300">
                💡 Cette ROI sera automatiquement contrainte à la zone de travail définie
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button 
              variant="ghost" 
              onClick={() => setIsEditDialogOpen(false)}
              className="text-neutral-400"
            >
              Annuler
            </Button>
            <Button 
              onClick={handleEditSave}
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              Sauvegarder
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}