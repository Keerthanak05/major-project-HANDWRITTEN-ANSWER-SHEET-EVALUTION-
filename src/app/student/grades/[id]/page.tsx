'use client';

import { useParams } from 'next/navigation';
import { gradedAssignments, studentProfile } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Textarea } from '@/components/ui/textarea';
import { Bot, ClipboardPaste, FileText, User } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function GradeDetailsPage() {
    const params = useParams();
    const { id } = params;

    const assignment = gradedAssignments.find(a => a.id === id && a.studentName === studentProfile.name);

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
             <div>
                <h1 className="font-headline text-3xl font-bold">{assignment.assignmentName}</h1>
                <p className="text-muted-foreground">Detailed Evaluation Report</p>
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
