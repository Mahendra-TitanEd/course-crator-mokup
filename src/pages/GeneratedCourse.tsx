import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useNavigate } from "react-router-dom";
import { Download, ArrowRight, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function GeneratedCourse() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [email, setEmail] = useState("");

  const handleExport = () => {
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Course sent successfully! 🎉",
      description: `Your course has been sent to ${email}`,
    });
    setShowExportDialog(false);
    setEmail("");
  };

  return (
    <div className="max-w-5xl mx-auto pb-24 animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Your Generated Course</h1>
          <p className="text-muted-foreground">Preview and export your AI-generated course</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowExportDialog(true)}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export Course
          </Button>
          <Button
            onClick={() => navigate("/course-finalization")}
            className="gap-2"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl">Introduction to Web Development</CardTitle>
              <CardDescription>A comprehensive guide for beginners</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Module 1: Getting Started</h3>
            <div className="space-y-4 pl-4">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-medium mb-2">1.1 Course Overview</h4>
                <p className="text-muted-foreground">
                  Welcome to this comprehensive web development course. In this section, we'll introduce
                  the key concepts and technologies you'll be learning throughout this journey.
                </p>
              </div>
              <div className="border-l-2 border-border pl-4">
                <h4 className="font-medium mb-2">1.2 Setting Up Your Environment</h4>
                <p className="text-muted-foreground">
                  Learn how to set up your development environment with all the necessary tools and
                  software to start building web applications.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Module 2: Core Concepts</h3>
            <div className="space-y-4 pl-4">
              <div className="border-l-2 border-border pl-4">
                <h4 className="font-medium mb-2">2.1 HTML Fundamentals</h4>
                <p className="text-muted-foreground">
                  Master the building blocks of the web with HTML. Learn about semantic markup,
                  document structure, and best practices.
                </p>
              </div>
              <div className="border-l-2 border-border pl-4">
                <h4 className="font-medium mb-2">2.2 CSS Styling</h4>
                <p className="text-muted-foreground">
                  Discover how to style your web pages with CSS. From basic styling to advanced
                  layouts and animations.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Module 3: Advanced Topics</h3>
            <div className="space-y-4 pl-4">
              <div className="border-l-2 border-border pl-4">
                <h4 className="font-medium mb-2">3.1 JavaScript Basics</h4>
                <p className="text-muted-foreground">
                  Learn the fundamentals of JavaScript programming and how to add interactivity
                  to your web pages.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <BottomNavigation
        onBack={() => navigate(-1)}
        onNext={() => navigate("/course-finalization")}
        nextLabel="Continue to Finalization"
      />

      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Course</DialogTitle>
            <DialogDescription>
              Enter your email address to receive the course content
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="export-email">Email Address</Label>
              <Input
                id="export-email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button onClick={handleExport} className="w-full">
              Send Course
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
