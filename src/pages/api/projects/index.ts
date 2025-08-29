
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  switch (req.method) {
    case "GET":
      try {
        // TODO: Fetch projects from Supabase
        const mockProjects = [
          {
            id: "1",
            name: "Factures Client T1-2024",
            description: "Traitement automatique des factures clients",
            user_id: "user_123",
            template_count: 2,
            documents_processed: 145,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];

        res.status(200).json(mockProjects);
      } catch (error) {
        console.error("Get projects error:", error);
        res.status(500).json({ message: "Internal server error" });
      }
      break;

    case "POST":
      try {
        const { name, description } = req.body;

        // TODO: Create project in Supabase
        const newProject = {
          id: `project_${Date.now()}`,
          name,
          description,
          user_id: "user_123", // Replace with actual user ID
          template_count: 0,
          documents_processed: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        res.status(201).json(newProject);
      } catch (error) {
        console.error("Create project error:", error);
        res.status(500).json({ message: "Internal server error" });
      }
      break;

    default:
      res.status(405).json({ message: "Method not allowed" });
  }
}
