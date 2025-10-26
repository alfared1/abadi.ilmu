import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { LogIn, LogOut, Plus, Search, BookOpen } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function Header() {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const handleCreateQuiz = () => {
    if (!isAuthenticated) {
      login();
    } else {
      navigate({ to: '/create' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <img 
            src="/assets/generated/abadi-ilmu-logo-transparent.dim_200x200.png" 
            alt="AbadiIlmu Logo" 
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold text-primary">AbadiIlmu</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            to="/explore"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Search className="h-4 w-4" />
            Jelajahi
          </Link>
          <Button onClick={handleCreateQuiz} size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Buat Kuis
          </Button>
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {identity.getPrincipal().toString().slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => navigate({ to: '/create' })}>
                  <Plus className="mr-2 h-4 w-4" />
                  Buat Kuis
                </DropdownMenuItem>
                <DropdownMenuItem onClick={clear}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={login} disabled={isLoggingIn} size="sm" variant="outline" className="gap-2">
              <LogIn className="h-4 w-4" />
              {isLoggingIn ? 'Masuk...' : 'Masuk'}
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => navigate({ to: '/explore' })}
          >
            <BookOpen className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
