import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CreateCourse() {
  const [showDialog, setShowDialog] = useState(true);
  const navigate = useNavigate();

  const options = [
    {
      title: "Create from Scratch",
      description: "Start a new course manually with full control",
      icon: FileText,
      action: () => {
        setShowDialog(false);
        navigate("/create-scratch");
      },
    },
    {
      title: "AI Course Builder",
      description: "Let AI assist in course creation",
      icon: Sparkles,
      action: () => {
        setShowDialog(false);
        navigate("/ai-course-builder");
      },
    },
  ];

  const handleClose = () => {
    setShowDialog(false);
    navigate("/");
  };

  return (
    <Dialog open={showDialog} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl animate-scale-in">
        <div className="p-6">
          <h2 className="text-3xl font-bold mb-2">Create New Course</h2>
          <p className="text-muted-foreground mb-8">Choose how you'd like to create your course</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {options.map((option) => (
              <Card
                key={option.title}
                className="cursor-pointer hover:shadow-xl transition-all hover:scale-[1.03] border-2 hover:border-primary group"
                onClick={option.action}
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <option.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{option.title}</CardTitle>
                  <CardDescription className="text-base">{option.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">
                    Click to get started →
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
