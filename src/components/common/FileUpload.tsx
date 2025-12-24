import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  X,
  FileText,
  Image,
  Music,
  Video,
  Archive,
  File as FileIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

declare global {
  interface Window {
    gapi: any;
    google: any;
  }
}

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const GOOGLE_DRIVE_SCOPE = import.meta.env.VITE_GOOGLE_DRIVE_SCOPE;


interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  accept?: Record<string, string[]>;
  multiple?: boolean;
  maxSize?: number;
  selectedFiles?: File[];
  onRemoveFile?: (index: number) => void;
}

const getFileIcon = (type: string) => {
  if (type.startsWith('image/')) return <Image className="w-6 h-6" />;
  if (type.startsWith('audio/')) return <Music className="w-6 h-6" />;
  if (type.startsWith('video/')) return <Video className="w-6 h-6" />;
  if (type.includes('pdf')) return <FileText className="w-6 h-6" />;
  if (type.includes('zip') || type.includes('rar') || type.includes('7z'))
    return <Archive className="w-6 h-6" />;
  return <FileIcon className="w-6 h-6" />;
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
};

export const FileUpload = ({
  onFilesSelected,
  accept,
  multiple = true,
  maxSize = 100 * 1024 * 1024,
  selectedFiles = [],
  onRemoveFile,
}: FileUploadProps) => {
  const [isDragActive, setIsDragActive] = useState(false);

  /*   LOCAL DROP   */
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onFilesSelected(acceptedFiles);
    },
    [onFilesSelected]
  );

  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxSize,
    noClick: true,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
    onDropRejected: () => setIsDragActive(false),
  });

  /*   GOOGLE DRIVE (FIXED)   */
  const openGoogleDrive = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: GOOGLE_DRIVE_SCOPE,
      callback: (tokenResponse: any) => {
        if (!tokenResponse?.access_token) {
          console.error('Failed to get access token');
          return;
        }

        window.gapi.load('picker', () => {
          const picker = new window.google.picker.PickerBuilder()
            .addView(window.google.picker.ViewId.DOCS)
            .setOAuthToken(tokenResponse.access_token) // ✅ FIX
            .setDeveloperKey(GOOGLE_API_KEY)
            .setCallback(async (data: any) => {
              if (data.action === window.google.picker.Action.PICKED) {
                const doc = data.docs[0];

                const res = await fetch(doc.url, {
                  headers: {
                    Authorization: `Bearer ${tokenResponse.access_token}`,
                  },
                });

                const blob = await res.blob();

                const file = new File([blob], doc.name, {
                  type: blob.type || 'application/octet-stream',
                });

                onFilesSelected(multiple ? [...selectedFiles, file] : [file]);
              }
            })
            .build();

          picker.setVisible(true);
        });
      },
    });

    tokenClient.requestAccessToken();
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-2xl transition-all duration-300 ${
          isDragActive
            ? 'border-primary bg-primary/5 scale-[1.02]'
            : 'border-border hover:border-primary/50 hover:bg-muted/50'
        } ${selectedFiles.length > 0 ? 'p-4' : 'p-12'}`}
      >
        <input {...getInputProps()} />

        {selectedFiles.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mb-6 shadow-glow">
              <Upload className="w-10 h-10 text-primary-foreground" />
            </div>

            <h3 className="text-xl font-semibold mb-2">
              Drop your files here
            </h3>

            <p className="text-muted-foreground mb-6">
              or choose a source
            </p>

            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  open();
                }}
              >
                Browse Files
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={openGoogleDrive}
              >
                Google Drive
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-4">
              Maximum file size: {formatFileSize(maxSize)}
            </p>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
};
