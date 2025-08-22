'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateShareMessage } from '@/ai/flows/share-message-generator';
import { Copy, Share2, Sparkles, Loader2, FileText } from 'lucide-react';

interface Credential {
  hash: string;
  name: string;
  degree: string;
  date: string;
}

export function HolderPortal() {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);
  const [shareMessage, setShareMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCredentials = JSON.parse(localStorage.getItem('credentials') || '[]');
      setCredentials(storedCredentials);
    } catch (error) {
      console.error('Failed to parse credentials from localStorage', error);
      setCredentials([]);
    }
  }, []);

  const handleGenerateMessage = async () => {
    if (!selectedCredential) return;
    setIsGenerating(true);
    try {
      const result = await generateShareMessage({
        name: selectedCredential.name,
        degree: selectedCredential.degree,
        date: selectedCredential.date,
      });
      setShareMessage(result.shareMessage);
    } catch (error) {
      console.error('AI message generation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate share message.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied!',
      description: 'The text has been copied to your clipboard.',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Credentials</CardTitle>
        <CardDescription>View your issued academic credentials.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {credentials.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                <FileText className="h-10 w-10 mb-4" />
                <p>No credentials found.</p>
                <p className="text-sm">Issue a credential from the Issuer portal to see it here.</p>
            </div>
          ) : (
            credentials.map((cred) => (
              <div key={cred.hash} className="flex flex-col md:flex-row justify-between items-center p-4 bg-secondary rounded-lg shadow-sm hover:bg-muted/80 transition-colors">
                <div>
                  <p className="text-lg font-bold text-foreground">{cred.degree}</p>
                  <p className="text-sm text-muted-foreground">Student: {cred.name}</p>
                  <p className="text-sm text-muted-foreground">Graduated: {cred.date}</p>
                </div>

                <Dialog onOpenChange={(open) => !open && setShareMessage('')}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="mt-4 md:mt-0"
                      onClick={() => setSelectedCredential(cred)}
                    >
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Share Your Achievement</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <Textarea
                        placeholder="Generate a message or write your own..."
                        value={shareMessage}
                        onChange={(e) => setShareMessage(e.target.value)}
                        rows={5}
                      />
                      <Button onClick={handleGenerateMessage} disabled={isGenerating}>
                        {isGenerating ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Generate Suggestion
                      </Button>
                    </div>
                    <DialogFooter>
                      <Button onClick={() => handleCopyToClipboard(shareMessage)}>
                        <Copy className="mr-2 h-4 w-4" /> Copy Message
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
