'use client';

import { useParams } from 'next/navigation';
import { gradedAssignments, studentProfile } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Textarea } from '@/components/ui/textarea';
import { Bot, ClipboardPaste, FileText, User, Download } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function GradeDetailsPage() {
    const params = useParams();
    const { id } = params;

    const assignment = gradedAssignments.find(a => a.id === id && a.studentName === studentProfile.name);

    const handleDownloadReport = () => {
        if (!assignment?.fullReport) return;
        const { fullReport, subject, assignmentName, studentName } = assignment;
    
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
                  <p class="grade">${fullReport.overallGrade}</p>
                  <div class="report-details">
                    <strong>Assignment:</strong> ${assignmentName}<br/>
                    <strong>Subject:</strong> ${subject}<br/>
                    <strong>Student:</strong> ${studentName}
                  </div>
                </div>
      
                <h2>Question-by-Question Breakdown</h2>
                ${fullReport.questionByQuestionBreakdown.map(item => `
                  <div class="question-item">
                    <h3>${item.question} (Score: ${item.score})</h3>
                    <h4>Student's Answer:</h4>
                    <div class="answer">${item.extractedAnswer}</div>
                    <h4>AI Feedback:</h4>
                    <div class="feedback">${item.feedback}</div>
                  </div>
                `).join('')}
      
                <h2>Overall Summary & Reasoning</h2>
                <p>${fullReport.overallReasoning}</p>
    
                <h2>Full Extracted Text (OCR)</h2>
                <pre>${fullReport.extractedText}</pre>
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

    if (!assignment) {
        return (
            <div className="text-center">
                <h1 className="text-2xl font-bold">Assignment not found</h1>
                <p className="text-muted-foreground">Could not find the requested assignment details.</p>
                <Button asChild className="mt-4">
                    <Link href="/student/grades">Back to Grades</Link>
                </Button>
            </div>
        )
    }

    const { fullReport } = assignment;

    if (!fullReport) {
        return (
             <div className="text-center">
                <h1 className="text-2xl font-bold">Detailed Report Not Available</h1>
                <p className="text-muted-foreground">A detailed AI evaluation is not available for this assignment.</p>
                 <Button asChild className="mt-4">
                    <Link href="/student/grades">Back to Grades</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-8">
             <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-headline text-3xl font-bold">{assignment.assignmentName}</h1>
                    <p className="text-muted-foreground">Detailed Evaluation Report</p>
                </div>
                <Button onClick={handleDownloadReport} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download Report
                </Button>
            </div>

            <Card className="bg-accent/20 border-accent">
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-1">
                            <CardDescription>Overall Grade</CardDescription>
                            <CardTitle className="text-4xl font-bold">{fullReport.overallGrade}</CardTitle>
                        </div>
                        <div className="space-y-1 text-right">
                             <div className="flex items-center gap-2 text-sm text-muted-foreground"><User className="h-4 w-4"/> {assignment.studentName}</div>
                             <div className="flex items-center gap-2 text-sm text-muted-foreground"><FileText className="h-4 w-4"/> {assignment.subject}</div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-headline text-2xl font-bold mb-4">Question-by-Question Breakdown</h3>
                        <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                            {fullReport.questionByQuestionBreakdown.map((item, index) => (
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
                                            <div className="rounded-md border bg-background/50 p-3 text-sm">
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
                        <p className="text-sm text-muted-foreground">{fullReport.overallReasoning}</p>
                    </div>
                    
                    <div className="space-y-2 pt-4">
                      <h3 className="flex items-center gap-2 font-semibold">
                          <ClipboardPaste className="h-5 w-5 text-primary" />
                          Full Extracted Text (OCR)
                      </h3>
                      <Textarea readOnly value={fullReport.extractedText} className="h-40 resize-none bg-background/50" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
