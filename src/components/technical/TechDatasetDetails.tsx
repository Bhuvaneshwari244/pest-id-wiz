import { Card } from "@/components/ui/card";
import { Database } from "lucide-react";

const classDistribution = [
  { name: "Early Leaf Spot", scientific: "Cercospora arachidicola", category: "Disease" },
  { name: "Late Leaf Spot", scientific: "Phaeoisariopsis personata", category: "Disease" },
  { name: "Rust", scientific: "Puccinia arachidis", category: "Disease" },
  { name: "Collar Rot", scientific: "Aspergillus niger", category: "Disease" },
  { name: "Aphid", scientific: "Aphis craccivora", category: "Pest" },
  { name: "Thrips", scientific: "Thrips palmi", category: "Pest" },
  { name: "Tobacco Caterpillar", scientific: "Spodoptera litura", category: "Pest" },
  { name: "Healthy", scientific: "Arachis hypogaea", category: "Healthy" },
];

export default function TechDatasetDetails() {
  return (
    <Card className="p-8 mb-6">
      <h2 className="text-2xl font-semibold mb-4 flex items-center">
        <Database className="w-6 h-6 mr-2 text-primary" />
        Dataset Details
      </h2>
      <p className="text-muted-foreground mb-4">
        The YOLOv8 training pipeline targets eight agronomically important peanut crop conditions. Dataset images are organized into train, validation, and test splits following the standard YOLO annotation format.
      </p>

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        {[
          { value: "8", label: "Target Classes" },
          { value: "80/10/10", label: "Train / Val / Test" },
          { value: "640×640", label: "After Preprocessing" },
          { value: "YOLO", label: "Annotation Format" },
        ].map((m) => (
          <div key={m.label} className="bg-muted/50 rounded-lg p-4 text-center">
            <p className="text-xl font-bold text-primary">{m.value}</p>
            <p className="text-xs text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </div>

      <h3 className="font-semibold text-foreground mb-3">Class Distribution</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {classDistribution.map((cls) => (
          <div key={cls.name} className="border border-border rounded-lg p-4">
            <h4 className="font-semibold text-foreground text-sm">{cls.name}</h4>
            <p className="text-xs text-muted-foreground italic">{cls.scientific}</p>
            <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{cls.category}</span>
          </div>
        ))}
      </div>

      <h3 className="font-semibold text-foreground mt-6 mb-2">Data Sources</h3>
      <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
        <li><strong>PlantVillage Dataset</strong> — General plant disease images (Kaggle)</li>
        <li><strong>Peanut Leaf Disease Dataset</strong> — Peanut-specific disease images (Kaggle)</li>
        <li><strong>Agricultural Research Stations</strong> — Custom field data from multiple locations</li>
        <li><strong>Farmer Submissions</strong> — Real-world images from farming communities</li>
      </ul>
    </Card>
  );
}
