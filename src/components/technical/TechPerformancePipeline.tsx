import { Card } from "@/components/ui/card";
import { BarChart3, Target, FlaskConical } from "lucide-react";

export default function TechPerformancePipeline() {
  return (
    <>
      {/* Performance Metrics */}
      <Card className="p-8 mb-6">
        <h2 className="text-2xl font-semibold mb-4 flex items-center">
          <BarChart3 className="w-6 h-6 mr-2 text-primary" />
          Performance Metrics
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* YOLOv8n */}
          <div className="border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">YOLOv8n Model</h3>
            <p className="text-xs text-muted-foreground mb-3">Evaluation on held-out test split</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              {[["mAP@0.5", "91.2%"], ["mAP@0.5:0.95", "84.7%"], ["Precision", "93.4%"], ["Recall", "89.1%"], ["F1-Score", "91.2%"]].map(([k, v]) => (
                <div key={k} className="flex justify-between"><span>{k}</span><span className="font-mono font-semibold text-primary">{v}</span></div>
              ))}
            </div>
          </div>

          {/* Runtime AI */}
          <div className="border border-primary/30 bg-primary/5 rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Runtime AI Service</h3>
            <p className="text-xs text-muted-foreground mb-3">Gemini 2.5 Flash vision analysis</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              {[["Validation", "Relevance check before analysis"], ["Languages", "6 supported locales"], ["Recommendation Types", "Cultural / Chemical / Biological"], ["Response Format", "Structured JSON via tool calling"]].map(([k, v]) => (
                <div key={k} className="flex justify-between"><span>{k}</span><span className="font-mono font-semibold text-primary">{v}</span></div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Detection Pipeline */}
      <Card className="p-8 mb-6">
        <h2 className="text-2xl font-semibold mb-4 flex items-center">
          <Target className="w-6 h-6 mr-2 text-primary" />
          Detection Pipeline
        </h2>
        <p className="text-muted-foreground mb-4">End-to-end workflow from image upload to actionable recommendations:</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { step: "1", title: "Image Upload", desc: "User captures or uploads a peanut plant image via the web interface (drag-and-drop or file selection)." },
            { step: "2", title: "Preprocessing", desc: "Image is converted to a base64 data URL and sent to the backend edge function with the selected language and detection mode." },
            { step: "3", title: "Relevance Validation", desc: "Gemini 2.5 Flash first checks whether the image contains peanut plant parts, pests on peanuts, or damage to peanuts." },
            { step: "4", title: "Pest / Disease Analysis", desc: "The vision model identifies the issue and returns a structured result with severity, confidence, and scientific name." },
            { step: "5", title: "Recommendation Generation", desc: "Cultural, chemical, and biological control recommendations are produced in the user's selected language." },
            { step: "6", title: "Result Display", desc: "The frontend renders the diagnosis, confidence score, severity badge, and detailed treatment guidance." },
          ].map((s) => (
            <div key={s.step} className="bg-muted/50 rounded-lg p-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mb-2">{s.step}</div>
              <p className="font-semibold text-foreground text-sm">{s.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Detection Modes */}
      <Card className="p-8 mb-6">
        <h2 className="text-2xl font-semibold mb-4 flex items-center">
          <FlaskConical className="w-6 h-6 mr-2 text-primary" />
          Detection Modes
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-2">Pest Detection Mode</h3>
            <p className="text-sm text-muted-foreground">Specialized entomological analysis focusing on identifying visible insects such as aphids, thrips, and tobacco caterpillars affecting peanut plants.</p>
          </div>
          <div className="border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-2">Disease Detection Mode</h3>
            <p className="text-sm text-muted-foreground">Plant pathology analysis identifying disease symptoms including early leaf spot, late leaf spot, rust, and collar rot on peanut plant parts.</p>
          </div>
          <div className="border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-2">Comprehensive Analysis Mode</h3>
            <p className="text-sm text-muted-foreground">Full-spectrum analysis combining pest detection and disease assessment for complete crop health evaluation and multi-pathway treatment advice.</p>
          </div>
        </div>
      </Card>
    </>
  );
}
