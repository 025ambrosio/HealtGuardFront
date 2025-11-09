import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings } from 'lucide-react';

interface SetupScreenProps {
  onSave: (url: string) => void;
}

export default function SetupScreen({ onSave }: SetupScreenProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onSave(url.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full" data-testid="card-setup">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-2">
            <Settings className="w-6 h-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">Welcome to HealthGuard</CardTitle>
          <CardDescription>
            Configure your API connection to get started with health monitoring
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="setup-api-url">API Base URL</Label>
              <Input
                id="setup-api-url"
                type="url"
                placeholder="https://api.example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                data-testid="input-setup-url"
              />
              <p className="text-xs text-muted-foreground">
                Enter the base URL where your HealthGuard backend API is hosted
              </p>
            </div>

            <Button type="submit" className="w-full" disabled={!url.trim()} data-testid="button-continue">
              Continue
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
