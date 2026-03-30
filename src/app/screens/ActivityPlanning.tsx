import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { BottomNav } from '../components/BottomNav';
import { MapPin, Calendar, Clock, DollarSign, Lightbulb } from 'lucide-react';

export default function ActivityPlanning() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6">
          <h1 className="text-2xl">Activity Plan</h1>
          <p className="text-muted-foreground mt-1">For your Trivia & Coffee Circle</p>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Activity Card */}
          <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-3xl p-6 shadow-md space-y-5">
            <div className="text-center">
              <div className="text-4xl mb-3">☕🧠</div>
              <h2 className="text-xl font-medium">Trivia Night at Blue Bottle Café</h2>
            </div>
            
            {/* Event Details */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-card rounded-xl p-3">
                <Calendar size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Date</p>
                  <p className="text-sm text-muted-foreground">Thursday, April 3rd, 2026</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-card rounded-xl p-3">
                <Clock size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Time</p>
                  <p className="text-sm text-muted-foreground">6:30 PM - 8:30 PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-card rounded-xl p-3">
                <MapPin size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Location</p>
                  <p className="text-sm text-muted-foreground">Blue Bottle Café, 2335 Telegraph Ave</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-card rounded-xl p-3">
                <DollarSign size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Estimated Cost</p>
                  <p className="text-sm text-muted-foreground">$8-15 (coffee + snack)</p>
                </div>
              </div>
            </div>
            
            {/* Map Preview */}
            <div className="bg-muted rounded-xl h-40 flex items-center justify-center">
              <MapPin size={32} className="text-muted-foreground" />
              <p className="text-muted-foreground ml-2">Map preview</p>
            </div>
          </div>
          
          {/* Why This Activity */}
          <div className="bg-accent/10 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Lightbulb size={20} className="text-accent" />
              <h3 className="font-medium">Why this activity fits your circle</h3>
            </div>
            <ul className="text-sm space-y-2 text-foreground">
              <li>• Trivia provides natural conversation starters</li>
              <li>• Café setting is relaxed and comfortable</li>
              <li>• Group-friendly activity that's not too intense</li>
              <li>• Easy to chat between rounds</li>
              <li>• Located near campus with great ambiance</li>
            </ul>
          </div>
          
          {/* Info Box */}
          <div className="bg-secondary/10 rounded-2xl p-4">
            <p className="text-sm text-center">
              No commitment required until you confirm. All members will be notified once you RSVP.
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => navigate('/confirmation')}
            >
              Confirm Participation
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => {}}
            >
              Suggest Another Time
            </Button>
          </div>
        </div>
        
        <BottomNav />
      </div>
    </div>
  );
}
