import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Plus, Trash2, Save } from 'lucide-react';
import { useCreateQuiz } from '@/hooks/useQueries';
import { toast } from 'sonner';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import type { Question } from '@/backend';

interface QuestionForm {
  questionText: string;
  options: [string, string, string, string];
  correctAnswer: number;
}

export default function CreateQuizPage() {
  const navigate = useNavigate();
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState<QuestionForm[]>([
    {
      questionText: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
    },
  ]);

  const createQuizMutation = useCreateQuiz();

  const addQuestion = () => {
    if (questions.length >= 50) {
      toast.error('Maksimal 50 pertanyaan per kuis');
      return;
    }
    setQuestions([
      ...questions,
      {
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
      },
    ]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length === 1) {
      toast.error('Minimal 1 pertanyaan diperlukan');
      return;
    }
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: keyof QuestionForm, value: any) => {
    const newQuestions = [...questions];
    newQuestions[index] = { ...newQuestions[index], [field]: value };
    setQuestions(newQuestions);
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const newQuestions = [...questions];
    const newOptions = [...newQuestions[questionIndex].options] as [string, string, string, string];
    newOptions[optionIndex] = value;
    newQuestions[questionIndex] = { ...newQuestions[questionIndex], options: newOptions };
    setQuestions(newQuestions);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Silakan masuk terlebih dahulu');
      login();
      return;
    }

    if (!title.trim()) {
      toast.error('Judul kuis tidak boleh kosong');
      return;
    }

    if (questions.length < 1 || questions.length > 50) {
      toast.error('Jumlah pertanyaan harus antara 1-50');
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        toast.error(`Pertanyaan ${i + 1} tidak boleh kosong`);
        return;
      }
      for (let j = 0; j < 4; j++) {
        if (!q.options[j].trim()) {
          toast.error(`Pertanyaan ${i + 1}: Pilihan ${j + 1} tidak boleh kosong`);
          return;
        }
      }
    }

    const backendQuestions: Question[] = questions.map((q) => ({
      questionText: q.questionText,
      options: q.options,
      correctAnswer: BigInt(q.correctAnswer),
    }));

    try {
      await createQuizMutation.mutateAsync({
        title,
        questions: backendQuestions,
      });
      toast.success('Kuis berhasil dibuat!');
      navigate({ to: '/' });
    } catch (error) {
      toast.error('Gagal membuat kuis. Silakan coba lagi.');
      console.error(error);
    }
  };

  return (
    <div className="container max-w-4xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Buat Kuis Baru</h1>
        <p className="text-muted-foreground">
          Buat kuis interaktif dan bagikan dengan komunitas
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Informasi Kuis</CardTitle>
            <CardDescription>Berikan judul yang menarik untuk kuis Anda</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="title">Judul Kuis</Label>
              <Input
                id="title"
                placeholder="Contoh: Kuis Pengetahuan Umum"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Pertanyaan ({questions.length}/50)
            </h2>
            <Button type="button" onClick={addQuestion} variant="outline" size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Pertanyaan
            </Button>
          </div>

          {questions.map((question, qIndex) => (
            <Card key={qIndex}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Pertanyaan {qIndex + 1}</CardTitle>
                  {questions.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeQuestion(qIndex)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor={`question-${qIndex}`}>Pertanyaan</Label>
                  <Input
                    id={`question-${qIndex}`}
                    placeholder="Masukkan pertanyaan"
                    value={question.questionText}
                    onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Pilihan Jawaban</Label>
                  <RadioGroup
                    value={question.correctAnswer.toString()}
                    onValueChange={(value) => updateQuestion(qIndex, 'correctAnswer', parseInt(value))}
                  >
                    {question.options.map((option, oIndex) => (
                      <div key={oIndex} className="flex items-center gap-2">
                        <RadioGroupItem value={oIndex.toString()} id={`q${qIndex}-o${oIndex}`} />
                        <Input
                          placeholder={`Pilihan ${oIndex + 1}`}
                          value={option}
                          onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                          required
                          className="flex-1"
                        />
                      </div>
                    ))}
                  </RadioGroup>
                  <p className="text-sm text-muted-foreground">
                    Pilih jawaban yang benar dengan mencentang radio button
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={createQuizMutation.isPending} className="gap-2">
            <Save className="h-4 w-4" />
            {createQuizMutation.isPending ? 'Menyimpan...' : 'Simpan Kuis'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate({ to: '/' })}>
            Batal
          </Button>
        </div>
      </form>
    </div>
  );
}
