'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { UploadCloud, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { uploadReferenceMaterial } from '@/ai/flows/upload-reference-material';

const FileInput = ({ id, label, onFileSelect }: { id: string, label: string, onFileSelect: (dataUri: string) => void }) => {
    const [fileName, setFileName] = useState('');
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFileName(file.name);
            const reader = new FileReader();
            reader.onload = (e) => onFileSelect(e.target?.result as string);
            reader.readAsDataURL(file);
        }
    };
    
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>
            <div className="flex items-center gap-2">
                <Input id={id} type="file" className="hidden" onChange={handleFileChange} />
                <Button asChild variant="outline">
                    <Label htmlFor={id} className="cursor-pointer">Choose File</Label>
                </Button>
                <span className="text-sm text-muted-foreground truncate">{fileName || 'No file selected'}</span>
            </div>
        </div>
    );
}

export function UploadMaterialForm() {
  const { toast } = useToast();
  const [textbookDataUri, setTextbookDataUri] = useState<string | null>(null);
  const [questionPaperDataUri, setQuestionPaperDataUri] = useState<string | null>(null);
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!textbookDataUri || !questionPaperDataUri || !grade || !subject) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all fields and select both files.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsLoading(true);

    try {
        const result = await uploadReferenceMaterial({ textbookDataUri, questionPaperDataUri, grade, subject });
        if (result.success) {
            toast({
                title: 'Upload Successful',
                description: result.message,
            });
            // Reset form
            setTextbookDataUri(null);
            setQuestionPaperDataUri(null);
            setGrade('');
            setSubject('');
            // You might want to refresh the list of materials here
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        console.error('Error uploading materials:', error);
        toast({
            title: 'Upload Failed',
            description: 'An error occurred. Please try again.',
            variant: 'destructive',
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Upload Reference Material</CardTitle>
        <CardDescription>
          Provide a textbook and question paper to give the AI context for grading.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="e.g., Physics" value={subject} onChange={(e) => setSubject(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="grade">Grade</Label>
              <Input id="grade" placeholder="e.g., 10" value={grade} onChange={(e) => setGrade(e.target.value)} required />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FileInput id="textbook-file" label="Reference Textbook" onFileSelect={setTextbookDataUri} />
            <FileInput id="question-paper-file" label="Question Paper" onFileSelect={setQuestionPaperDataUri} />
          </div>
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
            Upload Materials
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
