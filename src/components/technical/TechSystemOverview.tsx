import { Card } from "@/components/ui/card";
import { Layers } from "lucide-react";

export default function TechSystemOverview() {
  return (
    <Card className="p-8 mb-6">
      <h2 className="text-2xl font-semibold mb-4 flex items-center">
        <Layers className="w-6 h-6 mr-2 text-primary" />
        System Overview
      </h2>
      <p className="text-muted-foreground mb-4">
        PeanutGuard is an AI-powered peanut crop pest and disease detection system. The runtime application uses the Gemini 2.5 Flash vision model through a backend edge function to analyze uploaded images, validate that they contain peanut-related material, identify pests or diseases, and return structured treatment recommendations in the user's chosen language. A YOLOv8n research training pipeline is included in the repository for building a custom detection model on the same eight target classes.
      </p>
      <div className="grid md:grid-cols-5 gap-4 mt-4">
        {[
          { value: "Gemini 2.5 Flash", label: "Vision AI Model" },
          { value: "8", label: "Target Classes" },
          { value: "640×640", label: "YOLO Input Resolution" },
          { value: "3", label: "Detection Modes" },
          { value: "6", label: "Supported Languages" },
        ].map((m) => (
          <div key={m.label} className="bg-muted/50 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-primary">{m.value}</p>
            <p className="text-xs text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
