import { Badge } from "@/components/ui/badge";
import { Trophy, Zap, Brain, Target } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface AchievementBadgeProps {
  type: 'firstSteps' | 'quickLearner' | 'problemSolver' | 'roboticsExpert';
  earned: boolean;
  points?: number;
}

const badgeConfig = {
  firstSteps: {
    icon: Target,
    color: 'bg-success/20 text-success-foreground border-success/50',
    gradient: 'from-success to-success/80'
  },
  quickLearner: {
    icon: Zap,
    color: 'bg-warning/20 text-warning-foreground border-warning/50',
    gradient: 'from-warning to-warning/80'
  },
  problemSolver: {
    icon: Brain,
    color: 'bg-primary/20 text-primary-foreground border-primary/50',
    gradient: 'from-primary to-primary/80'
  },
  roboticsExpert: {
    icon: Trophy,
    color: 'bg-accent/20 text-accent-foreground border-accent/50',
    gradient: 'from-accent to-accent/80'
  }
};

export const AchievementBadge = ({ type, earned, points }: AchievementBadgeProps) => {
  const { t } = useLanguage();
  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <div className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${
      earned 
        ? `${config.color} badge-glow` 
        : 'bg-muted/50 text-muted-foreground border-muted opacity-60'
    }`}>
      <div className="flex flex-col items-center text-center space-y-2">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
          earned ? `bg-gradient-to-br ${config.gradient}` : 'bg-muted'
        }`}>
          <Icon className={`h-6 w-6 ${earned ? 'text-white' : 'text-muted-foreground'}`} />
        </div>
        
        <div>
          <h3 className="font-semibold text-sm">{t(type)}</h3>
          {points && earned && (
            <p className="text-xs opacity-80">+{points} {t('points')}</p>
          )}
        </div>
      </div>
      
      {earned && (
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
          <span className="text-xs">✓</span>
        </div>
      )}
    </div>
  );
};