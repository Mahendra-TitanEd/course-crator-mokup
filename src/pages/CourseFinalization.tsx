import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useNavigate } from "react-router-dom";
import { CheckCircle, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CourseFinalization() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [orgNumber, setOrgNumber] = useState("");
  const [courseName, setCourseName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!orgNumber || !courseName) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitted(true);
    toast({
      title: "Course finalized! 🎉",
      description: "Your course has been successfully created and saved",
    });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto pb-24 animate-fade-in">
        <Card>
          <CardContent className="py-16">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Course Created Successfully!</h2>
                <p className="text-muted-foreground text-lg">
                  Your course "{courseName}" has been finalized and is ready to use
                </p>
              </div>

              <Card className="max-w-2xl mx-auto text-left">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle>{courseName}</CardTitle>
                      <CardDescription>Organization: {orgNumber}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Course outline created</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Content generated</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Organization details saved</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4 justify-center pt-4">
                <Button
                  variant="outline"
                  onClick={() => navigate("/")}
                >
                  Back to Dashboard
                </Button>
                <Button onClick={() => navigate("/")}>
                  View My Courses
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-24 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Finalize Your Course</h1>
        <p className="text-muted-foreground">Complete the final details to save your course</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course Details</CardTitle>
          <CardDescription>Provide the organization and course information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="org-number">Course Organization Number *</Label>
            <Input
              id="org-number"
              placeholder="e.g., ORG-12345"
              value={orgNumber}
              onChange={(e) => setOrgNumber(e.target.value)}
            />
            <p className="text-sm text-muted-foreground">
              Enter your organization's unique identifier
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="course-name">Course Name *</Label>
            <Input
              id="course-name"
              placeholder="e.g., Web Development Fundamentals"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
            />
            <p className="text-sm text-muted-foreground">
              This will be the official name of your course
            </p>
          </div>

          <div className="pt-4">
            <Button onClick={handleSubmit} className="w-full" size="lg">
              <CheckCircle className="h-5 w-5 mr-2" />
              Finalize Course
            </Button>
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
