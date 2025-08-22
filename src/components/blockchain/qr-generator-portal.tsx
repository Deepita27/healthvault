'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import QRCode from 'react-qr-code';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Download, QrCode as QrCodeIcon } from 'lucide-react';

const qrSchema = z.object({
  credentialHash: z.string().regex(/^0x[a-fA-F0-9]{64}$/, 'Must be a valid 64-character hash starting with 0x.'),
});

type QrForm = z.infer<typeof qrSchema>;

export function QrGeneratorPortal() {
  const [qrValue, setQrValue] = useState<string>('');
  const qrCodeRef = useRef<HTMLDivElement>(null);

  const form = useForm<QrForm>({
    resolver: zodResolver(qrSchema),
    defaultValues: { credentialHash: '' },
  });

  const handleGenerateQr = (values: QrForm) => {
    const url = `${window.location.origin}/verify/${values.credentialHash}`;
    setQrValue(url);
  };

  const handleDownloadQr = () => {
    const svg = qrCodeRef.current?.querySelector('svg');
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = 'credential-qr-code.png';
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>QR Code Generator</CardTitle>
        <CardDescription>Generate a QR code for a credential hash to easily share and verify it.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleGenerateQr)} className="space-y-6">
            <FormField
              control={form.control}
              name="credentialHash"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Credential Hash</FormLabel>
                  <FormControl>
                    <Input placeholder="0x..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              <QrCodeIcon className="mr-2 h-4 w-4" />
              Generate QR Code
            </Button>
          </form>
        </Form>
        
        {qrValue && (
          <div className="flex flex-col items-center gap-4 pt-4">
            <div ref={qrCodeRef} className="p-4 bg-white rounded-lg">
                <QRCode value={qrValue} size={256} />
            </div>
            <p className="text-sm text-muted-foreground break-all">URL: {qrValue}</p>
            <Button onClick={handleDownloadQr} variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download QR
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
