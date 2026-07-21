'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Sparkles, CheckCircle2, Flame, BookOpen, Copy, Check, Zap, Brain,  } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';


type AuthMode = 'login' | 'signup';

interface LoginFormData {
  email: string;
  password: string;
  remember: boolean;
}

interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

const DEMO_CREDENTIALS = {
  email: 'aryan.kumar@synoraai.app',
  password: 'SynoraAI@2026',
};

const features = [
  { id: 'feat-score', icon: Sparkles, label: 'AI Productivity Score', desc: 'Daily composite score powered by your activity patterns', color: 'text-primary', bg: 'bg-primary/10' },
  { id: 'feat-plan', icon: Brain, label: 'Smart Daily Planning', desc: 'AI arranges your tasks and habits into an optimal schedule', color: 'text-accent', bg: 'bg-accent/10' },
  { id: 'feat-habits', icon: Flame, label: 'Habit Streak Tracking', desc: 'Visual streaks and completion rings keep you consistent', color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 'feat-learn', icon: BookOpen, label: 'Learning Progress', desc: 'Track study sessions across subjects with detailed analytics', color: 'text-secondary', bg: 'bg-secondary/10' },
];

const stats = [
  { id: 'stat-users', value: '48K+', label: 'Active Users' },
  { id: 'stat-tasks', value: '2.1M', label: 'Tasks Completed' },
  { id: 'stat-score', value: '82', label: 'Avg. AI Score' },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className="p-1 rounded hover:bg-border transition-colors flex-shrink-0"
      title="Copy to clipboard"
      type="button"
    >
      {copied ? <Check size={13} className="text-green-500" /> : <Copy size={13} className="text-muted-foreground" />}
    </button>
  );
}

