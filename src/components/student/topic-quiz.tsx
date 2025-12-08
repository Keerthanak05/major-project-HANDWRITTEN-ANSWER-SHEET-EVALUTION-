'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { generateQuiz, GenerateQuizOutput } from '@/ai/flows/generate-quiz';
import { BrainCircuit, Loader2, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

type QuizState = 'idle' | 'loading' | 'active' | 'finished';
type QuizQuestion = GenerateQuizOutput['questions'][0];

export function TopicQuiz() {
  const { toast } = useToast();
  const [quizState, setQuizState] = useState<QuizState>('idle');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const startQuiz = async () => {
    setQuizState('loading');
    try {
      const result = await generateQuiz({ topic: 'Random Engineering Topics', numQuestions: 5 });
      if (result.questions && result.questions.length > 0) {
        setQuestions(result.questions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setIsAnswerCorrect(null);
        setShowExplanation(false);
        setQuizState('active');
      } else {
        throw new Error('No questions were generated.');
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'Failed to generate quiz',
        description: 'There was an error creating the quiz. Please try again.',
        variant: 'destructive',
      });
      setQuizState('idle');
    }
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;
    const isCorrect = selectedAnswer === questions[currentQuestionIndex].correctAnswer;
    setIsAnswerCorrect(isCorrect);
    if (isCorrect) {
      setScore(score + 1);
    }
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswerCorrect(null);
      setShowExplanation(false);
    } else {
      setQuizState('finished');
    }
  };

  const resetQuiz = () => {
    setQuizState('idle');
  };

  if (quizState === 'idle') {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8">
        <BrainCircuit className="h-16 w-16 text-primary mb-4" />
        <h3 className="text-lg font-semibold">Ready for a challenge?</h3>
        <p className="text-muted-foreground text-sm mb-6">Test your understanding of recent topics with a quick quiz.</p>
        <Button onClick={startQuiz}>Start Topic Quiz</Button>
      </div>
    );
  }

  if (quizState === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 min-h-[250px]">
        <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground">Generating your quiz...</p>
      </div>
    );
  }
  
  if (quizState === 'finished') {
    return (
         <div className="flex flex-col items-center justify-center text-center p-8">
            <h3 className="text-2xl font-bold">Quiz Complete!</h3>
            <p className="text-muted-foreground mt-2">You scored</p>
            <p className="text-5xl font-bold my-4 text-primary">{score} / {questions.length}</p>
            <Button onClick={resetQuiz}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Play Again
            </Button>
        </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <Card className="w-full">
        <CardHeader>
            <Progress value={progress} className="mb-4 h-2" />
            <CardTitle className="text-lg">Question {currentQuestionIndex + 1} of {questions.length}</CardTitle>
            <p className="text-base pt-2">{currentQuestion.question}</p>
        </CardHeader>
      <CardContent>
        <RadioGroup value={selectedAnswer || ''} onValueChange={setSelectedAnswer} disabled={showExplanation}>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = currentQuestion.correctAnswer === option;
              return (
                <Label
                  key={index}
                  className={cn(
                    'flex items-center rounded-md border p-4 cursor-pointer transition-colors',
                     showExplanation && isCorrect && 'border-green-500 bg-green-500/10',
                     showExplanation && isSelected && !isCorrect && 'border-red-500 bg-red-500/10',
                     !showExplanation && 'hover:bg-accent/50'
                  )}
                >
                  <RadioGroupItem value={option} id={`option-${index}`} className="mr-3" />
                  <span>{option}</span>
                </Label>
              );
            })}
          </div>
        </RadioGroup>
         {showExplanation && (
            <div className="mt-6 p-4 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-300">Explanation</h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">{currentQuestion.explanation}</p>
            </div>
        )}
      </CardContent>
      <CardFooter>
        {showExplanation ? (
           <Button onClick={handleNextQuestion} className="w-full">
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
        ) : (
            <Button onClick={handleAnswerSubmit} disabled={!selectedAnswer} className="w-full">
                Submit Answer
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
