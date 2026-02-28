import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, Mail, Lock, User } from 'lucide-react';
import axios from 'axios';

export default function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    const formData = new FormData(e.currentTarget);
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', Object.fromEntries(formData));
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    const formData = new FormData(e.currentTarget);
    try {
      await axios.post('http://localhost:8080/api/auth/register', Object.fromEntries(formData));
      // Auto login after register
      const loginRes = await axios.post('http://localhost:8080/api/auth/login', {
        email: formData.get('email'),
        password: formData.get('password')
      });
      localStorage.setItem('token', loginRes.data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
      <div className="flex items-center gap-2 font-bold text-2xl text-primary mb-8 px-4 py-2 border border-border rounded-lg bg-card">
        <TrendingUp className="w-6 h-6" />
        TradeJournal
      </div>
      
      <Card className="w-full max-w-md bg-card/50 border-border shadow-2xl backdrop-blur-sm">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl mt-4">Welcome Back</CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            Track your trades, analyze your performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            {errorMsg && (
              <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4 text-center">
                {errorMsg}
              </div>
            )}

            <TabsContent value="signin">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2 relative">
                  <Label htmlFor="email" className="text-muted-foreground">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="email" name="email" type="email" placeholder="trade@example.com" className="pl-10 bg-input border-transparent focus:border-ring" required />
                  </div>
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="password" className="text-muted-foreground">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="password" name="password" type="password" placeholder="••••••••" className="pl-10 bg-input border-transparent focus:border-ring" required />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-lg shadow-[0_0_15px_rgba(45,212,191,0.2)] transition-shadow hover:shadow-[0_0_20px_rgba(45,212,191,0.4)]" disabled={loading}>
                  {loading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2 relative">
                  <Label htmlFor="fullName" className="text-muted-foreground">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="fullName" name="fullName" placeholder="John Doe" className="pl-10 bg-input border-transparent focus:border-ring" required />
                  </div>
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="email" className="text-muted-foreground">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="email" name="email" type="email" placeholder="trade@example.com" className="pl-10 bg-input border-transparent focus:border-ring" required />
                  </div>
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="password" className="text-muted-foreground">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="password" name="password" type="password" placeholder="••••••••" className="pl-10 bg-input border-transparent focus:border-ring" required minLength={6} />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-lg" disabled={loading}>
                  {loading ? 'Creating Account...' : 'Sign Up'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
