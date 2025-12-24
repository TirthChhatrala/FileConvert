import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Download, Check, Loader2, RotateCcw, Plus, Trash2 } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { FileUpload } from '@/components/common/FileUpload';
import { FilePreview } from '@/components/common/FilePreview';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getToolById } from '@/lib/pdfTools';
import {
  mergePDFs,
  splitPDF,
  removePages,
  extractPages,
  compressPDF,
  rotatePDF,
  downloadBlob,
  downloadMultipleAsZip,
  pdfToJpg,
  protectPdfAsZip,
} from '@/lib/pdfUtils';
import { toast } from 'sonner';

type ProcessingStatus = 'idle' | 'processing' | 'complete' | 'error';

const ToolPage = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const navigate = useNavigate();
  const tool = getToolById(toolId || '');

  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultBlobs, setResultBlobs] = useState<Blob[]>([]);
  const [pageInput, setPageInput] = useState('');
  const [password, setPassword] = useState('');

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setStatus('idle');
    setResultBlob(null);
    setResultBlobs([]);
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleProcess = async () => {
    if (files.length === 0) {
      toast.error('Please select at least one file');
      return;
    }

    setStatus('processing');

    try {
      switch (toolId) {
        case 'merge':
          if (files.length < 2) {
            toast.error('Please select at least 2 files to merge');
            setStatus('idle');
            return;
          }
          const mergedBlob = await mergePDFs(files);
          setResultBlob(mergedBlob);
          toast.success('PDFs merged successfully!');
          break;

        case 'split':
          const splitBlobs = await splitPDF(files[0]);
          setResultBlobs(splitBlobs);
          toast.success(`PDF split into ${splitBlobs.length} files!`);
          break;

        case 'pdf-to-jpg':
          {
            const jpgBlobs = await pdfToJpg(files[0], { quality: 0.92, scale: 2 });
            setResultBlobs(jpgBlobs);
            toast.success(`Converted ${jpgBlobs.length} page(s) to JPG!`);
          }
          break;

        case 'remove-pages':
          if (!pageInput.trim()) {
            toast.error('Please enter page numbers to remove');
            setStatus('idle');
            return;
          }
          const pagesToRemove = pageInput.split(',').map((p) => parseInt(p.trim())).filter((n) => !isNaN(n));
          const removedBlob = await removePages(files[0], pagesToRemove);
          setResultBlob(removedBlob);
          toast.success('Pages removed successfully!');
          break;

        case 'extract-pages':
          if (!pageInput.trim()) {
            toast.error('Please enter page numbers to extract');
            setStatus('idle');
            return;
          }
          const pagesToExtract = pageInput.split(',').map((p) => parseInt(p.trim())).filter((n) => !isNaN(n));
          const extractedBlob = await extractPages(files[0], pagesToExtract);
          setResultBlob(extractedBlob);
          toast.success('Pages extracted successfully!');
          break;

        case 'compress':
          const compressedBlob = await compressPDF(files[0]);
          setResultBlob(compressedBlob);
          const originalSize = files[0].size;
          const newSize = compressedBlob.size;
          const reduction = ((originalSize - newSize) / originalSize * 100).toFixed(1);
          toast.success(`PDF compressed! Size reduced by ${reduction}%`);
          break;

        case 'rotate':
          const rotatedBlob = await rotatePDF(files[0], 90);
          setResultBlob(rotatedBlob);
          toast.success('PDF rotated 90° clockwise!');
          break;

        case 'protect':
          if (!password || password.length < 4) {
            toast.error('Please enter a password (min 4 characters)');
            setStatus('idle');
            return;
          }
          {
            const zipBlob = await protectPdfAsZip(files[0], password);
            setResultBlob(zipBlob);
            toast.success('Protected archive created!');
          }
          break;

        default:
          toast.info('This tool is coming soon!');
          setStatus('idle');
          return;
      }

      setStatus('complete');
    } catch (error) {
      console.error('Processing error:', error);
      toast.error('An error occurred while processing your file');
      setStatus('error');
    }
  };

  const handleDownload = () => {
    if (resultBlob) {
      const originalName = files[0]?.name || 'document';
      const baseName = originalName.replace(/\.[Pp][Dd][Ff]$/, '');
      if (toolId === 'protect') {
        downloadBlob(resultBlob, `${baseName}-protected.zip`);
      } else {
        downloadBlob(resultBlob, `${baseName}-${toolId}.pdf`);
      }
    } else if (resultBlobs.length > 0) {
      const originalName = files[0]?.name || 'document';
      const baseName = originalName.replace(/\.[Pp][Dd][Ff]$/, '');
      if (toolId === 'pdf-to-jpg') {
        const filenames = resultBlobs.map((_, i) => `${baseName}-page-${i + 1}.jpg`);
        downloadMultipleAsZip(resultBlobs, filenames, `${baseName}-images.zip`);
      } else {
        const filenames = resultBlobs.map((_, i) => `${baseName}-page-${i + 1}.pdf`);
        downloadMultipleAsZip(resultBlobs, filenames, `${baseName}-split.zip`);
      }
    }
  };

  const handleReset = () => {
    setFiles([]);
    setStatus('idle');
    setResultBlob(null);
    setResultBlobs([]);
    setPageInput('');
  };

  if (!tool) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Tool not found</h1>
          <Button variant="outline" onClick={() => navigate('/pdf-tools')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to PDF Tools
          </Button>
        </div>
      </Layout>
    );
  }

  const IconComponent = Icons[tool.icon as keyof typeof Icons] as React.FC<{ className?: string }>;
  const needsPageInput = ['remove-pages', 'extract-pages'].includes(toolId || '');
  const needsPassword = toolId === 'protect';
  const acceptsMultiple = toolId === 'merge';

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/pdf-tools')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to PDF Tools
          </Button>

          <div className="flex items-start gap-6">
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center shadow-lg`}
            >
              {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {tool.name}
              </h1>
              <p className="text-lg text-muted-foreground">{tool.description}</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Upload & Options */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <FileUpload
              onFilesSelected={handleFilesSelected}
              accept={{ 'application/pdf': ['.pdf'] }}
              multiple={acceptsMultiple}
              selectedFiles={files}
              onRemoveFile={handleRemoveFile}
            />

            {needsPageInput && files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <label className="block text-sm font-medium text-foreground mb-2">
                  {toolId === 'remove-pages' ? 'Pages to remove' : 'Pages to extract'}
                </label>
                <Input
                  placeholder="e.g., 1, 3, 5-7"
                  value={pageInput}
                  onChange={(e) => setPageInput(e.target.value)}
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  Enter page numbers separated by commas (e.g., 1, 3, 5)
                </p>
              </motion.div>
            )}

            {needsPassword && files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <label className="block text-sm font-medium text-foreground mb-2">
                  Set Password (ZIP)
                </label>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  Your PDF will be packaged in a password-protected ZIP.
                </p>
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                variant="hero"
                onClick={handleProcess}
                disabled={files.length === 0 || status === 'processing'}
                className="flex-1 sm:flex-none"
              >
                {status === 'processing' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                    {tool.name}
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
                    Start Over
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
                >
                  <div className="bg-card rounded-2xl border border-border p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Check className="w-5 h-5 text-green-500" />
                      <h3 className="font-semibold text-foreground">Processing Complete!</h3>
                    </div>
                    <FilePreview
                      file={new File([resultBlob], 'result.pdf', { type: 'application/pdf' })}
                    />
                  </div>
                </motion.div>
              ) : status === 'complete' && resultBlobs.length > 0 ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-card rounded-2xl border border-border p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Check className="w-5 h-5 text-green-500" />
                    <h3 className="font-semibold text-foreground">
                      Split into {resultBlobs.length} files
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {resultBlobs.map((blob, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg"
                      >
                        <span className="font-medium">Page {index + 1}</span>
                        <span className="text-sm text-muted-foreground">
                          {(blob.size / 1024).toFixed(1)} KB
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : files.length > 0 ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <h3 className="font-semibold text-foreground mb-4">File Preview</h3>
                  <FilePreview file={files[0]} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-card rounded-2xl border border-dashed border-border p-12 flex flex-col items-center justify-center min-h-[400px]"
                >
                  <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mb-4">
                    {IconComponent && <IconComponent className="w-10 h-10 text-muted-foreground" />}
                  </div>
                  <p className="text-muted-foreground text-center">
                    Upload a PDF to see preview
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default ToolPage;
