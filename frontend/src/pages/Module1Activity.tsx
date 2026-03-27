import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Volume2, Star } from 'lucide-react';
import { useSaveUserProgress } from '../hooks/useQueries';
import { toast } from 'sonner';

interface Module1ActivityProps {
  onBack: () => void;
  onComplete: () => void;
}

type Gender = 'masculine' | 'feminine';

interface NounCard {
  id: string;
  hindi: string;
  english: string;
  gender: Gender;
  image: string;
}

const nouns: NounCard[] = [
  { id: 'ladka', hindi: 'लड़का', english: 'boy', gender: 'masculine', image: '/assets/generated/ladka.dim_300x300.png' },
  { id: 'ladki', hindi: 'लड़की', english: 'girl', gender: 'feminine', image: '/assets/generated/ladki.dim_300x300.png' },
  { id: 'kamra', hindi: 'कमरा', english: 'room', gender: 'masculine', image: '/assets/generated/kamra.dim_300x300.png' },
  { id: 'saree', hindi: 'साड़ी', english: 'saree', gender: 'feminine', image: '/assets/generated/saree.dim_300x300.png' },
];

export default function Module1Activity({ onBack, onComplete }: Module1ActivityProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [startTime] = useState(Date.now());
  const saveProgress = useSaveUserProgress();

  const currentNoun = nouns[currentIndex];
  const progress = ((currentIndex + (hasAnswered ? 1 : 0)) / nouns.length) * 100;

  const playQuestionAudio = () => {
    console.log('Playing: यह क्या है?');
  };

  const playNounAudio = () => {
    console.log('Playing:', currentNoun.hindi);
  };

  const playFeedbackAudio = (isCorrect: boolean) => {
    if (isCorrect) {
      console.log('Playing: बहुत अच्छा! (Very good!)');
    } else {
      console.log('Playing: गलत। फिर से कोशिश करें। (Wrong. Try again.)');
    }
  };

  const handleGenderSelect = (gender: Gender) => {
    if (hasAnswered) return;

    setSelectedGender(gender);
    setTotalAttempts((prev) => prev + 1);

    const isCorrect = gender === currentNoun.gender;
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setHasAnswered(true);

    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
    }

    playFeedbackAudio(isCorrect);
  };

  const handleNext = () => {
    if (currentIndex < nouns.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedGender(null);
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
        moduleId: 'module1',
        activityId: 'module1-gender-identification',
        correctAnswers: BigInt(correctAnswers),
        totalAttempts: BigInt(totalAttempts),
        score: BigInt(stars),
        completionPercentage: BigInt(100),
        timeSpent: BigInt(timeSpent),
      });

      toast.success(`Module 1 completed! You earned ${stars} star${stars > 1 ? 's' : ''}!`, {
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
          Question {currentIndex + 1} of {nouns.length}
        </div>
      </div>

      <div className="mb-6">
        <Progress value={progress} className="h-3" />
      </div>

      <Card className="mb-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 border-purple-200 dark:border-purple-800">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <Button
              variant="outline"
              size="lg"
              onClick={playQuestionAudio}
              className="bg-white/80 dark:bg-gray-900/80 hover:bg-white dark:hover:bg-gray-900"
            >
              <Volume2 className="w-5 h-5 mr-2" />
              <span className="text-2xl font-bold">यह क्या है?</span>
              <span className="ml-3 text-muted-foreground">(What is this?)</span>
            </Button>
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative group">
              <img
                src={currentNoun.image}
                alt={currentNoun.english}
                className="w-64 h-64 object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={playNounAudio}
                className="absolute bottom-4 right-4 shadow-lg"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="text-center mb-6">
            <div className="text-4xl font-bold mb-2">{currentNoun.hindi}</div>
            <div className="text-lg text-muted-foreground">({currentNoun.english})</div>
          </div>

          <div className="flex gap-4 justify-center mb-6">
            <Button
              size="lg"
              onClick={() => handleGenderSelect('masculine')}
              disabled={hasAnswered}
              className={`px-8 py-6 text-lg ${
                selectedGender === 'masculine'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0'
              }`}
            >
              🔵 Masculine
            </Button>
            <Button
              size="lg"
              onClick={() => handleGenderSelect('feminine')}
              disabled={hasAnswered}
              className={`px-8 py-6 text-lg ${
                selectedGender === 'feminine'
                  ? feedback === 'correct'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white border-0'
              }`}
            >
              🔴 Feminine
            </Button>
          </div>

          {feedback && (
            <div className="text-center">
              {feedback === 'correct' ? (
                <div className="flex items-center justify-center gap-3 text-green-600 dark:text-green-400">
                  <img src="/assets/generated/correct-icon-transparent.dim_64x64.png" alt="Correct" className="w-12 h-12" />
                  <span className="text-2xl font-bold">Correct! बहुत अच्छा!</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 text-red-600 dark:text-red-400">
                  <img src="/assets/generated/incorrect-icon-transparent.dim_64x64.png" alt="Incorrect" className="w-12 h-12" />
                  <span className="text-2xl font-bold">
                    Incorrect. It's {currentNoun.gender === 'masculine' ? 'Masculine' : 'Feminine'}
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
            {currentIndex < nouns.length - 1 ? 'Next Question' : 'Complete Module'}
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
