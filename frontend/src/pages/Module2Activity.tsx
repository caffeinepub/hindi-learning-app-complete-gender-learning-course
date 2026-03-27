import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Volume2, Star, GripVertical } from 'lucide-react';
import { useSaveUserProgress } from '../hooks/useQueries';
import { toast } from 'sonner';

interface Module2ActivityProps {
  onBack: () => void;
  onComplete: () => void;
}

interface AdjectiveNounPair {
  id: string;
  noun: string;
  nounEnglish: string;
  correctAdjective: string;
  correctAdjectiveEnglish: string;
  image: string;
  gender: 'masculine' | 'feminine';
}

const pairs: AdjectiveNounPair[] = [
  { id: '1', noun: 'लड़का', nounEnglish: 'boy', correctAdjective: 'बड़ा', correctAdjectiveEnglish: 'big', image: '/assets/generated/ladka.dim_300x300.png', gender: 'masculine' },
  { id: '2', noun: 'लड़की', nounEnglish: 'girl', correctAdjective: 'बड़ी', correctAdjectiveEnglish: 'big', image: '/assets/generated/ladki.dim_300x300.png', gender: 'feminine' },
  { id: '3', noun: 'घर', nounEnglish: 'house', correctAdjective: 'अच्छा', correctAdjectiveEnglish: 'good', image: '/assets/generated/ghar-house.dim_300x300.png', gender: 'masculine' },
  { id: '4', noun: 'किताब', nounEnglish: 'book', correctAdjective: 'अच्छी', correctAdjectiveEnglish: 'good', image: '/assets/generated/kitab-book.dim_300x300.png', gender: 'feminine' },
  { id: '5', noun: 'कमरा', nounEnglish: 'room', correctAdjective: 'नया', correctAdjectiveEnglish: 'new', image: '/assets/generated/kamra.dim_300x300.png', gender: 'masculine' },
  { id: '6', noun: 'साड़ी', nounEnglish: 'saree', correctAdjective: 'नई', correctAdjectiveEnglish: 'new', image: '/assets/generated/saree.dim_300x300.png', gender: 'feminine' },
];

const adjectives = [
  { text: 'बड़ा', english: 'big (m)', gender: 'masculine' as const, image: '/assets/generated/bada-adjective.dim_200x150.png' },
  { text: 'बड़ी', english: 'big (f)', gender: 'feminine' as const, image: '/assets/generated/badi-adjective.dim_200x150.png' },
  { text: 'अच्छा', english: 'good (m)', gender: 'masculine' as const, image: '/assets/generated/accha-adjective.dim_200x150.png' },
  { text: 'अच्छी', english: 'good (f)', gender: 'feminine' as const, image: '/assets/generated/acchi-adjective.dim_200x150.png' },
  { text: 'नया', english: 'new (m)', gender: 'masculine' as const, image: '/assets/generated/naya-adjective.dim_200x150.png' },
  { text: 'नई', english: 'new (f)', gender: 'feminine' as const, image: '/assets/generated/nayi-adjective.dim_200x150.png' },
  { text: 'छोटा', english: 'small (m)', gender: 'masculine' as const, image: '/assets/generated/chota-adjective.dim_200x150.png' },
  { text: 'छोटी', english: 'small (f)', gender: 'feminine' as const, image: '/assets/generated/choti-adjective.dim_200x150.png' },
];

