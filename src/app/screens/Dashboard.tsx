import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { BottomNav } from '../components/BottomNav';
import { Sparkles } from 'lucide-react';

const mockMembers = [
  { name: 'Alex', age: 22, interests: ['Coffee', 'Books'] },
  { name: 'Jordan', age: 21, interests: ['Music', 'Art'] },
  { name: 'Sam', age: 23, interests: ['Coffee', 'Music'] },
  { name: 'Casey', age: 22, interests: ['Books', 'Art'] },
];

export default function Dashboard() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6">
          <h1 className="text-2xl">Your Circle</h1>
          <p className="text-muted-foreground mt-1">Curated just for you</p>
        </div>
        
        {/* Main Content */}
        <div className="p-6 space-y-6">
          {/* Circle Card */}
          <div className="bg-card rounded-3xl p-6 shadow-md space-y-6">
            {/* Circle Name */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
                <Sparkles size={16} />
                <span className="font-medium">Trivia & Coffee Circle</span>
              </div>
            </div>
            
            {/* Member Previews */}
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Your group members:</p>
              <div className="grid grid-cols-2 gap-3">
                {mockMembers.map((member, index) => (
                  <div key={index} className="bg-background rounded-2xl p-4 space-y-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full flex items-center justify-center text-xl">
                      {member.name[0]}
                    </div>
                    <div>
                      <p className="font-medium">{member.name}, {member.age}</p>
                      <p className="text-xs text-muted-foreground">{member.interests.join(', ')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Shared Activity */}
            <div className="bg-accent/20 rounded-2xl p-4 space-y-2">
              <p className="text-sm font-medium text-accent-foreground">Shared Activity</p>
              <p className="text-sm">Trivia Night at Local Café</p>
            </div>
            
            {/* Why Matched */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Why you were matched:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• All enjoy coffee & conversation</li>
                <li>• Similar energy levels</li>
                <li>• Looking for low-pressure connections</li>
                <li>• Available weekday evenings</li>
              </ul>
            </div>
            
            {/* Comfort Note */}
            <div className="bg-secondary/10 rounded-2xl p-4">
              <p className="text-sm text-center text-secondary-foreground">
                ✨ Low-pressure first meetup<br />
                Easy to join, easy to leave
              </p>
            </div>
            
            {/* CTA */}
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => navigate('/circle')}
            >
              View Circle Details
            </Button>
          </div>
          
          {/* Info Card */}
          <div className="bg-card rounded-2xl p-4 border border-border">
            <p className="text-sm text-muted-foreground text-center">
              New circles are curated based on your feedback and availability
            </p>
          </div>
        </div>
        
        <BottomNav />
      </div>
    </div>
  );
}
