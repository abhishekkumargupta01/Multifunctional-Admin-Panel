'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { setSidebarOpen, toggleSidebarCollapse } from '@/store/uiSlice';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, ChevronLeft, ChevronRight, TrendingUp, Tags, Bookmark, Boxes, Ticket, Star, BarChart3, Bell, LifeBuoy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/hooks';

export function Sidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { sidebarCollapsed, sidebarOpen } = useAppSelector((state) => state.ui);

  const menuItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Products', href: '/products', icon: Package },
    { name: 'Categories', href: '/categories', icon: Tags },
    { name: 'Brands', href: '/brands', icon: Bookmark },
    { name: 'Orders', href: '/orders', icon: ShoppingCart },
    { name: 'Customers', href: '/customers', icon: Users },
    { name: 'Inventory', href: '/inventory', icon: Boxes },
    { name: 'Coupons', href: '/coupons', icon: Ticket },
    { name: 'Reviews', href: '/reviews', icon: Star },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Notifications', href: '/notifications', icon: Bell },
    { name: 'Support', href: '/support', icon: LifeBuoy },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const handleLinkClick = () => {
    dispatch(setSidebarOpen(false)); // Close drawer on mobile
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-card/80 backdrop-blur-xl border-r border-border/50 text-card-foreground transition-all duration-300 ease-in-out lg:static",
          // Mobile state
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          // Desktop collapsible state
          sidebarCollapsed ? "w-[76px]" : "w-[260px]"
        )}
      >
        {/* Header Branding */}
        <div className={cn(
          "flex items-center justify-between h-16 px-4 border-b border-border/50 bg-background/40",
          sidebarCollapsed ? "justify-center" : "justify-between"
        )}>
          <Link href="/" className="flex items-center space-x-2.5" onClick={handleLinkClick}>
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-md shadow-blue-500/20 text-white flex-shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            {!sidebarCollapsed && (
              <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                Abhishek's Store
              </span>
            )}
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={handleLinkClick}
                className={cn(
                  "flex items-center px-3.5 py-3 rounded-xl transition-all duration-200 group relative font-medium text-sm",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                  sidebarCollapsed && "justify-center px-0 w-[52px] mx-auto"
                )}
              >
                <Icon className={cn("w-5 h-5 flex-shrink-0", !sidebarCollapsed && "mr-3.5")} />

                {!sidebarCollapsed && <span>{item.name}</span>}

                {/* Collapsed Tooltip */}
                {sidebarCollapsed && (
                  <div className="absolute left-[70px] z-50 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 bg-popover border border-border text-popover-foreground text-xs px-2.5 py-1.5 rounded-lg shadow-md whitespace-nowrap pointer-events-none">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions / Collapse Toggle */}
        <div className="p-4 border-t border-border/50 flex justify-end bg-background/40">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => dispatch(toggleSidebarCollapse())}
            className="hidden lg:flex w-8 h-8 rounded-lg bg-secondary/40 border border-border/40 hover:bg-secondary text-muted-foreground hover:text-foreground mx-auto"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        </div>
      </aside>
    </>
  );
}
