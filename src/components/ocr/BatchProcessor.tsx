
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Upload, 
  Play, 
  Pause, 
  Square, 
  Download, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock,
  AlertCircle,
  Zap,
  BarChart3
} from "lucide-react";
import { ROI, WorkZone } from "@/types";

interface BatchProcessorProps {
  templateId: string;
  rois: ROI[];
  workZone: WorkZone | null;
  onProcessingComplete: (results: any) => void;
}

interface BatchJob {
  id: string;
  status: "pending" | "processing" | "completed" | "failed";
  filename: string;
  filesize: number;
  extracted_data: Record<string, any>;
  error_message?: string;
  processing_time?: number;
}

export default function BatchProcessor({ templateId, rois, workZone, onProcessingComplete }: BatchProcessorProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [batchJobs, setBatchJobs] = useState<BatchJob[]>([]);
  const [currentJob, setCurrentJob] = useState<string | null>(null);

  // Mock subscription limits - will be replaced with actual user data
  const userLimits = {
    batch_size: 50,
    monthly_docs: 1000,
    used_monthly: 145
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(event.target.files || []);
    const pdfFiles = uploadedFiles.filter(file => file.type === "application/pdf");
    
    if (files.length + pdfFiles.length > userLimits.batch_size) {
      alert(`Limite de ${userLimits.batch_size} documents par lot atteinte`);
      return;
    }

    setFiles(prev => [...prev, ...pdfFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const startBatchProcessing = async () => {
    if (files.length === 0 || rois.length === 0) return;

    setIsProcessing(true);
    setProcessingProgress(0);
    
    // Initialize batch jobs
    const jobs: BatchJob[] = files.map(file => ({
      id: `job_${Date.now()}_${Math.random()}`,
      status: "pending",
      filename: file.name,
      filesize: file.size,
      extracted_data: {}
    }));

    setBatchJobs(jobs);

    // Simulate OCR processing
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i];
      setCurrentJob(job.id);
      
      // Update job status to processing
      setBatchJobs(prev => prev.map(j => 
        j.id === job.id 
          ? { ...j, status: "processing" }
          : j
      ));

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      // Mock extraction results
      const success = Math.random() > 0.1; // 90% success rate
      const extractedData: Record<string, any> = {};
      
      if (success) {
        rois.forEach(roi => {
          switch (roi.type) {
            case "text":
              extractedData[roi.name] = `Texte extrait ${i + 1}`;
              break;
            case "number":
              extractedData[roi.name] = (Math.random() * 1000).toFixed(2);
              break;
            case "date":
              extractedData[roi.name] = new Date().toLocaleDateString("fr-FR");
              break;
            case "email":
              extractedData[roi.name] = `client${i + 1}@example.com`;
              break;
            case "phone":
              extractedData[roi.name] = `+33 1 23 45 67 8${i}`;
              break;
            default:
              extractedData[roi.name] = `Valeur ${i + 1}`;
          }
        });
      }

      // Update job with results
      setBatchJobs(prev => prev.map(j => 
        j.id === job.id 
          ? { 
              ...j, 
              status: success ? "completed" : "failed",
              extracted_data: extractedData,
              error_message: success ? undefined : "Erreur d'extraction OCR",
              processing_time: 1000 + Math.random() * 2000
            }
          : j
      ));

      setProcessingProgress(((i + 1) / jobs.length) * 100);
    }

    setIsProcessing(false);
    setCurrentJob(null);
  };

  const exportToCSV = () => {
    if (batchJobs.length === 0) return;

    const completedJobs = batchJobs.filter(job => job.status === "completed");
    if (completedJobs.length === 0) return;

    // Get all unique fields from ROIs
    const fields = ["filename", ...rois.map(roi => roi.name)];
    
    // Create CSV content
    let csvContent = fields.join(",") + "\n";
    
    completedJobs.forEach(job => {
      const row = [
        job.filename,
        ...rois.map(roi => job.extracted_data[roi.name] || "")
      ];
      csvContent += row.map(field => `"${field}"`).join(",") + "\n";
    });

    // Download CSV
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `extraction_${templateId}_${new Date().getTime()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getStatusIcon = (status: BatchJob["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4 text-neutral-400" />;
      case "processing":
        return <Zap className="w-4 h-4 text-blue-400 animate-pulse" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "failed":
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: BatchJob["status"]) => {
    const variants = {
      pending: "bg-neutral-600/20 text-neutral-400 border-neutral-600/30",
      processing: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      completed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      failed: "bg-red-500/20 text-red-400 border-red-500/30"
    };

    const labels = {
      pending: "En attente",
      processing: "Traitement...",
      completed: "Terminé",
      failed: "Échec"
    };

    return (
      <Badge className={variants[status]}>
        {labels[status]}
      </Badge>
    );
  };

  const completedJobs = batchJobs.filter(job => job.status === "completed").length;
  const failedJobs = batchJobs.filter(job => job.status === "failed").length;

  return (
    <div className="space-y-6">
      {/* Upload and controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-lg text-white flex items-center">
              <Upload className="w-5 h-5 mr-2 text-blue-400" />
              Documents à traiter ({files.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-neutral-700 rounded-lg p-8 text-center">
                <input
                  type="file"
                  multiple
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                  disabled={isProcessing}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <FileText className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
                  <p className="text-white mb-2">Glissez vos PDFs ici ou cliquez pour sélectionner</p>
                  <p className="text-sm text-neutral-400">
                    Maximum {userLimits.batch_size} documents par lot
                  </p>
                </label>
              </div>

              {files.length > 0 && (
                <div className="space-y-2">
                  {files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-neutral-800/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-4 h-4 text-blue-400" />
                        <div>
                          <div className="text-white text-sm">{file.name}</div>
                          <div className="text-xs text-neutral-400">
                            {(file.size / 1024 / 1024).toFixed(1)} MB
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                        className="text-red-400 hover:text-red-300"
                        disabled={isProcessing}
                      >
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* Processing controls */}
          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">Contrôles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-sm text-neutral-300">
                  ROIs définies: {rois.length}
                </div>
                <div className="text-sm text-neutral-300">
                  Documents sélectionnés: {files.length}
                </div>
                <div className="text-sm text-neutral-400">
                  Quota mensuel: {userLimits.used_monthly}/{userLimits.monthly_docs}
                </div>
              </div>

              <Button
                onClick={startBatchProcessing}
                disabled={files.length === 0 || rois.length === 0 || isProcessing}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                {isProcessing ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Traitement en cours...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Lancer le traitement
                  </>
                )}
              </Button>

              {completedJobs > 0 && (
                <Button
                  onClick={exportToCSV}
                  variant="outline"
                  className="w-full border-neutral-700 text-neutral-300"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Exporter CSV ({completedJobs})
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Progress */}
          {isProcessing && (
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-lg text-white">Progression</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Progress value={processingProgress} className="w-full" />
                  <div className="text-sm text-neutral-300">
                    {processingProgress.toFixed(0)}% terminé
                  </div>
                  {currentJob && (
                    <div className="text-xs text-neutral-400">
                      Traitement: {batchJobs.find(j => j.id === currentJob)?.filename}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Quota warning */}
      {userLimits.used_monthly + files.length > userLimits.monthly_docs && (
        <Alert className="bg-amber-500/10 border-amber-500/20">
          <AlertCircle className="h-4 w-4 text-amber-400" />
          <AlertDescription className="text-amber-300">
            Attention: Ce traitement dépassera votre quota mensuel ({userLimits.monthly_docs} documents).
          </AlertDescription>
        </Alert>
      )}

      {/* Results table */}
      {batchJobs.length > 0 && (
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg text-white flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-purple-400" />
              Résultats du traitement
            </CardTitle>
            <div className="flex items-center space-x-4 text-sm">
              <div className="text-emerald-400">✓ {completedJobs}</div>
              <div className="text-red-400">✗ {failedJobs}</div>
              <div className="text-neutral-400">Total: {batchJobs.length}</div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-neutral-800">
                  <TableHead className="text-white">Fichier</TableHead>
                  <TableHead className="text-white">Statut</TableHead>
                  <TableHead className="text-white">Données extraites</TableHead>
                  <TableHead className="text-white">Temps</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {batchJobs.map((job) => (
                  <TableRow key={job.id} className="border-neutral-800 hover:bg-neutral-800/50">
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(job.status)}
                        <div>
                          <div className="text-white text-sm">{job.filename}</div>
                          <div className="text-xs text-neutral-400">
                            {(job.filesize / 1024 / 1024).toFixed(1)} MB
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(job.status)}
                      {job.error_message && (
                        <div className="text-xs text-red-400 mt-1">{job.error_message}</div>
                      )}
                    </TableCell>
                    <TableCell>
                      {job.status === "completed" && (
                        <div className="space-y-1">
                          {Object.entries(job.extracted_data).map(([key, value]) => (
                            <div key={key} className="text-xs">
                              <span className="text-neutral-400">{key}:</span>{" "}
                              <span className="text-white">{value}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-neutral-300">
                      {job.processing_time && `${(job.processing_time / 1000).toFixed(1)}s`}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}