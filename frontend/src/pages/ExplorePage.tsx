import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Search, TrendingUp, Clock } from 'lucide-react';
import { useGetAllQuizzes, useGetTrendingQuizzes, useSearchQuizzes } from '@/hooks/useQueries';
import QuizCard from '@/components/QuizCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const { data: allQuizzes, isLoading: isLoadingAll } = useGetAllQuizzes();
  const { data: trendingQuizzes, isLoading: isLoadingTrending } = useGetTrendingQuizzes();
  const { data: searchResults, isLoading: isSearching } = useSearchQuizzes(activeSearch);

  const latestQuizzes = allQuizzes?.slice().sort((a, b) => Number(b.createdAt - a.createdAt)) || [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearch(searchTerm);
  };

  const showSearchResults = activeSearch.length > 0;

  return (
    <div className="container py-8">
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-bold">Jelajahi Kuis</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari kuis berdasarkan judul..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button type="submit">Cari</Button>
        </form>
      </div>

      {showSearchResults ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Hasil Pencarian: "{activeSearch}"
            </h2>
            <Button variant="ghost" onClick={() => { setActiveSearch(''); setSearchTerm(''); }}>
              Hapus Pencarian
            </Button>
          </div>
          {isSearching ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="mt-2 h-4 w-1/2" />
                    <Skeleton className="mt-4 h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : searchResults && searchResults.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((quiz) => (
                <QuizCard key={quiz.id} quiz={quiz} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                Tidak ada kuis yang ditemukan untuk "{activeSearch}"
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <Tabs defaultValue="trending" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="trending" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="latest" className="gap-2">
              <Clock className="h-4 w-4" />
              Terbaru
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trending" className="space-y-4">
            {isLoadingTrending ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="mt-2 h-4 w-1/2" />
                      <Skeleton className="mt-4 h-10 w-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : trendingQuizzes && trendingQuizzes.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {trendingQuizzes.map((quiz) => (
                  <QuizCard key={quiz.id} quiz={quiz} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  Belum ada kuis trending
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="latest" className="space-y-4">
            {isLoadingAll ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="mt-2 h-4 w-1/2" />
                      <Skeleton className="mt-4 h-10 w-full" />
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
                  Belum ada kuis
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
