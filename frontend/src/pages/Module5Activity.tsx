import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Star, Volume2 } from 'lucide-react';
import { useSaveUserProgress } from '../hooks/useQueries';
import { toast } from 'sonner';

interface Module5ActivityProps {
  onBack: () => void;
  onComplete: () => void;
}

interface SortingCard {
  id: string;
  word: string;
  wordEnglish: string;
  isException: boolean;
  category: string;
  explanation: string;
  image?: string;
}

const cards: SortingCard[] = [
  { 
    id: '1', 
    word: 'नदी', 
    wordEnglish: 'river', 
    isException: false, 
    category: 'Regular Rule', 
    explanation: 'Ends in –ई, feminine (regular rule)',
    image: '/assets/generated/nadi-river-card.dim_200x150.png'
  },
  { 
    id: '2', 
    word: 'पानी', 
    wordEnglish: 'water', 
    isException: true, 
    category: 'Exception', 
    explanation: 'Ends in –ई but masculine (exception to the rule)',
    image: '/assets/generated/paani-water-card.dim_200x150.png'
  },
  { 
    id: '3', 
    word: 'ब्रह्मपुत्र', 
    wordEnglish: 'Brahmaputra river', 
    isException: true, 
    category: 'Exception', 
    explanation: 'River name but masculine (exception - most rivers are feminine)',
    image: '/assets/generated/brahmaputra-card.dim_200x150.png'
  },
  { 
    id: '4', 
    word: 'आदमी', 
    wordEnglish: 'man', 
    isException: true, 
    category: 'Exception', 
    explanation: 'Ends in –ई but masculine (exception to the rule)',
    image: '/assets/generated/aadmi-man-card.dim_200x150.png'
  },
  { 
    id: '5', 
    word: 'लड़का', 
    wordEnglish: 'boy', 
    isException: false, 
    category: 'Regular Rule', 
    explanation: 'Ends in –आ, masculine (regular rule)',
    image: '/assets/generated/ladka.dim_300x300.png'
  },
  { 
    id: '6', 
    word: 'लड़की', 
    wordEnglish: 'girl', 
    isException: false, 
    category: 'Regular Rule', 
    explanation: 'Ends in –ई, feminine (regular rule)',
    image: '/assets/generated/ladki.dim_300x300.png'
  },
  { 
    id: '7', 
    word: 'रात', 
    wordEnglish: 'night', 
    isException: false, 
    category: 'Regular Rule', 
    explanation: 'Ends in consonant, feminine (common pattern)',
    image: '/assets/generated/raat-night.dim_300x300.png'
  },
  { 
    id: '8', 
    word: 'सूर्य', 
    wordEnglish: 'sun', 
    isException: false, 
    category: 'Regular Rule', 
    explanation: 'Celestial body, masculine (regular pattern)',
    image: '/assets/generated/surya-sun.dim_300x300.png'
  },
  { 
    id: '9', 
    word: 'कुर्सी', 
    wordEnglish: 'chair', 
    isException: false, 
    category: 'Regular Rule', 
    explanation: 'Ends in –ई, feminine (regular rule)',
    image: '/assets/generated/kursi-chair.dim_300x300.png'
  },
];

