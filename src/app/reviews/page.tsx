'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { updateReviewStatus, deleteReview, setSearchQuery, setStatusFilter, setDateRange } from '@/store/reviewSlice';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Star, Trash2, Inbox, Check, X, RotateCcw } from 'lucide-react';

export default function ReviewsPage() {
  const dispatch = useAppDispatch();
  const { items: reviews, searchQuery, statusFilter, dateRange } = useAppSelector((state) => state.reviews);

  const filteredReviews = reviews.filter(r => {
    const matchesSearch = r.productName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.comment.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    
    let matchesDate = true;
    if (dateRange?.start || dateRange?.end) {
      const itemDate = new Date(r.createdAt);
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
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleResetFilters = () => {
    dispatch(setSearchQuery(''));
    dispatch(setStatusFilter('All'));
    dispatch(setDateRange({ start: '', end: '' }));
  };

  const avgRating = reviews.length > 0 ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1) : '0.0';
  const pendingCount = reviews.filter(r => r.status === 'pending').length;

  const renderStars = (rating: number) => {
    return (
      <div className="flex text-amber-400">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-current' : 'text-muted/30'}`} />
        ))}
      </div>
    );
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Reviews</h1>
          <p className="text-muted-foreground text-sm">
            Manage customer reviews and feedback.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 flex flex-col relative overflow-hidden">
          <p className="text-sm font-medium text-muted-foreground mb-1">Total Reviews</p>
          <h3 className="text-3xl font-bold text-foreground">{reviews.length}</h3>
        </div>
        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 flex flex-col relative overflow-hidden">
          <p className="text-sm font-medium text-muted-foreground mb-1">Average Rating</p>
          <div className="flex items-end space-x-2">
            <h3 className="text-3xl font-bold text-foreground">{avgRating}</h3>
            <Star className="w-6 h-6 text-amber-400 fill-current mb-1" />
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-amber-500/30 flex flex-col relative overflow-hidden">
          <p className="text-sm font-medium text-muted-foreground mb-1 text-amber-500">Pending Moderation</p>
          <h3 className="text-3xl font-bold text-amber-500">{pendingCount}</h3>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search reviews by product, customer, or comment..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="pl-9 bg-card/60 backdrop-blur-md border-border/50 focus-visible:ring-primary h-10 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap md:flex-nowrap gap-4">
          <div className="w-full md:w-[160px]">
            <Select value={statusFilter} onValueChange={(val) => val && dispatch(setStatusFilter(val))}>
              <SelectTrigger className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="border-border/50 rounded-xl">
                <SelectItem value="All" className="rounded-lg">All Statuses</SelectItem>
                <SelectItem value="approved" className="rounded-lg">Approved</SelectItem>
                <SelectItem value="pending" className="rounded-lg">Pending</SelectItem>
                <SelectItem value="rejected" className="rounded-lg">Rejected</SelectItem>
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

      {filteredReviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
          <Inbox className="w-10 h-10 text-muted-foreground mb-3" />
          <h3 className="font-semibold text-lg text-foreground">No Reviews Found</h3>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/15 border-b border-border/50">
              <TableRow>
                <TableHead className="pl-6 w-[250px]">Product</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Rating & Comment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-6 w-[140px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReviews.map((review) => (
                <TableRow key={review.id} className="border-b border-border/40 hover:bg-muted/20">
                  <TableCell className="pl-6 py-4">
                    <div className="font-medium text-foreground">{review.productName}</div>
                    <div className="text-xs text-muted-foreground">ID: {review.productId}</div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center space-x-3">
                      <img src={review.customerAvatar || `https://ui-avatars.com/api/?name=${review.customerName}&background=random`} alt={review.customerName} className="w-8 h-8 rounded-full border border-border/50" />
                      <span className="text-sm font-medium">{review.customerName}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 max-w-[300px]">
                    {renderStars(review.rating)}
                    <p className="text-sm mt-2 text-muted-foreground line-clamp-2">{review.comment}</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">{new Date(review.createdAt).toLocaleDateString()}</p>
                  </TableCell>
                  <TableCell className="py-4">
                    {review.status === 'approved' ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">Approved</Badge>
                    ) : review.status === 'rejected' ? (
                      <Badge className="bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20">Rejected</Badge>
                    ) : (
                      <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">Pending</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right pr-6 py-4">
                    <div className="flex justify-end space-x-1">
                      {review.status !== 'approved' && (
                        <Button variant="ghost" size="icon" onClick={() => dispatch(updateReviewStatus({ id: review.id, status: 'approved' }))} className="w-8 h-8 rounded-lg text-emerald-500 hover:bg-emerald-500/10 hover:text-emerald-500" title="Approve">
                          <Check className="w-4 h-4" />
                        </Button>
                      )}
                      {review.status !== 'rejected' && (
                        <Button variant="ghost" size="icon" onClick={() => dispatch(updateReviewStatus({ id: review.id, status: 'rejected' }))} className="w-8 h-8 rounded-lg text-rose-500 hover:bg-rose-500/10 hover:text-rose-500" title="Reject">
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" onClick={() => dispatch(deleteReview(review.id))} className="w-8 h-8 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-500" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </DashboardLayout>
  );
}
