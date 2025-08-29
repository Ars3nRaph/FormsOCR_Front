
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  Maximize,
  Download,
  Move,
  Upload,
  FileX
} from "lucide-react";
import DrawingCanvas from "@/components/roi/DrawingCanvas";
import InteractiveROI from "@/components/roi/InteractiveROI";
import { ROI } from "@/types";

interface PDFViewerProps {
  pdfUrl?: string;
  onWorkZoneChange?: (workZone: { x: number; y: number; width: number; height: number } | null) => void;
  onROIChange?: (rois: ROI[]) => void;
  onROICreate?: (roi: Omit<ROI, "id">) => void;
  workZone?: { x: number; y: number; width: number; height: number } | null;
  rois?: ROI[];
  pageScale?: number;
  onPageScaleChange?: (scale: number) => void;
  isDrawingMode?: "none" | "roi" | "workzone";
  setDrawingMode?: (mode: "none" | "roi" | "workzone") => void;
  onPDFLoad?: (pdfUrl: string, fileName: string) => void;
}

export default function PDFViewer({
  pdfUrl,
  onWorkZoneChange,
  onROIChange,
  onROICreate,
  workZone,
  rois = [],
  pageScale = 1,
  onPageScaleChange,
  isDrawingMode = "none",
  setDrawingMode,
  onPDFLoad
}: PDFViewerProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(3); // Mock - will be dynamic
  const [zoom, setZoom] = useState(100);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [loadedPDFName, setLoadedPDFName] = useState<string>("");
  const [isLoadingPDF, setIsLoadingPDF] = useState(false);
  
  const viewerRef = useRef<HTMLDivElement>(null);
  const pdfContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const zoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 300));
  };

  const zoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 50));
  };

  const handleZoomChange = (values: number[]) => {
    setZoom(values[0]);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isDrawingMode !== "none") return;
    
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && isDrawingMode === "none") {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;
      setPanOffset(prev => ({
        x: prev.x + deltaX,
        y: prev.y + deltaY
      }));
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleROICreate = (roi: Omit<ROI, "id" | "template_id">) => {
    if (onROICreate) {
      onROICreate({
        ...roi,
        template_id: "current_template"
      });
    } else {
      const newROI: ROI = {
        ...roi,
        id: `roi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        template_id: "current_template"
      };
      onROIChange?.([...rois, newROI]);
    }
  };

  const handleROIUpdate = (updatedROI: ROI) => {
    const updatedROIs = rois.map(roi => 
      roi.id === updatedROI.id ? updatedROI : roi
    );
    onROIChange?.(updatedROIs);
  };

  const handleROIDelete = (roiId: string) => {
    const filteredROIs = rois.filter(roi => roi.id !== roiId);
    onROIChange?.(filteredROIs);
  };

  const handleROIDuplicate = (roi: ROI) => {
    const duplicatedROI: ROI = {
      ...roi,
      id: `roi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: `${roi.name} (copie)`,
      x: roi.x + 5,
      y: roi.y + 5
    };
    onROIChange?.([...rois, duplicatedROI]);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Veuillez sélectionner un fichier PDF valide.");
      return;
    }

    setIsLoadingPDF(true);
    
    // Create a URL for the file to display it
    const fileUrl = URL.createObjectURL(file);
    
    // Simulate processing time
    setTimeout(() => {
      setLoadedPDFName(file.name);
      setIsLoadingPDF(false);
      onPDFLoad?.(fileUrl, file.name);
    }, 1000);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemovePDF = () => {
    setLoadedPDFName("");
    onPDFLoad?.("", "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="h-full flex flex-col bg-neutral-900 rounded-lg overflow-hidden">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileUpload}
        style={{ display: "none" }}
      />

      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-neutral-800">
        <div className="flex items-center space-x-2">
          {!pdfUrl || !loadedPDFName ? (
            <Button 
              variant="outline" 
              size="sm" 
              className="border-neutral-700"
              onClick={handleUploadClick}
              disabled={isLoadingPDF}
            >
              <Upload className="w-4 h-4 mr-2" />
              {isLoadingPDF ? "Chargement..." : "Charger PDF"}
            </Button>
          ) : (
            <>
              <Button variant="outline" size="sm" className="border-neutral-700">
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="border-red-700 text-red-400 hover:bg-red-900/20"
                onClick={handleRemovePDF}
              >
                <FileX className="w-4 h-4 mr-2" />
                Retirer PDF
              </Button>
            </>
          )}
          
          <Badge variant="secondary" className={`${
            pdfUrl && loadedPDFName 
              ? "bg-green-500/20 text-green-400 border-green-500/30" 
              : "bg-neutral-800 text-neutral-300"
          }`}>
            {pdfUrl && loadedPDFName 
              ? `${loadedPDFName.length > 20 ? loadedPDFName.substring(0, 20) + "..." : loadedPDFName}` 
              : "Aucun PDF"
            }
          </Badge>
        </div>

        <div className="flex items-center space-x-4">
          {/* Page navigation */}
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm"
              className="border-neutral-700"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center space-x-1 text-sm text-neutral-300">
              <span>Page</span>
              <input 
                type="number" 
                value={currentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                className="w-12 text-center bg-neutral-800 border border-neutral-700 rounded px-1"
                min={1}
                max={totalPages}
              />
              <span>sur {totalPages}</span>
            </div>

            <Button 
              variant="outline" 
              size="sm"
              className="border-neutral-700"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={zoomOut} className="border-neutral-700">
              <ZoomOut className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center space-x-2 min-w-32">
              <Slider
                value={[zoom]}
                onValueChange={handleZoomChange}
                min={50}
                max={300}
                step={25}
                className="flex-1"
              />
              <span className="text-sm text-neutral-300 min-w-12">{zoom}%</span>
            </div>
            
            <Button variant="outline" size="sm" onClick={zoomIn} className="border-neutral-700">
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>

          {/* Additional tools */}
          <div className="flex items-center space-x-1">
            <Button variant="outline" size="sm" className="border-neutral-700">
              <RotateCw className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="border-neutral-700">
              <Maximize className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* PDF Viewer Area */}
      <div className="flex-1 relative overflow-hidden">
        <div 
          ref={viewerRef}
          className="w-full h-full flex items-center justify-center bg-neutral-800"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{ cursor: isDrawingMode !== "none" ? "crosshair" : isDragging ? "grabbing" : "grab" }}
        >
          <Card 
            className="bg-white shadow-2xl border-0 relative"
            style={{ 
              transform: `scale(${zoom / 100}) translate(${panOffset.x}px, ${panOffset.y}px)`,
              width: `${297 * pageScale}mm`,
              height: `${210 * pageScale}mm`,
              transformOrigin: "center center"
            }}
          >
            <CardContent className="p-0 h-full relative" ref={pdfContainerRef}>
              {/* Drawing Canvas Overlay */}
              <DrawingCanvas
                onROICreate={handleROICreate}
                onWorkZoneCreate={(workZone) => onWorkZoneChange?.(workZone)}
                isDrawingMode={isDrawingMode}
                setDrawingMode={setDrawingMode || (() => {})}
                scale={zoom / 100}
                workZone={workZone || undefined}
              >
                {/* PDF Content */}
                <div className="w-full h-full">
                  {pdfUrl && loadedPDFName ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
                      <div className="text-neutral-700 text-center">
                        <div className="text-6xl mb-4">📄</div>
                        <div className="font-medium">{loadedPDFName}</div>
                        <div className="text-sm mt-2 text-neutral-500">
                          Page {currentPage} sur {totalPages}
                        </div>
                        <div className="text-xs mt-1 text-neutral-400">
                          Échelle: {pageScale.toFixed(2)}x
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-400 bg-neutral-50">
                      <div className="text-center">
                        <div className="text-6xl mb-4">📄</div>
                        <div className="font-medium mb-2">Aucun PDF chargé</div>
                        <div className="text-sm text-neutral-500">
                          Cliquez sur "Charger PDF" pour importer votre template
                        </div>
                        <Button 
                          variant="outline" 
                          className="mt-4"
                          onClick={handleUploadClick}
                          disabled={isLoadingPDF}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          {isLoadingPDF ? "Chargement..." : "Charger un PDF"}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* WorkZone Overlay */}
                  {workZone && (
                    <div
                      className="absolute border-2 border-blue-400 bg-blue-400/10 pointer-events-none z-5"
                      style={{
                        left: `${workZone.x}%`,
                        top: `${workZone.y}%`,
                        width: `${workZone.width}%`,
                        height: `${workZone.height}%`
                      }}
                    >
                      <div className="absolute -top-6 left-0 text-xs bg-blue-400 text-white px-2 py-1 rounded shadow-md whitespace-nowrap">
                        Zone de Travail
                      </div>
                    </div>
                  )}

                  {/* Interactive ROIs */}
                  {rois.map((roi) => (
                    <InteractiveROI
                      key={roi.id}
                      roi={roi}
                      scale={zoom / 100}
                      onUpdate={handleROIUpdate}
                      onDelete={handleROIDelete}
                      onDuplicate={handleROIDuplicate}
                      containerRef={pdfContainerRef}
                      workZone={workZone || undefined}
                    />
                  ))}
                </div>
              </DrawingCanvas>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Scale calibration */}
      <div className="p-4 border-t border-neutral-800">
        <div className="flex items-center justify-between">
          <div className="text-sm text-neutral-300">
            Calibration de l'échelle: {pageScale.toFixed(2)}x
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="border-neutral-700"
              onClick={() => onPageScaleChange?.(Math.max(0.1, pageScale - 0.1))}
            >
              -
            </Button>
            <Slider
              value={[pageScale]}
              onValueChange={(values) => onPageScaleChange?.(values[0])}
              min={0.5}
              max={3}
              step={0.1}
              className="w-32"
            />
            <Button 
              variant="outline" 
              size="sm" 
              className="border-neutral-700"
              onClick={() => onPageScaleChange?.(Math.min(3, pageScale + 0.1))}
            >
              +
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}