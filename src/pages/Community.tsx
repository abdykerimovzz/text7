import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Users, 
  MessageCircle, 
  Send, 
  Heart, 
  Share2, 
  MessageSquare,
  TrendingUp,
  Globe,
  User
} from "lucide-react";

const chatMessages = [
  {
    id: 1,
    user: { name: 'Alex Chen', avatar: '', country: '🇨🇳', level: 'Expert' },
    message: 'Has anyone worked with ROS 2 for autonomous navigation? I\'m struggling with the navigation stack setup.',
    time: '2m ago',
    likes: 12,
    replies: 3
  },
  {
    id: 2,
    user: { name: 'Maria Rodriguez', avatar: '', country: '🇪🇸', level: 'Intermediate' },
    message: 'Just completed the servo motor tutorial! The explanations were so clear. Ready for the next challenge! 🤖',
    time: '15m ago',
    likes: 8,
    replies: 1
  },
  {
    id: 3,
    user: { name: 'Ahmed Hassan', avatar: '', country: '🇪🇬', level: 'Beginner' },
    message: 'Question: What\'s the best programming language to start with for robotics? Python or C++?',
    time: '1h ago',
    likes: 15,
    replies: 7
  }
];

const onlineUsers = [
  { name: 'Dr. Sarah Kim', country: '🇰🇷', status: 'Mentor', online: true },
  { name: 'Pavel Volkov', country: '🇷🇺', status: 'Expert', online: true },
  { name: 'Aisha Kasybekov', country: '🇰🇬', status: 'Student', online: true },
  { name: 'Mehmet Özkan', country: '🇹🇷', status: 'Intermediate', online: false },
];

const levelColors = {
  'Beginner': 'bg-success/20 text-success-foreground',
  'Intermediate': 'bg-warning/20 text-warning-foreground',
  'Advanced': 'bg-destructive/20 text-destructive-foreground',
  'Expert': 'bg-primary/20 text-primary-foreground',
  'Mentor': 'bg-accent/20 text-accent-foreground'
};

export const Community = () => {
  const { t } = useLanguage();
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 md:pl-80">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">{t('community')}</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Connect with robotics enthusiasts from around the world
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Chat Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Community Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="bg-gradient-card border-border">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold text-primary mb-1">
                    <Globe className="h-6 w-6" />
                    2,847
                  </div>
                  <p className="text-sm text-muted-foreground">Global Members</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-card border-border">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold text-success mb-1">
                    <MessageCircle className="h-6 w-6" />
                    156
                  </div>
                  <p className="text-sm text-muted-foreground">Online Now</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-card border-border">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold text-accent mb-1">
                    <TrendingUp className="h-6 w-6" />
                    1,923
                  </div>
                  <p className="text-sm text-muted-foreground">Messages Today</p>
                </CardContent>
              </Card>
            </div>

            {/* Chat Messages */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Global Chat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Message Input */}
                <div className="flex gap-3 p-4 bg-muted/50 rounded-lg">
                  <Avatar>
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-3">
                    <Textarea
                      placeholder="Share your thoughts, ask questions, or help others..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="resize-none bg-background border-border"
                      rows={3}
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">
                        Be respectful and helpful to fellow learners
                      </span>
                      <Button 
                        onClick={handleSendMessage}
                        className="bg-gradient-primary hover:opacity-90"
                        disabled={!newMessage.trim()}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-4">
                  {chatMessages.map((message) => (
                    <div key={message.id} className="flex gap-3 p-4 rounded-lg hover:bg-muted/30 transition-colors">
                      <Avatar>
                        <AvatarFallback>
                          {message.user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-foreground">{message.user.name}</span>
                          <span className="text-lg">{message.user.country}</span>
                          <Badge className={levelColors[message.user.level as keyof typeof levelColors]}>
                            {message.user.level}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{message.time}</span>
                        </div>
                        <p className="text-foreground leading-relaxed">{message.message}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <button className="flex items-center gap-1 text-muted-foreground hover:text-destructive transition-colors">
                            <Heart className="h-4 w-4" />
                            {message.likes}
                          </button>
                          <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                            <MessageCircle className="h-4 w-4" />
                            {message.replies}
                          </button>
                          <button className="flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors">
                            <Share2 className="h-4 w-4" />
                            Share
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Online Users */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                  Online Users
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {onlineUsers.map((user, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="relative">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {user.online && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-background" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                        <span className="text-sm">{user.country}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{user.status}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Help */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle className="text-sm">Community Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground space-y-2">
                <p>• Be respectful and constructive</p>
                <p>• Share knowledge and help others</p>
                <p>• Ask questions - no question is too basic</p>
                <p>• Use appropriate language for all ages</p>
                <p>• Search before asking common questions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};