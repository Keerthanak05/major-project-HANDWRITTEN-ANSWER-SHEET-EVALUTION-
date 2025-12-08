'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WebcamCapture } from './webcam-capture';
import { Bot, FileUp, Loader2, Lightbulb, ClipboardPaste } from 'lucide-react';
import type { ReferenceMaterial } from '@/lib/data';
import { gradeAnswerSheet, GradeAnswerSheetOutput } from '@/ai/flows/grade-answer-sheets';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';

interface GradeSheetFormProps {
  referenceMaterials: ReferenceMaterial[];
}

export function GradeSheetForm({ referenceMaterials }: GradeSheetFormProps) {
  const { toast } = useToast();
  const [answerSheetDataUri, setAnswerSheetDataUri] = useState<string | null>(null);
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | undefined>(undefined);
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
    if (!answerSheetDataUri || !selectedMaterialId) {
      toast({
        title: 'Missing Information',
        description: 'Please provide an answer sheet and select a reference material.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const selectedMaterial = referenceMaterials.find((m) => m.id === selectedMaterialId);
      if (!selectedMaterial) {
        throw new Error('Selected reference material not found.');
      }
      
      const aiResult = await gradeAnswerSheet({
        answerSheetDataUri,
        questionPaper: selectedMaterial.questionPaperContent,
        referenceTextbook: selectedMaterial.textbookContent,
        grade: selectedMaterial.grade,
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

  const selectedMaterial = referenceMaterials.find((m) => m.id === selectedMaterialId);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline">Automated Evaluation</CardTitle>
        <CardDescription>Upload or capture an answer sheet and let the AI do the grading.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>1. Select Reference Material</Label>
            <Select onValueChange={setSelectedMaterialId} value={selectedMaterialId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a subject and grade..." />
              </SelectTrigger>
              <SelectContent>
                {referenceMaterials.map((material) => (
                  <SelectItem key={material.id} value={material.id}>
                    {material.subject} - Grade {material.grade}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>2. Provide Answer Sheet</Label>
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

          <Button onClick={handleSubmit} disabled={isLoading || !answerSheetDataUri || !selectedMaterialId} className="w-full">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
            Grade with AI
          </Button>
        </div>
        <div className="space-y-4">
            <Label>3. Evaluation Result</Label>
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
                          <Textarea readOnly value={result.extractedText} className="h-32 resize-none bg-background/50" />
                        </div>
                        <div className="space-y-2">
                        <h3 className="flex items-center gap-2 font-semibold">
                            <Lightbulb className="h-5 w-5 text-primary" />
                            Reasoning
                        </h3>
                        <p className="rounded-md border bg-background p-4 text-sm text-muted-foreground">{result.reasoning}</p>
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
  );
}
