import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart3, CalendarDays, Wallet } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
          TradeJournal
        </div>
        <div>
          <Link to="/auth">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              Get Started <span className="ml-2">→</span>
            </Button>
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center mt-12 sm:mt-24">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
          Master Your Trading with <br />
          <span className="text-primary">Data-Driven Insights</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl text-lg sm:text-xl mb-10">
          Track every trade, analyze your performance, and make smarter decisions with our comprehensive trading journal platform.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-24">
          <Link to="/auth">
            <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 h-14">
              Start Free <span className="ml-2">→</span>
            </Button>
          </Link>
          <Link to="/auth">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 border-border hover:bg-muted">
              Sign In
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full pb-24 text-left">
          <Card className="bg-card border-border shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <BarChart3 className="text-primary w-6 h-6" />
              </div>
              <CardTitle>Advanced Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-muted-foreground">
                Track your P&L, win rate, and performance metrics.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <CalendarDays className="text-primary w-6 h-6" />
              </div>
              <CardTitle>Trading Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-muted-foreground">
                Visualize your trades on an interactive calendar.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Wallet className="text-primary w-6 h-6" />
              </div>
              <CardTitle>Multi-Account Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-muted-foreground">
                Manage multiple trading accounts in one place.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-border py-8 text-center text-muted-foreground">
        <p className="text-sm">© 2026 TradeJournal. Built for traders, by traders.</p>
      </footer>
    </div>
  );
}
