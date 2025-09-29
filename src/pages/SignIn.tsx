import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import AuthCard from "@/components/AuthCard";
import { useToast } from "@/hooks/use-toast";

const SignIn = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    username: "admin",
    password: ""
  });
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Signed in successfully!",
      description: "Welcome back to ICUStay prediction system.",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <AuthCard title="Sign In" showStep="ICUStay">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username" className="text-sm font-medium text-card-foreground">USERNAME</Label>
          <Input
            id="username"
            name="username"
            placeholder="admin"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium text-card-foreground">PASSWORD</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <Button variant="medical" type="submit" className="w-full">
          Sign In
        </Button>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked as boolean)}
            />
            <Label
              htmlFor="remember"
              className="text-sm text-medical-orange cursor-pointer"
            >
              Remember Me
            </Label>
          </div>
          <Link to="/forgot-password" className="text-sm text-muted-foreground hover:underline">
            Forgot Password
          </Link>
        </div>

        <div className="text-center">
          <span className="text-sm text-muted-foreground">Not a member? </span>
          <Link to="/signup" className="text-sm text-primary hover:underline">
            Sign Up
          </Link>
        </div>
      </form>
    </AuthCard>
  );
};

export default SignIn;