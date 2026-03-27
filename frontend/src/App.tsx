import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Module1Lesson from './pages/Module1Lesson';
import Module1Activity from './pages/Module1Activity';
import Module2Lesson from './pages/Module2Lesson';
import Module2Activity from './pages/Module2Activity';
import Module3Lesson from './pages/Module3Lesson';
import Module3Activity from './pages/Module3Activity';
import Module4Lesson from './pages/Module4Lesson';
import Module4Activity from './pages/Module4Activity';
import Module5Lesson from './pages/Module5Lesson';
import Module5Activity from './pages/Module5Activity';
import ProfileSetupModal from './components/ProfileSetupModal';
import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';

type AppView = 
  | 'home' 
  | 'module1-lesson' 
  | 'module1-activity'
  | 'module2-lesson'
  | 'module2-activity'
  | 'module3-lesson'
  | 'module3-activity'
  | 'module4-lesson'
  | 'module4-activity'
  | 'module5-lesson'
  | 'module5-activity';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [currentView, setCurrentView] = useState<AppView>('home');

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {!isAuthenticated ? (
          <div className="max-w-2xl mx-auto mt-20 text-center">
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl shadow-xl p-12 border border-border/50">
              <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                Welcome to Hindi Learning
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Master Hindi grammar through interactive lessons and activities. Please log in to start your learning journey.
              </p>
              <div className="text-sm text-muted-foreground">
                Click the "Login" button in the header to get started.
              </div>
            </div>
          </div>
        ) : (
          <>
            {currentView === 'home' && <HomePage onStartModule={(moduleId) => setCurrentView(`${moduleId}-lesson` as AppView)} />}
            
            {currentView === 'module1-lesson' && (
              <Module1Lesson
                onStartActivity={() => setCurrentView('module1-activity')}
                onBack={() => setCurrentView('home')}
              />
            )}
            {currentView === 'module1-activity' && (
              <Module1Activity 
                onBack={() => setCurrentView('module1-lesson')} 
                onComplete={() => setCurrentView('home')} 
              />
            )}

            {currentView === 'module2-lesson' && (
              <Module2Lesson
                onStartActivity={() => setCurrentView('module2-activity')}
                onBack={() => setCurrentView('home')}
              />
            )}
            {currentView === 'module2-activity' && (
              <Module2Activity 
                onBack={() => setCurrentView('module2-lesson')} 
                onComplete={() => setCurrentView('home')} 
              />
            )}

            {currentView === 'module3-lesson' && (
              <Module3Lesson
                onStartActivity={() => setCurrentView('module3-activity')}
                onBack={() => setCurrentView('home')}
              />
            )}
            {currentView === 'module3-activity' && (
              <Module3Activity 
                onBack={() => setCurrentView('module3-lesson')} 
                onComplete={() => setCurrentView('home')} 
              />
            )}

            {currentView === 'module4-lesson' && (
              <Module4Lesson
                onStartActivity={() => setCurrentView('module4-activity')}
                onBack={() => setCurrentView('home')}
              />
            )}
            {currentView === 'module4-activity' && (
              <Module4Activity 
                onBack={() => setCurrentView('module4-lesson')} 
                onComplete={() => setCurrentView('home')} 
              />
            )}

            {currentView === 'module5-lesson' && (
              <Module5Lesson
                onStartActivity={() => setCurrentView('module5-activity')}
                onBack={() => setCurrentView('home')}
              />
            )}
            {currentView === 'module5-activity' && (
              <Module5Activity 
                onBack={() => setCurrentView('module5-lesson')} 
                onComplete={() => setCurrentView('home')} 
              />
            )}
          </>
        )}
      </main>

      <Footer />
      
      {showProfileSetup && <ProfileSetupModal />}
      <Toaster />
    </div>
  );
}
