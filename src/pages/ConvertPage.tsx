import { useState, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Check, Loader2, RotateCcw, Info } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { FileUpload } from '@/components/common/FileUpload';
import { FilePreview } from '@/components/common/FilePreview';
import { FormatSelector } from '@/components/common/FormatSelector';
import { Button } from '@/components/ui/button';
import { FileFormat, getFormatByExtension, fileFormats } from '@/lib/fileFormats';
import { downloadBlob } from '@/lib/pdfUtils';
import { toast } from 'sonner';

type ConversionStatus = 'idle' | 'ready' | 'converting' | 'complete' | 'error';

const ConvertPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const fromParam = searchParams.get('from');
  const toParam = searchParams.get('to');
  
  const [sourceFormat, setSourceFormat] = useState<FileFormat | null>(
    fromParam ? getFormatByExtension(fromParam) || null : null
  );
  const [targetFormat, setTargetFormat] = useState<FileFormat | null>(
    toParam ? getFormatByExtension(toParam) || null : null
  );
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<ConversionStatus>('idle');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);

  const handleFormatSelect = (from: FileFormat, to: FileFormat) => {
    setSourceFormat(from);
    setTargetFormat(to);
    navigate(`/convert?from=${from.extension}&to=${to.extension}`, { replace: true });
    setStatus('idle');
    setFile(null);
    setResultBlob(null);
  };

  const handleFilesSelected = useCallback((files: File[]) => {
    if (files.length > 0) {
      setFile(files[0]);
      setStatus('ready');
      setResultBlob(null);
    }
  }, []);

  const handleConvert = async () => {
    if (!file || !sourceFormat || !targetFormat) {
      toast.error('Please select a file and formats');
      return;
    }

    setStatus('converting');

    try {
      // Simulate conversion (in a real app, this would use actual conversion libraries)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // For demo purposes, we'll just rename the file
      // In a real implementation, you'd use libraries like:
      // - sharp for images
      // - ffmpeg.wasm for audio/video
      // - mammoth for Word docs
      // - etc.
      
      const result = new Blob([await file.arrayBuffer()], {
        type: targetFormat.mimeType,
      });
      
      setResultBlob(result);
      setStatus('complete');
      toast.success(`Converted to ${targetFormat.extension.toUpperCase()} successfully!`);
    } catch (error) {
      console.error('Conversion error:', error);
      toast.error('Conversion failed. Please try again.');
      setStatus('error');
    }
  };

  const handleDownload = () => {
    if (resultBlob && file && targetFormat) {
      const baseName = file.name.replace(/\.[^/.]+$/, '');
      downloadBlob(resultBlob, `${baseName}.${targetFormat.extension}`);
    }
  };

  const handleReset = () => {
    setFile(null);
    setStatus('idle');
    setResultBlob(null);
  };

  const acceptedMimeTypes = sourceFormat
    ? { [sourceFormat.mimeType]: [`.${sourceFormat.extension}`] }
    : undefined;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            File Converter
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Convert between different file formats quickly and securely. 
            All processing happens in your browser.
          </p>
        </motion.div>

        {/* Format Selector */}
        {!sourceFormat || !targetFormat ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <FormatSelector onConvert={handleFormatSelect} />
          </motion.div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {/* Selected Formats Display */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl border border-border p-6 mb-8"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                      {sourceFormat.icon}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">From</p>
                      <p className="font-semibold text-foreground">.{sourceFormat.extension}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground" />
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-2xl">
                      {targetFormat.icon}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">To</p>
                      <p className="font-semibold text-foreground">.{targetFormat.extension}</p>
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSourceFormat(null);
                    setTargetFormat(null);
                    navigate('/convert', { replace: true });
                    handleReset();
                  }}
                >
                  Change Formats
                </Button>
              </div>
            </motion.div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left: Upload */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-6"
              >
                <FileUpload
                  onFilesSelected={handleFilesSelected}
                  accept={acceptedMimeTypes}
                  multiple={false}
                  selectedFiles={file ? [file] : []}
                  onRemoveFile={() => setFile(null)}
                />

              
                

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button
                    variant="hero"
                    onClick={handleConvert}
                    disabled={!file || status === 'converting'}
                    className="flex-1 sm:flex-none"
                  >
                    {status === 'converting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Converting...
                      </>
                    ) : (
                      <>
                        <ArrowRight className="w-5 h-5" />
                        Convert to {targetFormat.extension.toUpperCase()}
                      </>
                    )}
                  </Button>

                  {status === 'complete' && (
                    <>
                      <Button variant="accent" onClick={handleDownload}>
                        <Download className="w-5 h-5" />
                        Download
                      </Button>
                      <Button variant="outline" onClick={handleReset}>
                        <RotateCcw className="w-5 h-5" />
                        Convert Another
                      </Button>
                    </>
                  )}
                </div>
              </motion.div>

              {/* Right: Preview */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <AnimatePresence mode="wait">
                  {status === 'complete' && resultBlob ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-card rounded-2xl border border-border p-6"
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <Check className="w-5 h-5 text-green-500" />
                        <h3 className="font-semibold text-foreground">Conversion Complete!</h3>
                      </div>
                      <div className="flex items-center justify-center p-8 bg-muted rounded-xl">
                        <div className="text-center">
                          <div className="w-20 h-20 gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl shadow-glow">
                            {targetFormat.icon}
                          </div>
                          <p className="font-semibold text-foreground mb-1">
                            {file?.name.replace(/\.[^/.]+$/, '')}.{targetFormat.extension}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {(resultBlob.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : file ? (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                    >
                      <h3 className="font-semibold text-foreground mb-4">File Preview</h3>
                      <FilePreview file={file} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-card rounded-2xl border border-dashed border-border p-12 flex flex-col items-center justify-center min-h-[400px]"
                    >
                      <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mb-4 text-4xl">
                        {sourceFormat.icon}
                      </div>
                      <p className="text-muted-foreground text-center">
                        Upload a {sourceFormat.extension.toUpperCase()} file to preview
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ConvertPage;
