import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { 
  Home, 
  BookOpen, 
  Play, 
  Brain, 
  Users, 
  TrendingUp,
  Menu,
  X,
  Zap
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/LanguageSelector";

const navigation = [
  { id: 'dashboard', icon: Home, path: '/' },
  { id: 'tutorials', icon: BookOpen, path: '/tutorials' },
  { id: 'simulations', icon: Play, path: '/simulations' },
  { id: 'quizzes', icon: Brain, path: '/quizzes' },
  { id: 'community', icon: Users, path: '/community' },
  { id: 'progress', icon: TrendingUp, path: '/progress' },
];

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Zap className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-sidebar-foreground">RoboLearn</h1>
            <p className="text-sm text-sidebar-foreground/70">AI Robotics</p>
          </div>
        </div>
        <LanguageSelector />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.id}>
              <NavLink 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive(item.path)
                    ? 'bg-sidebar-accent text-sidebar-primary font-medium'
                    : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <item.icon className={`h-5 w-5 transition-colors ${
                  isActive(item.path) ? 'text-sidebar-primary' : 'group-hover:text-sidebar-foreground'
                }`} />
                <span className="font-medium">{t(item.id)}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="bg-gradient-primary/10 rounded-lg p-3">
          <p className="text-sm text-sidebar-foreground/80 mb-2">🚀 Ready to build robots?</p>
          <Button size="sm" className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90">
            Upgrade Plan
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden bg-card/80 backdrop-blur-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Desktop sidebar */}
      <div className="hidden md:block w-80 fixed inset-y-0 left-0 z-40">
        <SidebarContent />
      </div>

      {/* Mobile sidebar */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-80 z-50 md:hidden">
            <SidebarContent />
          </div>
        </>
      )}
    </>
  );
};