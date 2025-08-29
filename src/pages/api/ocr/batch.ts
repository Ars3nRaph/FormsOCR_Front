
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { templateId, files, rois } = req.body;

    // TODO: Implement OCR batch processing
    // 1. Validate user quotas
    // 2. Upload files to Supabase Storage
    // 3. Send files to OCR microservice
    // 4. Store results in database

    const batchJob = {
      id: `batch_${Date.now()}`,
      template_id: templateId,
      status: "processing",
      total_files: files.length,
      processed_files: 0,
      results: []
    };

    // Mock processing - replace with actual OCR microservice call
    const ocrResults = files.map((file: any, index: number) => ({
      filename: file.name,
      status: "completed",
      extracted_data: rois.reduce((acc: any, roi: any) => {
        acc[roi.name] = `Mock value ${index + 1} for ${roi.name}`;
        return acc;
      }, {})
    }));

    res.status(200).json({
      batch_id: batchJob.id,
      status: "completed",
      results: ocrResults
    });
  } catch (error) {
    console.error("OCR batch processing error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
