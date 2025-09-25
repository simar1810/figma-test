import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { 
  Users, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Calendar,
  MessageSquare,
  Star,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Video
} from 'lucide-react';

export function CoachDashboard() {
  const [selectedParticipant, setSelectedParticipant] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');

  const challengeStats = {
    totalParticipants: 20,
    avgWeightLoss: 2.1,
    activeToday: 18,
    dropOffs: 2,
    completionRate: 85
  };

  const participants = [
    {
      id: '1',
      name: 'Priya S.',
      streak: 7,
      weightLoss: 3.2,
      lastLog: '2h ago',
      status: 'active',
      todaysLogs: { weight: true, meal: true, steps: true, social: true },
      spiritScore: 4
    },
    {
      id: '2', 
      name: 'Rahul K.',
      streak: 7,
      weightLoss: 2.8,
      lastLog: '4h ago',
      status: 'active',
      todaysLogs: { weight: true, meal: true, steps: true, social: false },
      spiritScore: 5
    },
    {
      id: '3',
      name: 'Ananya M.',
      streak: 5,
      weightLoss: 1.9,
      lastLog: '1d ago',
      status: 'at-risk',
      todaysLogs: { weight: false, meal: true, steps: true, social: false },
      spiritScore: 3
    },
    {
      id: '4',
      name: 'Vikram P.',
      streak: 6,
      weightLoss: 2.5,
      lastLog: '6h ago',
      status: 'active',
      todaysLogs: { weight: true, meal: true, steps: true, social: true },
      spiritScore: 4
    },
    {
      id: '5',
      name: 'Sarah L.',
      streak: 0,
      weightLoss: 0.8,
      lastLog: '3d ago',
      status: 'dropped-off',
      todaysLogs: { weight: false, meal: false, steps: false, social: false },
      spiritScore: 2
    }
  ];

  const proofFeed = [
    {
      participant: 'Priya S.',
      type: 'weight',
      content: 'Scale showing 68.2kg - down 0.3kg from yesterday!',
      time: '2h ago',
      status: 'pending',
      image: true
    },
    {
      participant: 'Rahul K.',
      type: 'meal',
      content: 'Quinoa bowl with grilled chicken and vegetables',
      time: '3h ago',
      status: 'approved',
      image: true
    },
    {
      participant: 'Vikram P.',
      type: 'social',
      content: 'Posted workout reel with @Zeefit collaboration',
      time: '4h ago',
      status: 'approved',
      image: false
    },
    {
      participant: 'Ananya M.',
      type: 'meal',
      content: 'Breakfast: Oats with fruits and nuts',
      time: '1d ago',
      status: 'needs-feedback',
      image: true
    }
  ];

  const renderOverview = () => (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Challenge Header */}
      <Card className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl mb-1">IIM Udaipur Challenge</h2>
            <p className="text-purple-100">Day 7 of 30 • Coach Dashboard</p>
          </div>
          <Badge variant="secondary" className="bg-white text-purple-600">
            Expert Mode
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-2xl mb-1">{challengeStats.totalParticipants}</p>
            <p className="text-xs text-purple-100">Total Participants</p>
          </div>
          <div>
            <p className="text-2xl mb-1">{challengeStats.avgWeightLoss}kg</p>
            <p className="text-xs text-purple-100">Avg Weight Loss</p>
          </div>
          <div>
            <p className="text-2xl mb-1">{challengeStats.activeToday}</p>
            <p className="text-xs text-purple-100">Active Today</p>
          </div>
          <div>
            <p className="text-2xl mb-1">{challengeStats.completionRate}%</p>
            <p className="text-xs text-purple-100">Completion Rate</p>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="font-medium">{challengeStats.dropOffs} Drop-offs</p>
              <p className="text-sm text-gray-600">Need immediate attention</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-medium">15 Logs to Review</p>
              <p className="text-sm text-gray-600">Pending approval</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-medium">Q&A Tomorrow</p>
              <p className="text-sm text-gray-600">7 PM Zoom session</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Participants List */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Users className="w-5 h-5 mr-2 text-blue-600" />
          Participants Overview
        </h3>
        
        <div className="space-y-3">
          {participants.map((participant) => (
            <div 
              key={participant.id}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                selectedParticipant === participant.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedParticipant(participant.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm ${
                    participant.status === 'active' ? 'bg-green-100 text-green-600' :
                    participant.status === 'at-risk' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {participant.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium">{participant.name}</p>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <span>🔥 {participant.streak} days</span>
                      <span>⚖️ -{participant.weightLoss}kg</span>
                      <span>Last: {participant.lastLog}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star 
                        key={i}
                        className={`w-4 h-4 ${
                          i < participant.spiritScore ? 'text-yellow-500 fill-current' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <Badge variant={
                    participant.status === 'active' ? 'default' :
                    participant.status === 'at-risk' ? 'secondary' : 'destructive'
                  }>
                    {participant.status.replace('-', ' ')}
                  </Badge>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {Object.entries(participant.todaysLogs).map(([log, completed]) => (
                  <div key={log} className={`text-xs p-2 rounded text-center ${
                    completed ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {log === 'weight' ? '⚖️' : log === 'meal' ? '🍽️' : log === 'steps' ? '👟' : '📱'}
                    <br />
                    {completed ? '✓' : '○'}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderProofFeed = () => (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      {proofFeed.map((proof, index) => (
        <Card key={index} className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="font-medium">{proof.participant}</p>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Badge variant="outline" className="text-xs">
                  {proof.type === 'weight' ? '⚖️ Weight' : 
                   proof.type === 'meal' ? '🍽️ Meal' : '📱 Social'}
                </Badge>
                <span>{proof.time}</span>
              </div>
            </div>
            <Badge variant={
              proof.status === 'approved' ? 'default' :
              proof.status === 'needs-feedback' ? 'secondary' : 'outline'
            }>
              {proof.status.replace('-', ' ')}
            </Badge>
          </div>

          <p className="text-sm mb-3">{proof.content}</p>

          {proof.image && (
            <div className="w-full h-32 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
              <Eye className="w-6 h-6 text-gray-400" />
              <span className="ml-2 text-sm text-gray-500">View Image</span>
            </div>
          )}

          {proof.status === 'pending' && (
            <div className="flex items-center space-x-2">
              <Button size="sm" className="flex-1">
                <ThumbsUp className="w-4 h-4 mr-1" />
                Approve
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <MessageSquare className="w-4 h-4 mr-1" />
                Feedback
              </Button>
              <Button size="sm" variant="destructive">
                <ThumbsDown className="w-4 h-4" />
              </Button>
            </div>
          )}

          {proof.status === 'needs-feedback' && (
            <div className="space-y-2">
              <Textarea
                placeholder="Add your feedback or suggestions..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={2}
              />
              <Button size="sm">Send Feedback</Button>
            </div>
          )}

          {proof.status === 'approved' && (
            <div className="text-center text-sm text-green-600 bg-green-50 p-2 rounded">
              ✓ Approved by you
            </div>
          )}
        </Card>
      ))}
    </div>
  );

  const renderSpirit = () => (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Star className="w-5 h-5 mr-2 text-yellow-600" />
          Zeefit Spirit Scoring
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Rate participants based on engagement, positivity, and community involvement (1-5 stars)
        </p>
        
        <div className="space-y-4">
          {participants.map((participant) => (
            <div key={participant.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{participant.name}</p>
                <p className="text-sm text-gray-600">Current: {participant.spiritScore}/5 stars</p>
              </div>
              <div className="flex space-x-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star 
                    key={i}
                    className={`w-5 h-5 cursor-pointer ${
                      i < participant.spiritScore ? 'text-yellow-500 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Weekly Highlights</h3>
        <div className="space-y-3">
          <div className="p-3 bg-green-50 rounded-lg">
            <p className="text-sm font-medium text-green-800">🌟 Top Performer</p>
            <p className="text-sm text-green-700">Rahul K. - Consistent logging & great social engagement</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm font-medium text-blue-800">💪 Most Improved</p>
            <p className="text-sm text-blue-700">Priya S. - Biggest weight loss progress this week</p>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <p className="text-sm font-medium text-purple-800">🎯 Great Consistency</p>
            <p className="text-sm text-purple-700">Vikram P. - Perfect 7-day logging streak</p>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderSchedule = () => (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <Card className="p-6">
        <h3 className="mb-4 flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-blue-600" />
          Q&A Sessions
        </h3>
        
        <div className="space-y-4">
          <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium">Weekly Q&A Session</p>
              <Badge>Tomorrow</Badge>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              📅 Tomorrow, 7:00 PM • 🔗 Zoom Live Session
            </p>
            <p className="text-sm mb-3">
              Topics: Nutrition planning, workout modifications, maintaining motivation
            </p>
            <Button size="sm">
              <Video className="w-4 h-4 mr-2" />
              Join Session
            </Button>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium">Mid-Challenge Review</p>
              <Badge variant="outline">Day 15</Badge>
            </div>
            <p className="text-sm text-gray-600">
              Individual progress reviews with struggling participants
            </p>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium">Final Assessment</p>
              <Badge variant="outline">Day 30</Badge>
            </div>
            <p className="text-sm text-gray-600">
              Winner selection and final progress evaluation
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Content Calendar</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <p className="text-sm">Weekly motivation post</p>
            <Badge variant="outline">Today</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <p className="text-sm">Nutrition tip video</p>
            <Badge variant="outline">Day 10</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <p className="text-sm">Success story highlight</p>
            <Badge variant="outline">Day 20</Badge>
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
              <Users className="w-4 h-4 mb-1" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="proof" className="text-xs">
              <Eye className="w-4 h-4 mb-1" />
              Proof Feed
            </TabsTrigger>
            <TabsTrigger value="spirit" className="text-xs">
              <Star className="w-4 h-4 mb-1" />
              Spirit Score
            </TabsTrigger>
            <TabsTrigger value="schedule" className="text-xs">
              <Calendar className="w-4 h-4 mb-1" />
              Schedule
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="mt-0">
          {renderOverview()}
        </TabsContent>

        <TabsContent value="proof" className="mt-0">
          {renderProofFeed()}
        </TabsContent>

        <TabsContent value="spirit" className="mt-0">
          {renderSpirit()}
        </TabsContent>

        <TabsContent value="schedule" className="mt-0">
          {renderSchedule()}
        </TabsContent>
      </Tabs>
    </div>
  );
}