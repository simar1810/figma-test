import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  Trophy, 
  Flame, 
  Camera, 
  Users, 
  Target, 
  Calendar,
  TrendingUp,
  Award,
  Upload,
  MessageSquare,
  Share2
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ChallengerDashboardProps {
  userName: string;
}

export function ChallengerDashboard({ userName }: ChallengerDashboardProps) {
  const [currentDay] = useState(7);
  const [streak] = useState(6);
  const [todayLogged, setTodayLogged] = useState({
    steps: false,
    weight: false,
    meal: false,
    social: false
  });
  const [weight, setWeight] = useState('');
  const [mealNotes, setMealNotes] = useState('');

  const mockLeaderboard = [
    { name: 'Priya S.', score: 485, streak: 7, change: '+5' },
    { name: 'Rahul K.', score: 462, streak: 7, change: '+2' },
    { name: userName, score: 441, streak: 6, change: '+8' },
    { name: 'Ananya M.', score: 428, streak: 5, change: '+3' },
    { name: 'Vikram P.', score: 415, streak: 6, change: '+1' }
  ];

  const mockFeed = [
    {
      type: 'founder',
      author: 'Zeefit Team',
      content: 'Week 1 complete! Amazing progress everyone. Remember: consistency beats perfection 💪',
      time: '2h ago',
      image: 'https://images.unsplash.com/photo-1662549905044-e3f71c293989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm91cCUyMGZpdG5lc3MlMjB3b3Jrb3V0JTIwdGVhbXxlbnwxfHx8fDE3NTgwNDU0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      type: 'tip',
      author: 'Dr. Sarah (Coach)',
      content: 'Pro tip: Add a handful of nuts to your morning routine for healthy fats and sustained energy',
      time: '4h ago',
      image: 'https://images.unsplash.com/photo-1661257711676-79a0fc533569?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWVhbCUyMGJvd2wlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTgwMDA0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      type: 'participant',
      author: 'Priya S.',
      content: 'Day 7 complete! Finally hit my 10k steps goal 🚶‍♀️',
      time: '6h ago',
      image: 'https://images.unsplash.com/photo-1669504243706-1df1f8d5dacd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhbnNmb3JtYXRpb24lMjBiZWZvcmUlMjBhZnRlcnxlbnwxfHx8fDE3NTc5MjM0ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const handleLogActivity = (activity: keyof typeof todayLogged) => {
    setTodayLogged(prev => ({
      ...prev,
      [activity]: true
    }));
  };

  const renderDashboard = () => (
    <div className="max-w-md mx-auto p-4 space-y-6">
      {/* Welcome & Streak */}
      <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl mb-1">Day {currentDay}/30</h2>
            <p className="text-blue-100">IIM Udaipur Challenge</p>
          </div>
          <div className="text-center">
            <div className="flex items-center text-2xl mb-1">
              <Flame className="w-6 h-6 mr-1 text-orange-300" />
              {streak}
            </div>
            <p className="text-xs text-blue-100">Day Streak</p>
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Challenge Progress</span>
            <span>{Math.round((currentDay / 30) * 100)}%</span>
          </div>
          <Progress value={(currentDay / 30) * 100} className="bg-blue-700" />
        </div>

        <Badge variant="secondary" className="bg-yellow-400 text-yellow-900">
          🏆 Prize: AirPods
        </Badge>
      </Card>

      {/* Today's Tasks */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2 text-blue-600" />
          Today's Tasks
        </h3>
        
        <div className="space-y-3">
          {[
            { key: 'steps', label: 'Steps Logged', icon: '👟', target: '8,000 steps' },
            { key: 'weight', label: 'Weight Check-in', icon: '⚖️', target: 'With photo proof' },
            { key: 'meal', label: 'Meal Log', icon: '🍽️', target: 'Photo + notes' },
            { key: 'social', label: 'Social Share', icon: '📱', target: '@Zeefit collab' }
          ].map((task) => (
            <div key={task.key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{task.icon}</span>
                <div>
                  <p className="text-sm">{task.label}</p>
                  <p className="text-xs text-gray-600">{task.target}</p>
                </div>
              </div>
              {todayLogged[task.key as keyof typeof todayLogged] ? (
                <Badge variant="secondary" className="bg-green-100 text-green-800">✓ Done</Badge>
              ) : (
                <Button size="sm" variant="outline" onClick={() => handleLogActivity(task.key as keyof typeof todayLogged)}>
                  Log
                </Button>
              )}
            </div>
          ))}
        </div>

        {Object.values(todayLogged).every(Boolean) && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg text-center">
            <p className="text-green-800 text-sm">🎉 All tasks complete! Streak maintained!</p>
          </div>
        )}
      </Card>

      {/* Ambassador Motivation */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto mb-3">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1715173679369-18006e84d6a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMGFtYmFzc2Fkb3IlMjBjZXJ0aWZpY2F0ZSUyMGF3YXJkfGVufDF8fHx8MTc1ODA0NTQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Ambassador certificate"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <Badge variant="secondary" className="bg-purple-100 text-purple-800 px-4 py-1">
            🌟 Founding Ambassador Track
          </Badge>
          <h4 className="font-medium text-purple-900">You're on track to become a Founding Zeefit Ambassador!</h4>
          <p className="text-sm text-purple-700">
            Complete this challenge to join our exclusive founding member community
          </p>
          <div className="flex items-center justify-center space-x-4 text-xs">
            <div className="text-center">
              <p className="font-medium text-purple-900">6/7</p>
              <p className="text-purple-600">Days Active</p>
            </div>
            <div className="text-center">
              <p className="font-medium text-purple-900">12/15</p>
              <p className="text-purple-600">Social Posts</p>
            </div>
            <div className="text-center">
              <p className="font-medium text-purple-900">85%</p>
              <p className="text-purple-600">Consistency</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-lg">-2.3kg</p>
          <p className="text-xs text-gray-600">Weight Lost</p>
        </Card>
        <Card className="p-4 text-center">
          <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-lg">441</p>
          <p className="text-xs text-gray-600">Total Score</p>
        </Card>
        <Card className="p-4 text-center">
          <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
          <p className="text-lg">#3</p>
          <p className="text-xs text-gray-600">Rank</p>
        </Card>
      </div>
    </div>
  );

  const renderLogging = () => (
    <div className="max-w-md mx-auto p-4 space-y-6">
      {/* Weight Check-in */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2 text-blue-600" />
          Weight Check-in
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Today's Weight (kg)</label>
            <Input
              type="number"
              placeholder="72.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm mb-2">Scale Photo (Proof)</label>
            <Button variant="outline" className="w-full">
              <Camera className="w-4 h-4 mr-2" />
              Take Photo
            </Button>
          </div>
        </div>
      </Card>

      {/* Meal Logging */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Camera className="w-5 h-5 mr-2 text-green-600" />
          Meal Log
        </h3>
        
        <div className="space-y-4">
          <div className="aspect-video rounded-lg overflow-hidden border-2 border-dashed border-gray-300 relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1661257711676-79a0fc533569?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWVhbCUyMGJvd2wlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTgwMDA0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Healthy meal inspiration"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Camera className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-700 font-medium">Tap to add your meal photo</p>
                <p className="text-xs text-gray-500">Make it colorful like this! 🌈</p>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm mb-2">Meal Notes</label>
            <Textarea
              placeholder="Describe your meal, ingredients, or any notes..."
              value={mealNotes}
              onChange={(e) => setMealNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-sm text-green-800 mb-1">💡 Pro Tip for Ambassadors</p>
            <p className="text-xs text-green-700">
              Tag @Zeefit and use #ZeefitTransformation to get featured on our main page!
            </p>
          </div>
        </div>
      </Card>

      {/* Social Share */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Share2 className="w-5 h-5 mr-2 text-purple-600" />
          Social Collaboration
        </h3>
        
        <div className="space-y-4">
          <div className="rounded-lg overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1749104953165-5d0ce2cc63e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGluZmx1ZW5jZXIlMjBjb250ZW50JTIwY3JlYXRpb258ZW58MXx8fHwxNzU4MDQ1NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Content creation inspiration"
              className="w-full h-32 object-cover"
            />
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-800 mb-2">
              📱 Create a Reel/Post collaborating with @Zeefit
            </p>
            <p className="text-xs text-purple-600 mb-3">
              Share your progress, workout, or healthy meal with the Zeefit community
            </p>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-purple-100 text-purple-800 text-xs">
                🏆 Ambassador Points: +50
              </Badge>
            </div>
          </div>
          
          <Button className="w-full" variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Upload Content Link
          </Button>

          <div className="bg-yellow-50 p-3 rounded-lg">
            <p className="text-sm text-yellow-800 mb-1">🌟 Ambassador Bonus</p>
            <p className="text-xs text-yellow-700">
              Get featured on our official page and earn exclusive ambassador perks!
            </p>
          </div>
        </div>
      </Card>

      <Button className="w-full">
        Save Today's Log
      </Button>
    </div>
  );

  const renderLeaderboard = () => (
    <div className="max-w-md mx-auto p-4 space-y-6">
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
          Challenge Leaderboard
        </h3>
        
        <div className="space-y-3">
          {mockLeaderboard.map((participant, index) => (
            <div 
              key={participant.name}
              className={`flex items-center justify-between p-3 rounded-lg ${
                participant.name === userName ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  index === 0 ? 'bg-yellow-500 text-white' :
                  index === 1 ? 'bg-gray-400 text-white' :
                  index === 2 ? 'bg-orange-500 text-white' : 'bg-gray-200'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <p className={`text-sm ${participant.name === userName ? 'font-medium' : ''}`}>
                    {participant.name}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-600">{participant.score} pts</span>
                    <div className="flex items-center">
                      <Flame className="w-3 h-3 text-orange-500" />
                      <span className="text-xs">{participant.streak}</span>
                    </div>
                  </div>
                </div>
              </div>
              <Badge variant={participant.change.startsWith('+') ? 'default' : 'secondary'} className="text-xs">
                {participant.change}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="text-center">
          <Trophy className="w-12 h-12 text-yellow-600 mx-auto mb-2" />
          <p className="text-sm mb-1">🏆 Grand Prize</p>
          <p className="font-medium">AirPods for #1 Challenger</p>
          <p className="text-xs text-gray-600 mt-2">Based on weight loss %, consistency & engagement</p>
        </div>
      </Card>

      {/* Ambassador Leaderboard */}
      <Card className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50">
        <div className="text-center space-y-3">
          <h4 className="font-medium text-purple-900">🌟 Ambassador Qualification</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-purple-700">Ambassador Score</span>
              <span className="font-medium text-purple-900">78/100</span>
            </div>
            <div className="w-full bg-purple-200 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
            <p className="text-xs text-purple-600">22 more points to guarantee ambassador status!</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white p-2 rounded">
              <p className="text-purple-900 font-medium">Consistency</p>
              <p className="text-purple-700">85% ✓</p>
            </div>
            <div className="bg-white p-2 rounded">
              <p className="text-purple-900 font-medium">Engagement</p>
              <p className="text-purple-700">72%</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderCommunity = () => (
    <div className="max-w-md mx-auto p-4 space-y-4">
      {/* Ambassador Spotlight */}
      <Card className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
            🏆
          </div>
          <div>
            <p className="text-sm font-medium text-orange-900">Founding Ambassador Spotlight</p>
            <p className="text-xs text-orange-700">Rahul K. from IIT Delhi</p>
          </div>
        </div>
        <div className="rounded-lg overflow-hidden mb-3">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1669504243706-1df1f8d5dacd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhbnNmb3JtYXRpb24lMjBiZWZvcmUlMjBhZnRlcnxlbnwxfHx8fDE3NTc5MjM0ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Transformation success"
            className="w-full h-24 object-cover"
          />
        </div>
        <p className="text-sm text-orange-800">
          "30 days of consistency led to incredible results! Proud to be a founding Zeefit ambassador 🚀"
        </p>
        <Badge variant="secondary" className="bg-orange-100 text-orange-800 mt-2">
          Could be you next! 🌟
        </Badge>
      </Card>

      {mockFeed.map((post, index) => (
        <Card key={index} className="p-4">
          <div className="flex items-start space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
              post.type === 'founder' ? 'bg-blue-100 text-blue-600' :
              post.type === 'tip' ? 'bg-purple-100 text-purple-600' : 'bg-green-100 text-green-600'
            }`}>
              {post.type === 'founder' ? '🚀' : post.type === 'tip' ? '💡' : '👤'}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm">{post.author}</p>
                <p className="text-xs text-gray-500">{post.time}</p>
              </div>
              <p className="text-sm text-gray-700 mb-3">{post.content}</p>
              
              {post.image && (
                <div className="rounded-lg overflow-hidden mb-3">
                  <ImageWithFallback
                    src={post.image}
                    alt="Community post image"
                    className="w-full h-32 object-cover"
                  />
                </div>
              )}
              
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" className="text-xs h-8">
                  <MessageSquare className="w-3 h-3 mr-1" />
                  Reply
                </Button>
                <Button variant="ghost" size="sm" className="text-xs h-8">
                  👍 Like
                </Button>
                {post.type === 'participant' && (
                  <Badge variant="outline" className="text-xs">
                    Ambassador
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </Card>
      ))}

      <Card className="p-4 bg-blue-50">
        <div className="text-center">
          <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-sm mb-1">📅 Upcoming Event</p>
          <p className="font-medium">Coach Q&A Session</p>
          <p className="text-xs text-gray-600">Tomorrow, 7 PM • Zoom Live</p>
        </div>
      </Card>

      {/* Ambassador Benefits */}
      <Card className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200">
        <div className="text-center space-y-2">
          <h4 className="font-medium text-indigo-900">🌟 Founding Ambassador Benefits</h4>
          <div className="space-y-1 text-xs text-indigo-700">
            <p>• Exclusive certification & LinkedIn badge</p>
            <p>• Early access to new Zeefit features</p>
            <p>• Personal brand collaboration opportunities</p>
            <p>• Ambassador community access</p>
            <p>• Monthly wellness product samples</p>
          </div>
          <Badge variant="secondary" className="bg-indigo-100 text-indigo-800 mt-2">
            Complete challenge to unlock! 🔓
          </Badge>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="pb-16">
      <Tabs defaultValue="dashboard" className="w-full">
        <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
          <TabsList className="grid grid-cols-4 w-full max-w-md mx-auto">
            <TabsTrigger value="dashboard" className="text-xs">
              <Target className="w-4 h-4 mb-1" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="log" className="text-xs">
              <Camera className="w-4 h-4 mb-1" />
              Log
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="text-xs">
              <Trophy className="w-4 h-4 mb-1" />
              Rank
            </TabsTrigger>
            <TabsTrigger value="community" className="text-xs">
              <Users className="w-4 h-4 mb-1" />
              Feed
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="dashboard" className="mt-0">
          {renderDashboard()}
        </TabsContent>

        <TabsContent value="log" className="mt-0">
          {renderLogging()}
        </TabsContent>

        <TabsContent value="leaderboard" className="mt-0">
          {renderLeaderboard()}
        </TabsContent>

        <TabsContent value="community" className="mt-0">
          {renderCommunity()}
        </TabsContent>
      </Tabs>
    </div>
  );
}