import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CreateCourse from "./pages/CreateCourse";
import CreateFromScratch from "./pages/CreateFromScratch";
import AICourseBuilder from "./pages/AICourseBuilder";
import CourseOutline from "./pages/CourseOutline";
import TemplateSelection from "./pages/TemplateSelection";
import GeneratedCourse from "./pages/GeneratedCourse";
import CourseFinalization from "./pages/CourseFinalization";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create-course" element={<CreateCourse />} />
            <Route path="/create-scratch" element={<CreateFromScratch />} />
            <Route path="/ai-course-builder" element={<AICourseBuilder />} />
            <Route path="/course-outline" element={<CourseOutline />} />
            <Route path="/template-selection" element={<TemplateSelection />} />
            <Route path="/generated-course" element={<GeneratedCourse />} />
            <Route path="/course-finalization" element={<CourseFinalization />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
