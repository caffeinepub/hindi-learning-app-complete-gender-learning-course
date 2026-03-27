import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';

interface Module2LessonProps {
  onStartActivity: () => void;
  onBack: () => void;
}

export default function Module2Lesson({ onStartActivity, onBack }: Module2LessonProps) {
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
          Module 2: Gender Through Adjectives
        </h1>
        <p className="text-lg text-muted-foreground">
          विशेषणों के माध्यम से लिंग
        </p>
      </div>

      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-700 dark:text-purple-400">
              <span className="text-3xl">✨</span>
              Adjective-Noun Agreement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              In Hindi, adjectives must agree with the gender of the noun they describe. This means the adjective changes its form based on whether the noun is masculine or feminine.
            </p>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-3">Adjective Pairs:</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('बड़ा')}
                    className="hover:bg-purple-200 dark:hover:bg-purple-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-blue-600">बड़ा</span>
                    <span className="text-muted-foreground ml-2">(big - masculine)</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-pink-600">बड़ी</span>
                    <span className="text-muted-foreground ml-2">(big - feminine)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('अच्छा')}
                    className="hover:bg-purple-200 dark:hover:bg-purple-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-blue-600">अच्छा</span>
                    <span className="text-muted-foreground ml-2">(good - masculine)</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-pink-600">अच्छी</span>
                    <span className="text-muted-foreground ml-2">(good - feminine)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('छोटा')}
                    className="hover:bg-purple-200 dark:hover:bg-purple-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-blue-600">छोटा</span>
                    <span className="text-muted-foreground ml-2">(small - masculine)</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-pink-600">छोटी</span>
                    <span className="text-muted-foreground ml-2">(small - feminine)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('नया')}
                    className="hover:bg-purple-200 dark:hover:bg-purple-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-blue-600">नया</span>
                    <span className="text-muted-foreground ml-2">(new - masculine)</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-pink-600">नई</span>
                    <span className="text-muted-foreground ml-2">(new - feminine)</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-pink-50 dark:from-blue-950/20 dark:to-pink-900/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle>Examples in Context</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-blue-600">बड़ा लड़का</span>
                <span className="text-muted-foreground ml-2">(big boy - masculine)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-pink-600">बड़ी लड़की</span>
                <span className="text-muted-foreground ml-2">(big girl - feminine)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-blue-600">अच्छा कमरा</span>
                <span className="text-muted-foreground ml-2">(good room - masculine)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-pink-600">अच्छी साड़ी</span>
                <span className="text-muted-foreground ml-2">(good saree - feminine)</span>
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
            Start Matching Activity
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
