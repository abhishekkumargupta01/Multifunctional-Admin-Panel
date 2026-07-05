'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/hooks';
import { loginStart, loginSuccess, loginFailure } from '@/store/authSlice';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormValues } from '@/lib/validation/authSchema';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FiTrendingUp, FiLock, FiMail, FiLoader } from 'react-icons/fi';
import { ThemeToggle } from '@/components/shared/ThemeToggle';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@ecommerce.com',
      password: 'password123',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setIsSubmitting(true);
      setAuthError(null);
      dispatch(loginStart());

      // Simulate API verification delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simple mock credentials check
      if (data.email === 'admin@ecommerce.com' && data.password === 'password123') {
        const mockUser = {
          id: '1',
          name: 'Abhishek Admin',
          email: 'admin@ecommerce.com',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
          role: 'admin' as const,
        };
        dispatch(loginSuccess(mockUser));
        router.push('/');
      } else {
        const errStr = 'Invalid email or password. Use admin@ecommerce.com / password123';
        dispatch(loginFailure(errStr));
        setAuthError(errStr);
      }
    } catch (err: any) {
      setAuthError(err.message || 'Something went wrong during login.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-screen items-center justify-center bg-secondary/15 p-4">
      {/* Theme Toggle Button in top right */}
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <Card className="w-full max-w-[420px] border border-border/50 bg-card/75 backdrop-blur-md shadow-xl rounded-2xl overflow-hidden relative">
        <CardHeader className="text-center pt-8 pb-4">
          <div className="mx-auto flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-lg shadow-blue-500/25 text-white mb-4">
            <FiTrendingUp className="w-6 h-6" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground pt-1.5">
            Log in to manage your ecommerce store metrics.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4 px-6 md:px-8">
            {authError && (
              <div className="p-3 text-xs font-semibold rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-500 text-center">
                {authError}
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground flex items-center">
                <FiMail className="mr-1.5" /> Email Address
              </label>
              <Input
                type="email"
                placeholder="admin@ecommerce.com"
                {...register('email')}
                className={errors.email ? 'border-rose-500 focus-visible:ring-rose-500' : 'border-border/50'}
              />
              {errors.email && <p className="text-xs text-rose-500 font-medium">{errors.email.message}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground flex items-center">
                <FiLock className="mr-1.5" /> Security Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                {...register('password')}
                className={errors.password ? 'border-rose-500 focus-visible:ring-rose-500' : 'border-border/50'}
              />
              {errors.password && <p className="text-xs text-rose-500 font-medium">{errors.password.message}</p>}
            </div>

            {/* Demo Helper Alert */}
            <div className="text-[10.5px] p-2.5 rounded-lg bg-secondary/35 text-muted-foreground text-center">
              Demo Credentials: <span className="font-semibold text-foreground">admin@ecommerce.com</span> / <span className="font-semibold text-foreground">password123</span>
            </div>
          </CardContent>

          <CardFooter className="px-6 md:px-8 pb-8 pt-4">
            <Button type="submit" disabled={isSubmitting} className="w-full rounded-xl shadow-md h-10">
              {isSubmitting ? (
                <FiLoader className="mr-2 animate-spin w-4 h-4" />
              ) : null}
              Authenticate User
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
