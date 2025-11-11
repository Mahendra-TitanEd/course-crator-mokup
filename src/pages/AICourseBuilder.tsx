import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Upload, Target, Users, Mic, Image, Video, Zap, Globe, Layout } from "lucide-react";

export default function AICourseBuilder() {
  const navigate = useNavigate();
  const [requiredInput, setRequiredInput] = useState("");
  const [activeFields, setActiveFields] = useState<string[]>([]);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const optionalFields = [
    { id: "material", label: "Course Material", icon: Upload, type: "file" },
    { id: "about", label: "About", icon: Target, question: "What is the course about?" },
    { id: "objectives", label: "Objectives", icon: Target, question: "What are the objectives?" },
    { id: "audience", label: "Audience", icon: Users, question: "Audience of the course?" },
    { id: "tone", label: "Tone", icon: Mic, question: "Tone of the course?", type: "select", options: ["Professional", "Casual", "Academic", "Friendly"] },
    { id: "quizzes", label: "Quizzes", icon: Target, question: "Number of quizzes/assessments", type: "number" },
    { id: "images", label: "Images", icon: Image, question: "Include Images?", type: "toggle" },
    { id: "videos", label: "Videos", icon: Video, question: "Include Videos?", type: "toggle" },
    { id: "aiLevel", label: "AI Processing Level", icon: Zap, question: "AI Processing Level", type: "select", options: ["Low", "Medium", "High"] },
    { id: "language", label: "Language", icon: Globe, question: "Course Language", type: "select", options: ["English", "Spanish", "French", "German"] },
    { id: "structure", label: "Structure Preference", icon: Layout, question: "Structure Preference", type: "select", options: ["AI Generated", "AI Guided", "Custom"] },
  ];

  const addField = (fieldId: string) => {
    if (!activeFields.includes(fieldId)) {
      setActiveFields([...activeFields, fieldId]);
    }
  };

  const renderField = (field: any) => {
    switch (field.type) {
      case "file":
        return <Input type="file" />;
      case "number":
        return <Input type="number" placeholder="Enter number" />;
      case "toggle":
        return (
          <div className="flex items-center space-x-2">
            <Switch />
            <Label>Yes</Label>
          </div>
        );
      case "select":
        return (
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select option" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              {field.options?.map((option: string) => (
                <SelectItem key={option} value={option.toLowerCase()}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      default:
        return <Textarea placeholder="Enter your answer..." rows={3} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-24 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">AI Course Builder</h1>
        <p className="text-muted-foreground">Let AI help you create an amazing course</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Required Information</CardTitle>
          <CardDescription>This field is mandatory to generate your course</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="required">Placeholder for additional optional input *</Label>
            <Textarea
              id="required"
              placeholder="Describe your course idea, topic, or provide any relevant information..."
              rows={4}
              value={requiredInput}
              onChange={(e) => setRequiredInput(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {activeFields.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {activeFields.map((fieldId) => {
              const field = optionalFields.find(f => f.id === fieldId);
              if (!field) return null;
              return (
                <div key={fieldId} className="space-y-2">
                  <Label htmlFor={fieldId}>{field.question || field.label}</Label>
                  {renderField(field)}
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Enhance Your Course</CardTitle>
          <CardDescription>Add optional fields to customize your course generation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {optionalFields
              .filter(field => !activeFields.includes(field.id))
              .map((field) => (
                <Button
                  key={field.id}
                  variant="outline"
                  onClick={() => addField(field.id)}
                  className="gap-2"
                >
                  <Plus className="h-4 w-4" />
                  {field.label}
                </Button>
              ))}
          </div>
        </CardContent>
      </Card>

      {requiredInput.trim() && (
        <div className="mt-6 flex justify-center">
          <Button
            size="lg"
            onClick={() => navigate("/course-outline")}
            className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            <Zap className="h-5 w-5" />
            Generate Outline
          </Button>
        </div>
      )}

      <BottomNavigation
        onBack={() => navigate("/create-course")}
        showNext={false}
      />
    </div>
  );
}
