import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';

export default function AccountSetup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    pronouns: '',
    location: '',
    lookingFor: [] as string[],
    bio: '',
    interests: [] as string[],
  });
  
  const lookingForOptions = ['Friends', 'Dating', 'Both'];
  const interestOptions = ['Music', 'Coffee', 'Gaming', 'Hiking', 'Art', 'Food', 'Sports', 'Books'];
  
  const toggleSelection = (field: 'lookingFor' | 'interests', value: string) => {
    setFormData(prev => {
      const array = prev[field];
      if (array.includes(value)) {
        return { ...prev, [field]: array.filter(item => item !== value) };
      } else {
        return { ...prev, [field]: [...array, value] };
      }
    });
  };

  const handleContinue = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.user_id) {
        localStorage.setItem('matchcircle_user_id', data.user_id);
      }
    } catch (_) {
      // Backend unavailable — continue anyway so the UI still works
    } finally {
      setLoading(false);
      navigate('/quiz');
    }
  };
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-4 flex items-center gap-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl">Create Your Profile</h2>
        </div>
        
        {/* Form */}
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-xl"
              placeholder="Your name"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-xl"
                placeholder="22"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm">Pronouns</label>
              <input
                type="text"
                value={formData.pronouns}
                onChange={(e) => setFormData({ ...formData, pronouns: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-xl"
                placeholder="they/them"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm">School or City</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-xl"
              placeholder="UC Berkeley"
            />
          </div>
          
          <div className="space-y-3">
            <label className="block text-sm">What are you looking for?</label>
            <div className="flex flex-wrap gap-2">
              {lookingForOptions.map(option => (
                <button
                  key={option}
                  onClick={() => toggleSelection('lookingFor', option)}
                  className={`px-4 py-2 rounded-full border-2 transition-all ${
                    formData.lookingFor.includes(option)
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-card border-border text-foreground'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm">Short Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-xl h-24 resize-none"
              placeholder="Tell us a bit about yourself..."
            />
          </div>
          
          <div className="space-y-3">
            <label className="block text-sm">Interests (optional)</label>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleSelection('interests', interest)}
                  className={`px-4 py-2 rounded-full border-2 transition-all ${
                    formData.interests.includes(interest)
                      ? 'bg-accent border-accent text-accent-foreground'
                      : 'bg-card border-border text-foreground'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
          
          <Button 
            variant="primary" 
            size="lg"
            onClick={handleContinue}
            disabled={loading}
            className="mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Continue'}
          </Button>
        </div>
      </div>
    </div>
  );
}
