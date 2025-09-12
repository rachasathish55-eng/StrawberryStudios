import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminLogin() {
  const [adminToken, setAdminToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!adminToken.trim()) {
      toast({
        title: "Error",
        description: "Please enter the admin token",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Test the token by making a request to a protected endpoint
      const response = await fetch('/api/blog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Token': adminToken.trim(),
        },
        body: JSON.stringify({
          title: '__test__',
          slug: '__test__',
          excerpt: '__test__',
          content: '__test__',
          category: '__test__',
          author: '__test__',
          published: false
        }),
      });

      if (response.status === 401) {
        toast({
          title: "Authentication Failed",
          description: "Invalid admin token",
          variant: "destructive",
        });
        return;
      }

      if (response.ok) {
        // Delete the test post
        const testPost = await response.json();
        await fetch(`/api/blog/${testPost.post.id}`, {
          method: 'DELETE',
          headers: {
            'X-Admin-Token': adminToken.trim(),
          },
        });

        // Store token in sessionStorage
        sessionStorage.setItem('adminToken', adminToken.trim());
        
        toast({
          title: "Success",
          description: "Successfully logged in as admin",
        });
        
        setLocation('/admin/blog');
      } else {
        throw new Error('Authentication failed');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to authenticate. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl" data-testid="admin-login-title">
            Admin Login
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Access restricted to authorized administrators only.
            </AlertDescription>
          </Alert>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="adminToken">Admin Token</Label>
              <Input
                id="adminToken"
                type="password"
                placeholder="Enter admin token"
                value={adminToken}
                onChange={(e) => setAdminToken(e.target.value)}
                disabled={isLoading}
                data-testid="input-admin-token"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading}
              data-testid="button-login"
            >
              {isLoading ? "Authenticating..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}