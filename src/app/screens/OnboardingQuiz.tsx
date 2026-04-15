import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';

const quizQuestions = [
  {
    id: 1,
    question: "What's your ideal social vibe?",
    options: ['Chill Coffee', 'Game Night', 'Trivia', 'Outdoor Walk', 'Dinner', 'Live Music'],
  },
  {
    id: 2,
    question: "What group size feels most comfortable?",
    options: ['3 people', '4 people', '5 people', '6 people'],
  },
  {
    id: 3,
    question: "How would you describe your energy level?",
    options: ['Quiet & Reserved', 'Balanced', 'Outgoing & Social'],
  },
  {
    id: 4,
    question: "What's your main social goal?",
    options: ['Meet new people', 'Deeper conversations', 'Low-pressure first meeting', 'Have fun together'],
  },
  {
    id: 5,
    question: "When are you typically available?",
    options: ['Weekday Afternoons', 'Weekday Evenings', 'Weekend Days', 'Weekend Evenings'],
  },
];

export default function OnboardingQuiz() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  
  const currentQuestion = quizQuestions[currentStep];
  const progress = ((currentStep + 1) / quizQuestions.length) * 100;
  
  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: answer });
  };
  
  const handleNext = async () => {
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Last question — submit quiz answers to backend
      setSubmitting(true);
      try {
        const userId = localStorage.getItem('matchcircle_user_id');
        await fetch('/api/quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_id: userId,
            answers: Object.fromEntries(
              Object.entries(answers).map(([k, v]) => [String(k), v])
            ),
          }),
        });
      } catch (_) {
        // Backend unavailable — continue anyway
      } finally {
        setSubmitting(false);
        navigate('/matching');
      }
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate(-1);
    }
  };
  
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-card border-b border-border p-4">
          <button onClick={handleBack} className="mb-4">
            <ArrowLeft size={24} />
          </button>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Question {currentStep + 1} of {quizQuestions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
        
        {/* Question */}
        <div className="p-6 space-y-8">
          <h2 className="text-2xl text-center">{currentQuestion.question}</h2>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                  answers[currentQuestion.id] === option
                    ? 'bg-primary/10 border-primary text-primary'
                    : 'bg-card border-border hover:border-primary/50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          
          <Button 
            variant="primary" 
            size="lg"
            onClick={handleNext}
            disabled={!answers[currentQuestion.id] || submitting}
            className="mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting
              ? 'Finding your circle...'
              : currentStep < quizQuestions.length - 1
              ? 'Next'
              : 'Finish'}
          </Button>
        </div>
      </div>
    </div>
  );
}
