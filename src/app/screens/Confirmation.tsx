import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { CheckCircle, Calendar, MapPin, Clock } from 'lucide-react';

export default function Confirmation() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 max-w-md mx-auto">
      <div className="w-full space-y-6">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center">
            <CheckCircle size={60} className="text-accent" />
          </div>
        </div>
        
        {/* Success Message */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl">You're All Set!</h1>
          <p className="text-muted-foreground">
            Your RSVP has been confirmed
          </p>
        </div>
        
        {/* Event Summary Card */}
        <div className="bg-card rounded-3xl p-6 shadow-md space-y-4">
          <h3 className="font-medium text-center">Trivia Night at Blue Bottle Café</h3>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar size={20} className="text-primary flex-shrink-0" />
              <p className="text-sm">Thursday, April 3rd, 2026</p>
            </div>
            
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-primary flex-shrink-0" />
              <p className="text-sm">6:30 PM - 8:30 PM</p>
            </div>
            
            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-primary flex-shrink-0" />
              <p className="text-sm">Blue Bottle Café, 2335 Telegraph Ave</p>
            </div>
          </div>
          
          <div className="pt-4 border-t border-border">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => {}}
            >
              📅 Add to Calendar
            </Button>
          </div>
        </div>
        
        {/* Reassurance Message */}
        <div className="bg-secondary/10 rounded-2xl p-5 space-y-2">
          <p className="text-center text-sm">
            ✨ This is meant to be easy and low-pressure.<br />
            🤝 All group members have been notified.<br />
            📧 You'll receive a reminder 24 hours before.
          </p>
        </div>
        
        {/* Info Note */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <p className="text-xs text-center text-muted-foreground">
            You can view event details anytime in the Activity tab. If plans change, just let the group know—there's no pressure!
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => navigate('/dashboard')}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
