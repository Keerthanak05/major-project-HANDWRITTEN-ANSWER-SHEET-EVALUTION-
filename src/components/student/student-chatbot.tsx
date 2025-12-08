'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Loader2, Send, Youtube, BookOpen } from 'lucide-react';
import { studentChatbot, StudentChatbotOutput } from '@/ai/flows/student-chatbot';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type RecommendedResource = NonNullable<StudentChatbotOutput['recommendedResources']>[0];

type Message = {
  role: 'user' | 'bot';
  text: string;
  resources?: RecommendedResource[];
};

const ResourceIcon = ({ source, className }: { source: string; className?: string }) => {
  if (source.toLowerCase().includes('youtube')) {
    return <Youtube className={cn("h-4 w-4", className)} />;
  }
  return <BookOpen className={cn("h-4 w-4", className)} />;
};

export function StudentChatbot() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const context = messages.map(m => `${m.role}: ${m.text}`).join('\n');
      const result = await studentChatbot({ query: input, context });
      const botMessage: Message = { 
        role: 'bot', 
        text: result.response,
        resources: result.recommendedResources,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Chatbot error:', error);
      toast({
        title: 'Chatbot Error',
        description: 'Failed to get a response from the AI. Please try again.',
        variant: 'destructive',
      });
       const botMessage: Message = { role: 'bot', text: "Sorry, I'm having trouble connecting. Please try again." };
       setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const getResourceUrl = (resource: RecommendedResource): string => {
    if (resource.source.toLowerCase().includes('youtube') && resource.searchQuery) {
      return `https://www.youtube.com/results?search_query=${encodeURIComponent(resource.searchQuery)}`;
    }
    return resource.url || '#';
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Bot />
          AI Study Buddy
        </CardTitle>
        <CardDescription>Ask me anything about your engineering studies!</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full max-h-[calc(100vh-350px)] p-6">
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn('flex items-start gap-3', {
                  'justify-end': message.role === 'user',
                })}
              >
                {message.role === 'bot' && <Bot className="h-6 w-6 shrink-0 text-primary" />}
                <div className="flex flex-col gap-2">
                  <div
                    className={cn(
                      'max-w-xs rounded-lg p-3 text-sm lg:max-w-sm',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    {message.text}
                  </div>

                  {message.resources && message.resources.length > 0 && (
                    <div className="flex flex-col gap-2">
                        <h4 className="text-xs font-semibold text-muted-foreground">Recommended Resources:</h4>
                        {message.resources.map((resource, rIndex) => (
                           <Link href={getResourceUrl(resource)} target="_blank" rel="noopener noreferrer" key={rIndex}>
                             <Card className="hover:bg-accent/50 transition-colors">
                                <CardContent className="p-3">
                                    <div className="flex items-center gap-3">
                                        <ResourceIcon source={resource.source} className="text-muted-foreground" />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium truncate">{resource.title}</p>
                                            <p className="text-xs text-muted-foreground">{resource.source}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                           </Link>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
             {isLoading && (
              <div className="flex items-start gap-3">
                <Bot className="h-6 w-6 shrink-0 text-primary" />
                <div className="bg-muted rounded-lg p-3">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="border-t p-4">
        <div className="flex w-full items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask a question..."
            disabled={isLoading}
          />
          <Button onClick={handleSendMessage} disabled={isLoading}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
