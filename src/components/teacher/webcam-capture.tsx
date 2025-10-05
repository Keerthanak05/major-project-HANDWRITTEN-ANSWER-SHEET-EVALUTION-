'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, Check, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

interface WebcamCaptureProps {
  onCapture: (dataUri: string) => void;
}

export function WebcamCapture({ onCapture }: WebcamCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const { toast } = useToast();

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
  }, []);

  const startCamera = useCallback(async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setIsCameraOn(true);
        setCapturedImage(null);
      } catch (error) {
        console.error('Error accessing webcam:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    }
  }, [toast]);

  useEffect(() => {
    // Automatically try to start the camera on mount
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUri = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUri);
        stopCamera();
      }
    }
  };

  const handleConfirm = () => {
    if (capturedImage) {
      onCapture(capturedImage);
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    startCamera();
  };

  if (hasCameraPermission === false) {
     return (
        <Alert variant="destructive">
          <AlertTitle>Camera Access Required</AlertTitle>
          <AlertDescription>
            Please allow camera access in your browser settings to use this feature.
          </AlertDescription>
        </Alert>
     )
  }

  return (
    <div className="relative w-full overflow-hidden rounded-lg border">
      <div className="w-full aspect-video bg-muted flex items-center justify-center">
        {!capturedImage && <video ref={videoRef} autoPlay playsInline muted className={cn('h-auto w-full', { 'hidden': !isCameraOn })} />}
        {capturedImage && <img src={capturedImage} alt="Captured" className="h-auto w-full" />}
        {!isCameraOn && !capturedImage && (
            <div className="flex flex-col items-center justify-center">
                 <Camera className="h-12 w-12 text-muted-foreground" />
                 <p className="mt-2 text-sm text-muted-foreground">Camera is off</p>
                 <Button onClick={startCamera} className="mt-4">
                    Start Camera
                </Button>
            </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />

      <div className="absolute bottom-0 left-0 right-0 flex justify-center bg-black/50 p-4">
        {isCameraOn && (
          <Button onClick={handleCapture} size="lg" className="rounded-full h-16 w-16">
            <Camera className="h-8 w-8" />
          </Button>
        )}
        {capturedImage && (
          <div className="flex gap-4">
            <Button onClick={handleRetake} variant="outline" size="lg">
              <RefreshCcw className="mr-2 h-5 w-5" /> Retake
            </Button>
            <Button onClick={handleConfirm} size="lg">
              <Check className="mr-2 h-5 w-5" /> Confirm
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
