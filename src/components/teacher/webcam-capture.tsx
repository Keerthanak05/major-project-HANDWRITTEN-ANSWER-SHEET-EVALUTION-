'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, Check, RefreshCcw } from 'lucide-react';

interface WebcamCaptureProps {
  onCapture: (dataUri: string) => void;
}

export function WebcamCapture({ onCapture }: WebcamCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setIsCameraOn(true);
        setCapturedImage(null);
      } catch (error) {
        console.error('Error accessing webcam:', error);
        alert('Could not access webcam. Please check permissions and try again.');
      }
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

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
    startCamera();
  };

  if (!isCameraOn && !capturedImage) {
    return (
      <div className="flex h-64 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Camera className="h-12 w-12 text-muted-foreground" />
        <p className="mt-2 text-sm text-muted-foreground">Click to start camera</p>
        <Button onClick={startCamera} className="mt-4">
          Start Camera
        </Button>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-lg border">
      {isCameraOn && <video ref={videoRef} autoPlay playsInline className="h-auto w-full" />}
      {capturedImage && <img src={capturedImage} alt="Captured" className="h-auto w-full" />}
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
