import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Loader2 } from 'lucide-react';

export default function MatchingLoading() {
  const navigate = useNavigate();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/dashboard');
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [navigate]);
  
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 max-w-md mx-auto">
      <div className="space-y-8 text-center">
        {/* Loading Animation */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-primary/30 via-secondary/30 to-accent/30 rounded-full animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 size={48} className="text-primary animate-spin" />
            </div>
          </div>
        </div>
        
        {/* Loading Text */}
        <div className="space-y-4">
          <h2 className="text-2xl">Finding your best-fit circle...</h2>
          <p className="text-muted-foreground px-4">
            We're curating a small social group based on your shared preferences and comfort level
          </p>
        </div>
        
        {/* Comfort Note */}
        <div className="bg-card rounded-2xl p-6 space-y-2 shadow-sm">
          <p className="text-sm text-foreground">
            ✨ No pressure, no endless browsing<br />
            🤝 Just authentic, comfortable connections<br />
            🎯 Matched on shared interests and values
          </p>
        </div>
      </div>
    </div>
  );
}
