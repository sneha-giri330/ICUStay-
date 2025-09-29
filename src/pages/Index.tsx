import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, Heart } from "lucide-react";

const Index = () => {
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      toast({
        title: "File selected",
        description: `${file.name} is ready for upload`,
      });
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      toast({
        title: "Upload started",
        description: "Processing hospital stay data for prediction...",
      });
    } else {
      toast({
        title: "No file selected",
        description: "Please select a file first",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="p-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Heart className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-card-foreground">ICUStay</span>
        </div>
        <div className="space-x-4">
          <Link to="/signin">
            <Button variant="ghost" className="text-card-foreground">Sign In</Button>
          </Link>
          <Link to="/signup">
            <Button variant="medical">Sign Up</Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <Card className="medical-card w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Heart className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-card-foreground mb-2">ICUStay</h1>
            <p className="text-muted-foreground">Hospital Stay Length Prediction System</p>
          </div>

          <div className="space-y-6">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-4 text-card-foreground">Upload Patient Data</h2>
              
              <div className="space-y-4">
                <input
                  type="file"
                  onChange={handleFileSelect}
                  accept=".csv,.xlsx,.json"
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-input bg-card text-card-foreground rounded-md cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Upload className="h-4 w-4" />
                  Choose File
                </label>
                
                {selectedFile && (
                  <p className="text-sm text-muted-foreground">
                    Selected: {selectedFile.name}
                  </p>
                )}
                
                <Button 
                  variant="medical" 
                  onClick={handleUpload}
                  className="w-full"
                  disabled={!selectedFile}
                >
                  Upload & Predict
                </Button>
              </div>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              <p>Supported formats: CSV, Excel, JSON</p>
              <p>Maximum file size: 10MB</p>
            </div>
          </div>
        </Card>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-sm text-muted-foreground">
        <p>© 2025 ICUStay - Hospital Stay Length Prediction System</p>
      </footer>
    </div>
  );
};

export default Index;
