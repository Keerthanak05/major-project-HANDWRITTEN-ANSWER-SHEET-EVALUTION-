'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { WebcamCapture } from './webcam-capture';
import { Bot, FileUp, Loader2, Lightbulb, ClipboardPaste } from 'lucide-react';
import { gradeAnswerSheet, GradeAnswerSheetOutput } from '@/ai/flows/grade-answer-sheets';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';

export function GradeSheetForm() {
  const { toast } = useToast();
  const [answerSheetDataUri, setAnswerSheetDataUri] = useState<string | null>(null);
  const [questionPaper, setQuestionPaper] = useState('');
  const [referenceTextbook, setReferenceTextbook] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GradeAnswerSheetOutput | null>(null);
  const [activeTab, setActiveTab] = useState<'webcam' | 'upload'>('webcam');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAnswerSheetDataUri(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCapture = (dataUri: string) => {
    setAnswerSheetDataUri(dataUri);
    setResult(null);
  };

  const handleSubmit = async () => {
    if (!answerSheetDataUri || !questionPaper) {
      toast({
        title: 'Missing Information',
        description: 'Please provide an answer sheet and the question paper content.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const aiResult = await gradeAnswerSheet({
        answerSheetDataUri,
        questionPaper,
        referenceTextbook,
        grade,
      });

      setResult(aiResult);
    } catch (error) {
      console.error('Error grading sheet:', error);
      toast({
        title: 'Grading Failed',
        description: 'An error occurred while communicating with the AI. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Automated Evaluation</CardTitle>
          <CardDescription>Upload or capture an answer sheet and let the AI do the grading.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
              <h3 className="text-lg font-semibold">1. Enter Grading Context</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                      placeholder="Grade or Year (e.g., Year 2)" 
                      value={grade} 
                      onChange={(e) => setGrade(e.target.value)} 
                  />
                   <Input 
                      placeholder="Subject (e.g., Data Structures)" 
                      value={subject} 
                      onChange={(e) => setSubject(e.target.value)} 
                  />
              </div>
              <Textarea 
                  placeholder="Paste the Question Paper text here..." 
                  value={questionPaper} 
                  onChange={(e) => setQuestionPaper(e.target.value)}
                  className="h-32"
                  required
              />
              <Textarea 
                  placeholder="Paste Reference Textbook content here (Optional)..." 
                  value={referenceTextbook}
                  onChange={(e) => setReferenceTextbook(e.target.value)}
                  className="h-32"
              />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">2. Provide Answer Sheet</h3>
            <div className="flex gap-2">
                <Button variant={activeTab === 'webcam' ? 'default' : 'outline'} onClick={() => setActiveTab('webcam')}>Webcam</Button>
                <Button variant={activeTab === 'upload' ? 'default' : 'outline'} onClick={() => setActiveTab('upload')}>Upload</Button>
            </div>
            
            {activeTab === 'webcam' && (
                <WebcamCapture onCapture={handleCapture} />
            )}

            {activeTab === 'upload' && (
              <div className="rounded-lg border border-dashed p-6">
                <div className="flex flex-col items-center gap-2 text-center">
                    <FileUp className="h-10 w-10 text-muted-foreground" />
                    <Label htmlFor="file-upload" className="cursor-pointer text-primary hover:underline">
                    Click to upload a file
                    </Label>
                    <p className="text-xs text-muted-foreground">PNG, JPG or PDF</p>
                    <Input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, application/pdf"/>
                </div>
              </div>
            )}
            {answerSheetDataUri && !result && <p className="text-sm text-green-600">Answer sheet ready for grading.</p>}
          </div>

          <Button onClick={handleSubmit} disabled={isLoading || !answerSheetDataUri || !questionPaper} className="w-full text-lg py-6">
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Bot className="mr-2 h-5 w-5" />}
            Grade with AI
          </Button>

           <div className="space-y-4">
                <h3 className="text-lg font-semibold">3. Evaluation Result</h3>
                {isLoading && (
                    <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-lg border bg-card p-6 text-center">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="mt-4 font-semibold">AI is grading the sheet...</p>
                        <p className="text-sm text-muted-foreground">This may take a moment.</p>
                    </div>
                )}
                {result && (
                    <Card className="bg-accent/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                              <span className="text-4xl">{result.grade}</span>
                              <span>Official Grade</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                              <h3 className="flex items-center gap-2 font-semibold">
                                  <ClipboardPaste className="h-5 w-5 text-primary" />
                                  Extracted Text
                              </h3>
                              <Textarea readOnly value={result.extractedText} className="h-40 resize-none bg-background/50" />
                            </div>
                            <div className="space-y-2">
                            <h3 className="flex items-center gap-2 font-semibold">
                                <Lightbulb className="h-5 w-5 text-primary" />
                                Reasoning
                            </h3>
                            <p className="rounded-md border bg-background p-4 text-sm leading-relaxed text-muted-foreground">{result.reasoning}</p>
                            </div>
                        </CardContent>
                    </Card>
                )}
                {!isLoading && !result && (
                    <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center">
                        <Bot className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 font-semibold text-muted-foreground">Results will appear here</p>
                        <p className="text-sm text-muted-foreground">Complete the steps to start grading.</p>
                    </div>
                )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
