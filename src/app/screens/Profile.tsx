import { useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { Button } from '../components/Button';
import { ChevronRight, User, Bell, Lock, HelpCircle, LogOut } from 'lucide-react';

export default function Profile() {
  const [isPaused, setIsPaused] = useState(false);
  
  const userInfo = {
    name: 'Taylor',
    age: 22,
    pronouns: 'they/them',
    location: 'UC Berkeley',
    lookingFor: ['Friends', 'Dating'],
    bio: 'Psychology major who loves connecting with people over shared interests.',
    interests: ['Coffee', 'Music', 'Hiking', 'Books'],
  };
  
  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', action: () => {} },
        { icon: Bell, label: 'Notifications', action: () => {} },
        { icon: Lock, label: 'Privacy & Safety', action: () => {} },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & FAQ', action: () => {} },
      ],
    },
  ];
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6">
          <h1 className="text-2xl">Profile</h1>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* User Info Card */}
          <div className="bg-card rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full flex items-center justify-center text-3xl">
                {userInfo.name[0]}
              </div>
              <div>
                <h2 className="text-xl font-medium">{userInfo.name}, {userInfo.age}</h2>
                <p className="text-sm text-muted-foreground">{userInfo.pronouns}</p>
                <p className="text-sm text-muted-foreground">{userInfo.location}</p>
              </div>
            </div>
            
            <div className="pt-3 border-t border-border space-y-3">
              <div>
                <p className="text-sm font-medium mb-2">Looking for</p>
                <div className="flex gap-2">
                  {userInfo.lookingFor.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium mb-2">Bio</p>
                <p className="text-sm text-muted-foreground">{userInfo.bio}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium mb-2">Interests</p>
                <div className="flex flex-wrap gap-2">
                  {userInfo.interests.map((interest, i) => (
                    <span key={i} className="px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-sm">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Pause Matching */}
          <div className="bg-card rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Pause Matching</p>
                <p className="text-sm text-muted-foreground">Take a break from new circles</p>
              </div>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`w-14 h-8 rounded-full transition-colors relative ${
                  isPaused ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                  isPaused ? 'right-1' : 'left-1'
                }`} />
              </button>
            </div>
          </div>
          
          {/* Settings Sections */}
          {settingsSections.map((section, sIndex) => (
            <div key={sIndex} className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground px-2">{section.title}</h3>
              <div className="bg-card rounded-2xl shadow-sm overflow-hidden">
                {section.items.map((item, iIndex) => (
                  <button
                    key={iIndex}
                    onClick={item.action}
                    className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={20} className="text-muted-foreground" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight size={20} className="text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          ))}
          
          {/* Availability */}
          <div className="bg-card rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="font-medium">Availability</h3>
            <div className="flex flex-wrap gap-2">
              {['Weekday Evenings', 'Weekend Days'].map((time, i) => (
                <span key={i} className="px-3 py-2 bg-secondary/10 text-secondary-foreground rounded-xl text-sm">
                  {time}
                </span>
              ))}
            </div>
          </div>
          
          {/* Logout */}
          <Button 
            variant="ghost" 
            size="lg"
            onClick={() => {}}
            className="text-destructive hover:bg-destructive/10"
          >
            <LogOut size={20} className="mr-2" />
            Log Out
          </Button>
        </div>
        
        <BottomNav />
      </div>
    </div>
  );
}
