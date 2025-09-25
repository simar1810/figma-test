import React, { useState } from 'react';
import { ChallengerDashboard } from './components/ChallengerDashboard';
import { CoachDashboard } from './components/CoachDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { OnboardingFlow } from './components/OnboardingFlow';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Trophy, Users, Settings, Zap } from 'lucide-react';

type UserRole = 'challenger' | 'coach' | 'admin' | null;
type AppState = 'onboarding' | 'dashboard';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [appState, setAppState] = useState<AppState>('onboarding');
  const [userName, setUserName] = useState('');

  const handleRoleSelect = (role: UserRole) => {
    setUserRole(role);
    setAppState('dashboard');
  };

  const handleOnboardingComplete = (name: string) => {
    setUserName(name);
    setAppState('dashboard');
  };

  const resetToHome = () => {
    setUserRole(null);
    setAppState('onboarding');
    setUserName('');
  };

  if (appState === 'onboarding' && userRole === null) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-4">
        <div className="max-w-md mx-auto pt-16">
          {/* Logo and Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6">
              <Zap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl mb-2 text-gray-900">Zeefit</h1>
            <p className="text-gray-600">Transform your wellness journey</p>
          </div>

          {/* Role Selection */}
          <div className="space-y-4">
            <Card className="p-6 border-2 hover:border-blue-500 transition-colors cursor-pointer" 
                  onClick={() => handleRoleSelect('challenger')}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">Join as Challenger</h3>
                  <p className="text-sm text-gray-600">Participate in 30-day wellness challenges</p>
                  <Badge variant="secondary" className="mt-2">Student/Employee</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-2 hover:border-blue-500 transition-colors cursor-pointer"
                  onClick={() => handleRoleSelect('coach')}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">Coach Dashboard</h3>
                  <p className="text-sm text-gray-600">Guide and monitor participant progress</p>
                  <Badge variant="secondary" className="mt-2">Expert/Dietitian</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-2 hover:border-blue-500 transition-colors cursor-pointer"
                  onClick={() => handleRoleSelect('admin')}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Settings className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">Admin Console</h3>
                  <p className="text-sm text-gray-600">Manage challenges and monitor platform</p>
                  <Badge variant="secondary" className="mt-2">Zeefit Team</Badge>
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              🏆 Join the wellness revolution • Track progress • Win prizes
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (appState === 'onboarding' && userRole) {
    return (
      <OnboardingFlow 
        role={userRole} 
        onComplete={handleOnboardingComplete}
        onBack={() => setUserRole(null)}
      />
    );
  }

  // Dashboard view
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Welcome back</p>
              <p className="font-medium">{userName || 'User'}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={resetToHome}>
            Switch Role
          </Button>
        </div>
      </div>

      {/* Dashboard Content */}
      {userRole === 'challenger' && <ChallengerDashboard userName={userName} />}
      {userRole === 'coach' && <CoachDashboard />}
      {userRole === 'admin' && <AdminDashboard />}
    </div>
  );
}