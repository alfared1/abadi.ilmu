import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Users } from 'lucide-react';
import type { Quiz } from '@/backend';

interface QuizCardProps {
  quiz: Quiz;
}

export default function QuizCard({ quiz }: QuizCardProps) {
  const navigate = useNavigate();

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Card className="group transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="line-clamp-2">{quiz.title}</CardTitle>
        <CardDescription className="flex items-center gap-4">
          <span>{quiz.questions.length} pertanyaan</span>
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {Number(quiz.playCount)} dimainkan
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{formatDate(quiz.createdAt)}</Badge>
        </div>
        <Button
          onClick={() => navigate({ to: '/quiz/$quizId', params: { quizId: quiz.id } })}
          className="w-full gap-2"
        >
          <Play className="h-4 w-4" />
          Main Kuis
        </Button>
      </CardContent>
    </Card>
  );
}
