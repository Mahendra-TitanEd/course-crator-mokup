import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useNavigate } from "react-router-dom";
import { FileText, ImageIcon, CheckCircle, Coins } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TemplateSelection() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const templates = [
    {
      id: "text-only",
      title: "Text Only",
      description: "Clean and simple text-based course content",
      icon: FileText,
      tokens: 1000,
      features: ["Pure text content", "Fast generation", "Minimal tokens"],
    },
    {
      id: "text-image",
      title: "Text + Image",
      description: "Enhanced with relevant images and graphics",
      icon: ImageIcon,
      tokens: 2500,
      features: ["Text content", "AI-generated images", "Visual appeal"],
    },
    {
      id: "text-quizzes",
      title: "Text + Quizzes",
      description: "Interactive content with assessments",
      icon: CheckCircle,
      tokens: 3000,
      features: ["Text content", "Interactive quizzes", "Progress tracking"],
    },
  ];

  const handleGenerate = () => {
    if (!selectedTemplate) {
      toast({
        title: "No template selected",
        description: "Please select a template to continue",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      navigate("/generated-course");
    }, 3000);
  };

  if (isGenerating) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
        <Card className="w-full max-w-md">
          <CardContent className="py-16">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse">
                <Coins className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Generating Your Course</h3>
              <p className="text-muted-foreground">
                Please wait while AI creates your personalized course content...
              </p>
              <div className="w-48 h-2 bg-muted rounded-full mx-auto overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent animate-slide-in-right" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-24 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Select Course Template</h1>
        <p className="text-muted-foreground">Choose the format that best suits your course needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedTemplate === template.id
                ? "border-2 border-primary ring-2 ring-primary/20"
                : "hover:border-primary/50"
            }`}
            onClick={() => setSelectedTemplate(template.id)}
          >
            <CardHeader>
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                <template.icon className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="flex items-center justify-between">
                {template.title}
                {selectedTemplate === template.id && (
                  <CheckCircle className="h-5 w-5 text-primary" />
                )}
              </CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Coins className="h-4 w-4" />
                  <span>{template.tokens} tokens</span>
                </div>
                <ul className="space-y-2">
                  {template.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedTemplate && (
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={handleGenerate}
            className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            Generate Course with Selected Template
          </Button>
        </div>
      )}

      <BottomNavigation
        onBack={() => navigate(-1)}
        showNext={false}
      />
    </div>
  );
}
