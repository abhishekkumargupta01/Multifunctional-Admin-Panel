'use client';

import { useAppDispatch, useAppSelector } from '@/hooks';
import { toggleSidebar } from '@/store/uiSlice';
import { logout } from '@/store/authSlice';
import { ThemeToggle } from '../shared/ThemeToggle';
import { FiMenu, FiBell, FiSearch, FiLogOut, FiUser, FiSettings } from 'react-icons/fi';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-background/60 backdrop-blur-md border-b border-border/50">
      {/* Left side: Mobile Menu Trigger & Search */}
      <div className="flex items-center space-x-4 flex-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => dispatch(toggleSidebar())}
          className="lg:hidden w-9 h-9 rounded-lg hover:bg-secondary/80 text-foreground"
        >
          <FiMenu className="w-5 h-5" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>

        {/* Search bar */}
        <div className="relative w-full max-w-[280px] md:max-w-[360px] hidden sm:block">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search dashboard..."
            className="pl-9 bg-secondary/35 border-border/50 focus-visible:ring-primary h-9 rounded-xl text-sm"
          />
        </div>
      </div>

      {/* Right side: Actions & User Profile */}
      <div className="flex items-center space-x-3.5">
        <ThemeToggle />

        {/* Notifications Button */}
        <Button
          variant="ghost"
          size="icon"
          className="w-9 h-9 rounded-full bg-secondary/50 hover:bg-secondary border border-border/50 text-foreground relative transition-all duration-300"
        >
          <FiBell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
          <span className="sr-only">Notifications</span>
        </Button>

        {/* Profile Dropdown — Base UI MenuTrigger uses render prop */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button className="relative h-9 w-9 rounded-full ring-2 ring-primary/20 hover:ring-primary/40 transition-all p-0 bg-transparent border-0 cursor-pointer overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80'}
                  alt={user?.name || 'User Avatar'}
                  className="rounded-full object-cover w-full h-full"
                />
              </button>
            }
          />
          <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5 border-border/50 bg-popover/90 backdrop-blur-md">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal px-2.5 py-2">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-semibold leading-none text-foreground">{user?.name || 'Abhishek Admin'}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user?.email || 'admin@ecommerce.com'}</p>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="bg-border/50" />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => router.push('/settings')} className="rounded-lg py-2 cursor-pointer">
                <FiUser className="mr-2 h-4 w-4" />
                <span>Profile Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push('/settings')} className="rounded-lg py-2 cursor-pointer">
                <FiSettings className="mr-2 h-4 w-4" />
                <span>Store Configuration</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem onClick={handleLogout} className="rounded-lg py-2 cursor-pointer" variant="destructive">
                <FiLogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
