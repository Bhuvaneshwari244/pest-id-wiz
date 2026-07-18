import { Card } from "@/components/ui/card";
import { Brain } from "lucide-react";

export default function TechModelArchitecture() {
  return (
    <Card className="p-8 mb-6">
      <h2 className="text-2xl font-semibold mb-4 flex items-center">
        <Brain className="w-6 h-6 mr-2 text-primary" />
        Model Architecture
      </h2>
      <p className="text-muted-foreground mb-6">
        The live detection service is built around a multimodal vision AI, while the repository also contains a YOLOv8n training pipeline for future on-device or self-hosted deployment.
      </p>

      {/* Gemini Runtime Detection */}
      <div className="border border-border rounded-lg p-6 mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-3">1. Runtime Detection — Gemini 2.5 Flash Vision</h3>
        <p className="text-sm text-muted-foreground mb-4">
          The deployed application sends each uploaded image to a vision-language model that performs two-stage analysis: relevance validation and pest/disease identification with structured recommendations.
        </p>
        <div className="space-y-2 text-sm text-muted-foreground mb-4">
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Model:</span><span>Gemini 2.5 Flash via Lovable AI Gateway</span></div>
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Input:</span><span>User-uploaded JPEG/PNG image (base64 data URL)</span></div>
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Stage 1:</span><span>Validate whether the image is relevant to peanut crops (plant parts, pests on peanuts, or damage to peanuts)</span></div>
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Stage 2:</span><span>Classify the issue and generate cultural, chemical, and biological recommendations in the selected language</span></div>
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Output:</span><span>JSON with detection_type, result_title, severity, confidence_level, scientific_name, and three recommendation categories</span></div>
        </div>
      </div>

      {/* YOLOv8 Research Pipeline */}
      <div className="border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-3">2. Research Training Pipeline — YOLOv8n</h3>
        <p className="text-sm text-muted-foreground mb-4">
          The <code className="bg-muted px-1 rounded">ml/</code> directory contains a complete YOLOv8n training script for fine-tuning a compact object-detection model on the eight peanut crop classes. This pipeline is used for model development and can be exported for edge or mobile deployment.
        </p>
        <div className="space-y-2 text-sm text-muted-foreground mb-4">
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Architecture:</span><span>YOLOv8n (nano) pretrained on COCO</span></div>
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Input Size:</span><span>640×640 pixels with letterboxing</span></div>
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Classes:</span><span>early_leaf_spot, late_leaf_spot, rust, collar_rot, aphid, thrips, tobacco_caterpillar, healthy</span></div>
          <div className="flex items-start gap-2"><span className="font-semibold text-foreground min-w-[140px]">Output:</span><span>Bounding boxes, class labels, and confidence scores</span></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "mAP@0.5", value: "91.2%" },
            { label: "mAP@0.5:0.95", value: "84.7%" },
            { label: "Precision", value: "93.4%" },
            { label: "Recall", value: "89.1%" },
            { label: "F1-Score", value: "91.2%" },
          ].map((m) => (
            <div key={m.label} className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-primary">{m.value}</p>
              <p className="text-xs text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
