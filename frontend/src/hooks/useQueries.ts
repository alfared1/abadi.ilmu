import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Quiz, Question } from '@/backend';

export function useGetAllQuizzes() {
  const { actor, isFetching } = useActor();

  return useQuery<Quiz[]>({
    queryKey: ['quizzes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllQuizzes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTrendingQuizzes() {
  const { actor, isFetching } = useActor();

  return useQuery<Quiz[]>({
    queryKey: ['quizzes', 'trending'],
    queryFn: async () => {
      if (!actor) return [];
      const quizzes = await actor.getTrendingQuizzes();
      return quizzes.sort((a, b) => Number(b.playCount - a.playCount));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetQuiz(quizId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Quiz | null>({
    queryKey: ['quiz', quizId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getQuiz(quizId);
    },
    enabled: !!actor && !isFetching && !!quizId,
  });
}

export function useSearchQuizzes(searchTerm: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Quiz[]>({
    queryKey: ['quizzes', 'search', searchTerm],
    queryFn: async () => {
      if (!actor || !searchTerm) return [];
      return actor.searchQuizzes(searchTerm);
    },
    enabled: !!actor && !isFetching && searchTerm.length > 0,
  });
}

export function useCreateQuiz() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, questions }: { title: string; questions: Question[] }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createQuiz(title, questions);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });
}

export function useIncrementPlayCount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (quizId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.incrementPlayCount(quizId);
    },
    onSuccess: (_, quizId) => {
      queryClient.invalidateQueries({ queryKey: ['quiz', quizId] });
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });
}
