'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppSelector } from '@/hooks';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AnalyticsPage() {
  const { revenueGrowth, topProducts, customerGrowth } = useAppSelector((state) => state.analytics);

  const formatCurrency = (value: number) => `$${(value / 1000).toFixed(0)}k`;

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Analytics</h1>
        <p className="text-muted-foreground text-sm">
          Detailed metrics and charts to understand your store's performance.
        </p>
      </div>

      {/* Revenue Chart */}
      <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 mb-6">
        <h3 className="text-lg font-semibold mb-6 text-foreground">Revenue Growth (vs Last Year)</h3>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueGrowth} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }} 
                itemStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Legend />
              <Line type="monotone" dataKey="currentYear" name="This Year" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="lastYear" name="Last Year" stroke="#64748b" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Customer Growth Chart */}
        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50">
          <h3 className="text-lg font-semibold mb-6 text-foreground">Customer Acquisition</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={customerGrowth} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }} 
                />
                <Legend />
                <Bar dataKey="newCustomers" name="New" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="returningCustomers" name="Returning" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products Table */}
        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50">
          <h3 className="text-lg font-semibold mb-6 text-foreground">Top Selling Products</h3>
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Sales</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topProducts.map((product, idx) => (
                <TableRow key={idx} className="border-border/40 hover:bg-muted/20">
                  <TableCell className="font-medium text-foreground py-3">{product.name}</TableCell>
                  <TableCell className="text-right py-3">{product.sales}</TableCell>
                  <TableCell className="text-right font-semibold py-3">${product.revenue.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

    </DashboardLayout>
  );
}
