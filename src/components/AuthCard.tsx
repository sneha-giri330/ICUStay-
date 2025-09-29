import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

interface AuthCardProps {
  children: ReactNode;
  title: string;
  showStep?: string;
}

const AuthCard = ({ children, title, showStep }: AuthCardProps) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {showStep && (
          <div className="step-indicator mb-6">
            {showStep}
          </div>
        )}
        
        <Card className="medical-card">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-card-foreground">{title}</h1>
            <div className="flex space-x-2">
              <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                <span className="text-xs text-muted-foreground">f</span>
              </div>
              <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                <span className="text-xs text-muted-foreground">t</span>
              </div>
            </div>
          </div>
          
          {children}
        </Card>
      </div>
    </div>
  );
};

export default AuthCard;