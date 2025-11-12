import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useNavigate } from "react-router-dom";
import { GripVertical, Plus, Trash2, RefreshCw, Loader2 } from "lucide-react";
import Edit2 from './ai.png';

interface OutlineItem {
  id: string;
  type: "heading" | "subheading" | "unit";
  title: string;
  parentId?: string;
}

export default function CourseOutline() {
  const navigate = useNavigate();
  const [isGenerated, setIsGenerated] = useState(false);
  const [outline, setOutline] = useState<OutlineItem[]>([
    { id: "1", type: "heading", title: "Introduction to the Course" },
    { id: "2", type: "subheading", title: "Getting Started", parentId: "1" },
    { id: "3", type: "unit", title: "Course Overview", parentId: "2" },
    { id: "4", type: "unit", title: "Setting Up Your Environment", parentId: "2" },
    { id: "5", type: "heading", title: "Core Concepts" },
    { id: "6", type: "subheading", title: "Fundamentals", parentId: "5" },
    { id: "7", type: "unit", title: "Basic Principles", parentId: "6" },
  ]);

  useEffect(() => {
    // Auto-generate after 3 seconds
    const timer = setTimeout(() => {
      setIsGenerated(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const addItem = (type: OutlineItem["type"]) => {
    const newItem: OutlineItem = {
      id: Date.now().toString(),
      type,
      title: `New ${type}`,
    };
    setOutline([...outline, newItem]);
  };

  const deleteItem = (id: string) => {
    setOutline(outline.filter(item => item.id !== id));
  };

  const getIndentClass = (type: OutlineItem["type"]) => {
    switch (type) {
      case "heading": return "pl-4";
      case "subheading": return "pl-12";
      case "unit": return "pl-20";
    }
  };

  if (!isGenerated) {
    return (
      <div className="max-w-4xl mx-auto pb-24 animate-fade-in">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Generating Course Outline</h1>
          <p className="text-muted-foreground">AI is creating a structured outline for your course</p>
        </div>

        <Card>
          <CardContent className="py-16">
            <div className="text-center space-y-6">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse">
                <Loader2 className="h-12 w-12 text-white animate-spin" />
              </div>
              <h3 className="text-2xl font-bold animate-fade-in">Analyzing Your Course Data</h3>
              <p className="text-muted-foreground max-w-md mx-auto animate-fade-in">
                Please wait while AI processes your inputs and creates a comprehensive course structure
              </p>
              <div className="flex justify-center gap-2 mt-8">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <BottomNavigation
          onBack={() => navigate(-1)}
          showNext={false}
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pb-24 animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Course Outline Editor</h1>
          <p className="text-muted-foreground">Customize your course structure</p>
        </div>
        <Button variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Regenerate
        </Button>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Add New Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => addItem("heading")} className="gap-2">
              <Plus className="h-4 w-4" />
              Heading
            </Button>
            <Button variant="outline" onClick={() => addItem("subheading")} className="gap-2">
              <Plus className="h-4 w-4" />
              Subheading
            </Button>
            <Button variant="outline" onClick={() => addItem("unit")} className="gap-2">
              <Plus className="h-4 w-4" />
              Unit
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Course Structure</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {outline.map((item) => (
              <div
                key={item.id}
                className={`flex items-center gap-2 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors ${getIndentClass(item.type)}`}
              >
                <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                <Input
                  value={item.title}
                  onChange={(e) => {
                    setOutline(outline.map(i =>
                      i.id === item.id ? { ...i, title: e.target.value } : i
                    ));
                  }}
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0"
                />
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <img
                      src={Edit2}
                      alt="AI"
                      className="h-4 w-4"
                    />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0 text-destructive"
                    onClick={() => deleteItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <BottomNavigation
        onBack={() => navigate(-1)}
        onNext={() => navigate("/template-selection")}
      />
    </div>
  );
}
