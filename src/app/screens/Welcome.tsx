import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Users } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 max-w-md mx-auto">
      <div className="w-full space-y-8">
        {/* Hero Illustration */}
        <div className="flex justify-center">
          <div className="w-48 h-48 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-full flex items-center justify-center">
            <Users size={80} className="text-primary" />
          </div>
        </div>
        
        {/* App Title */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-semibold text-foreground">MatchCircle</h1>
          <p className="text-lg text-muted-foreground px-4">
            Group-first connections.<br />
            Low-pressure social matching.
          </p>
        </div>
        
        {/* Tagline */}
        <div className="bg-card rounded-2xl p-6 space-y-2 shadow-sm">
          <p className="text-center text-foreground">
            Meet new people through curated small groups and shared activities—no endless swiping, just authentic connections.
          </p>
        </div>
        
        {/* CTA Buttons */}
        <div className="space-y-3 pt-4">
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => navigate('/setup')}
          >
            Get Started
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => navigate('/setup')}
          >
            Sign In
          </Button>
        </div>
        
        <p className="text-xs text-center text-muted-foreground pt-2">
          For university students and young adults looking for genuine connections
        </p>
      </div>
    </div>
  );
}
