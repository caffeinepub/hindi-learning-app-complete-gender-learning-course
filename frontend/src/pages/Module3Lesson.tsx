import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';

interface Module3LessonProps {
  onStartActivity: () => void;
  onBack: () => void;
}

export default function Module3Lesson({ onStartActivity, onBack }: Module3LessonProps) {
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
          Module 3: Gender Through Pronouns
        </h1>
        <p className="text-lg text-muted-foreground">
          सर्वनामों के माध्यम से लिंग
        </p>
      </div>

      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-green-50 to-teal-100 dark:from-green-950/20 dark:to-teal-900/20 border-green-200 dark:border-green-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <span className="text-3xl">👤</span>
              Possessive Pronoun Agreement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              In Hindi, possessive pronouns like "my" (मेरा/मेरी) must agree with the gender of the noun they modify, not the gender of the possessor.
            </p>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-4">
              <h4 className="font-semibold mb-3">Possessive Pronoun Forms:</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('मेरा')}
                    className="hover:bg-green-200 dark:hover:bg-green-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-blue-600">मेरा</span>
                    <span className="text-muted-foreground ml-2">(my - with masculine nouns)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => playAudio('मेरी')}
                    className="hover:bg-green-200 dark:hover:bg-green-900/30"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <span className="text-xl font-bold text-pink-600">मेरी</span>
                    <span className="text-muted-foreground ml-2">(my - with feminine nouns)</span>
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
                <span className="font-bold text-blue-600">मेरा कमरा</span>
                <span className="text-muted-foreground ml-2">(my room - masculine noun)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-pink-600">मेरी साड़ी</span>
                <span className="text-muted-foreground ml-2">(my saree - feminine noun)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-blue-600">मेरा घर</span>
                <span className="text-muted-foreground ml-2">(my house - masculine noun)</span>
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-900/50 rounded-lg p-3">
              <p className="text-lg">
                <span className="font-bold text-pink-600">मेरी किताब</span>
                <span className="text-muted-foreground ml-2">(my book - feminine noun)</span>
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
            Start Pronoun Activity
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
