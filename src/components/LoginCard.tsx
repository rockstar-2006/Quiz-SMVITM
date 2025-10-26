import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/hooks/useAuth';
import { validateEmail } from '@/utils/validators';

export function LoginCard() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const success = login(email, password);
      
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Try: admin@college.edu / Admin@123');
      }
      
      setLoading(false);
    }, 800);
  };

  return (
    <Card className="w-full max-w-md shadow-elevated animate-slide-up">
      <CardHeader className="space-y-2 md:space-y-3 text-center pb-4 md:pb-6 px-4 md:px-6">
        <div className="mx-auto w-14 h-14 md:w-16 md:h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-glow animate-pulse">
          <GraduationCap className="w-7 h-7 md:w-9 md:h-9 text-white" />
        </div>
        <CardTitle className="text-2xl md:text-3xl font-bold">SmartQuizAI</CardTitle>
        <CardDescription className="text-sm md:text-base">
          Faculty Module - Sign in to continue
        </CardDescription>
      </CardHeader>
      
      <CardContent className="px-4 md:px-6">
        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
          {error && (
            <Alert variant="destructive" className="animate-fade-in">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-xs md:text-sm">{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs md:text-sm font-medium">
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="admin@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9 md:pl-10 h-10 md:h-11 text-sm md:text-base"
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-xs md:text-sm font-medium">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Admin@123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9 md:pl-10 pr-10 h-10 md:h-11 text-sm md:text-base"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                disabled={loading}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="bg-muted/50 p-3 md:p-4 rounded-lg border border-border">
            <p className="text-xs text-muted-foreground">
              <strong>Demo Credentials:</strong><br />
              Email: admin@college.edu<br />
              Password: Admin@123
            </p>
          </div>

          <Button
            type="submit"
            className="w-full h-10 md:h-11 gradient-primary hover:opacity-90 hover:scale-[1.02] transition-all text-sm md:text-base font-semibold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="animate-pulse">Signing in...</span>
              </>
            ) : (
              'Sign In'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
