import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import { LearningCard } from "@/components/LearningCard";
import { Search, Filter, BookOpen, Play, Clock } from "lucide-react";
import tutorialImage from "@/assets/tutorial-robotics.jpg";
import aiLearningImage from "@/assets/ai-learning.jpg";
import simulationImage from "@/assets/simulation-bg.jpg";

const tutorials = {
  beginner: [
    {
      id: 1,
      title: "What is a Robot?",
      description: "Learn the basic definition and characteristics of robots in this introductory lesson.",
      level: 'beginner' as const,
      progress: 100,
      duration: "15m",
      rating: 4.9,
      image: tutorialImage,
      isLocked: false
    },
    {
      id: 2,
      title: "Types of Robots",
      description: "Explore different categories of robots and their applications in various industries.",
      level: 'beginner' as const,
      progress: 80,
      duration: "25m",
      rating: 4.8,
      image: aiLearningImage,
      isLocked: false
    },
    {
      id: 3,
      title: "Robot Components",
      description: "Understanding the basic components that make up a robotic system.",
      level: 'beginner' as const,
      progress: 0,
      duration: "30m",
      rating: 4.7,
      image: simulationImage,
      isLocked: false
    }
  ],
  intermediate: [
    {
      id: 4,
      title: "Sensor Integration",
      description: "Learn how to integrate various sensors into your robotic systems.",
      level: 'intermediate' as const,
      progress: 60,
      duration: "45m",
      rating: 4.6,
      image: tutorialImage,
      isLocked: false
    },
    {
      id: 5,
      title: "Motor Control",
      description: "Master the art of controlling different types of motors in robotics.",
      level: 'intermediate' as const,
      progress: 30,
      duration: "50m",
      rating: 4.8,
      image: aiLearningImage,
      isLocked: false
    }
  ],
  advanced: [
    {
      id: 6,
      title: "Machine Learning in Robotics",
      description: "Apply machine learning algorithms to create intelligent robotic behaviors.",
      level: 'advanced' as const,
      progress: 0,
      duration: "2h 30m",
      rating: 4.9,
      isLocked: true,
      image: simulationImage
    }
  ]
};

export const Tutorials = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('beginner');

  const filteredTutorials = tutorials[activeTab as keyof typeof tutorials].filter(
    tutorial => tutorial.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background p-6 md:pl-80">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">{t('tutorials')}</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Comprehensive robotics tutorials from basic concepts to advanced techniques
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="bg-gradient-card border-border mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tutorials..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background border-border"
                />
              </div>
              <Button variant="outline" className="border-border">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tutorial Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto bg-muted">
            <TabsTrigger value="beginner" className="data-[state=active]:bg-success data-[state=active]:text-success-foreground">
              {t('beginner')}
            </TabsTrigger>
            <TabsTrigger value="intermediate" className="data-[state=active]:bg-warning data-[state=active]:text-warning-foreground">
              {t('intermediate')}
            </TabsTrigger>
            <TabsTrigger value="advanced" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">
              {t('advanced')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="beginner" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTutorials.map((tutorial) => (
                <LearningCard
                  key={tutorial.id}
                  title={tutorial.title}
                  description={tutorial.description}
                  level={tutorial.level}
                  progress={tutorial.progress}
                  duration={tutorial.duration}
                  rating={tutorial.rating}
                  isLocked={tutorial.isLocked}
                  image={tutorial.image}
                  onStart={() => console.log('Starting tutorial:', tutorial.title)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="intermediate" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTutorials.map((tutorial) => (
                <LearningCard
                  key={tutorial.id}
                  title={tutorial.title}
                  description={tutorial.description}
                  level={tutorial.level}
                  progress={tutorial.progress}
                  duration={tutorial.duration}
                  rating={tutorial.rating}
                  isLocked={tutorial.isLocked}
                  image={tutorial.image}
                  onStart={() => console.log('Starting tutorial:', tutorial.title)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTutorials.map((tutorial) => (
                <LearningCard
                  key={tutorial.id}
                  title={tutorial.title}
                  description={tutorial.description}
                  level={tutorial.level}
                  progress={tutorial.progress}
                  duration={tutorial.duration}
                  rating={tutorial.rating}
                  isLocked={tutorial.isLocked}
                  image={tutorial.image}
                  onStart={() => console.log('Starting tutorial:', tutorial.title)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Stats Summary */}
        <Card className="bg-gradient-card border-border mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5 text-primary" />
              Your Tutorial Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">12</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">5</div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  <Clock className="inline h-5 w-5 mr-1" />
                  28h
                </div>
                <div className="text-sm text-muted-foreground">Total Study Time</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};