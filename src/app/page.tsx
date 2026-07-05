'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { SalesChart } from '@/components/dashboard/SalesChart';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { CardSkeleton, ChartSkeleton, TableSkeleton } from '@/components/shared/LoadingSkeleton';
import api from '@/lib/api';
import { DashboardStats, Order } from '@/types';
import { FiDollarSign, FiShoppingBag, FiUsers, FiPackage, FiTrendingUp, FiArrowUpRight, FiInbox, FiSettings } from 'react-icons/fi';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        const res = await api.get<DashboardStats>('/api/stats');
        setStats(res.data);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch dashboard statistics.');
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/10">Delivered</Badge>;
      case 'shipped':
        return <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 hover:bg-blue-500/10">Shipped</Badge>;
      case 'processing':
        return <Badge className="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/10">Processing</Badge>;
      case 'pending':
        return <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/10">Pending</Badge>;
      case 'cancelled':
        return <Badge className="bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500/10">Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <DashboardLayout>
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Here is what is happening with your store overview.
          </p>
        </div>
        <div className="flex space-x-2">
          <Link href="/products" className={buttonVariants({ size: 'sm', className: 'rounded-xl shadow-sm flex items-center' })}>
            Add Product <FiArrowUpRight className="ml-1.5 w-4 h-4" />
          </Link>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-500 text-sm flex items-center">
          <FiInbox className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : stats ? (
          <>
            {/* Revenue Card */}
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md relative overflow-hidden group hover:shadow-md transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center">
                  <FiDollarSign className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
                <p className="flex items-center text-xs text-emerald-500 mt-1">
                  <FiTrendingUp className="mr-1 w-3 h-3" /> +12.5% from last month
                </p>
              </CardContent>
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-300" />
            </Card>

            {/* Sales Card */}
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md relative overflow-hidden group hover:shadow-md transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">Sales Volume</CardTitle>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center">
                  <FiShoppingBag className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+{stats.totalSales}</div>
                <p className="flex items-center text-xs text-emerald-500 mt-1">
                  <FiTrendingUp className="mr-1 w-3 h-3" /> +8.2% from last week
                </p>
              </CardContent>
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-300" />
            </Card>

            {/* Customers Card */}
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md relative overflow-hidden group hover:shadow-md transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Customers</CardTitle>
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 flex items-center justify-center">
                  <FiUsers className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.activeUsers}</div>
                <p className="flex items-center text-xs text-emerald-500 mt-1">
                  <FiTrendingUp className="mr-1 w-3 h-3" /> +4.1% since yesterday
                </p>
              </CardContent>
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-300" />
            </Card>

            {/* Products Card */}
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md relative overflow-hidden group hover:shadow-md transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Products</CardTitle>
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center">
                  <FiPackage className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalProducts}</div>
                <p className="text-xs text-muted-foreground mt-1">In stock items in store</p>
              </CardContent>
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-300" />
            </Card>
          </>
        ) : null}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {loading ? (
            <ChartSkeleton />
          ) : stats ? (
            <SalesChart data={stats.salesChartData} />
          ) : null}
        </div>
        <div>
          {loading ? (
            <ChartSkeleton />
          ) : stats ? (
            <CategoryChart data={stats.categoryChartData} />
          ) : null}
        </div>
      </div>

      {/* Bottom Grid: Recent Activity & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders List */}
        <div className="lg:col-span-2">
          {loading ? (
            <TableSkeleton rows={4} cols={4} />
          ) : stats ? (
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold tracking-tight">Recent Orders</CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    You have {stats.recentOrders.length} recent orders this week.
                  </CardDescription>
                </div>
                <Link href="/orders" className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'rounded-lg text-xs font-semibold text-primary hover:bg-secondary' })}>
                  View All
                </Link>
              </CardHeader>
              <CardContent className="px-0 py-0">
                <Table>
                  <TableHeader className="bg-muted/15 border-b border-border/50">
                    <TableRow>
                      <TableHead className="pl-6">Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right pr-6">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stats.recentOrders.map((order) => (
                      <TableRow key={order.id} className="border-b border-border/40 hover:bg-muted/20">
                        <TableCell className="font-medium pl-6 text-sm py-3.5">{order.id}</TableCell>
                        <TableCell className="text-sm py-3.5">
                          <div className="font-medium">{order.customerName}</div>
                          <div className="text-xs text-muted-foreground">{order.customerEmail}</div>
                        </TableCell>
                        <TableCell className="py-3.5">{getStatusBadge(order.status)}</TableCell>
                        <TableCell className="text-right pr-6 font-medium text-sm py-3.5">
                          {formatCurrency(order.totalAmount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : null}
        </div>

        {/* Quick Actions / Activity Feed Panel */}
        <Card className="border border-border/50 bg-card/60 backdrop-blur-md p-6">
          <CardTitle className="text-lg font-semibold tracking-tight mb-4">Quick Actions</CardTitle>
          <div className="space-y-3.5">
            <Link
              href="/products"
              className="flex items-center justify-between p-3.5 rounded-xl border border-border/40 bg-secondary/20 hover:bg-secondary/45 transition-all text-sm group"
            >
              <div>
                <div className="font-semibold text-foreground">Add New Product</div>
                <div className="text-xs text-muted-foreground">List a new product in the store.</div>
              </div>
              <FiPackage className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            </Link>

            <Link
              href="/orders"
              className="flex items-center justify-between p-3.5 rounded-xl border border-border/40 bg-secondary/20 hover:bg-secondary/45 transition-all text-sm group"
            >
              <div>
                <div className="font-semibold text-foreground">Track Shipments</div>
                <div className="text-xs text-muted-foreground">View and dispatch pending orders.</div>
              </div>
              <FiShoppingBag className="w-5 h-5 text-indigo-500 group-hover:scale-110 transition-transform" />
            </Link>

            <Link
              href="/settings"
              className="flex items-center justify-between p-3.5 rounded-xl border border-border/40 bg-secondary/20 hover:bg-secondary/45 transition-all text-sm group"
            >
              <div>
                <div className="font-semibold text-foreground">Configure Store</div>
                <div className="text-xs text-muted-foreground">Manage profile and notification settings.</div>
              </div>
              <FiSettings className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
