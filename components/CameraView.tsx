
import React, { useRef, useEffect, useState } from 'react';

interface CameraViewProps {
  onCapture: (base64: string) => void;
  isScanning: boolean;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, isScanning }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const enableCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    };

    enableCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl.split(',')[1]);
      }
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-black flex items-center justify-center">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover"
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* AR Viewfinder UI */}
      <div className="absolute inset-0 pointer-events-none border-[20px] border-black opacity-30"></div>
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 border-2 border-blue-400/50 rounded-lg flex items-center justify-center relative">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-400 rounded-tl-lg"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-400 rounded-tr-lg"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-400 rounded-bl-lg"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-400 rounded-br-lg"></div>
          
          {isScanning && <div className="scanning-line"></div>}
          
          {!isScanning && (
             <div className="text-blue-400/80 text-xs uppercase tracking-widest ar-pulse">
                Align Landmark
             </div>
          )}
        </div>
      </div>

      {!isScanning && (
        <button
          onClick={handleCapture}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-white/20 border-4 border-white rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        >
          <div className="w-16 h-16 bg-white rounded-full"></div>
        </button>
      )}
    </div>
  );
};

export default CameraView;
