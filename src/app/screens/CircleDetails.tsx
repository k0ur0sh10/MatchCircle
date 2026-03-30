import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { ArrowLeft, Shield } from 'lucide-react';

const mockMembers = [
  { 
    name: 'Alex', 
    age: 22, 
    interests: ['Coffee', 'Books', 'Hiking'],
    bio: 'CS major who loves a good book and weekend hikes. Always down for coffee chats!'
  },
  { 
    name: 'Jordan', 
    age: 21, 
    interests: ['Music', 'Art', 'Photography'],
    bio: 'Art student exploring the city through my camera lens. Love live music and gallery hopping.'
  },
  { 
    name: 'Sam', 
    age: 23, 
    interests: ['Coffee', 'Music', 'Cooking'],
    bio: 'Grad student and amateur chef. Music is life, coffee is fuel. Let\'s explore new cafes!'
  },
  { 
    name: 'Casey', 
    age: 22, 
    interests: ['Books', 'Art', 'Theater'],
    bio: 'English major with a theater minor. Bookworm who loves deep conversations and the arts.'
  },
];

const sharedValues = [
  'Love for coffee & cozy spaces',
  'Appreciation for the arts',
  'Interest in meaningful conversations',
  'Prefer smaller, intimate gatherings',
];

const groupRules = [
  { icon: '🤝', text: 'Be respectful and kind' },
  { icon: '😌', text: 'No pressure to connect romantically' },
  { icon: '🚪', text: 'Easy exit if it\'s not your vibe' },
  { icon: '💬', text: 'Focus on getting to know each other' },
];

export default function CircleDetails() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-4 flex items-center gap-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl">Trivia & Coffee Circle</h2>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Member Cards */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium">Your Group Members</h3>
            {mockMembers.map((member, index) => (
              <div key={index} className="bg-card rounded-2xl p-4 shadow-sm space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                    {member.name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{member.name}, {member.age}</p>
                    <p className="text-sm text-muted-foreground mt-1">{member.bio}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {member.interests.map((interest, i) => (
                    <span key={i} className="px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-xs">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Shared Values */}
          <div className="bg-primary/10 rounded-2xl p-5 space-y-3">
            <h3 className="text-lg font-medium text-primary">Shared Values & Interests</h3>
            <ul className="space-y-2">
              {sharedValues.map((value, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Meeting Vibe */}
          <div className="bg-secondary/10 rounded-2xl p-5 space-y-2">
            <h3 className="text-lg font-medium text-secondary-foreground">Meeting Vibe</h3>
            <p className="text-sm">
              A relaxed trivia night at a cozy café. Low-stakes fun with plenty of time to chat between rounds. Perfect for breaking the ice naturally!
            </p>
          </div>
          
          {/* Group Rules */}
          <div className="bg-card border-2 border-border rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Shield size={20} className="text-accent" />
              <h3 className="text-lg font-medium">Circle Guidelines</h3>
            </div>
            <div className="space-y-3">
              {groupRules.map((rule, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-2xl">{rule.icon}</span>
                  <p className="text-sm flex-1 pt-1">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* CTA */}
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => navigate('/activity')}
          >
            Continue to Activity Plan
          </Button>
        </div>
      </div>
    </div>
  );
}
