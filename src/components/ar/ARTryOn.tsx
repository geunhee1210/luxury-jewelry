'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

interface Product {
  id: number;
  name: string;
  collection: string;
  category: string;
  price: string;
  images: string[];
}

interface ARTryOnProps {
  product: Product;
  onClose: () => void;
}

// Demo background images for different jewelry types
const demoBackgrounds: Record<string, string[]> = {
  Ring: [
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80', // Hand pose 1
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80', // Portrait
  ],
  Earrings: [
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80', // Face close-up
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80', // Portrait
  ],
  Necklace: [
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80', // Neck/shoulder
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80', // Portrait
  ],
  Bracelet: [
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80', // Hand/wrist
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80', // Portrait
  ],
};

// Default positions for different jewelry types
const defaultPositions: Record<string, { x: number; y: number }> = {
  Ring: { x: 50, y: 70 },
  Earrings: { x: 30, y: 35 },
  Necklace: { x: 50, y: 55 },
  Bracelet: { x: 50, y: 65 },
};

export default function ARTryOn({ product, onClose }: ARTryOnProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  const [mode, setMode] = useState<'camera' | 'demo' | 'loading'>('loading'); // Start with loading
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedBgIndex, setSelectedBgIndex] = useState(0);
  const [cameraAttempted, setCameraAttempted] = useState(false);
  
  const defaultPos = defaultPositions[product.category] || { x: 50, y: 50 };
  const [jewelryPosition, setJewelryPosition] = useState(defaultPos);
  const [jewelryScale, setJewelryScale] = useState(1);
  const [jewelryRotation, setJewelryRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);

  const backgrounds = demoBackgrounds[product.category] || demoBackgrounds.Ring;

  // Start camera stream
  const startCamera = useCallback(async () => {
    try {
      // Check if mediaDevices is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API not supported');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setIsStreaming(true);
        setError(null);
        setMode('camera');
      }
    } catch (err) {
      console.error('Camera access error:', err);
      setError('카메라에 접근할 수 없습니다. 데모 모드로 전환합니다.');
      setMode('demo');
    } finally {
      setCameraAttempted(true);
    }
  }, []);

  // Stop camera stream
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
  }, []);

  // Switch to demo mode
  const switchToDemo = useCallback(() => {
    stopCamera();
    setMode('demo');
    setError(null);
  }, [stopCamera]);

  // Capture photo
  const capturePhoto = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    
    if (!canvas || !container) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * 2; // Higher resolution
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    if (mode === 'camera' && videoRef.current && isStreaming) {
      // Draw video frame (mirrored)
      ctx.save();
      ctx.translate(rect.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(videoRef.current, 0, 0, rect.width, rect.height);
      ctx.restore();
      drawJewelryOnCanvas(ctx, rect.width, rect.height);
    } else {
      // Draw demo background
      const bgImg = new Image();
      bgImg.crossOrigin = 'anonymous';
      bgImg.src = backgrounds[selectedBgIndex];
      
      bgImg.onload = () => {
        ctx.drawImage(bgImg, 0, 0, rect.width, rect.height);
        drawJewelryOnCanvas(ctx, rect.width, rect.height);
      };
    }
  }, [mode, backgrounds, selectedBgIndex, isStreaming]);

  const drawJewelryOnCanvas = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = product.images[0];
    
    img.onload = () => {
      const jewelrySize = Math.min(width, height) * 0.25 * jewelryScale;
      const x = (jewelryPosition.x / 100) * width - jewelrySize / 2;
      const y = (jewelryPosition.y / 100) * height - jewelrySize / 2;
      
      ctx.save();
      ctx.translate(x + jewelrySize / 2, y + jewelrySize / 2);
      ctx.rotate((jewelryRotation * Math.PI) / 180);
      ctx.drawImage(img, -jewelrySize / 2, -jewelrySize / 2, jewelrySize, jewelrySize);
      ctx.restore();
      
      setCapturedImage(canvasRef.current?.toDataURL('image/jpeg', 0.9) || null);
    };
  };

  // Download captured image
  const downloadImage = useCallback(() => {
    if (capturedImage) {
      const link = document.createElement('a');
      link.download = `maison-lumiere-${product.name.replace(/\s+/g, '-')}-ar.jpg`;
      link.href = capturedImage;
      link.click();
    }
  }, [capturedImage, product.name]);

  // Handle jewelry drag
  const handleDrag = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const container = containerRef.current.getBoundingClientRect();
    let clientX, clientY;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    const x = ((clientX - container.left) / container.width) * 100;
    const y = ((clientY - container.top) / container.height) * 100;
    
    setJewelryPosition({
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(5, Math.min(95, y)),
    });
  }, [isDragging]);

  // Auto-start camera on mount
  useEffect(() => {
    // Try to start camera automatically
    startCamera();
    
    // Hide instructions after 3 seconds
    const timer = setTimeout(() => setShowInstructions(false), 3000);
    
    return () => {
      clearTimeout(timer);
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  // Get category-specific positioning hint
  const getPositionHint = () => {
    switch (product.category) {
      case 'Ring': return '손가락에 맞춰 위치를 조정하세요';
      case 'Necklace': return '목 위치에 맞춰 조정하세요';
      case 'Earrings': return '귀 위치에 맞춰 조정하세요';
      case 'Bracelet': return '손목에 맞춰 위치를 조정하세요';
      default: return '원하는 위치로 드래그하세요';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[var(--background)]">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between bg-gradient-to-b from-[var(--background)] to-transparent">
        <div>
          <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase">
            AR Try-On {mode === 'demo' ? '• Demo Mode' : '• Live Camera'}
          </p>
          <h2 className="font-display text-lg tracking-wider">
            {product.name}
          </h2>
        </div>
        <button
          onClick={() => {
            stopCamera();
            onClose();
          }}
          className="w-10 h-10 rounded-full border border-[var(--gold-primary)]/30 flex items-center justify-center hover:bg-[var(--gold-primary)]/10 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Main View */}
      <div 
        ref={containerRef}
        className="w-full h-full relative"
        onMouseMove={handleDrag}
        onTouchMove={handleDrag}
        onMouseUp={() => setIsDragging(false)}
        onTouchEnd={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        {/* Loading State */}
        {mode === 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--background)]">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-[var(--gold-primary)] border-t-transparent rounded-full animate-spin" />
              <p className="font-display text-sm tracking-wider text-[var(--gold-primary)]">
                카메라 연결 중...
              </p>
              <p className="text-xs text-[var(--foreground-muted)] mt-2">
                카메라 접근 허용 팝업이 나타나면 "허용"을 클릭하세요
              </p>
            </div>
          </div>
        )}

        {/* Camera Video */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${mode === 'camera' ? 'block' : 'hidden'}`}
          style={{ transform: 'scaleX(-1)' }}
        />
        
        {/* Demo Background */}
        {mode === 'demo' && !capturedImage && (
          <div className="absolute inset-0">
            <img 
              src={backgrounds[selectedBgIndex]}
              alt="Demo background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/50 to-transparent" />
          </div>
        )}
        
        {/* Hidden canvas for capture */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Captured image preview */}
        {capturedImage && (
          <div className="absolute inset-0 bg-[var(--background)]">
            <img 
              src={capturedImage} 
              alt="Captured" 
              className="w-full h-full object-contain"
            />
          </div>
        )}

        {/* Jewelry overlay */}
        {!capturedImage && mode !== 'loading' && (
          <div
            className="absolute cursor-move select-none"
            style={{
              left: `${jewelryPosition.x}%`,
              top: `${jewelryPosition.y}%`,
              transform: `translate(-50%, -50%) scale(${jewelryScale}) rotate(${jewelryRotation}deg)`,
              transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            }}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            <div className="relative">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-contain drop-shadow-2xl pointer-events-none"
                style={{ 
                  filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.4))',
                }}
                draggable={false}
              />
              
              {/* Drag indicator ring */}
              <div className={`absolute -inset-4 border-2 border-dashed rounded-full transition-all ${
                isDragging 
                  ? 'border-[var(--gold-primary)] opacity-100' 
                  : 'border-[var(--gold-primary)]/30 opacity-50 animate-pulse'
              }`} />
            </div>
          </div>
        )}

        {/* Instructions overlay */}
        {showInstructions && !capturedImage && mode !== 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--background)]/80 animate-fadeIn">
            <div className="text-center p-8 max-w-md">
              <div className="w-20 h-20 mx-auto mb-6 border-2 border-[var(--gold-primary)] rounded-full flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <h3 className="font-display text-xl tracking-wider mb-3">
                AR 착용 체험
              </h3>
              <p className="text-sm text-[var(--foreground-muted)] mb-2">
                주얼리를 드래그하여 {getPositionHint()}
              </p>
              <p className="text-xs text-[var(--foreground-muted)] mb-6">
                슬라이더로 크기와 회전을 조절할 수 있습니다
              </p>
              <button
                onClick={() => setShowInstructions(false)}
                className="px-6 py-3 bg-[var(--gold-primary)] font-display text-xs tracking-[0.2em] uppercase text-[var(--background)] hover:opacity-90 transition-all"
              >
                시작하기
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-6 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/90 to-transparent">
        {/* Error message */}
        {error && mode === 'demo' && (
          <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-sm text-center">
            <p className="text-xs text-yellow-400">{error}</p>
          </div>
        )}

        {/* Mode toggle & Background selector */}
        {!capturedImage && mode !== 'loading' && (
          <div className="flex items-center justify-between mb-4">
            {/* Mode toggle */}
            <div className="flex gap-2">
              <button
                onClick={switchToDemo}
                className={`px-4 py-2 rounded-sm text-xs tracking-wider transition-all ${
                  mode === 'demo' 
                    ? 'bg-[var(--gold-primary)] text-[var(--background)]' 
                    : 'border border-[var(--gold-primary)]/30 text-[var(--foreground-muted)] hover:border-[var(--gold-primary)]'
                }`}
              >
                데모 모드
              </button>
              <button
                onClick={startCamera}
                className={`px-4 py-2 rounded-sm text-xs tracking-wider transition-all flex items-center gap-2 ${
                  mode === 'camera' 
                    ? 'bg-[var(--gold-primary)] text-[var(--background)]' 
                    : 'border border-[var(--gold-primary)]/30 text-[var(--foreground-muted)] hover:border-[var(--gold-primary)]'
                }`}
              >
                {mode === 'camera' && (
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                )}
                카메라
              </button>
            </div>
            
            {/* Background selector (demo mode only) */}
            {mode === 'demo' && (
              <div className="flex gap-2">
                {backgrounds.map((bg, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedBgIndex(index)}
                    className={`w-12 h-12 rounded-sm overflow-hidden transition-all ${
                      selectedBgIndex === index 
                        ? 'ring-2 ring-[var(--gold-primary)]' 
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={bg} alt={`Background ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Camera status indicator */}
            {mode === 'camera' && isStreaming && (
              <div className="flex items-center gap-2 text-xs text-green-400">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                카메라 활성화
              </div>
            )}
          </div>
        )}

        {/* Adjustment sliders */}
        {!capturedImage && mode !== 'loading' && (
          <div className="flex items-center justify-center gap-6 mb-6">
            {/* Scale slider */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[var(--foreground-muted)]">크기</span>
              <input
                type="range"
                min="0.3"
                max="2.5"
                step="0.1"
                value={jewelryScale}
                onChange={(e) => setJewelryScale(parseFloat(e.target.value))}
                className="w-24 accent-[var(--gold-primary)]"
              />
              <span className="text-xs text-[var(--gold-primary)] w-10">{Math.round(jewelryScale * 100)}%</span>
            </div>
            
            {/* Rotation slider */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[var(--foreground-muted)]">회전</span>
              <input
                type="range"
                min="-180"
                max="180"
                step="5"
                value={jewelryRotation}
                onChange={(e) => setJewelryRotation(parseInt(e.target.value))}
                className="w-24 accent-[var(--gold-primary)]"
              />
              <span className="text-xs text-[var(--gold-primary)] w-10">{jewelryRotation}°</span>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center justify-center gap-4">
          {!capturedImage ? (
            <>
              {/* Reset position */}
              <button
                onClick={() => {
                  setJewelryPosition(defaultPos);
                  setJewelryScale(1);
                  setJewelryRotation(0);
                }}
                className="w-14 h-14 rounded-full border border-[var(--gold-primary)]/50 flex items-center justify-center hover:bg-[var(--gold-primary)]/10 transition-colors"
                title="초기화"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="1 4 1 10 7 10" />
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                </svg>
              </button>

              {/* Capture button */}
              <button
                onClick={capturePhoto}
                className="w-20 h-20 rounded-full bg-[var(--gold-primary)] flex items-center justify-center hover:opacity-90 transition-opacity group"
              >
                <div className="w-16 h-16 rounded-full border-4 border-[var(--background)] group-hover:scale-95 transition-transform flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--background)">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" fill="none" stroke="var(--background)" strokeWidth="2" />
                  </svg>
                </div>
              </button>

              {/* Flip (only for earrings) */}
              {product.category === 'Earrings' && (
                <button
                  onClick={() => setJewelryPosition(prev => ({ ...prev, x: 100 - prev.x }))}
                  className="w-14 h-14 rounded-full border border-[var(--gold-primary)]/50 flex items-center justify-center hover:bg-[var(--gold-primary)]/10 transition-colors"
                  title="좌우 전환"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="17 1 21 5 17 9" />
                    <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                    <polyline points="7 23 3 19 7 15" />
                    <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                  </svg>
                </button>
              )}
            </>
          ) : (
            <>
              {/* Retake */}
              <button
                onClick={() => setCapturedImage(null)}
                className="px-6 py-4 border border-[var(--gold-primary)]/50 font-display text-xs tracking-[0.15em] uppercase text-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/10 transition-all"
              >
                다시 촬영
              </button>

              {/* Download */}
              <button
                onClick={downloadImage}
                className="px-6 py-4 bg-[var(--gold-primary)] font-display text-xs tracking-[0.15em] uppercase text-[var(--background)] hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                저장하기
              </button>
            </>
          )}
        </div>

        {/* Product info */}
        <div className="mt-6 text-center">
          <p className="text-[10px] text-[var(--gold-primary)] tracking-[0.2em] uppercase">
            {product.collection}
          </p>
          <p className="font-display text-sm tracking-wider">
            {product.name}
          </p>
          <p className="text-sm text-gold-gradient font-display mt-1">
            {product.price}
          </p>
        </div>
      </div>
    </div>
  );
}
