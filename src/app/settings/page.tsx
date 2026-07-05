'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { loginSuccess } from '@/store/authSlice';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, ProfileFormValues, storeConfigSchema, StoreConfigFormValues } from '@/lib/validation/profileSchema';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FiUser, FiSettings, FiBell, FiCheck, FiLoader, FiShield } from 'react-icons/fi';

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState('profile');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [isSavingStore, setIsSavingStore] = useState(false);
  const [storeSaved, setStoreSaved] = useState(false);
  const [isSavingNotify, setIsSavingNotify] = useState(false);
  const [notifySaved, setNotifySaved] = useState(false);

  // Profile Form
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      role: user?.role || 'admin',
      avatar: user?.avatar || '',
    },
  });

  // Store Configuration Form
  const {
    register: registerStore,
    handleSubmit: handleStoreSubmit,
    formState: { errors: storeErrors },
  } = useForm<z.input<typeof storeConfigSchema>, unknown, StoreConfigFormValues>({
    resolver: zodResolver(storeConfigSchema),
    defaultValues: {
      storeName: 'Antigravity Shop',
      contactEmail: 'support@antigravity.com',
      currency: 'USD',
      taxRate: 5,
    },
  });

  const onProfileSave = async (data: ProfileFormValues) => {
    try {
      setIsSavingProfile(true);
      setProfileSaved(false);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Sync globally
      dispatch(loginSuccess({
        id: user?.id || '1',
        name: data.name,
        email: data.email,
        avatar: data.avatar,
        role: data.role,
      }));

      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 3000);
    } catch {
      alert('Failed to update profile settings.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const onStoreSave = async (data: StoreConfigFormValues) => {
    try {
      setIsSavingStore(true);
      setStoreSaved(false);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      setStoreSaved(true);
      setTimeout(() => setStoreSaved(false), 3000);
    } catch {
      alert('Failed to save store configuration.');
    } finally {
      setIsSavingStore(false);
    }
  };

  const onNotifySave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSavingNotify(true);
      setNotifySaved(false);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 600));

      setNotifySaved(true);
      setTimeout(() => setNotifySaved(false), 3000);
    } catch {
      alert('Failed to save notification preferences.');
    } finally {
      setIsSavingNotify(false);
    }
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm">
          Modify dashboard variables, customize profiles, and manage system alerts.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-secondary/40 border border-border/50 p-1 rounded-xl h-11">
          <TabsTrigger value="profile" className="rounded-lg py-1.5 px-4 text-xs font-semibold flex items-center">
            <FiUser className="mr-1.5 w-4 h-4" /> Profile Info
          </TabsTrigger>
          <TabsTrigger value="store" className="rounded-lg py-1.5 px-4 text-xs font-semibold flex items-center">
            <FiSettings className="mr-1.5 w-4 h-4" /> Store Config
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg py-1.5 px-4 text-xs font-semibold flex items-center">
            <FiBell className="mr-1.5 w-4 h-4" /> Notifications
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Profile Settings */}
        <TabsContent value="profile" className="focus-visible:outline-none">
          <form onSubmit={handleProfileSubmit(onProfileSave)}>
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md max-w-2xl">
              <CardHeader>
                <CardTitle className="text-lg font-semibold tracking-tight">Admin Profile Settings</CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Update your credentials, avatar imagery, and control roles.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground">Display Name</label>
                  <Input
                    placeholder="e.g. Abhishek Admin"
                    {...registerProfile('name')}
                    className={profileErrors.name ? 'border-rose-500' : 'border-border/50'}
                  />
                  {profileErrors.name && <p className="text-xs text-rose-500">{profileErrors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground">Email Address</label>
                  <Input
                    type="email"
                    placeholder="admin@ecommerce.com"
                    {...registerProfile('email')}
                    className={profileErrors.email ? 'border-rose-500' : 'border-border/50'}
                  />
                  {profileErrors.email && <p className="text-xs text-rose-500">{profileErrors.email.message}</p>}
                </div>

                {/* Avatar URL */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground">Avatar URL</label>
                  <Input
                    placeholder="https://images.unsplash.com/..."
                    {...registerProfile('avatar')}
                    className={profileErrors.avatar ? 'border-rose-500' : 'border-border/50'}
                  />
                  {profileErrors.avatar && <p className="text-xs text-rose-500">{profileErrors.avatar.message}</p>}
                </div>

                {/* Role (read-only style for safety) */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground">System Permission Role</label>
                  <select
                    {...registerProfile('role')}
                    className="flex h-9 w-full rounded-md border border-border/50 bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-900"
                  >
                    <option value="admin">System Administrator</option>
                    <option value="editor">Store Editor</option>
                  </select>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border/40 pt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center">
                  <FiShield className="mr-1.5 w-3.5 h-3.5" /> Authenticated credentials
                </span>
                <Button type="submit" disabled={isSavingProfile} className="rounded-xl shadow-sm min-w-[120px]">
                  {isSavingProfile ? (
                    <FiLoader className="mr-1.5 animate-spin w-4 h-4" />
                  ) : profileSaved ? (
                    <FiCheck className="mr-1.5 w-4 h-4 text-emerald-400" />
                  ) : null}
                  {profileSaved ? 'Profile Saved' : 'Save Profile'}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        {/* Tab 2: Store Configuration */}
        <TabsContent value="store" className="focus-visible:outline-none">
          <form onSubmit={handleStoreSubmit(onStoreSave)}>
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md max-w-2xl">
              <CardHeader>
                <CardTitle className="text-lg font-semibold tracking-tight">Global Store Configuration</CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Manage store currencies, taxes, names, and contact parameters.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Store Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">Store Name</label>
                    <Input
                      placeholder="e.g. Antigravity Shop"
                      {...registerStore('storeName')}
                      className={storeErrors.storeName ? 'border-rose-500' : 'border-border/50'}
                    />
                    {storeErrors.storeName && <p className="text-xs text-rose-500">{storeErrors.storeName.message}</p>}
                  </div>

                  {/* Contact Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">Billing Support Email</label>
                    <Input
                      type="email"
                      placeholder="billing@antigravity.com"
                      {...registerStore('contactEmail')}
                      className={storeErrors.contactEmail ? 'border-rose-500' : 'border-border/50'}
                    />
                    {storeErrors.contactEmail && <p className="text-xs text-rose-500">{storeErrors.contactEmail.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Currency */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">Default Currency</label>
                    <select
                      {...registerStore('currency')}
                      className="flex h-9 w-full rounded-md border border-border/50 bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-900"
                    >
                      <option value="USD">USD ($) - US Dollar</option>
                      <option value="EUR">EUR (€) - Euro</option>
                      <option value="GBP">GBP (£) - British Pound</option>
                      <option value="INR">INR (₹) - Indian Rupee</option>
                    </select>
                  </div>

                  {/* Tax Rate */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">Tax Percentage (%)</label>
                    <Input
                      type="number"
                      placeholder="5"
                      {...registerStore('taxRate')}
                      className={storeErrors.taxRate ? 'border-rose-500' : 'border-border/50'}
                    />
                    {storeErrors.taxRate && <p className="text-xs text-rose-500">{storeErrors.taxRate.message}</p>}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border/40 pt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Currency is default display</span>
                <Button type="submit" disabled={isSavingStore} className="rounded-xl shadow-sm min-w-[120px]">
                  {isSavingStore ? (
                    <FiLoader className="mr-1.5 animate-spin w-4 h-4" />
                  ) : storeSaved ? (
                    <FiCheck className="mr-1.5 w-4 h-4 text-emerald-400" />
                  ) : null}
                  {storeSaved ? 'Config Saved' : 'Save Config'}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        {/* Tab 3: Notification Alerts */}
        <TabsContent value="notifications" className="focus-visible:outline-none">
          <form onSubmit={onNotifySave}>
            <Card className="border border-border/50 bg-card/60 backdrop-blur-md max-w-2xl">
              <CardHeader>
                <CardTitle className="text-lg font-semibold tracking-tight">Alert Preferences</CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Select how and when you want to receive notifications.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3.5">
                  <div className="flex items-start space-x-3.5 p-3 rounded-xl border border-border/30 bg-secondary/10">
                    <Checkbox id="notify-orders" defaultChecked />
                    <div className="grid gap-1 leading-none">
                      <label htmlFor="notify-orders" className="text-sm font-semibold text-foreground cursor-pointer">
                        Order Dispatches
                      </label>
                      <p className="text-xs text-muted-foreground">
                        Receive real-time notifications on Slack & Email when new orders are placed.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 p-3 rounded-xl border border-border/30 bg-secondary/10">
                    <Checkbox id="notify-stock" defaultChecked />
                    <div className="grid gap-1 leading-none">
                      <label htmlFor="notify-stock" className="text-sm font-semibold text-foreground cursor-pointer">
                        Low Stock Levels
                      </label>
                      <p className="text-xs text-muted-foreground">
                        Receive warnings when products count falls below 5 items in stock.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 p-3 rounded-xl border border-border/30 bg-secondary/10">
                    <Checkbox id="notify-security" defaultChecked />
                    <div className="grid gap-1 leading-none">
                      <label htmlFor="notify-security" className="text-sm font-semibold text-foreground cursor-pointer">
                        System Audits & Security
                      </label>
                      <p className="text-xs text-muted-foreground">
                        Be notified immediately of new editor login activity or IP changes.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border/40 pt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Applies immediately</span>
                <Button type="submit" disabled={isSavingNotify} className="rounded-xl shadow-sm min-w-[120px]">
                  {isSavingNotify ? (
                    <FiLoader className="mr-1.5 animate-spin w-4 h-4" />
                  ) : notifySaved ? (
                    <FiCheck className="mr-1.5 w-4 h-4 text-emerald-400" />
                  ) : null}
                  {notifySaved ? 'Alerts Saved' : 'Save Alerts'}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
