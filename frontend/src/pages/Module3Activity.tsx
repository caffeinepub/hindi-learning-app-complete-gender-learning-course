import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Volume2, Star } from 'lucide-react';
import { useSaveUserProgress } from '../hooks/useQueries';
import { toast } from 'sonner';

interface Module3ActivityProps {
  onBack: () => void;
  onComplete: () => void;
}

interface PronounPair {
  id: string;
  noun: string;
  nounEnglish: string;
  correctPronoun: 'मेरा' | 'मेरी';
  image: string;
  gender: 'masculine' | 'feminine';
}

const pairs: PronounPair[] = [
  { id: '1', noun: 'कमरा', nounEnglish: 'room', correctPronoun: 'मेरा', image: '/assets/generated/kamra.dim_300x300.png', gender: 'masculine' },
  { id: '2', noun: 'साड़ी', nounEnglish: 'saree', correctPronoun: 'मेरी', image: '/assets/generated/saree.dim_300x300.png', gender: 'feminine' },
  { id: '3', noun: 'घर', nounEnglish: 'house', correctPronoun: 'मेरा', image: '/assets/generated/ghar-house.dim_300x300.png', gender: 'masculine' },
  { id: '4', noun: 'किताब', nounEnglish: 'book', correctPronoun: 'मेरी', image: '/assets/generated/kitab-book.dim_300x300.png', gender: 'feminine' },
];

export default function Module3Activity({ onBack, onComplete }: Module3ActivityProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPronoun, setSelectedPronoun] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [startTime] = useState(Date.now());
  const saveProgress = useSaveUserProgress();

  const currentPair = pairs[currentIndex];
  const progress = ((currentIndex + (hasAnswered ? 1 : 0)) / pairs.length) * 100;

  const playAudio = (text: string) => {
    console.log('Playing audio for:', text);
  };

  const handlePronounSelect = (pronoun: 'मेरा' | 'मेरी') => {
    if (hasAnswered) return;

    setSelectedPronoun(pronoun);
    setTotalAttempts((prev) => prev + 1);

    const isCorrect = pronoun === currentPair.correctPronoun;
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setHasAnswered(true);

    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
    }

    playAudio(isCorrect ? `${pronoun} ${currentPair.noun}` : 'गलत');
  };

  const handleNext = () => {
    if (currentIndex < pairs.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedPronoun(null);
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
        moduleId: 'module3',
        activityId: 'module3-pronoun-agreement',
        correctAnswers: BigInt(correctAnswers),
        totalAttempts: BigInt(totalAttempts),
        score: BigInt(stars),
        completionPercentage: BigInt(100),
        timeSpent: BigInt(timeSpent),
      });

      toast.success(`Module 3 completed! You earned ${stars} star${stars > 1 ? 's' : ''}!`, {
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
          Question {currentIndex + 1} of {pairs.length}
        </div>
      </div>

      <div className="mb-6">
        <Progress value={progress} className="h-3" />
      </div>

      <Card className="mb-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/20 dark:to-teal-950/20 border-green-200 dark:border-green-800">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Choose the Correct Possessive Pronoun</h3>
            <p className="text-muted-foreground">सही सर्वनाम चुनें</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative group">
              <img
                src={currentPair.image}
                alt={currentPair.nounEnglish}
                className="w-64 h-64 object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => playAudio(currentPair.noun)}
                className="absolute bottom-4 right-4 shadow-lg"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="text-center mb-6">
            <div className="text-lg text-muted-foreground mb-2">Complete the phrase:</div>
            <div className="text-4xl font-bold mb-2">
              <span className="text-purple-600">___</span> {currentPair.noun}
            </div>
            <div className="text-lg text-muted-foreground">(my {currentPair.nounEnglish})</div>
          </div>

          <div className="flex gap-4 justify-center mb-6">
            <Button
              size="lg"
              onClick={() => handlePronounSelect('मेरा')}
              disabled={hasAnswered}
              className={`px-8 py-6 text-lg ${
                selectedPronoun === 'मेरा'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0'
              }`}
            >
              <span className="text-2xl font-bold">मेरा</span>
            </Button>
            <Button
              size="lg"
              onClick={() => handlePronounSelect('मेरी')}
              disabled={hasAnswered}
              className={`px-8 py-6 text-lg ${
                selectedPronoun === 'मेरी'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white border-0'
              }`}
            >
              <span className="text-2xl font-bold">मेरी</span>
            </Button>
          </div>

          {feedback && (
            <div className="text-center">
              {feedback === 'correct' ? (
                <div className="flex items-center justify-center gap-3 text-green-600 dark:text-green-400">
                  <img src="/assets/generated/correct-icon-transparent.dim_64x64.png" alt="Correct" className="w-12 h-12" />
                  <span className="text-2xl font-bold">Excellent! {currentPair.correctPronoun} {currentPair.noun}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 text-red-600 dark:text-red-400">
                  <img src="/assets/generated/incorrect-icon-transparent.dim_64x64.png" alt="Incorrect" className="w-12 h-12" />
                  <span className="text-2xl font-bold">
                    Incorrect. It's {currentPair.correctPronoun} {currentPair.noun}
                  </span>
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
            {currentIndex < pairs.length - 1 ? 'Next Question' : 'Complete Module'}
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
