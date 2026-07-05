'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { updateTicketStatus, deleteTicket, setSearchQuery, setStatusFilter, setPriorityFilter, setDateRange } from '@/store/supportSlice';
import { SupportTicket } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Trash2, Inbox, MessageSquare, Clock, CheckCircle2, User, RotateCcw } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';

export default function SupportPage() {
  const dispatch = useAppDispatch();
  const { items: tickets, searchQuery, statusFilter, priorityFilter, dateRange } = useAppSelector((state) => state.support);

  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);

  const filteredTickets = tickets.filter(t => {
    const matchesSearch = t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;

    let matchesDate = true;
    if (dateRange?.start || dateRange?.end) {
      const itemDate = new Date(t.createdAt);
      itemDate.setHours(0, 0, 0, 0);
      if (dateRange.start) {
        const startDate = new Date(dateRange.start);
        startDate.setHours(0, 0, 0, 0);
        if (itemDate < startDate) matchesDate = false;
      }
      if (dateRange.end) {
        const endDate = new Date(dateRange.end);
        endDate.setHours(23, 59, 59, 999);
        if (itemDate > endDate) matchesDate = false;
      }
    }
    
    return matchesSearch && matchesStatus && matchesPriority && matchesDate;
  });

  const handleResetFilters = () => {
    dispatch(setSearchQuery(''));
    dispatch(setStatusFilter('All'));
    dispatch(setPriorityFilter('All'));
    dispatch(setDateRange({ start: '', end: '' }));
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent': return <Badge variant="destructive">Urgent</Badge>;
      case 'high': return <Badge className="bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20">High</Badge>;
      case 'medium': return <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20">Medium</Badge>;
      case 'low': return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20 hover:bg-blue-500/20">Low</Badge>;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open': return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Open</Badge>;
      case 'in_progress': return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20">In Progress</Badge>;
      case 'resolved': return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">Resolved</Badge>;
      case 'closed': return <Badge className="bg-zinc-500/10 text-zinc-600 border-zinc-500/20">Closed</Badge>;
      default: return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Support Tickets</h1>
          <p className="text-muted-foreground text-sm">
            Manage customer inquiries and support requests.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6 mt-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search tickets by ID, subject, or customer..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="pl-9 bg-card/60 backdrop-blur-md border-border/50 focus-visible:ring-primary h-10 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap md:flex-nowrap gap-4">
          <div className="w-full md:w-[150px]">
            <Select value={statusFilter} onValueChange={(val) => val && dispatch(setStatusFilter(val))}>
              <SelectTrigger className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="border-border/50 rounded-xl">
                <SelectItem value="All" className="rounded-lg">All Statuses</SelectItem>
                <SelectItem value="open" className="rounded-lg">Open</SelectItem>
                <SelectItem value="in_progress" className="rounded-lg">In Progress</SelectItem>
                <SelectItem value="resolved" className="rounded-lg">Resolved</SelectItem>
                <SelectItem value="closed" className="rounded-lg">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full md:w-[150px]">
            <Select value={priorityFilter} onValueChange={(val) => val && dispatch(setPriorityFilter(val))}>
              <SelectTrigger className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent className="border-border/50 rounded-xl">
                <SelectItem value="All" className="rounded-lg">All Priorities</SelectItem>
                <SelectItem value="urgent" className="rounded-lg">Urgent</SelectItem>
                <SelectItem value="high" className="rounded-lg">High</SelectItem>
                <SelectItem value="medium" className="rounded-lg">Medium</SelectItem>
                <SelectItem value="low" className="rounded-lg">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full md:w-[140px]">
            <Input 
              type="date" 
              value={dateRange?.start || ''}
              onChange={(e) => dispatch(setDateRange({ start: e.target.value, end: dateRange?.end || '' }))}
              className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl text-muted-foreground w-full"
              title="Start Date"
            />
          </div>
          <div className="w-full md:w-[140px]">
            <Input 
              type="date" 
              value={dateRange?.end || ''}
              onChange={(e) => dispatch(setDateRange({ start: dateRange?.start || '', end: e.target.value }))}
              className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl text-muted-foreground w-full"
              title="End Date"
            />
          </div>

          <Button 
            variant="outline" 
            onClick={handleResetFilters} 
            className="rounded-xl border-border/50 h-10 px-4 text-muted-foreground hover:text-foreground bg-card/60 backdrop-blur-md"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {filteredTickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
          <Inbox className="w-10 h-10 text-muted-foreground mb-3" />
          <h3 className="font-semibold text-lg text-foreground">No Tickets Found</h3>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/15 border-b border-border/50">
              <TableRow>
                <TableHead className="pl-6 w-[120px]">Ticket ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right pr-6 w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTickets.map((ticket) => (
                <TableRow key={ticket.id} className="border-b border-border/40 hover:bg-muted/20 cursor-pointer" onClick={() => setSelectedTicket(ticket)}>
                  <TableCell className="pl-6 py-4 font-mono text-sm">{ticket.id}</TableCell>
                  <TableCell className="py-4">
                    <div className="font-medium">{ticket.customerName}</div>
                    <div className="text-xs text-muted-foreground">{ticket.customerEmail}</div>
                  </TableCell>
                  <TableCell className="py-4 font-medium max-w-[200px] truncate">{ticket.subject}</TableCell>
                  <TableCell className="py-4">{getPriorityBadge(ticket.priority)}</TableCell>
                  <TableCell className="py-4">{getStatusBadge(ticket.status)}</TableCell>
                  <TableCell className="py-4 text-sm text-muted-foreground">{new Date(ticket.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right pr-6 py-4" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="icon" onClick={() => dispatch(deleteTicket(ticket.id))} className="w-8 h-8 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-500" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Ticket Details Drawer */}
      <Sheet open={!!selectedTicket} onOpenChange={(open) => !open && setSelectedTicket(null)}>
        <SheetContent className="sm:max-w-[500px] border-border/50 bg-popover/95 backdrop-blur-md">
          {selectedTicket && (
            <>
              <SheetHeader className="mb-6 border-b border-border/40 pb-4">
                <SheetTitle className="text-xl flex items-center space-x-2">
                  <span>{selectedTicket.subject}</span>
                </SheetTitle>
                <SheetDescription className="flex items-center space-x-2 mt-2">
                  <span className="font-mono text-xs">{selectedTicket.id}</span>
                  <span>•</span>
                  {getStatusBadge(selectedTicket.status)}
                  {getPriorityBadge(selectedTicket.priority)}
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 rounded-xl bg-muted/20 border border-border/40">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{selectedTicket.customerName}</h4>
                    <p className="text-sm text-muted-foreground">{selectedTicket.customerEmail}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center">
                    <MessageSquare className="w-4 h-4 mr-2" /> Message
                  </h4>
                  <div className="p-4 rounded-xl bg-card border border-border/50 text-sm leading-relaxed">
                    {selectedTicket.message}
                  </div>
                </div>

                <div className="flex flex-col space-y-3">
                  <h4 className="text-sm font-medium text-muted-foreground">Quick Actions</h4>
                  
                  {selectedTicket.status !== 'in_progress' && (
                    <Button variant="outline" className="justify-start border-border/50" onClick={() => dispatch(updateTicketStatus({ id: selectedTicket.id, status: 'in_progress' }))}>
                      <Clock className="w-4 h-4 mr-2 text-amber-500" /> Mark as In Progress
                    </Button>
                  )}
                  {selectedTicket.status !== 'resolved' && (
                    <Button variant="outline" className="justify-start border-border/50" onClick={() => dispatch(updateTicketStatus({ id: selectedTicket.id, status: 'resolved' }))}>
                      <CheckCircle2 className="w-4 h-4 mr-2 text-blue-500" /> Mark as Resolved
                    </Button>
                  )}
                  {selectedTicket.status !== 'closed' && (
                    <Button variant="outline" className="justify-start border-border/50" onClick={() => dispatch(updateTicketStatus({ id: selectedTicket.id, status: 'closed' }))}>
                      <Trash2 className="w-4 h-4 mr-2 text-zinc-500" /> Close Ticket
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

    </DashboardLayout>
  );
}
