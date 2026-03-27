import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Star, Lock, CheckCircle2 } from 'lucide-react';
import { useGetCallerUserProfile, useGetActivityResults } from '../hooks/useQueries';

interface HomePageProps {
  onStartModule: (moduleId: string) => void;
}

interface Module {
  id: string;
  number: number;
  title: string;
  titleHindi: string;
  description: string;
  icon: string;
}

const modules: Module[] = [
  {
    id: 'module1',
    number: 1,
    title: 'Introduction to Gender in Hindi',
    titleHindi: 'हिंदी में लिंग का परिचय',
    description: 'Learn to identify masculine and feminine nouns',
    icon: '📚',
  },
  {
    id: 'module2',
    number: 2,
    title: 'Gender Through Adjectives',
    titleHindi: 'विशेषणों के माध्यम से लिंग',
    description: 'Match adjectives with nouns and understand agreement',
    icon: '✨',
  },
  {
    id: 'module3',
    number: 3,
    title: 'Gender Through Pronouns',
    titleHindi: 'सर्वनामों के माध्यम से लिंग',
    description: 'Master possessive pronoun agreement',
    icon: '👤',
  },
  {
    id: 'module4',
    number: 4,
    title: 'Gender Through Verbs',
    titleHindi: 'क्रियाओं के माध्यम से लिंग',
    description: 'Learn subject-verb gender agreement',
    icon: '⚡',
  },
  {
    id: 'module5',
    number: 5,
    title: 'Rules & Exceptions',
    titleHindi: 'नियम और अपवाद',
    description: 'Sort rules and exceptions in a fun game',
    icon: '🎯',
  },
];

export default function HomePage({ onStartModule }: HomePageProps) {
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: activityResults = [] } = useGetActivityResults();

  const getModuleCompletion = (moduleId: string): number => {
    const moduleActivities = activityResults.filter(r => r.activityId.startsWith(moduleId));
    if (moduleActivities.length === 0) return 0;
    
    // Each module has activities, consider module complete if any activity is done
    return moduleActivities.length > 0 ? 100 : 0;
  };

  const isModuleUnlocked = (moduleNumber: number): boolean => {
    if (moduleNumber === 1) return true;
    const previousModule = modules.find(m => m.number === moduleNumber - 1);
    if (!previousModule) return false;
    return getModuleCompletion(previousModule.id) === 100;
  };

  const totalScore = userProfile ? Number(userProfile.progress.totalScore) : 0;
  const completedModules = modules.filter(m => getModuleCompletion(m.id) === 100).length;
  const overallProgress = (completedModules / modules.length) * 100;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
          Hindi Gender Learning Course
        </h1>
        <p className="text-xl text-muted-foreground">
          हिंदी व्याकरण लिंग पाठ्यक्रम
        </p>
        <p className="text-lg text-muted-foreground mt-2">
          Master grammatical gender through 5 interactive modules
        </p>
      </div>

      {userProfile && (
        <Card className="mb-8 bg-gradient-to-br from-orange-50 to-pink-50 dark:from-orange-950/20 dark:to-pink-950/20 border-orange-200 dark:border-orange-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-orange-600" />
              Your Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Course Completion</span>
                <span className="font-medium">{overallProgress.toFixed(0)}%</span>
              </div>
              <Progress value={overallProgress} className="h-3" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-sm">
                  <strong>{completedModules}</strong> of {modules.length} modules completed
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-sm">
                  <strong>{totalScore}</strong> total stars earned
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {modules.map((module) => {
          const isUnlocked = isModuleUnlocked(module.number);
          const completion = getModuleCompletion(module.id);
          const isCompleted = completion === 100;

          return (
            <Card
              key={module.id}
              className={`hover:shadow-lg transition-all ${
                !isUnlocked
                  ? 'opacity-60 cursor-not-allowed'
                  : 'cursor-pointer hover:scale-105'
              } ${
                isCompleted
                  ? 'border-green-500 dark:border-green-700 bg-green-50/50 dark:bg-green-950/20'
                  : ''
              }`}
              onClick={() => isUnlocked && onStartModule(module.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-4xl">{module.icon}</span>
                  {!isUnlocked && <Lock className="w-5 h-5 text-muted-foreground" />}
                  {isCompleted && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                </div>
                <CardTitle className="text-lg">
                  Module {module.number}: {module.title}
                </CardTitle>
                <CardDescription className="text-sm">{module.titleHindi}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
                {isUnlocked ? (
                  <Button
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white border-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      onStartModule(module.id);
                    }}
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    {isCompleted ? 'Review Module' : 'Start Module'}
                  </Button>
                ) : (
                  <Button className="w-full" disabled>
                    <Lock className="w-4 h-4 mr-2" />
                    Complete Module {module.number - 1} First
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 border-purple-200 dark:border-purple-800">
        <CardHeader>
          <CardTitle>Course Features</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid md:grid-cols-2 gap-3 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold">•</span>
              <span>Interactive drag-and-drop activities</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-600 font-bold">•</span>
              <span>Native Hindi audio pronunciation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 font-bold">•</span>
              <span>Immediate feedback and corrections</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>Progressive difficulty levels</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold">•</span>
              <span>Comprehensive rules and exceptions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-600 font-bold">•</span>
              <span>Star-based scoring system</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
