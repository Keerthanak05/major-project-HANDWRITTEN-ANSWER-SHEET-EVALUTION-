'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { WebcamCapture } from './webcam-capture';
import { Bot, FileUp, Loader2, ClipboardPaste, UploadCloud, Download, CheckCircle } from 'lucide-react';
import { gradeAnswerSheet, GradeAnswerSheetOutput } from '@/ai/flows/grade-answer-sheets';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '../ui/badge';
import { addGradedAssignment } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { users } from '@/lib/data';

const FileUploadArea = ({ id, label, acceptedFiles, onFileChange, fileName }: { id: string, label: string, acceptedFiles: string, onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void, fileName: string | null }) => (
    <div className="rounded-lg border border-dashed p-6">
        <div className="flex flex-col items-center gap-2 text-center">
            <UploadCloud className="h-10 w-10 text-muted-foreground" />
            <Label htmlFor={id} className="cursor-pointer text-primary hover:underline">
                {fileName ? `File selected: ${fileName}` : label}
            </Label>
            <p className="text-xs text-muted-foreground">{acceptedFiles}</p>
            <Input id={id} type="file" className="sr-only" onChange={onFileChange} accept={acceptedFiles} />
        </div>
    </div>
);

interface GradeSheetFormProps {
  onAssignmentGraded: () => void;
}

