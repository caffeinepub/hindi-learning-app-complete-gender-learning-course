import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Module5LessonProps {
  onStartActivity: () => void;
  onBack: () => void;
}

export default function Module5Lesson({ onStartActivity, onBack }: Module5LessonProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Button>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
          Module 5: Rules & Exceptions
        </h1>
        <p className="text-lg text-muted-foreground">
          नियम और अपवाद
        </p>
      </div>

      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-amber-50 to-yellow-100 dark:from-amber-950/20 dark:to-yellow-900/20 border-amber-200 dark:border-amber-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <span className="text-3xl">🎯</span>
              Understanding Exceptions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              While Hindi has general rules for gender, there are many important exceptions. Learning these exceptions is crucial for mastering Hindi grammar.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-pink-50 dark:from-blue-950/20 dark:to-pink-900/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle>Common Exception Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2 text-pink-600">Rivers (नदियाँ) - Usually Feminine</h4>
              <p className="text-muted-foreground">
                Most rivers are feminine: <strong>गंगा, यमुना, नर्मदा</strong>
              </p>
              <p className="text-sm text-amber-600 mt-1">
                Exception: <strong>ब्रह्मपुत्र</strong> (masculine)
              </p>
            </div>

            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2 text-blue-600">Water-related Words</h4>
              <p className="text-muted-foreground">
                <strong>पानी</strong> (water) - masculine, despite ending in –ई
              </p>
            </div>

            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2 text-blue-600">People Words</h4>
              <p className="text-muted-foreground">
                <strong>आदमी</strong> (man) - masculine, despite ending in –ई
              </p>
            </div>

            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2 text-pink-600">Body Parts</h4>
              <p className="text-muted-foreground">
                Many body parts are feminine: <strong>नाक, आँख, जीभ</strong>
              </p>
            </div>
          </CardContent>
        </Card>

        <Alert className="bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
          <AlertDescription className="text-purple-900 dark:text-purple-300">
            <strong>💡 Learning Tip:</strong> The best way to master exceptions is through practice and exposure. Don't worry about memorizing everything at once—you'll naturally learn these patterns as you practice more!
          </AlertDescription>
        </Alert>

        <div className="text-center pt-6">
          <Button
            onClick={onStartActivity}
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white border-0 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            Start Sorting Game
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