export default function Module5Activity({ onBack, onComplete }: Module5ActivityProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [startTime] = useState(Date.now());
  const saveProgress = useSaveUserProgress();

  const currentCard = cards[currentIndex];
  const progress = ((currentIndex + (hasAnswered ? 1 : 0)) / cards.length) * 100;

  const playAudio = (text: string) => {
    console.log('Playing audio for:', text);
  };

  const handleCategorySelect = (category: 'Regular Rule' | 'Exception') => {
    if (hasAnswered) return;

    setSelectedCategory(category);
    setTotalAttempts((prev) => prev + 1);

    const isCorrect = 
      (category === 'Exception' && currentCard.isException) ||
      (category === 'Regular Rule' && !currentCard.isException);
    
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setHasAnswered(true);

    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
      playAudio(`${currentCard.word} - ${currentCard.category}`);
    } else {
      playAudio('गलत');
    }
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedCategory(null);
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
        moduleId: 'module5',
        activityId: 'module5-rules-exceptions',
        correctAnswers: BigInt(correctAnswers),
        totalAttempts: BigInt(totalAttempts),
        score: BigInt(stars),
        completionPercentage: BigInt(100),
        timeSpent: BigInt(timeSpent),
      });

      toast.success(`🎉 Course Complete! You earned ${stars} star${stars > 1 ? 's' : ''}!`, {
        description: `Congratulations! You've mastered Hindi gender with ${accuracy.toFixed(0)}% accuracy!`,
        duration: 5000,
      });

      setTimeout(() => {
        onComplete();
      }, 3000);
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
          Card {currentIndex + 1} of {cards.length}
        </div>
      </div>

      <div className="mb-6">
        <Progress value={progress} className="h-3" />
      </div>

      <Card className="mb-6 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border-amber-200 dark:border-amber-800">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Sort: Rule or Exception?</h3>
            <p className="text-muted-foreground">नियम या अपवाद?</p>
          </div>

          <div className="flex justify-center mb-8">
            <Card className="w-96 bg-white dark:bg-gray-900 shadow-2xl border-4 border-amber-300 dark:border-amber-700">
              <CardContent className="p-8 text-center">
                {currentCard.image && (
                  <div className="mb-4 flex justify-center">
                    <img 
                      src={currentCard.image} 
                      alt={currentCard.wordEnglish}
                      className="w-48 h-36 object-cover rounded-lg"
                    />
                  </div>
                )}
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="text-5xl font-bold text-amber-700 dark:text-amber-400">
                    {currentCard.word}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio(currentCard.word)}
                    className="hover:bg-amber-200 dark:hover:bg-amber-900/30"
                  >
                    <Volume2 className="w-5 h-5" />
                  </Button>
                </div>
                <div className="text-xl text-muted-foreground">
                  ({currentCard.wordEnglish})
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-4 justify-center mb-6">
            <Button
              size="lg"
              onClick={() => handleCategorySelect('Regular Rule')}
              disabled={hasAnswered}
              className={`px-8 py-8 text-lg flex flex-col gap-2 ${
                selectedCategory === 'Regular Rule'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0'
              }`}
            >
              <span className="text-3xl">📏</span>
              <span className="text-xl font-bold">Regular Rule</span>
              <span className="text-sm opacity-90">नियमित नियम</span>
            </Button>
            <Button
              size="lg"
              onClick={() => handleCategorySelect('Exception')}
              disabled={hasAnswered}
              className={`px-8 py-8 text-lg flex flex-col gap-2 ${
                selectedCategory === 'Exception'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white border-0'
              }`}
            >
              <span className="text-3xl">⚠️</span>
              <span className="text-xl font-bold">Exception</span>
              <span className="text-sm opacity-90">अपवाद</span>
            </Button>
          </div>

          {feedback && (
            <div className="text-center">
              {feedback === 'correct' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-3 text-green-600 dark:text-green-400">
                    <img src="/assets/generated/correct-icon-transparent.dim_64x64.png" alt="Correct" className="w-12 h-12" />
                    <span className="text-2xl font-bold">Correct! शाबाश!</span>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-lg p-4 mt-3">
                    <p className="text-lg font-semibold text-green-800 dark:text-green-300 mb-1">
                      {currentCard.word} is a {currentCard.category}
                    </p>
                    <p className="text-muted-foreground">{currentCard.explanation}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-3 text-red-600 dark:text-red-400">
                    <img src="/assets/generated/incorrect-icon-transparent.dim_64x64.png" alt="Incorrect" className="w-12 h-12" />
                    <span className="text-2xl font-bold">Not quite!</span>
                  </div>
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-lg p-4 mt-3">
                    <p className="text-lg font-semibold text-red-800 dark:text-red-300 mb-1">
                      {currentCard.word} is a <strong>{currentCard.category}</strong>
                    </p>
                    <p className="text-muted-foreground">{currentCard.explanation}</p>
                  </div>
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
            {currentIndex < cards.length - 1 ? 'Next Card' : 'Complete Course! 🎉'}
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
