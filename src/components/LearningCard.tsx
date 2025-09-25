import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, Star, Lock, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface LearningCardProps {
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  progress?: number;
  duration: string;
  rating: number;
  isLocked?: boolean;
  image?: string;
  onStart: () => void;
}

const levelColors = {
  beginner: 'bg-success/20 text-success-foreground border-success/30',
  intermediate: 'bg-warning/20 text-warning-foreground border-warning/30',
  advanced: 'bg-destructive/20 text-destructive-foreground border-destructive/30'
};

export const LearningCard = ({
  title,
  description,
  level,
  progress = 0,
  duration,
  rating,
  isLocked = false,
  image,
  onStart
}: LearningCardProps) => {
  const { t } = useLanguage();

  return (
    <Card className="group hover-lift bg-gradient-card border-border overflow-hidden">
      {/* Image Header */}
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {isLocked && (
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
              <Lock className="h-8 w-8 text-muted-foreground" />
            </div>
          )}
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {title}
          </CardTitle>
          <Badge className={levelColors[level]}>
            {t(level)}
          </Badge>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress bar */}
        {progress > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('progress')}</span>
              <span className="text-primary font-medium">{progress}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full progress-bar transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Meta info */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Action button */}
        <Button 
          onClick={onStart}
          disabled={isLocked}
          className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
          size="lg"
        >
          {isLocked ? (
            <>
              <Lock className="mr-2 h-4 w-4" />
              {t('locked')}
            </>
          ) : progress > 0 ? (
            <>
              <Play className="mr-2 h-4 w-4" />
              {t('continue')}
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              {t('start')}
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};