export function GradeSheetForm({ onAssignmentGraded }: GradeSheetFormProps) {
  const { toast } = useToast();
  const [answerSheetDataUri, setAnswerSheetDataUri] = useState<string | null>(null);
  const [questionPaperDataUri, setQuestionPaperDataUri] = useState<string | null>(null);
  const [referenceTextbookDataUri, setReferenceTextbookDataUri] = useState<string | null>(null);

  const [answerSheetName, setAnswerSheetName] = useState<string | null>(null);
  const [questionPaperName, setQuestionPaperName] = useState<string | null>(null);
  const [referenceTextbookName, setReferenceTextbookName] = useState<string | null>(null);

  const [assignmentName, setAssignmentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GradeAnswerSheetOutput | null>(null);
  const [activeTab, setActiveTab] = useState<'webcam' | 'upload'>('webcam');
  const [isSaved, setIsSaved] = useState(false);

  const students = users.filter(u => u.role === 'Student');

  const createHandleFileChange = (
    setDataUri: (dataUri: string | null) => void,
    setFileName: (fileName: string | null) => void
  ) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setDataUri(e.target?.result as string);
        setFileName(file.name);
        setResult(null);
        setIsSaved(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCapture = (dataUri: string) => {
    setAnswerSheetDataUri(dataUri);
    setAnswerSheetName('webcam_capture.jpg');
    setResult(null);
    setIsSaved(false);
  };

  const handleSubmit = async () => {
    if (!answerSheetDataUri || !questionPaperDataUri || !studentId || !assignmentName || !subject) {
      toast({
        title: 'Missing Information',
        description: 'Please select a student and provide all required assignment details.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);
    setIsSaved(false);

    try {
      const aiResult = await gradeAnswerSheet({
        answerSheetDataUri,
        questionPaperDataUri,
        referenceTextbookDataUri: referenceTextbookDataUri || undefined,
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

  const handleSaveResult = () => {
    if (!result || !studentId || !assignmentName || !subject) return;

    const student = users.find(u => u.id === studentId);
    if (!student) return;

    addGradedAssignment({
      id: `ga-${Date.now()}`,
      studentName: student.name,
      assignmentName,
      subject,
      date: new Date().toLocaleDateString('en-CA'),
      grade: result.overallGrade,
      feedback: result.overallReasoning,
      fullReport: result,
    });

    toast({
      title: 'Result Saved!',
      description: `The graded assignment has been added to the history.`,
    });
    setIsSaved(true);
    onAssignmentGraded(); // Notify the parent component
  };

  const handleDownloadReport = () => {
    if (!result) return;
  
    const studentName = users.find(u => u.id === studentId)?.name || 'N/A';
    const reportContent = `
      <html>
        <head>
          <title>Grading Report: ${assignmentName}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; padding: 20px; color: #333; }
            .container { max-width: 800px; margin: auto; }
            h1, h2, h3 { color: #111; }
            .report-header { background-color: #f0f5ff; border: 1px solid #d6e4ff; padding: 20px; border-radius: 8px; margin-bottom: 20px; text-align: center; }
            .report-header h1 { margin: 0; font-size: 2em; }
            .report-header .grade { font-size: 3.5em; font-weight: bold; color: #1d4ed8; margin: 10px 0; }
            .report-details { text-align: center; margin-top: 15px; color: #555; }
            .question-item { border-bottom: 1px solid #e5e7eb; padding-bottom: 15px; margin-bottom: 15px; }
            .feedback, .answer { padding: 12px; border-radius: 6px; margin-top: 8px; }
            .answer { background-color: #f9fafb; border: 1px solid #e5e7eb; }
            .feedback { background-color: #fffbe6; border-left: 4px solid #facc15; }
            pre { white-space: pre-wrap; word-wrap: break-word; background-color: #f9fafb; padding: 15px; border-radius: 5px; border: 1px solid #eee; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="report-header">
              <h1>Evaluation Report</h1>
              <p class="grade">${result.overallGrade}</p>
              <div class="report-details">
                <strong>Assignment:</strong> ${assignmentName}<br/>
                <strong>Subject:</strong> ${subject}<br/>
                <strong>Student:</strong> ${studentName}
              </div>
            </div>
  
            <h2>Question-by-Question Breakdown</h2>
            ${result.questionByQuestionBreakdown.map(item => `
              <div class="question-item">
                <h3>${item.question} (Score: ${item.score})</h3>
                <h4>Student's Answer:</h4>
                <div class="answer">${item.extractedAnswer}</div>
                <h4>AI Feedback:</h4>
                <div class="feedback">${item.feedback}</div>
              </div>
            `).join('')}
  
            <h2>Overall Summary & Reasoning</h2>
            <p>${result.overallReasoning}</p>

            <h2>Full Extracted Text (OCR)</h2>
            <pre>${result.extractedText}</pre>
          </div>
        </body>
      </html>
    `;
  
    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grading-report-${assignmentName.replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
                    <Select onValueChange={setStudentId} value={studentId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Student" />
                        </SelectTrigger>
                        <SelectContent>
                            {students.map(student => (
                                <SelectItem key={student.id} value={student.id}>{student.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Input 
                      placeholder="Assignment Name (e.g., Mid-Term Exam)" 
                      value={assignmentName} 
                      onChange={(e) => setAssignmentName(e.target.value)} 
                  />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                      placeholder="Subject (e.g., Data Structures)" 
                      value={subject} 
                      onChange={(e) => setSubject(e.target.value)} 
                  />
                  <Input 
                      placeholder="Grade or Year (e.g., Year 2)" 
                      value={grade} 
                      onChange={(e) => setGrade(e.target.value)} 
                  />
              </div>
              <FileUploadArea
                id="question-paper-upload"
                label="Upload Question Paper"
                acceptedFiles="application/pdf, image/png, image/jpeg"
                onFileChange={createHandleFileChange(setQuestionPaperDataUri, setQuestionPaperName)}
                fileName={questionPaperName}
              />
              <FileUploadArea
                id="reference-textbook-upload"
                label="Upload Reference Textbook (Optional)"
                acceptedFiles="application/pdf, image/png, image/jpeg"
                onFileChange={createHandleFileChange(setReferenceTextbookDataUri, setReferenceTextbookName)}
                fileName={referenceTextbookName}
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
               <FileUploadArea
                    id="answer-sheet-upload"
                    label="Upload Answer Sheet"
                    acceptedFiles="application/pdf, image/png, image/jpeg"
                    onFileChange={createHandleFileChange(setAnswerSheetDataUri, setAnswerSheetName)}
                    fileName={answerSheetName}
                />
            )}
            {answerSheetDataUri && !result && <p className="text-sm text-green-600">Answer sheet ready for grading.</p>}
          </div>

          <Button onClick={handleSubmit} disabled={isLoading || !answerSheetDataUri || !questionPaperDataUri} className="w-full text-lg py-6">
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
                    <Card className="bg-accent/20 border-accent">
                        <CardHeader>
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <CardDescription>Overall Grade</CardDescription>
                                    <CardTitle className="text-4xl font-bold">{result.overallGrade}</CardTitle>
                                </div>
                                <div className="flex gap-2">
                                     <Button onClick={handleDownloadReport} variant="outline">
                                        <Download className="mr-2 h-4 w-4"/>
                                        Download Report
                                    </Button>
                                    <Button onClick={handleSaveResult} disabled={isSaved}>
                                        {isSaved ? <CheckCircle className="mr-2 h-4 w-4" /> : null}
                                        {isSaved ? 'Saved to History' : 'Save Result'}
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h3 className="font-headline text-2xl font-bold mb-4">Question-by-Question Breakdown</h3>
                                <Accordion type="single" collapsible className="w-full">
                                    {result.questionByQuestionBreakdown.map((item, index) => (
                                        <AccordionItem value={`item-${index}`} key={index}>
                                            <AccordionTrigger>
                                                <div className="flex w-full justify-between items-center pr-4">
                                                    <p className="truncate flex-1 text-left font-semibold">{item.question}</p>
                                                    <div className="ml-4 flex-shrink-0">
                                                        <Badge variant="secondary">Score: {item.score}</Badge>
                                                    </div>
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent className="space-y-4">
                                                <div>
                                                    <h4 className="font-semibold mb-2">Student's Answer:</h4>
                                                    <div className="rounded-md border bg-background/50 p-3 text-sm">
                                                        {item.extractedAnswer}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold mb-2">AI Feedback:</h4>
                                                    <div className="rounded-md border bg-yellow-100/50 dark:bg-yellow-900/20 p-3 text-sm text-yellow-900 dark:text-yellow-200">
                                                        {item.feedback}
                                                    </div>
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </div>
                            
                            <div>
                                <h3 className="font-headline text-2xl font-bold mb-4">Overall Summary & Reasoning</h3>
                                <p className="text-sm text-muted-foreground">{result.overallReasoning}</p>
                            </div>
                            
                            <div className="space-y-2 pt-4">
                              <h3 className="flex items-center gap-2 font-semibold">
                                  <ClipboardPaste className="h-5 w-5 text-primary" />
                                  Full Extracted Text (OCR)
                              </h3>
                              <Textarea readOnly value={result.extractedText} className="h-40 resize-none bg-background/50" />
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
