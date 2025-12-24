export interface FileFormat {
  extension: string;
  name: string;
  category: 'document' | 'image' | 'audio' | 'video' | 'archive' | 'spreadsheet' | 'presentation' | 'ebook';
  mimeType: string;
  icon: string;
}

export const fileFormats: FileFormat[] = [
  // Documents
  { extension: 'pdf', name: 'PDF Document', category: 'document', mimeType: 'application/pdf', icon: '📄' },
  { extension: 'doc', name: 'Word Document', category: 'document', mimeType: 'application/msword', icon: '📝' },
  { extension: 'docx', name: 'Word Document', category: 'document', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', icon: '📝' },
  { extension: 'txt', name: 'Text File', category: 'document', mimeType: 'text/plain', icon: '📃' },
  { extension: 'rtf', name: 'Rich Text Format', category: 'document', mimeType: 'application/rtf', icon: '📄' },
  { extension: 'odt', name: 'OpenDocument Text', category: 'document', mimeType: 'application/vnd.oasis.opendocument.text', icon: '📄' },
  { extension: 'html', name: 'HTML Document', category: 'document', mimeType: 'text/html', icon: '🌐' },
  { extension: 'md', name: 'Markdown', category: 'document', mimeType: 'text/markdown', icon: '📋' },

  // Images
  { extension: 'jpg', name: 'JPEG Image', category: 'image', mimeType: 'image/jpeg', icon: '🖼️' },
  { extension: 'jpeg', name: 'JPEG Image', category: 'image', mimeType: 'image/jpeg', icon: '🖼️' },
  { extension: 'png', name: 'PNG Image', category: 'image', mimeType: 'image/png', icon: '🖼️' },
  { extension: 'gif', name: 'GIF Image', category: 'image', mimeType: 'image/gif', icon: '🎞️' },
  { extension: 'webp', name: 'WebP Image', category: 'image', mimeType: 'image/webp', icon: '🖼️' },
  { extension: 'svg', name: 'SVG Image', category: 'image', mimeType: 'image/svg+xml', icon: '🎨' },
  { extension: 'bmp', name: 'Bitmap Image', category: 'image', mimeType: 'image/bmp', icon: '🖼️' },
  { extension: 'ico', name: 'Icon', category: 'image', mimeType: 'image/x-icon', icon: '🔲' },
  { extension: 'tiff', name: 'TIFF Image', category: 'image', mimeType: 'image/tiff', icon: '🖼️' },

  // Audio
  { extension: 'mp3', name: 'MP3 Audio', category: 'audio', mimeType: 'audio/mpeg', icon: '🎵' },
  { extension: 'wav', name: 'WAV Audio', category: 'audio', mimeType: 'audio/wav', icon: '🎵' },
  { extension: 'ogg', name: 'OGG Audio', category: 'audio', mimeType: 'audio/ogg', icon: '🎵' },
  { extension: 'flac', name: 'FLAC Audio', category: 'audio', mimeType: 'audio/flac', icon: '🎵' },
  { extension: 'aac', name: 'AAC Audio', category: 'audio', mimeType: 'audio/aac', icon: '🎵' },
  { extension: 'm4a', name: 'M4A Audio', category: 'audio', mimeType: 'audio/mp4', icon: '🎵' },

  // Video
  { extension: 'mp4', name: 'MP4 Video', category: 'video', mimeType: 'video/mp4', icon: '🎬' },
  { extension: 'webm', name: 'WebM Video', category: 'video', mimeType: 'video/webm', icon: '🎬' },
  { extension: 'avi', name: 'AVI Video', category: 'video', mimeType: 'video/x-msvideo', icon: '🎬' },
  { extension: 'mov', name: 'MOV Video', category: 'video', mimeType: 'video/quicktime', icon: '🎬' },
  { extension: 'mkv', name: 'MKV Video', category: 'video', mimeType: 'video/x-matroska', icon: '🎬' },

  // Spreadsheets
  { extension: 'xls', name: 'Excel Spreadsheet', category: 'spreadsheet', mimeType: 'application/vnd.ms-excel', icon: '📊' },
  { extension: 'xlsx', name: 'Excel Spreadsheet', category: 'spreadsheet', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', icon: '📊' },
  { extension: 'csv', name: 'CSV File', category: 'spreadsheet', mimeType: 'text/csv', icon: '📊' },
  { extension: 'ods', name: 'OpenDocument Spreadsheet', category: 'spreadsheet', mimeType: 'application/vnd.oasis.opendocument.spreadsheet', icon: '📊' },

  // Presentations
  { extension: 'ppt', name: 'PowerPoint Presentation', category: 'presentation', mimeType: 'application/vnd.ms-powerpoint', icon: '📽️' },
  { extension: 'pptx', name: 'PowerPoint Presentation', category: 'presentation', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', icon: '📽️' },
  { extension: 'odp', name: 'OpenDocument Presentation', category: 'presentation', mimeType: 'application/vnd.oasis.opendocument.presentation', icon: '📽️' },

  // Archives
  { extension: 'zip', name: 'ZIP Archive', category: 'archive', mimeType: 'application/zip', icon: '📦' },
  { extension: 'rar', name: 'RAR Archive', category: 'archive', mimeType: 'application/vnd.rar', icon: '📦' },
  { extension: '7z', name: '7-Zip Archive', category: 'archive', mimeType: 'application/x-7z-compressed', icon: '📦' },
  { extension: 'tar', name: 'TAR Archive', category: 'archive', mimeType: 'application/x-tar', icon: '📦' },
  { extension: 'gz', name: 'GZip Archive', category: 'archive', mimeType: 'application/gzip', icon: '📦' },

  // Ebooks
  { extension: 'epub', name: 'EPUB Ebook', category: 'ebook', mimeType: 'application/epub+zip', icon: '📚' },
  { extension: 'mobi', name: 'Mobi Ebook', category: 'ebook', mimeType: 'application/x-mobipocket-ebook', icon: '📚' },
  { extension: 'azw3', name: 'Kindle Ebook', category: 'ebook', mimeType: 'application/vnd.amazon.ebook', icon: '📚' },
];

export const getFormatByExtension = (ext: string): FileFormat | undefined => {
  return fileFormats.find(f => f.extension.toLowerCase() === ext.toLowerCase());
};

export const getConversionTargets = (sourceExt: string): FileFormat[] => {
  const source = getFormatByExtension(sourceExt);
  if (!source) return [];

  // Return formats in the same category that aren't the source
  return fileFormats.filter(f => 
    f.category === source.category && 
    f.extension !== sourceExt
  );
};

export const categories = [
  { id: 'document', name: 'Documents', icon: '📄' },
  { id: 'image', name: 'Images', icon: '🖼️' },
  { id: 'audio', name: 'Audio', icon: '🎵' },
  { id: 'video', name: 'Video', icon: '🎬' },
  { id: 'spreadsheet', name: 'Spreadsheets', icon: '📊' },
  { id: 'presentation', name: 'Presentations', icon: '📽️' },
  { id: 'archive', name: 'Archives', icon: '📦' },
  { id: 'ebook', name: 'Ebooks', icon: '📚' },
];
