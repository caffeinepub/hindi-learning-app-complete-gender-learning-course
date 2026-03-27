import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Volume2, Star } from 'lucide-react';
import { useSaveUserProgress } from '../hooks/useQueries';
import { toast } from 'sonner';

interface Module4ActivityProps {
  onBack: () => void;
  onComplete: () => void;
}

interface VerbQuestion {
  id: string;
  subject: string;
  subjectEnglish: string;
  verb: string;
  verbEnglish: string;
  correctEnding: 'ता है' | 'ती है';
  gender: 'masculine' | 'feminine';
  image: string;
  animated?: boolean;
}

const questions: VerbQuestion[] = [
  { id: '1', subject: 'नदी', subjectEnglish: 'river', verb: 'बह', verbEnglish: 'flows', correctEnding: 'ती है', gender: 'feminine', image: '/assets/generated/river-flowing.dim_400x300.png', animated: true },
  { id: '2', subject: 'लड़का', subjectEnglish: 'boy', verb: 'आ', verbEnglish: 'comes', correctEnding: 'ता है', gender: 'masculine', image: '/assets/generated/ladka.dim_300x300.png' },
  { id: '3', subject: 'लड़की', subjectEnglish: 'girl', verb: 'आ', verbEnglish: 'comes', correctEnding: 'ती है', gender: 'feminine', image: '/assets/generated/ladki.dim_300x300.png' },
  { id: '4', subject: 'पानी', subjectEnglish: 'water', verb: 'बह', verbEnglish: 'flows', correctEnding: 'ता है', gender: 'masculine', image: '/assets/generated/paani-water-card.dim_200x150.png', animated: true },
];

export default function Module4Activity({ onBack, onComplete }: Module4ActivityProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedEnding, setSelectedEnding] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [startTime] = useState(Date.now());
  const [animationPhase, setAnimationPhase] = useState(0);
  const saveProgress = useSaveUserProgress();

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + (hasAnswered ? 1 : 0)) / questions.length) * 100;

  useEffect(() => {
    if (currentQuestion.animated) {
      const interval = setInterval(() => {
        setAnimationPhase((prev) => (prev + 1) % 3);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentQuestion.animated]);

  const playAudio = (text: string) => {
    console.log('Playing audio for:', text);
  };

  const handleEndingSelect = (ending: 'ता है' | 'ती है') => {
    if (hasAnswered) return;

    setSelectedEnding(ending);
    setTotalAttempts((prev) => prev + 1);

    const isCorrect = ending === currentQuestion.correctEnding;
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setHasAnswered(true);

    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
      playAudio(`${currentQuestion.subject} ${currentQuestion.verb}${ending}`);
    } else {
      playAudio('गलत');
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedEnding(null);
      setFeedback(null);
      setHasAnswered(false);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    const accuracy = (correctAnswers / totalAttempts) * 100;
    let stars = 1;
    if (accuracy >= 90) stars = 3;
    else if (accuracy >= 70) stars = 2;

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    try {
      await saveProgress.mutateAsync({
        moduleId: 'module4',
        activityId: 'module4-verb-agreement',
        correctAnswers: BigInt(correctAnswers),
        totalAttempts: BigInt(totalAttempts),
        score: BigInt(stars),
        completionPercentage: BigInt(100),
        timeSpent: BigInt(timeSpent),
      });

      toast.success(`Module 4 completed! You earned ${stars} star${stars > 1 ? 's' : ''}!`, {
        description: `Accuracy: ${accuracy.toFixed(0)}%`,
      });

      setTimeout(() => {
        onComplete();
      }, 2000);
    } catch (error) {
      console.error('Failed to save progress:', error);
      toast.error('Failed to save progress. Please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Lesson
        </Button>
        <div className="text-sm text-muted-foreground">
          Question {currentIndex + 1} of {questions.length}
        </div>
      </div>

      <div className="mb-6">
        <Progress value={progress} className="h-3" />
      </div>

      <Card className="mb-6 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 border-cyan-200 dark:border-cyan-800">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Choose the Correct Verb Ending</h3>
            <p className="text-muted-foreground">सही क्रिया का अंत चुनें</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className={`relative ${currentQuestion.animated ? 'overflow-hidden' : ''}`}>
                <img
                  src={currentQuestion.image}
                  alt={currentQuestion.subjectEnglish}
                  className={`w-80 h-64 object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800 ${
                    currentQuestion.animated ? 'transition-transform duration-1000' : ''
                  }`}
                  style={
                    currentQuestion.animated
                      ? {
                          transform: `translateX(${animationPhase * 5}px)`,
                        }
                      : undefined
                  }
                />
                {currentQuestion.animated && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div
                      className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60"
                      style={{
                        transform: `translateY(-50%) scaleX(${0.8 + animationPhase * 0.1})`,
                        transition: 'transform 1s ease-in-out',
                      }}
                    />
                  </div>
                )}
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => playAudio(currentQuestion.subject)}
                className="absolute bottom-4 right-4 shadow-lg"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="text-center mb-6">
            <div className="text-lg text-muted-foreground mb-2">Complete the sentence:</div>
            <div className="text-4xl font-bold mb-2">
              {currentQuestion.subject} {currentQuestion.verb}
              <span className="text-purple-600">___</span>
            </div>
            <div className="text-lg text-muted-foreground">
              (The {currentQuestion.subjectEnglish} {currentQuestion.verbEnglish})
            </div>
          </div>

          <div className="flex gap-4 justify-center mb-6">
            <Button
              size="lg"
              onClick={() => handleEndingSelect('ता है')}
              disabled={hasAnswered}
              className={`px-8 py-6 text-lg ${
                selectedEnding === 'ता है'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0'
              }`}
            >
              <span className="text-2xl font-bold">ता है</span>
            </Button>
            <Button
              size="lg"
              onClick={() => handleEndingSelect('ती है')}
              disabled={hasAnswered}
              className={`px-8 py-6 text-lg ${
                selectedEnding === 'ती है'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white border-0'
              }`}
            >
              <span className="text-2xl font-bold">ती है</span>
            </Button>
          </div>

          {feedback && (
            <div className="text-center">
              {feedback === 'correct' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-3 text-green-600 dark:text-green-400">
                    <img src="/assets/generated/correct-icon-transparent.dim_64x64.png" alt="Correct" className="w-12 h-12" />
                    <span className="text-2xl font-bold">Perfect! शाबाश!</span>
                  </div>
                  <p className="text-lg font-semibold text-cyan-700 dark:text-cyan-400">
                    {currentQuestion.subject} {currentQuestion.verb}{currentQuestion.correctEnding}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-3 text-red-600 dark:text-red-400">
                    <img src="/assets/generated/incorrect-icon-transparent.dim_64x64.png" alt="Incorrect" className="w-12 h-12" />
                    <span className="text-2xl font-bold">Not quite!</span>
                  </div>
                  <p className="text-lg font-semibold">
                    The correct answer is {currentQuestion.verb}{currentQuestion.correctEnding}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {currentQuestion.subject} is {currentQuestion.gender}, so we use {currentQuestion.correctEnding}
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {hasAnswered && (
        <div className="text-center">
          <Button
            onClick={handleNext}
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white border-0 text-lg px-8 py-6"
          >
            {currentIndex < questions.length - 1 ? 'Next Question' : 'Complete Module'}
          </Button>
        </div>
      )}

      <div className="mt-8 text-center">
        <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 border border-border/50">
          <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          <span className="font-medium">
            Score: {correctAnswers} / {totalAttempts}
          </span>
        </div>
      </div>
    </div>
  );
}
