import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";
import { LearningCard } from "@/components/LearningCard";
import { AchievementBadge } from "@/components/AchievementBadge";
import { 
  TrendingUp, 
  BookOpen, 
  Play, 
  Brain, 
  Users,
  Star,
  Clock,
  Zap
} from "lucide-react";
import heroImage from "@/assets/hero-robotics.jpg";
import tutorialImage from "@/assets/tutorial-robotics.jpg";
import aiLearningImage from "@/assets/ai-learning.jpg";
import simulationImage from "@/assets/simulation-bg.jpg";

const learningPaths = [
  {
    id: 1,
    title: "Introduction to Robotics",
    description: "Learn the fundamentals of robotics, including basic concepts, history, and applications in modern technology.",
    level: 'beginner' as const,
    progress: 75,
    duration: "2h 30m",
    rating: 4.8,
    image: tutorialImage
  },
  {
    id: 2,
    title: "Robot Programming Basics",
    description: "Master basic programming concepts for robots using visual programming and simple code structures.",
    level: 'beginner' as const,
    progress: 45,
    duration: "3h 15m",
    rating: 4.7,
    image: aiLearningImage
  },
  {
    id: 3,
    title: "Advanced Kinematics",
    description: "Dive deep into robot movement, inverse kinematics, and complex motion planning algorithms.",
    level: 'advanced' as const,
    progress: 0,
    duration: "5h 20m",
    rating: 4.9,
    isLocked: true,
    image: simulationImage
  }
];

const recentActivities = [
  { id: 1, type: 'tutorial', title: 'Completed: Servo Motor Basics', time: '2h ago', points: 150 },
  { id: 2, type: 'quiz', title: 'Quiz Score: 95% in Sensors', time: '1d ago', points: 200 },
  { id: 3, type: 'simulation', title: 'Built: Line Following Robot', time: '2d ago', points: 300 },
];

export const Dashboard = () => {
  const { t } = useLanguage();
  const [overallProgress, setOverallProgress] = useState(60);
  const [totalPoints, setTotalPoints] = useState(2450);

  const stats = [
    {
      title: t('tutorials'),
      value: '12',
      change: '+2',
      icon: BookOpen,
      color: 'text-success'
    },
    {
      title: t('simulations'),
      value: '8',
      change: '+1',
      icon: Play,
      color: 'text-primary'
    },
    {
      title: t('quizzes'),
      value: '15',
      change: '+3',
      icon: Brain,
      color: 'text-accent'
    },
    {
      title: t('points'),
      value: totalPoints.toLocaleString(),
      change: '+250',
      icon: Star,
      color: 'text-warning'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden rounded-b-3xl">
        <img 
          src={heroImage} 
          alt="Robotics Learning" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-bold text-foreground mb-4">
                {t('welcome')}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {t('subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                  <Play className="mr-2 h-5 w-5" />
                  {t('continue')} {t('learningPath')}
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  <Users className="mr-2 h-5 w-5" />
                  {t('community')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gradient-card border-border hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                    <p className={`text-sm ${stat.color} font-medium`}>{stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gradient-primary/20`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Learning Path */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">{t('learningPath')}</h2>
              <Button variant="outline" size="sm">
                <TrendingUp className="mr-2 h-4 w-4" />
                View All
              </Button>
            </div>
            
            <div className="space-y-6">
              {learningPaths.map((path) => (
                <LearningCard
                  key={path.id}
                  title={path.title}
                  description={path.description}
                  level={path.level}
                  progress={path.progress}
                  duration={path.duration}
                  rating={path.rating}
                  isLocked={path.isLocked}
                  image={path.image}
                  onStart={() => console.log('Starting:', path.title)}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Overview */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  {t('progress')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Overall Progress</span>
                    <span className="text-primary font-medium">{overallProgress}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full progress-bar"
                      style={{ width: `${overallProgress}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="h-4 w-4 text-warning" />
                  <span className="text-muted-foreground">Current streak: <strong>7 days</strong></span>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-warning" />
                  {t('achievements')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <AchievementBadge type="firstSteps" earned={true} points={100} />
                  <AchievementBadge type="quickLearner" earned={true} points={200} />
                  <AchievementBadge type="problemSolver" earned={false} points={300} />
                  <AchievementBadge type="roboticsExpert" earned={false} points={500} />
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-accent" />
                  {t('recentActivity')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-card-foreground truncate">
                          {activity.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      <div className="text-xs font-medium text-success">
                        +{activity.points}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};