export default function SignUpLoginContent() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loginForm = useForm<LoginFormData>({
    defaultValues: { email: '', password: '', remember: false },
  });

  const signupForm = useForm<SignupFormData>({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', terms: false },
  });

  const handleLogin = async (data: LoginFormData) => {
    // BACKEND INTEGRATION: POST /api/auth/login with { email, password }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));

    if (data.email === DEMO_CREDENTIALS.email && data.password === DEMO_CREDENTIALS.password) {
      toast.success('Welcome back, Aryan! 👋', { description: 'Your AI Copilot is ready.' });
      setTimeout(() => router.push('/dashboard'), 800);
    } else {
      setIsLoading(false);
      loginForm.setError('email', {
        message: 'Invalid credentials — use the demo accounts below to sign in',
      });
    }
  };

  const handleSignup = async (data: SignupFormData) => {
    // BACKEND INTEGRATION: POST /api/auth/register with { name, email, password }
    if (data.password !== data.confirmPassword) {
      signupForm.setError('confirmPassword', { message: 'Passwords do not match' });
      return;
    }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    toast.success('Account created! Welcome to Synora AI 🎉');
    setTimeout(() => router.push('/dashboard'), 800);
  };

  const autofillDemo = () => {
    if (mode === 'login') {
      loginForm.setValue('email', DEMO_CREDENTIALS.email);
      loginForm.setValue('password', DEMO_CREDENTIALS.password);
    } else {
      signupForm.setValue('email', DEMO_CREDENTIALS.email);
      signupForm.setValue('password', DEMO_CREDENTIALS.password);
    }
    toast.info('Demo credentials filled in');
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setIsLoading(false);
    loginForm.reset();
    signupForm.reset();
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — brand */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[58%] relative overflow-hidden flex-col justify-between p-10 xl:p-14"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #0C1A2E 100%)' }}
      >
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-96 h-96 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }} />
          <div className="absolute bottom-[-5%] right-[-5%] w-80 h-80 rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }} />
          <div className="absolute top-[40%] right-[10%] w-48 h-48 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #14B8A6 0%, transparent 70%)' }} />

          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <AppLogo size={40} />
          <div>
            <span className="font-800 text-xl text-white tracking-tight">Synora AI</span>
            <p className="text-xs text-white/50 font-400">Your AI Productivity Copilot</p>
          </div>
        </div>

        {/* Hero text */}
        <div className="relative space-y-8">
          <div>
            <h1 className="text-4xl xl:text-5xl font-800 text-white leading-tight">
              Focus on what
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
                matters most
              </span>
            </h1>
            <p className="text-white/60 text-base mt-4 max-w-md leading-relaxed">
              Synora AI unifies your tasks, habits, and learning into one intelligent workspace — with a daily AI score to keep you on track.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-3">
            {features.map(f => {
              const Icon = f.icon;
              return (
                <div key={f.id} className="flex items-center gap-4 p-3.5 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} className={f.color} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-600 text-white">{f.label}</p>
                    <p className="text-xs text-white/50 truncate">{f.desc}</p>
                  </div>
                  <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6">
            {stats.map(s => (
              <div key={s.id} className="text-center">
                <p className="text-2xl font-800 text-white font-tabular">{s.value}</p>
                <p className="text-xs text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative">
          <p className="text-white/40 text-xs italic">
            &ldquo;The secret of getting ahead is getting started.&rdquo; — Mark Twain
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 bg-background overflow-y-auto">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <AppLogo size={36} />
          <span className="font-800 text-lg text-foreground tracking-tight">Synora AI</span>
        </div>

        <div className="w-full max-w-[420px]">
          {/* Tab switcher */}
          <div className="flex bg-muted rounded-xl p-1 mb-7">
            {(['login', 'signup'] as AuthMode[]).map(m => (
              <button
                key={`tab-${m}`}
                onClick={() => switchMode(m)}
                className={`flex-1 py-2 text-sm font-600 rounded-lg transition-all duration-200 ${mode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-2xl font-700 text-foreground">
              {mode === 'login' ? 'Welcome back 👋' : 'Start your journey 🚀'}
            </h2>
            <p className="text-sm text-muted-foreground mt-1.5">
              {mode === 'login' ?'Sign in to your AI productivity workspace' :'Create your free Synora AI account today'}
            </p>
          </div>

          {/* Social auth */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { id: 'social-google', label: 'Google', icon: '🔵' },
              { id: 'social-github', label: 'GitHub', icon: '⚫' },
            ].map(s => (
              <button
                key={s.id}
                type="button"
                className="btn-secondary btn-scale justify-center text-sm"
                onClick={() => toast.info(`${s.label} auth — connect your backend`)}
              >
                <span>{s.icon}</span>
                <span>Continue with {s.label}</span>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="relative flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-500">or continue with email</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4" noValidate>
              {/* Email */}
              <div>
                <label htmlFor="login-email" className="block text-sm font-600 text-foreground mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    className="input-field pl-9"
                    {...loginForm.register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                    })}
                  />
                </div>
                {loginForm.formState.errors.email && (
                  <p className="text-xs text-red-500 mt-1.5">{loginForm.formState.errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-password" className="text-sm font-600 text-foreground">
                    Password
                  </label>
                  <button type="button" className="text-xs text-primary hover:text-primary/80 font-500 transition-colors">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="input-field pl-9 pr-10"
                    {...loginForm.register('password', {
                      required: 'Password is required',
                      minLength: { value: 6, message: 'Minimum 6 characters' },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {loginForm.formState.errors.password && (
                  <p className="text-xs text-red-500 mt-1.5">{loginForm.formState.errors.password.message}</p>
                )}
              </div>

              {/* Remember me */}
              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="w-4 h-4 rounded border-input accent-primary"
                  {...loginForm.register('remember')}
                />
                <label htmlFor="remember" className="text-sm text-muted-foreground">
                  Remember me for 30 days
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary btn-scale justify-center py-3 text-sm font-600 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in…</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* SIGNUP FORM */}
          {mode === 'signup' && (
            <form onSubmit={signupForm.handleSubmit(handleSignup)} className="space-y-4" noValidate>
              {/* Name */}
              <div>
                <label htmlFor="signup-name" className="block text-sm font-600 text-foreground mb-1.5">
                  Full name
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="signup-name"
                    type="text"
                    placeholder="Aryan Kumar"
                    className="input-field pl-9"
                    {...signupForm.register('name', {
                      required: 'Full name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' },
                    })}
                  />
                </div>
                {signupForm.formState.errors.name && (
                  <p className="text-xs text-red-500 mt-1.5">{signupForm.formState.errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="signup-email" className="block text-sm font-600 text-foreground mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    className="input-field pl-9"
                    {...signupForm.register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                    })}
                  />
                </div>
                {signupForm.formState.errors.email && (
                  <p className="text-xs text-red-500 mt-1.5">{signupForm.formState.errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="signup-password" className="block text-sm font-600 text-foreground mb-1.5">
                  Password
                </label>
                <p className="text-xs text-muted-foreground mb-1.5">Must be at least 8 characters with one uppercase letter</p>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="input-field pl-9 pr-10"
                    {...signupForm.register('password', {
                      required: 'Password is required',
                      minLength: { value: 8, message: 'Minimum 8 characters' },
                      pattern: { value: /[A-Z]/, message: 'Must contain at least one uppercase letter' },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {signupForm.formState.errors.password && (
                  <p className="text-xs text-red-500 mt-1.5">{signupForm.formState.errors.password.message}</p>
                )}
              </div>

              {/* Confirm password */}
              <div>
                <label htmlFor="signup-confirm" className="block text-sm font-600 text-foreground mb-1.5">
                  Confirm password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="signup-confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="input-field pl-9 pr-10"
                    {...signupForm.register('confirmPassword', {
                      required: 'Please confirm your password',
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {signupForm.formState.errors.confirmPassword && (
                  <p className="text-xs text-red-500 mt-1.5">{signupForm.formState.errors.confirmPassword.message}</p>
                )}
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2">
                <input
                  id="terms"
                  type="checkbox"
                  className="w-4 h-4 rounded border-input accent-primary mt-0.5"
                  {...signupForm.register('terms', { required: 'You must accept the terms' })}
                />
                <div>
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    I agree to the{' '}
                    <span className="text-primary font-500 cursor-pointer hover:underline">Terms of Service</span>
                    {' '}and{' '}
                    <span className="text-primary font-500 cursor-pointer hover:underline">Privacy Policy</span>
                  </label>
                  {signupForm.formState.errors.terms && (
                    <p className="text-xs text-red-500 mt-0.5">{signupForm.formState.errors.terms.message}</p>
                  )}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary btn-scale justify-center py-3 text-sm font-600 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Creating account…</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Demo credentials box */}
          <div className="mt-5 p-4 rounded-xl border border-primary/20 bg-primary/4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-primary" />
                <span className="text-xs font-700 text-primary uppercase tracking-wide">Demo Credentials</span>
              </div>
              <button
                type="button"
                onClick={autofillDemo}
                className="text-xs font-600 text-primary hover:text-primary/80 transition-colors border border-primary/20 px-2 py-1 rounded-lg hover:bg-primary/5"
              >
                Autofill
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-card rounded-lg px-3 py-2 border border-border">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-xs font-600 text-foreground font-mono truncate">{DEMO_CREDENTIALS.email}</p>
                </div>
                <CopyButton text={DEMO_CREDENTIALS.email} />
              </div>
              <div className="flex items-center justify-between bg-card rounded-lg px-3 py-2 border border-border">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Password</p>
                  <p className="text-xs font-600 text-foreground font-mono">{DEMO_CREDENTIALS.password}</p>
                </div>
                <CopyButton text={DEMO_CREDENTIALS.password} />
              </div>
            </div>
          </div>

          {/* Switch mode link */}
          <p className="text-center text-sm text-muted-foreground mt-5">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
              className="text-primary font-600 hover:text-primary/80 transition-colors"
            >
              {mode === 'login' ? 'Create one free' : 'Sign in instead'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}