import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { ArrowLeft, Trophy, Target, Smartphone, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type UserRole = 'challenger' | 'coach' | 'admin';

interface OnboardingFlowProps {
  role: UserRole;
  onComplete: (name: string) => void;
  onBack: () => void;
}

export function OnboardingFlow({ role, onComplete, onBack }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [healthSyncEnabled, setHealthSyncEnabled] = useState(false);
  const [goal, setGoal] = useState('');

  const totalSteps = role === 'challenger' ? 4 : 2;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(name);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const renderChallengerOnboarding = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl mb-2">Join the Challenge</h2>
              <p className="text-gray-600">Enter your invite code to get started</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Invite Code</label>
                <Input
                  placeholder="Enter invite code or scan QR"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2">Your Name</label>
                <Input
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <Button 
              className="w-full" 
              onClick={handleNext}
              disabled={!inviteCode || !name}
            >
              Continue
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl mb-2">30-Day Challenge</h2>
              <p className="text-gray-600">IIM Udaipur Wellness Challenge</p>
            </div>

            <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="text-center space-y-3">
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  🏆 Grand Prize: AirPods
                </Badge>
                <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                  🌟 Founding Ambassador Certificate
                </Badge>
                <p className="text-sm">Track daily logs & collaborate with @Zeefit</p>
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Target className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="text-xs">Daily Goals</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Smartphone className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-xs">Track Progress</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Heart className="w-6 h-6 text-purple-600" />
                    </div>
                    <p className="text-xs">Ambassador Status</p>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-purple-100 rounded-lg">
                  <p className="text-xs text-purple-800">
                    🚀 Be among the first 100 Founding Zeefit Ambassadors!
                  </p>
                </div>
              </div>
            </Card>

            <Button className="w-full" onClick={handleNext}>
              Accept Challenge
            </Button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl mb-2">Set Your Goal</h2>
              <p className="text-gray-600">What's your main focus for this challenge?</p>
            </div>

            <div className="space-y-3">
              {[
                'Weight Loss (5+ kg)',
                'Fitness & Strength',
                'Healthy Eating',
                'Daily Activity',
                'General Wellness'
              ].map((goalOption) => (
                <Card 
                  key={goalOption}
                  className={`p-4 cursor-pointer border-2 transition-colors ${
                    goal === goalOption ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-300'
                  }`}
                  onClick={() => setGoal(goalOption)}
                >
                  <p className="text-center">{goalOption}</p>
                </Card>
              ))}
            </div>

            <Button 
              className="w-full" 
              onClick={handleNext}
              disabled={!goal}
            >
              Continue
            </Button>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl mb-2">Connect Health Data</h2>
              <p className="text-gray-600">Sync with your health apps for automatic tracking</p>
            </div>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="mb-1">Health App Sync</p>
                  <p className="text-sm text-gray-600">Auto-sync steps, weight, and activity</p>
                </div>
                <Switch 
                  checked={healthSyncEnabled}
                  onCheckedChange={setHealthSyncEnabled}
                />
              </div>
              
              {healthSyncEnabled && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm text-green-800">
                    ✓ Connected to Apple Health / Google Fit
                  </p>
                </div>
              )}
            </Card>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800 mb-2">
                🎯 Your challenge starts tomorrow! Get ready to log your first day.
              </p>
              <p className="text-xs text-blue-700">
                Complete the challenge to earn your Founding Ambassador status and exclusive benefits!
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-2">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1715173679369-18006e84d6a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMGFtYmFzc2Fkb3IlMjBjZXJ0aWZpY2F0ZSUyMGF3YXJkfGVufDF8fHx8MTc1ODA0NTQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Ambassador badge"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <p className="text-sm text-purple-800 font-medium">🌟 Founding Ambassador Perks</p>
                <div className="text-xs text-purple-700 mt-2 space-y-1">
                  <p>• LinkedIn certificate & badge</p>
                  <p>• Exclusive community access</p>
                  <p>• Brand collaboration opportunities</p>
                </div>
              </div>
            </div>

            <Button className="w-full" onClick={handleNext}>
              Start Challenge
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  const renderCoachOnboarding = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl mb-2">Welcome, Coach!</h2>
              <p className="text-gray-600">Set up your expert profile</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Your Name</label>
                <Input
                  placeholder="Dr. Sarah Johnson"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2">Specialization</label>
                <Input
                  placeholder="Nutritionist, Fitness Coach, etc."
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
              </div>
            </div>

            <Button 
              className="w-full" 
              onClick={handleNext}
              disabled={!name}
            >
              Continue
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl mb-2">Your Dashboard</h2>
              <p className="text-gray-600">Review and guide participants</p>
            </div>

            <Card className="p-6">
              <div className="text-center space-y-3">
                <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                  Founding Zeefit Expert
                </Badge>
                <p className="text-sm">Monitor participant progress and provide guidance</p>
              </div>
            </Card>

            <Button className="w-full" onClick={handleNext}>
              Access Dashboard
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  const renderAdminOnboarding = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl mb-2">Admin Access</h2>
              <p className="text-gray-600">Manage challenges and monitor platform</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Admin Name</label>
                <Input
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <Button 
              className="w-full" 
              onClick={handleNext}
              disabled={!name}
            >
              Access Console
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl mb-2">Platform Overview</h2>
              <p className="text-gray-600">Monitor all challenges and participants</p>
            </div>

            <Button className="w-full" onClick={handleNext}>
              Open Admin Console
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-sm text-gray-600">
            Step {step} of {totalSteps}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>

        {/* Content */}
        {role === 'challenger' && renderChallengerOnboarding()}
        {role === 'coach' && renderCoachOnboarding()}
        {role === 'admin' && renderAdminOnboarding()}
      </div>
    </div>
  );
}