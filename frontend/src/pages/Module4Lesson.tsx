import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';

interface Module4LessonProps {
  onStartActivity: () => void;
  onBack: () => void;
}

export default function Module4Lesson({ onStartActivity, onBack }: Module4LessonProps) {
  const playAudio = (text: string) => {
    console.log('Playing audio for:', text);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Button>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
          Module 4: Gender Through Verbs
        </h1>
        <p className="text-lg text-muted-foreground">
          क्रियाओं के माध्यम से लिंग
        </p>
      </div>

      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-100 dark:from-cyan-950/20 dark:to-blue-900/20 border-cyan-200 dark:border-cyan-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
              <span className="text-3xl">⚡</span>
              Subject-Verb Gender Agreement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              In Hindi, verbs must agree with the gender of the subject. The verb ending changes based on whether the subject is masculine or feminine.
            </p>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-3">Verb Ending Patterns:</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('बहता है')}
                    className="hover:bg-cyan-200 dark:hover:bg-cyan-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-blue-600">–ता है</span>
                    <span className="text-muted-foreground ml-2">(masculine subject)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('बहती है')}
                    className="hover:bg-cyan-200 dark:hover:bg-cyan-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-pink-600">–ती है</span>
                    <span className="text-muted-foreground ml-2">(feminine subject)</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-pink-50 dark:from-blue-950/20 dark:to-pink-900/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle>Examples with "to flow" (बहना)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-blue-600">नदी बहती है</span>
                <span className="text-muted-foreground ml-2">(The river flows - feminine)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-blue-600">पानी बहता है</span>
                <span className="text-muted-foreground ml-2">(The water flows - masculine)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-blue-600">लड़का आता है</span>
                <span className="text-muted-foreground ml-2">(The boy comes - masculine)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-pink-600">लड़की आती है</span>
                <span className="text-muted-foreground ml-2">(The girl comes - feminine)</span>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center pt-6">
          <Button
            onClick={onStartActivity}
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white border-0 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            Start Verb Activity
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