export default function Module2Activity({ onBack, onComplete }: Module2ActivityProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAdjective, setSelectedAdjective] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [startTime] = useState(Date.now());
  const [draggedAdjective, setDraggedAdjective] = useState<string | null>(null);
  const saveProgress = useSaveUserProgress();

  const currentPair = pairs[currentIndex];
  const progress = ((currentIndex + (hasAnswered ? 1 : 0)) / pairs.length) * 100;

  const playAudio = (text: string) => {
    console.log('Playing audio for:', text);
  };

  const handleDragStart = (adjective: string) => {
    setDraggedAdjective(adjective);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedAdjective && !hasAnswered) {
      handleAdjectiveSelect(draggedAdjective);
    }
    setDraggedAdjective(null);
  };

  const handleAdjectiveSelect = (adjective: string) => {
    if (hasAnswered) return;

    setSelectedAdjective(adjective);
    setTotalAttempts((prev) => prev + 1);

    const isCorrect = adjective === currentPair.correctAdjective;
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setHasAnswered(true);

    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
      playAudio(`${adjective} ${currentPair.noun}`);
    } else {
      playAudio('गलत');
    }
  };

  const handleNext = () => {
    if (currentIndex < pairs.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAdjective(null);
      setFeedback(null);
      setHasAnswered(false);
      setDraggedAdjective(null);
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
        moduleId: 'module2',
        activityId: 'module2-adjective-matching',
        correctAnswers: BigInt(correctAnswers),
        totalAttempts: BigInt(totalAttempts),
        score: BigInt(stars),
        completionPercentage: BigInt(100),
        timeSpent: BigInt(timeSpent),
      });

      toast.success(`Module 2 completed! You earned ${stars} star${stars > 1 ? 's' : ''}!`, {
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
    <div className="max-w-5xl mx-auto">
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

      <Card className="mb-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 border-purple-200 dark:border-purple-800">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Drag the Correct Adjective to the Noun</h3>
            <p className="text-muted-foreground">विशेषण को संज्ञा से मिलाएं</p>
          </div>

          <div className="flex justify-center mb-8">
            <div 
              className={`relative group transition-all ${draggedAdjective ? 'ring-4 ring-purple-400 ring-opacity-50' : ''}`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <img
                src={currentPair.image}
                alt={currentPair.nounEnglish}
                className="w-72 h-72 object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => playAudio(currentPair.noun)}
                className="absolute bottom-4 right-4 shadow-lg"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
              {selectedAdjective && (
                <div className="absolute top-4 left-4 bg-white/95 dark:bg-gray-900/95 rounded-lg px-4 py-2 shadow-lg">
                  <span className="text-2xl font-bold">{selectedAdjective}</span>
                </div>
              )}
            </div>
          </div>

          <div className="text-center mb-6">
            <div className="text-4xl font-bold mb-2">{currentPair.noun}</div>
            <div className="text-lg text-muted-foreground">({currentPair.nounEnglish})</div>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-6">
            {adjectives.map((adj) => (
              <div
                key={adj.text}
                draggable={!hasAnswered}
                onDragStart={() => handleDragStart(adj.text)}
                onClick={() => !hasAnswered && handleAdjectiveSelect(adj.text)}
                className={`cursor-pointer transition-all ${
                  hasAnswered ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:shadow-lg'
                } ${
                  selectedAdjective === adj.text
                    ? feedback === 'correct'
                      ? 'ring-4 ring-green-500'
                      : 'ring-4 ring-red-500'
                    : ''
                }`}
              >
                <Card className={`${
                  adj.gender === 'masculine'
                    ? 'bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 border-blue-300'
                    : 'bg-gradient-to-br from-pink-100 to-pink-200 dark:from-pink-900/40 dark:to-pink-800/40 border-pink-300'
                }`}>
                  <CardContent className="p-3 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <GripVertical className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="text-xl font-bold mb-1">{adj.text}</div>
                    <div className="text-xs text-muted-foreground">{adj.english}</div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {feedback && (
            <div className="text-center">
              {feedback === 'correct' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-3 text-green-600 dark:text-green-400">
                    <img src="/assets/generated/correct-icon-transparent.dim_64x64.png" alt="Correct" className="w-12 h-12" />
                    <span className="text-2xl font-bold">Perfect! बहुत अच्छा!</span>
                  </div>
                  <p className="text-lg font-semibold text-purple-700 dark:text-purple-400">
                    {currentPair.correctAdjective} {currentPair.noun}
                  </p>
                  <p className="text-muted-foreground">
                    ({currentPair.correctAdjectiveEnglish} {currentPair.nounEnglish})
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-3 text-red-600 dark:text-red-400">
                    <img src="/assets/generated/incorrect-icon-transparent.dim_64x64.png" alt="Incorrect" className="w-12 h-12" />
                    <span className="text-2xl font-bold">Not quite!</span>
                  </div>
                  <p className="text-lg font-semibold">
                    The correct answer is <span className="text-purple-700 dark:text-purple-400">{currentPair.correctAdjective}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {currentPair.noun} is {currentPair.gender}, so we use {currentPair.correctAdjective}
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
