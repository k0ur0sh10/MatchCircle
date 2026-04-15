import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { BottomNav } from '../components/BottomNav';

const surveyQuestions = [
  {
    id: 'fatigue',
    question: 'How much decision fatigue did you experience?',
    scale: ['None', 'A little', 'Moderate', 'Quite a bit', 'A lot'],
  },
  {
    id: 'satisfaction',
    question: 'How satisfied were you with this experience?',
    scale: ['Very dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very satisfied'],
  },
  {
    id: 'comfort',
    question: 'How comfortable did you feel socially?',
    scale: ['Very uncomfortable', 'Uncomfortable', 'Neutral', 'Comfortable', 'Very comfortable'],
  },
  {
    id: 'authenticity',
    question: 'How authentic did the conversations feel?',
    scale: ['Not at all', 'Slightly', 'Somewhat', 'Mostly', 'Very authentic'],
  },
];

export default function PostEventSurvey() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleAnswer = (questionId: string, value: number) => {
    setAnswers({ ...answers, [questionId]: value });
  };
  
  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const userId = localStorage.getItem('matchcircle_user_id');
      await fetch('/api/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          ...answers,
          feedback,
        }),
      });
    } catch (_) {
      // Backend unavailable — navigate anyway
    } finally {
      setSubmitting(false);
      navigate('/outcomes');
    }
  };
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-6">
          <h1 className="text-2xl">Post-Event Feedback</h1>
          <p className="text-muted-foreground mt-1">Help us improve your experience</p>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Survey Questions */}
          {surveyQuestions.map((question) => (
            <div key={question.id} className="space-y-3">
              <p className="font-medium">{question.question}</p>
              
              <div className="space-y-2">
                {question.scale.map((label, index) => {
                  const value = index + 1;
                  const isSelected = answers[question.id] === value;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(question.id, value)}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center gap-3 ${
                        isSelected
                          ? 'bg-primary/10 border-primary'
                          : 'bg-card border-border hover:border-primary/30'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'border-primary bg-primary' : 'border-border'
                      }`}>
                        {isSelected && (
                          <div className="w-3 h-3 bg-white rounded-full" />
                        )}
                      </div>
                      <span className="text-sm">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          
          {/* Optional Feedback */}
          <div className="space-y-3">
            <label className="font-medium">
              What felt most comfortable or uncomfortable? (Optional)
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-xl h-32 resize-none"
              placeholder="Share your thoughts..."
            />
          </div>
          
          {/* Submit Button */}
          <Button 
            variant="primary" 
            size="lg"
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < surveyQuestions.length || submitting}
            className="disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Submitting...' : 'Submit Feedback'}
          </Button>
          
          <p className="text-xs text-center text-muted-foreground">
            Your feedback helps us create better matches and experiences
          </p>
        </div>
        
        <BottomNav />
      </div>
    </div>
  );
}
