import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../../lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';

export interface AddTradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  isLoading?: boolean;
  accounts?: any[];
}

export const AddTradeModal = ({ isOpen, onClose, onSave, isLoading, accounts = [] }: AddTradeModalProps) => {
  const [formData, setFormData] = useState({
    symbol: '',
    type: 'LONG',
    entryPrice: '',
    exitPrice: '',
    quantity: '',
    entryDate: '',
    exitDate: '',
    stopLoss: '',
    takeProfit: '',
    pnl: '',
    status: 'OPEN',
    exitReason: 'Not Set',
    accountId: '',
    strategy: '',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  React.useEffect(() => {
    if (accounts && accounts.length > 0 && !formData.accountId) {
      setFormData(prev => ({ ...prev, accountId: accounts[0].id.toString() }));
    }
  }, [accounts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.accountId) {
      alert("Please select an account before submitting.");
      return;
    }
    if (!formData.entryDate) {
      alert("Please select an entry date.");
      return;
    }
    onSave(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[700px] bg-card text-card-foreground border-border shadow-2xl">
        <DialogHeader className="border-b border-border pb-4 mb-4">
          <DialogTitle>Add New Trade</DialogTitle>
          <DialogDescription className="sr-only">Enter the details of your trade to add it to your journal.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="symbol" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Symbol</Label>
              <Input
                id="symbol"
                name="symbol"
                value={formData.symbol}
                onChange={handleChange}
                autoComplete="off"
                className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="AAPL"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Type</Label>
              <Select value={formData.type} onValueChange={(val) => handleSelectChange('type', val)}>
                <SelectTrigger className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border text-foreground">
                  <SelectItem value="LONG">Long</SelectItem>
                  <SelectItem value="SHORT">Short</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="entryPrice" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Entry Price</Label>
              <Input
                id="entryPrice"
                name="entryPrice"
                type="number"
                step="0.01"
                inputMode="decimal"
                autoComplete="off"
                value={formData.entryPrice}
                onChange={handleChange}
                className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="exitPrice" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Exit Price</Label>
              <Input
                id="exitPrice"
                name="exitPrice"
                type="number"
                step="0.01"
                inputMode="decimal"
                autoComplete="off"
                value={formData.exitPrice}
                onChange={handleChange}
                className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Quantity</Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                step="0.01"
                inputMode="decimal"
                autoComplete="off"
                value={formData.quantity}
                onChange={handleChange}
                className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2 flex flex-col justify-end">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Entry Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal h-9 px-3 py-1 bg-background border-border hover:bg-background hover:text-foreground focus:border-primary focus:ring-1 focus:ring-primary",
                      !formData.entryDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.entryDate ? format(new Date(formData.entryDate), "PPP") : <span>Select date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-card border-border" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.entryDate ? new Date(formData.entryDate) : undefined}
                    onSelect={(date) => handleSelectChange('entryDate', date ? date.toISOString() : '')}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2 flex flex-col justify-end">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Exit Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal h-9 px-3 py-1 bg-background border-border hover:bg-background hover:text-foreground focus:border-primary focus:ring-1 focus:ring-primary",
                      !formData.exitDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.exitDate ? format(new Date(formData.exitDate), "PPP") : <span>Select date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-card border-border" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.exitDate ? new Date(formData.exitDate) : undefined}
                    onSelect={(date) => handleSelectChange('exitDate', date ? date.toISOString() : '')}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stopLoss" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Stop Loss</Label>
              <Input
                id="stopLoss"
                name="stopLoss"
                type="number"
                step="0.01"
                inputMode="decimal"
                autoComplete="off"
                value={formData.stopLoss}
                onChange={handleChange}
                className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="takeProfit" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Take Profit</Label>
              <Input
                id="takeProfit"
                name="takeProfit"
                type="number"
                step="0.01"
                inputMode="decimal"
                autoComplete="off"
                value={formData.takeProfit}
                onChange={handleChange}
                className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pnl" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">P&L</Label>
              <Input
                id="pnl"
                name="pnl"
                type="number"
                step="0.01"
                inputMode="decimal"
                autoComplete="off"
                value={formData.pnl}
                onChange={handleChange}
                className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

           <div className="grid grid-cols-3 gap-4">
             <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</Label>
              <Select value={formData.status} onValueChange={(val) => handleSelectChange('status', val)}>
                <SelectTrigger className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border text-foreground">
                  <SelectItem value="OPEN">Open</SelectItem>
                  <SelectItem value="CLOSED">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Exit Reason</Label>
              <Select value={formData.exitReason} onValueChange={(val) => handleSelectChange('exitReason', val)}>
                <SelectTrigger className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary">
                  <SelectValue placeholder="Select reason" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border text-foreground">
                  <SelectItem value="Not Set">Not Set</SelectItem>
                  <SelectItem value="Stop Hit">Stop Hit</SelectItem>
                  <SelectItem value="Target Hit">Target Hit</SelectItem>
                  <SelectItem value="Manual Exit">Manual Exit</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Account</Label>
              <Select value={formData.accountId} onValueChange={(val) => handleSelectChange('accountId', val)}>
                <SelectTrigger className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary">
                  <SelectValue placeholder="Select account" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border text-foreground">
                  {accounts.map((acc: any) => (
                    <SelectItem key={acc.id} value={acc.id.toString()}>{acc.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="strategy" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Strategy</Label>
            <Input
              id="strategy"
              name="strategy"
              value={formData.strategy}
              onChange={handleChange}
              autoComplete="off"
              placeholder="e.g., Breakout, Mean Reversion"
              className="bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Notes</Label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange as any}
              placeholder="Trade notes and observations…"
              className="flex min-h-[80px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50 text-foreground resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose} className="border-border text-muted-foreground hover:text-foreground hover:bg-transparent" disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/80 shadow-[0_0_15px_rgba(13,242,242,0.3)] transition-all transform active:scale-95" disabled={isLoading}>
              {isLoading ? 'Adding…' : 'Add Trade'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
