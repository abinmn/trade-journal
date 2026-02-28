import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Target, Activity, BarChart2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const fetchDashboardStats = async (accountId?: string) => {
  const token = localStorage.getItem('token');
  const params = accountId && accountId !== 'all' ? `?accountId=${accountId}` : '';
  const { data } = await axios.get(`http://localhost:8080/api/dashboard/stats${params}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return data;
};

const fetchAccounts = async () => {
  const token = localStorage.getItem('token');
  const { data } = await axios.get(`http://localhost:8080/api/accounts`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return data;
};

export default function Dashboard() {
  const [selectedAccountId, setSelectedAccountId] = useState('all');

  const { data: accounts } = useQuery({ queryKey: ['accounts'], queryFn: fetchAccounts });
  const { data: stats, isLoading } = useQuery({ 
    queryKey: ['dashboard', selectedAccountId], 
    queryFn: () => fetchDashboardStats(selectedAccountId),
    refetchInterval: 60000 
  });

  const [userName, setUserName] = useState('');
  useEffect(() => {
    // Optionally fetch /me to get username
    const fetchMe = async() => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:8080/api/users/me', { headers: { Authorization: `Bearer ${token}` } });
        setUserName(data.user.fullName.split(' ')[0]);
      } catch {
        // ignore
      }
    };
    fetchMe();
  }, []);

  if (isLoading) return <div className="p-8">Loading dashboard...</div>;

  const winRateData = [
    { name: 'Wins', value: stats?.winRate || 0 },
    { name: 'Losses', value: 100 - (stats?.winRate || 0) }
  ];
  const winColors = ['#22c55e', '#ef4444']; // Green, Red

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back{userName ? `, ${userName}` : ''}!</h1>
          <p className="text-muted-foreground mt-1">Here's your trading performance overview</p>
        </div>
        <div className="w-48">
          <Select value={selectedAccountId} onValueChange={setSelectedAccountId}>
            <SelectTrigger className="bg-card">
              <SelectValue placeholder="All Accounts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>
              {accounts?.map((acc: {id: number, name: string}) => (
                <SelectItem key={acc.id} value={acc.id.toString()}>{acc.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/50 backdrop-blur-sm shadow-sm border-border/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total P&L</CardTitle>
            <div className="p-2 bg-primary/10 rounded-md"><TrendingUp className="h-4 w-4 text-primary" /></div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stats?.totalPnl >= 0 ? 'text-primary' : 'text-destructive'}`}>
              ${stats?.totalPnl?.toFixed(2) || '0.00'}
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 backdrop-blur-sm shadow-sm border-border/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Win Rate</CardTitle>
            <div className="p-2 bg-green-500/10 rounded-md"><Target className="h-4 w-4 text-green-500" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {stats?.winRate?.toFixed(1) || '0.0'}%
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm shadow-sm border-border/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Trades</CardTitle>
            <div className="p-2 bg-blue-500/10 rounded-md"><Activity className="h-4 w-4 text-blue-500" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalTrades || 0}</div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm shadow-sm border-border/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Profit Factor</CardTitle>
            <div className="p-2 bg-yellow-500/10 rounded-md"><BarChart2 className="h-4 w-4 text-yellow-500" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {stats?.profitFactor === 999.9 ? '∞' : stats?.profitFactor?.toFixed(2) || '0.00'}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-5 bg-card/50 backdrop-blur-sm shadow-sm border-border/60">
          <CardHeader>
            <CardTitle>Equity Curve</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            {stats?.equityCurve && stats.equityCurve.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.equityCurve} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPnL" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#2DD4BF' }}
                  />
                  <Area type="monotone" dataKey="pnl" stroke="#2DD4BF" strokeWidth={3} fillOpacity={1} fill="url(#colorPnL)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex bg-muted/20 items-center justify-center h-full rounded-md text-muted-foreground border-dashed border-2 border-border/60">
                No closed trades yet to display equity curve.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-2 bg-card/50 backdrop-blur-sm shadow-sm border-border/60">
          <CardHeader>
            <CardTitle>Win/Loss Ratio</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] flex flex-col items-center justify-center">
             {stats?.totalTrades > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height="80%">
                    <PieChart>
                      <Pie
                        data={winRateData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {winRateData.map((_entry, index) => (
                          <Cell key={`cell-${index}`} fill={winColors[index % winColors.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex gap-4 mt-4 text-sm mt-auto pb-4">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Wins</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> Losses</div>
                  </div>
                </>
             ) : (
               <div className="text-muted-foreground text-center px-4">Log some trades to see your ratio</div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
