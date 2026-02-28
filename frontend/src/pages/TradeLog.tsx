import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AddTradeModal } from '@/components/trades/AddTradeModal';

const fetchTrades = async (accountId?: string) => {
  const token = localStorage.getItem('token');
  const params = accountId && accountId !== 'all' ? `?accountId=${accountId}` : '';
  const { data } = await axios.get(`http://localhost:8080/api/trades${params}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return data;
};

const deleteTrade = async (id: number) => {
  const token = localStorage.getItem('token');
  await axios.delete(`http://localhost:8080/api/trades/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const createTrade = async (tradeData: any) => {
  const token = localStorage.getItem('token');
  
  // Format numeric and optional fields for backend
  const payload = {
    ...tradeData,
    entryPrice: parseFloat(tradeData.entryPrice),
    quantity: parseFloat(tradeData.quantity),
    accountId: parseInt(tradeData.accountId || "0", 10),
    exitPrice: tradeData.exitPrice ? parseFloat(tradeData.exitPrice) : null,
    stopLoss: tradeData.stopLoss ? parseFloat(tradeData.stopLoss) : null,
    takeProfit: tradeData.takeProfit ? parseFloat(tradeData.takeProfit) : null,
    pnl: tradeData.pnl ? parseFloat(tradeData.pnl) : null,
    entryDate: new Date(tradeData.entryDate).toISOString(),
    exitDate: tradeData.exitDate ? new Date(tradeData.exitDate).toISOString() : null,
  };

  const { data } = await axios.post(`http://localhost:8080/api/trades`, payload, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return data;
};

export default function TradeLog() {
  const [selectedAccountId, setSelectedAccountId] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: trades, isLoading } = useQuery({ 
    queryKey: ['trades', selectedAccountId], 
    queryFn: () => fetchTrades(selectedAccountId)
  });

  const { data: accounts } = useQuery({ 
    queryKey: ['accounts'], 
    queryFn: async () => {
      const token = localStorage.getItem('token');
      const { data } = await axios.get(`http://localhost:8080/api/accounts`, { headers: { Authorization: `Bearer ${token}` }});
      return data;
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTrade,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trades'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  const createMutation = useMutation({
    mutationFn: createTrade,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trades'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      setIsAddModalOpen(false);
    }
  });

  if (isLoading) return <div className="p-8">Loading trade log...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Trade Log</h1>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <Select value={selectedAccountId} onValueChange={setSelectedAccountId}>
            <SelectTrigger className="w-[180px] bg-card border-border shadow-sm">
              <SelectValue placeholder="All Accounts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>
              {accounts?.map((acc: {id: number, name: string}) => (
                <SelectItem key={acc.id} value={acc.id.toString()}>{acc.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            onClick={() => setIsAddModalOpen(true)}
          >
            <Plus className="w-4 h-4" /> Add Trade
          </Button>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card/50 backdrop-blur-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="border-border">
              <TableHead className="w-[120px]">Date</TableHead>
              <TableHead>Symbol</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Entry</TableHead>
              <TableHead className="text-right">Exit</TableHead>
              <TableHead className="text-right">Qty</TableHead>
              <TableHead className="text-right">P&L</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trades?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                  No trades found. Add a trade to get started.
                </TableCell>
              </TableRow>
            ) : (
              trades?.map((trade: {id: number, symbol: string, type: string, entryDate: string, entryPrice: number, exitPrice: number | null, quantity: number, pnl: number | null, status: string}) => (
                <TableRow key={trade.id} className="border-border">
                  <TableCell className="font-medium">
                    {new Date(trade.entryDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="font-bold">{trade.symbol}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      trade.type === 'LONG' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'
                    }`}>
                      {trade.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">${trade.entryPrice?.toFixed(2) || '0.00'}</TableCell>
                  <TableCell className="text-right">
                    {trade.exitPrice ? `$${trade.exitPrice.toFixed(2)}` : '-'}
                  </TableCell>
                  <TableCell className="text-right">{trade.quantity}</TableCell>
                  <TableCell className={`text-right font-bold ${
                    (trade.pnl ?? 0) > 0 ? 'text-primary' : ((trade.pnl ?? 0) < 0 ? 'text-destructive' : '')
                  }`}>
                    {trade.pnl !== null && trade.pnl !== undefined ? `$${trade.pnl.toFixed(2)}` : '-'}
                  </TableCell>
                  <TableCell>
                     <span className={`px-2 py-1 rounded-full text-xs border ${
                      trade.status === 'OPEN' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-muted text-muted-foreground border-border'
                    }`}>
                      {trade.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this trade?')) {
                          deleteMutation.mutate(trade.id)
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AddTradeModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSave={(data) => createMutation.mutate(data)} 
        isLoading={createMutation.isPending}
        accounts={accounts}
      />
    </div>
  );
}
