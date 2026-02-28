import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  BookOpen, 
  CalendarDays, 
  BarChart3, 
  BrainCircuit, 
  Wallet, 
  Settings,
  TrendingUp,
  LogOut
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Trade Log', href: '/trades', icon: BookOpen },
  { name: 'Calendar', href: '/calendar', icon: CalendarDays },
  { name: 'Performance', href: '/performance', icon: BarChart3 },
  { name: 'AI Analyzer', href: '/ai', icon: BrainCircuit },
  { name: 'Accounts', href: '/accounts', icon: Wallet },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sidebar-border bg-sidebar/95 backdrop-blur supports-[backdrop-filter]:bg-sidebar/60 text-sidebar-foreground transition-all duration-300">
      <div className="flex h-16 shrink-0 items-center px-6">
        <Link to="/dashboard" className="flex items-center gap-2 font-bold text-xl text-primary">
          <TrendingUp className="w-6 h-6" />
          TradeJournal
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive 
                    ? 'bg-sidebar-primary/10 text-sidebar-primary' 
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="p-4 mt-auto border-t border-sidebar-border">
        <button 
          onClick={() => {
            localStorage.removeItem('token');
            window.location.href = '/auth';
          }}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
