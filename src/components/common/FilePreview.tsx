import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as pdfjsLib from 'pdfjs-dist';
import { FileText, Image, File, Music, Video, Loader2 } from 'lucide-react';

// Set worker source with fallback
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`;

interface FilePreviewProps {
  file: File;
  className?: string;
}

export const FilePreview = ({ file, className = '' }: FilePreviewProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pdfPages, setPdfPages] = useState<number>(0);

  useEffect(() => {
    const generatePreview = async () => {
      setLoading(true);
      setError(null);

      try {
        if (file.type === 'application/pdf') {
          // PDF preview
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          setPdfPages(pdf.numPages);
          
          const page = await pdf.getPage(1);
          const scale = 1.5;
          const viewport = page.getViewport({ scale });

          if (canvasRef.current) {
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;

            if (context) {
              await page.render({
                canvasContext: context,
                viewport: viewport,
              }).promise;
            }
          }
        } else if (file.type.startsWith('image/')) {
          // Image preview
          const url = URL.createObjectURL(file);
          setPreviewUrl(url);
        } else if (file.type.startsWith('audio/')) {
          // Audio - show icon
          setPreviewUrl('audio');
        } else if (file.type.startsWith('video/')) {
          // Video preview
          const url = URL.createObjectURL(file);
          setPreviewUrl(url);
        } else {
          // Generic file
          setPreviewUrl('generic');
        }
      } catch (err) {
        console.error('Preview error:', err);
        setError('Could not generate preview');
      } finally {
        setLoading(false);
      }
    };

    generatePreview();

    return () => {
      if (previewUrl && !['audio', 'generic'].includes(previewUrl)) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [file]);

  const renderPreview = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
          <p className="text-sm text-muted-foreground">Generating preview...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <File className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      );
    }

    if (file.type === 'application/pdf') {
      return (
        <div className="relative">
          <canvas ref={canvasRef} className="max-w-full h-auto rounded-lg shadow-soft" />
          {pdfPages > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium shadow-soft">
              {pdfPages} pages
            </div>
          )}
        </div>
      );
    }

    if (file.type.startsWith('image/') && previewUrl) {
      return (
        <img
          src={previewUrl}
          alt={file.name}
          className="max-w-full max-h-[400px] object-contain rounded-lg shadow-soft"
        />
      );
    }

    if (file.type.startsWith('video/') && previewUrl && previewUrl !== 'generic') {
      return (
        <video
          src={previewUrl}
          controls
          className="max-w-full max-h-[400px] rounded-lg shadow-soft"
        />
      );
    }

    if (file.type.startsWith('audio/')) {
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-24 h-24 gradient-accent rounded-2xl flex items-center justify-center mb-4 shadow-glow">
            <Music className="w-12 h-12 text-accent-foreground" />
          </div>
          <p className="font-medium text-foreground mb-2">{file.name}</p>
          <audio controls className="w-full max-w-md">
            <source src={URL.createObjectURL(file)} type={file.type} />
          </audio>
        </div>
      );
    }

    // Generic file
    const getIcon = () => {
      if (file.type.includes('pdf')) return <FileText className="w-12 h-12" />;
      if (file.type.startsWith('image/')) return <Image className="w-12 h-12" />;
      if (file.type.startsWith('video/')) return <Video className="w-12 h-12" />;
      return <File className="w-12 h-12" />;
    };

    return (
      <div className="flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center mb-4 text-muted-foreground">
          {getIcon()}
        </div>
        <p className="font-medium text-foreground">{file.name}</p>
        <p className="text-sm text-muted-foreground">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-card rounded-2xl border border-border p-6 flex items-center justify-center min-h-[300px] ${className}`}
    >
      {renderPreview()}
    </motion.div>
  );
};
