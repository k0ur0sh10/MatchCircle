import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Heart, MessageCircle, Users } from 'lucide-react';

const mockConnections = [
  { name: 'Alex', age: 22, interests: ['Coffee', 'Books'] },
  { name: 'Jordan', age: 21, interests: ['Music', 'Art'] },
  { name: 'Sam', age: 23, interests: ['Coffee', 'Music'] },
  { name: 'Casey', age: 22, interests: ['Books', 'Art'] },
];

export default function MatchOutcomes() {
  const navigate = useNavigate();
  const [selections, setSelections] = useState<Record<string, string>>({});
  
  const handleSelection = (name: string, type: string) => {
    setSelections({ ...selections, [name]: type });
  };
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6">
          <h1 className="text-2xl">Connection Outcomes</h1>
          <p className="text-muted-foreground mt-1">Who would you like to stay connected with?</p>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Info Card */}
          <div className="bg-secondary/10 rounded-2xl p-4">
            <p className="text-sm text-center">
              ✨ All types of connections are valuable!<br />
              Whether you found friends, potential dates, or just enjoyed the group—it's all a success.
            </p>
          </div>
          
          {/* Connection Cards */}
          <div className="space-y-4">
            {mockConnections.map((person, index) => (
              <div key={index} className="bg-card rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                    {person.name[0]}
                  </div>
                  <div>
                    <p className="font-medium">{person.name}, {person.age}</p>
                    <p className="text-sm text-muted-foreground">{person.interests.join(', ')}</p>
                  </div>
                </div>
                
                {/* Selection Options */}
                <div className="space-y-2">
                  <button
                    onClick={() => handleSelection(person.name, 'meet-again')}
                    className={`w-full p-3 rounded-xl border-2 transition-all flex items-center gap-3 ${
                      selections[person.name] === 'meet-again'
                        ? 'bg-coral/10 border-coral'
                        : 'bg-background border-border hover:border-coral/30'
                    }`}
                  >
                    <Heart size={18} className="text-coral flex-shrink-0" />
                    <span className="text-sm">Want to meet again</span>
                  </button>
                  
                  <button
                    onClick={() => handleSelection(person.name, 'stay-touch')}
                    className={`w-full p-3 rounded-xl border-2 transition-all flex items-center gap-3 ${
                      selections[person.name] === 'stay-touch'
                        ? 'bg-primary/10 border-primary'
                        : 'bg-background border-border hover:border-primary/30'
                    }`}
                  >
                    <MessageCircle size={18} className="text-primary flex-shrink-0" />
                    <span className="text-sm">Stay in touch</span>
                  </button>
                  
                  <button
                    onClick={() => handleSelection(person.name, 'enjoyed')}
                    className={`w-full p-3 rounded-xl border-2 transition-all flex items-center gap-3 ${
                      selections[person.name] === 'enjoyed'
                        ? 'bg-accent/10 border-accent'
                        : 'bg-background border-border hover:border-accent/30'
                    }`}
                  >
                    <Users size={18} className="text-accent flex-shrink-0" />
                    <span className="text-sm">Just enjoyed the group</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Privacy Note */}
          <div className="bg-card border border-border rounded-2xl p-4">
            <p className="text-xs text-center text-muted-foreground">
              Your selections are private. Only mutual interest will lead to direct connection. Everyone's comfort matters!
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => navigate('/dashboard')}
            >
              Explore Another Circle
            </Button>
            <Button 
              variant="ghost" 
              size="lg"
              onClick={() => navigate('/dashboard')}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
