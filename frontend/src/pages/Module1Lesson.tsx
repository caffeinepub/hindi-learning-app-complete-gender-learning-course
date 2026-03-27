import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Module1LessonProps {
  onStartActivity: () => void;
  onBack: () => void;
}

export default function Module1Lesson({ onStartActivity, onBack }: Module1LessonProps) {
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
          Module 1: Understanding Gender in Hindi
        </h1>
        <p className="text-lg text-muted-foreground">
          Learn the basics of masculine and feminine nouns
        </p>
      </div>

      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 border-orange-200 dark:border-orange-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-700 dark:text-orange-400">
              <span className="text-3xl">🔵</span>
              Masculine Gender (पुल्लिंग)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              Masculine nouns in Hindi are called <strong>पुल्लिंग (pulling)</strong>. These typically refer to male persons, animals, or objects classified as masculine.
            </p>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Common Pattern:</h4>
              <p className="text-muted-foreground">
                Words ending in <strong>–आ</strong> are usually masculine
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('लड़का')}
                    className="hover:bg-orange-200 dark:hover:bg-orange-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <span className="text-2xl font-bold">लड़का</span>
                  <span className="text-muted-foreground">(boy)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('कमरा')}
                    className="hover:bg-orange-200 dark:hover:bg-orange-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <span className="text-2xl font-bold">कमरा</span>
                  <span className="text-muted-foreground">(room)</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950/20 dark:to-pink-900/20 border-pink-200 dark:border-pink-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-pink-700 dark:text-pink-400">
              <span className="text-3xl">🔴</span>
              Feminine Gender (स्त्रीलिंग)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              Feminine nouns in Hindi are called <strong>स्त्रीलिंग (striling)</strong>. These typically refer to female persons, animals, or objects classified as feminine.
            </p>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Common Pattern:</h4>
              <p className="text-muted-foreground">
                Words ending in <strong>–ई</strong> are usually feminine
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('लड़की')}
                    className="hover:bg-pink-200 dark:hover:bg-pink-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <span className="text-2xl font-bold">लड़की</span>
                  <span className="text-muted-foreground">(girl)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('साड़ी')}
                    className="hover:bg-pink-200 dark:hover:bg-pink-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <span className="text-2xl font-bold">साड़ी</span>
                  <span className="text-muted-foreground">(saree)</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Alert className="bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
          <AlertDescription className="text-purple-900 dark:text-purple-300">
            <strong>⚠️ Important Note:</strong> While these patterns are common, there are many exceptions in Hindi! Some words ending in –आ can be feminine, and some words ending in –ई can be masculine. Practice and exposure will help you learn these exceptions.
          </AlertDescription>
        </Alert>

        <div className="text-center pt-6">
          <Button
            onClick={onStartActivity}
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white border-0 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            Start Practice Activity
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
