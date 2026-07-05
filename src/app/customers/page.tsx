'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { TableSkeleton } from '@/components/shared/LoadingSkeleton';
import api from '@/lib/api';
import { Customer } from '@/types';
import { FiUsers, FiDollarSign, FiSearch, FiInbox, FiTrendingUp, FiShoppingBag, FiMail, FiRefreshCcw } from 'react-icons/fi';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadCustomers() {
      try {
        setLoading(true);
        const res = await api.get<Customer[]>('/api/customers');
        setCustomers(res.data);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch customers.');
      } finally {
        setLoading(false);
      }
    }
    loadCustomers();
  }, []);

  // Filtered customers
  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Stats calculation
  const totalCustomers = customers.length;
  const totalSpent = customers.reduce((sum, c) => sum + c.totalSpent, 0);
  const averageSpent = totalCustomers > 0 ? totalSpent / totalCustomers : 0;
  const totalOrders = customers.reduce((sum, c) => sum + c.totalOrders, 0);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Customers</h1>
          <p className="text-muted-foreground text-sm">
            View customer details, total orders placed, and lifetime values.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-500 text-sm flex items-center">
          <FiMail className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}

      {/* Customer Stats Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {loading ? (
          <>
            <div className="h-28 rounded-xl bg-muted animate-pulse" />
            <div className="h-28 rounded-xl bg-muted animate-pulse" />
            <div className="h-28 rounded-xl bg-muted animate-pulse" />
          </>
        ) : (
          <>
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle>
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center">
                  <FiUsers className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalCustomers} users</div>
                <p className="flex items-center text-xs text-emerald-500 mt-1">
                  <FiTrendingUp className="mr-1 w-3 h-3" /> +15.2% acquisition growth
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 bg-card/60 backdrop-blur-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center">
                  <FiShoppingBag className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalOrders} purchases</div>
                <p className="flex items-center text-xs text-emerald-500 mt-1">
                  <FiTrendingUp className="mr-1 w-3 h-3" /> +8.6% purchase volume
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 bg-card/60 backdrop-blur-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">Average LTV</CardTitle>
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 flex items-center justify-center">
                  <FiDollarSign className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(averageSpent)}</div>
                <p className="text-xs text-muted-foreground mt-1">Customer lifetime value average</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Filters and Search controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 mt-6">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search customers by name or email address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card/60 backdrop-blur-md border-border/50 focus-visible:ring-primary h-10 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap md:flex-nowrap gap-4">
          <Button 
            variant="outline" 
            onClick={() => setSearchQuery('')} 
            className="rounded-xl border-border/50 h-10 px-4 text-muted-foreground hover:text-foreground bg-card/60 backdrop-blur-md"
          >
            <FiRefreshCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {/* Customers Table */}
      {loading ? (
        <TableSkeleton rows={5} cols={5} />
      ) : filteredCustomers.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
          <FiInbox className="w-10 h-10 text-muted-foreground mb-3" />
          <h3 className="font-semibold text-lg text-foreground">No Customers Found</h3>
          <p className="text-sm text-muted-foreground max-w-sm mt-1">
            Try adjusting your search criteria.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/15 border-b border-border/50">
              <TableRow>
                <TableHead className="pl-6">Profile</TableHead>
                <TableHead>Email Address</TableHead>
                <TableHead>Total Orders</TableHead>
                <TableHead>Lifetime Value</TableHead>
                <TableHead className="pr-6 text-right">Last Purchase Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id} className="border-b border-border/40 hover:bg-muted/20">
                  <TableCell className="pl-6 py-4 flex items-center space-x-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={customer.avatar}
                      alt={customer.name}
                      className="w-9 h-9 object-cover rounded-full ring-2 ring-primary/10"
                    />
                    <span className="font-semibold text-foreground text-sm">{customer.name}</span>
                  </TableCell>
                  <TableCell className="text-sm py-4">{customer.email}</TableCell>
                  <TableCell className="text-sm py-4 font-medium">{customer.totalOrders} orders</TableCell>
                  <TableCell className="text-sm py-4 font-semibold text-primary">
                    {formatCurrency(customer.totalSpent)}
                  </TableCell>
                  <TableCell className="text-sm py-4 pr-6 text-right text-muted-foreground">
                    {formatDate(customer.lastOrderDate)}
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
