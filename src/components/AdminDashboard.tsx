import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Progress } from './ui/progress';
import { 
  Settings, 
  BarChart3, 
  Trophy, 
  Users, 
  TrendingUp,
  Calendar,
  Plus,
  Share2,
  Eye,
  Award,
  Target,
  Zap
} from 'lucide-react';

export function AdminDashboard() {
  const [newChallengeName, setNewChallengeName] = useState('');
  const [challengeDuration, setChallengeDuration] = useState('30');
  const [scoreWeights, setScoreWeights] = useState({
    outcome: 50,
    consistency: 20,
    ugc: 20,
    spirit: 10
  });

  const platformStats = {
    totalChallenges: 3,
    activeParticipants: 45,
    totalWeightLost: 89.4,
    contentCreated: 287,
    completionRate: 78
  };

  const activeChallenges = [
    {
      id: '1',
      name: 'IIM Udaipur Challenge',
      participants: 20,
      day: 7,
      duration: 30,
      progress: 23,
      avgWeightLoss: 2.1,
      status: 'active',
      prize: 'AirPods'
    },
    {
      id: '2',
      name: 'Corporate Wellness - TechCorp',
      participants: 15,
      day: 12,
      duration: 30,
      progress: 40,
      avgWeightLoss: 1.8,
      status: 'active',
      prize: 'Fitness Tracker'
    },
    {
      id: '3',
      name: 'Mumbai Fitness Challenge',
      participants: 10,
      day: 25,
      duration: 30,
      progress: 83,
      avgWeightLoss: 3.2,
      status: 'ending-soon',
      prize: 'Gym Membership'
    }
  ];

  const recentActivities = [
    {
      type: 'participant',
      action: 'New participant joined IIM Udaipur Challenge',
      time: '2h ago',
      details: 'Arjun K. - Engineering Student'
    },
    {
      type: 'content',
      action: 'Viral reel created by participant',
      time: '4h ago',
      details: 'Priya S. - 2.5K views on IG Reel'
    },
    {
      type: 'milestone',
      action: 'Challenge milestone reached',
      time: '6h ago',
      details: 'Mumbai Challenge - 50kg total weight lost'
    },
    {
      type: 'coach',
      action: 'Coach Q&A session completed',
      time: '1d ago',
      details: 'Dr. Sarah - 18 participants attended'
    }
  ];

  const renderOverview = () => (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Platform Stats */}
      <Card className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl mb-2">Zeefit Platform</h2>
            <p className="text-indigo-100">Admin Console • Transform wellness journeys</p>
          </div>
          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <p className="text-3xl mb-1">{platformStats.totalChallenges}</p>
            <p className="text-xs text-indigo-100">Active Challenges</p>
          </div>
          <div>
            <p className="text-3xl mb-1">{platformStats.activeParticipants}</p>
            <p className="text-xs text-indigo-100">Participants</p>
          </div>
          <div>
            <p className="text-3xl mb-1">{platformStats.totalWeightLost}kg</p>
            <p className="text-xs text-indigo-100">Weight Lost</p>
          </div>
          <div>
            <p className="text-3xl mb-1">{platformStats.contentCreated}</p>
            <p className="text-xs text-indigo-100">Content Created</p>
          </div>
          <div>
            <p className="text-3xl mb-1">{platformStats.completionRate}%</p>
            <p className="text-xs text-indigo-100">Completion Rate</p>
          </div>
        </div>
      </Card>

      {/* Active Challenges */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="flex items-center">
            <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
            Active Challenges
          </h3>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            New Challenge
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeChallenges.map((challenge) => (
            <Card key={challenge.id} className="p-4 border-2 hover:border-blue-500 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <Badge variant={challenge.status === 'active' ? 'default' : 'secondary'}>
                  {challenge.status.replace('-', ' ')}
                </Badge>
                <p className="text-sm text-gray-600">🏆 {challenge.prize}</p>
              </div>
              
              <h4 className="mb-2">{challenge.name}</h4>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>Day {challenge.day}/{challenge.duration}</span>
                </div>
                <Progress value={challenge.progress} />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Participants</p>
                  <p className="font-medium">{challenge.participants}</p>
                </div>
                <div>
                  <p className="text-gray-600">Avg Weight Loss</p>
                  <p className="font-medium">{challenge.avgWeightLoss}kg</p>
                </div>
              </div>
              
              <div className="mt-4 flex space-x-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <Settings className="w-4 h-4 mr-1" />
                  Manage
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-green-600" />
          Recent Activity
        </h3>
        
        <div className="space-y-3">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                activity.type === 'participant' ? 'bg-blue-100 text-blue-600' :
                activity.type === 'content' ? 'bg-purple-100 text-purple-600' :
                activity.type === 'milestone' ? 'bg-green-100 text-green-600' :
                'bg-orange-100 text-orange-600'
              }`}>
                {activity.type === 'participant' ? '👤' :
                 activity.type === 'content' ? '📱' :
                 activity.type === 'milestone' ? '🎯' : '👨‍⚕️'}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{activity.action}</p>
                <p className="text-xs text-gray-600">{activity.details}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderChallengeBuilder = () => (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <Card className="p-6">
        <h3 className="mb-6 flex items-center">
          <Plus className="w-5 h-5 mr-2 text-blue-600" />
          Create New Challenge
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Challenge Name</label>
              <Input
                placeholder="IIT Delhi Wellness Challenge"
                value={newChallengeName}
                onChange={(e) => setNewChallengeName(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm mb-2">Duration (days)</label>
              <Select value={challengeDuration} onValueChange={setChallengeDuration}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 Days</SelectItem>
                  <SelectItem value="14">2 Weeks</SelectItem>
                  <SelectItem value="30">30 Days</SelectItem>
                  <SelectItem value="60">60 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm mb-2">Prize</label>
              <Input placeholder="AirPods, Fitness Tracker, etc." />
            </div>
            
            <div>
              <label className="block text-sm mb-2">Assigned Coach</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select coach" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sarah">Dr. Sarah Johnson</SelectItem>
                  <SelectItem value="raj">Raj Fitness Expert</SelectItem>
                  <SelectItem value="priya">Priya Nutritionist</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Metrics & Scoring */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Tracked Metrics</label>
              <div className="space-y-2">
                {[
                  { key: 'steps', label: 'Daily Steps', checked: true },
                  { key: 'weight', label: 'Weight Progress', checked: true },
                  { key: 'meals', label: 'Meal Logging', checked: true },
                  { key: 'social', label: 'Social Content', checked: true }
                ].map((metric) => (
                  <div key={metric.key} className="flex items-center space-x-2">
                    <Switch checked={metric.checked} />
                    <label className="text-sm">{metric.label}</label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm mb-4">Scoring Weights</label>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Outcome (Weight Loss)</span>
                    <span>{scoreWeights.outcome}%</span>
                  </div>
                  <Slider
                    value={[scoreWeights.outcome]}
                    onValueChange={(value) => setScoreWeights(prev => ({ ...prev, outcome: value[0] }))}
                    max={100}
                    step={5}
                  />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Consistency</span>
                    <span>{scoreWeights.consistency}%</span>
                  </div>
                  <Slider
                    value={[scoreWeights.consistency]}
                    onValueChange={(value) => setScoreWeights(prev => ({ ...prev, consistency: value[0] }))}
                    max={100}
                    step={5}
                  />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Content Creation</span>
                    <span>{scoreWeights.ugc}%</span>
                  </div>
                  <Slider
                    value={[scoreWeights.ugc]}
                    onValueChange={(value) => setScoreWeights(prev => ({ ...prev, ugc: value[0] }))}
                    max={100}
                    step={5}
                  />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Spirit Score</span>
                    <span>{scoreWeights.spirit}%</span>
                  </div>
                  <Slider
                    value={[scoreWeights.spirit]}
                    onValueChange={(value) => setScoreWeights(prev => ({ ...prev, spirit: value[0] }))}
                    max={100}
                    step={5}
                  />
                </div>
              </div>
              
              <div className="text-xs text-gray-600 mt-2">
                Total: {Object.values(scoreWeights).reduce((a, b) => a + b, 0)}%
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex space-x-3">
          <Button className="flex-1">
            Create Challenge
          </Button>
          <Button variant="outline">
            Save as Template
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderAnalytics = () => (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl mb-1">45</p>
          <p className="text-sm text-gray-600">Active Users</p>
          <Badge variant="secondary" className="mt-2 text-xs">+12% this week</Badge>
        </Card>
        
        <Card className="p-4 text-center">
          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl mb-1">89.4kg</p>
          <p className="text-sm text-gray-600">Total Weight Lost</p>
          <Badge variant="secondary" className="mt-2 text-xs">+5.2kg this week</Badge>
        </Card>
        
        <Card className="p-4 text-center">
          <Share2 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-2xl mb-1">287</p>
          <p className="text-sm text-gray-600">Content Created</p>
          <Badge variant="secondary" className="mt-2 text-xs">42 this week</Badge>
        </Card>
        
        <Card className="p-4 text-center">
          <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
          <p className="text-2xl mb-1">78%</p>
          <p className="text-sm text-gray-600">Completion Rate</p>
          <Badge variant="secondary" className="mt-2 text-xs">Industry avg: 45%</Badge>
        </Card>
      </div>

      {/* Engagement Insights */}
      <Card className="p-6">
        <h3 className="mb-4">Platform Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="mb-3">Challenge Completion Rates</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">IIM Udaipur</span>
                <div className="flex items-center space-x-2">
                  <Progress value={85} className="w-24" />
                  <span className="text-sm">85%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">TechCorp</span>
                <div className="flex items-center space-x-2">
                  <Progress value={73} className="w-24" />
                  <span className="text-sm">73%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Mumbai Fitness</span>
                <div className="flex items-center space-x-2">
                  <Progress value={90} className="w-24" />
                  <span className="text-sm">90%</span>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="mb-3">Content Performance</h4>
            <div className="space-y-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm font-medium">Top Performing Reel</p>
                <p className="text-xs text-gray-600">Priya S. - Weight loss transformation</p>
                <p className="text-xs">👀 15.2K views • 💬 89 comments</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm font-medium">Viral Challenge Tag</p>
                <p className="text-xs text-gray-600">#ZeefitTransformation</p>
                <p className="text-xs">📱 127 posts • 🔥 Trending</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Case Study Builder */}
      <Card className="p-6">
        <h3 className="mb-4">Success Story Generator</h3>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-sm mb-2 font-medium">IIM Udaipur Challenge - Week 1 Summary</p>
          <p className="text-sm text-gray-700 mb-3">
            "20 students lost 12kg collectively in just 7 days while creating 45+ engaging reels 
            collaborating with @Zeefit. Average participant weight loss: 2.1kg with 85% daily logging consistency."
          </p>
          <div className="flex space-x-2">
            <Button size="sm" variant="outline">
              <Share2 className="w-4 h-4 mr-1" />
              Generate PR Post
            </Button>
            <Button size="sm" variant="outline">
              Export Case Study
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <Card className="p-6">
        <h3 className="mb-4">Platform Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-gray-600">Send daily streak reminders to participants</p>
            </div>
            <Switch />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Auto Coach Approval</p>
              <p className="text-sm text-gray-600">Automatically approve obvious valid logs</p>
            </div>
            <Switch />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Social Media Integration</p>
              <p className="text-sm text-gray-600">Track Instagram collaborations</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Reward Management</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Default Challenge Prize</label>
            <Input placeholder="AirPods, Fitness Tracker, etc." />
          </div>
          
          <div>
            <label className="block text-sm mb-2">Certificate Template</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="founder">Founding Zeefit Ambassador</SelectItem>
                <SelectItem value="achiever">Wellness Achiever</SelectItem>
                <SelectItem value="transformer">Transformation Champion</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="pb-16">
      <Tabs defaultValue="overview" className="w-full">
        <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl mx-auto">
            <TabsTrigger value="overview" className="text-xs">
              <BarChart3 className="w-4 h-4 mb-1" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="builder" className="text-xs">
              <Plus className="w-4 h-4 mb-1" />
              Builder
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs">
              <TrendingUp className="w-4 h-4 mb-1" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-xs">
              <Settings className="w-4 h-4 mb-1" />
              Settings
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="mt-0">
          {renderOverview()}
        </TabsContent>

        <TabsContent value="builder" className="mt-0">
          {renderChallengeBuilder()}
        </TabsContent>

        <TabsContent value="analytics" className="mt-0">
          {renderAnalytics()}
        </TabsContent>

        <TabsContent value="settings" className="mt-0">
          {renderSettings()}
        </TabsContent>
      </Tabs>
    </div>
  );
}