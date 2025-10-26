import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetAllQuizzes, useGetTrendingQuizzes } from '@/hooks/useQueries';
import { Plus, TrendingUp, Clock, Play } from 'lucide-react';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import QuizCard from '@/components/QuizCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  const navigate = useNavigate();
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const { data: allQuizzes, isLoading: isLoadingAll } = useGetAllQuizzes();
  const { data: trendingQuizzes, isLoading: isLoadingTrending } = useGetTrendingQuizzes();

  const latestQuizzes = allQuizzes?.slice().sort((a, b) => Number(b.createdAt - a.createdAt)).slice(0, 6) || [];

  const handleCreateQuiz = () => {
    if (!isAuthenticated) {
      login();
    } else {
      navigate({ to: '/create' });
    }
  };

  return (
    <div className="container py-8">
      {/* Hero Section */}
      <section className="mb-16 flex flex-col items-center gap-8 text-center lg:flex-row lg:text-left">
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Belajar Lebih Seru dengan{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AbadiIlmu
            </span>
          </h1>
          <p className="text-lg text-muted-foreground sm:text-xl">
            Platform edukasi publik yang memungkinkan Anda membuat dan memainkan kuis interaktif. Semua data
            tersimpan permanen di blockchain Internet Computer.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Button size="lg" onClick={handleCreateQuiz} className="gap-2">
              <Plus className="h-5 w-5" />
              Buat Kuis Sekarang
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate({ to: '/explore' })} className="gap-2">
              <Play className="h-5 w-5" />
              Jelajahi Kuis
            </Button>
          </div>
        </div>
        <div className="flex-1">
          <img
            src="/assets/generated/hero-education-banner.dim_800x400.png"
            alt="Platform Edukasi"
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Fitur Unggulan</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <img src="/assets/generated/quiz-icon-transparent.dim_64x64.png" alt="Kuis" className="h-8 w-8" />
              </div>
              <CardTitle>Buat Kuis</CardTitle>
              <CardDescription>
                Buat kuis interaktif dengan mudah. Tambahkan pertanyaan, pilihan jawaban, dan tentukan jawaban yang
                benar.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <img
                  src="/assets/generated/flashcard-icon-transparent.dim_64x64.png"
                  alt="Flashcard"
                  className="h-8 w-8"
                />
              </div>
              <CardTitle>Main & Belajar</CardTitle>
              <CardDescription>
                Mainkan kuis dari pengguna lain dan uji pengetahuan Anda. Dapatkan skor langsung setelah selesai.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <img
                  src="/assets/generated/trophy-achievement-transparent.dim_64x64.png"
                  alt="Pencapaian"
                  className="h-8 w-8"
                />
              </div>
              <CardTitle>Data Permanen</CardTitle>
              <CardDescription>
                Semua kuis tersimpan permanen di blockchain Internet Computer. Data Anda aman dan tidak akan hilang.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Trending Quizzes */}
      <section className="mb-16">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Kuis Trending</h2>
          </div>
          <Button variant="ghost" onClick={() => navigate({ to: '/explore' })}>
            Lihat Semua
          </Button>
        </div>
        {isLoadingTrending ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : trendingQuizzes && trendingQuizzes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trendingQuizzes.slice(0, 6).map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Belum ada kuis trending. Jadilah yang pertama membuat kuis!
            </CardContent>
          </Card>
        )}
      </section>

      {/* Latest Quizzes */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Kuis Terbaru</h2>
          </div>
          <Button variant="ghost" onClick={() => navigate({ to: '/explore' })}>
            Lihat Semua
          </Button>
        </div>
        {isLoadingAll ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : latestQuizzes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestQuizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Belum ada kuis. Jadilah yang pertama membuat kuis!
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
