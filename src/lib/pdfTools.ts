export interface PDFTool {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  category: 'organize' | 'convert' | 'optimize' | 'edit' | 'security';
}

export const pdfTools: PDFTool[] = [
  // Organize
  {
    id: 'merge',
    name: 'Merge PDF',
    description: 'Combine multiple PDFs into one document',
    icon: 'Layers',
    color: 'from-rose-500 to-pink-500',
    category: 'organize',
  },
  {
    id: 'split',
    name: 'Split PDF',
    description: 'Separate one PDF into multiple files',
    icon: 'Scissors',
    color: 'from-orange-500 to-amber-500',
    category: 'organize',
  },
  {
    id: 'remove-pages',
    name: 'Remove Pages',
    description: 'Delete specific pages from your PDF',
    icon: 'Trash2',
    color: 'from-red-500 to-rose-500',
    category: 'organize',
  },
  {
    id: 'extract-pages',
    name: 'Extract Pages',
    description: 'Extract specific pages as a new PDF',
    icon: 'FileOutput',
    color: 'from-violet-500 to-purple-500',
    category: 'organize',
  },
  {
    id: 'organize',
    name: 'Organize PDF',
    description: 'Reorder, rotate, and organize pages',
    icon: 'LayoutGrid',
    color: 'from-blue-500 to-indigo-500',
    category: 'organize',
  },

  // Convert
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Convert PDF pages to JPG images',
    icon: 'Image',
    color: 'from-emerald-500 to-teal-500',
    category: 'convert',
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description: 'Convert images to PDF document',
    icon: 'FileImage',
    color: 'from-cyan-500 to-blue-500',
    category: 'convert',
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Convert PDF to editable Word document',
    icon: 'FileText',
    color: 'from-blue-600 to-blue-400',
    category: 'convert',
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description: 'Convert Word documents to PDF',
    icon: 'File',
    color: 'from-indigo-500 to-blue-500',
    category: 'convert',
  },

  // Optimize
  {
    id: 'compress',
    name: 'Compress PDF',
    description: 'Reduce file size while keeping quality',
    icon: 'Minimize2',
    color: 'from-green-500 to-emerald-500',
    category: 'optimize',
  },
  {
    id: 'optimize',
    name: 'Optimize PDF',
    description: 'Optimize PDF for web or print',
    icon: 'Zap',
    color: 'from-yellow-500 to-orange-500',
    category: 'optimize',
  },
  {
    id: 'repair',
    name: 'Repair PDF',
    description: 'Fix corrupted or damaged PDFs',
    icon: 'Wrench',
    color: 'from-slate-500 to-gray-500',
    category: 'optimize',
  },

  // Edit
  {
    id: 'ocr',
    name: 'OCR PDF',
    description: 'Extract text from scanned documents',
    icon: 'ScanText',
    color: 'from-purple-500 to-violet-500',
    category: 'edit',
  },
  {
    id: 'rotate',
    name: 'Rotate PDF',
    description: 'Rotate PDF pages to any angle',
    icon: 'RotateCw',
    color: 'from-teal-500 to-cyan-500',
    category: 'edit',
  },
  {
    id: 'add-watermark',
    name: 'Add Watermark',
    description: 'Add text or image watermark',
    icon: 'Stamp',
    color: 'from-pink-500 to-rose-500',
    category: 'edit',
  },
  {
    id: 'add-page-numbers',
    name: 'Page Numbers',
    description: 'Add page numbers to your PDF',
    icon: 'Hash',
    color: 'from-amber-500 to-yellow-500',
    category: 'edit',
  },

  // Security
  {
    id: 'protect',
    name: 'Protect PDF',
    description: 'Add password protection to PDF',
    icon: 'Lock',
    color: 'from-red-600 to-red-400',
    category: 'security',
  },
  {
    id: 'unlock',
    name: 'Unlock PDF',
    description: 'Remove password from PDF',
    icon: 'Unlock',
    color: 'from-green-600 to-green-400',
    category: 'security',
  },
  {
    id: 'sign',
    name: 'Sign PDF',
    description: 'Add your signature to PDF',
    icon: 'PenTool',
    color: 'from-blue-600 to-indigo-400',
    category: 'security',
  },
];

export const toolCategories = [
  { id: 'organize', name: 'Organize', description: 'Arrange and manage PDF pages' },
  { id: 'convert', name: 'Convert', description: 'Change file formats' },
  { id: 'optimize', name: 'Optimize', description: 'Improve PDF performance' },
  { id: 'edit', name: 'Edit', description: 'Modify PDF content' },
  { id: 'security', name: 'Security', description: 'Protect your documents' },
];

export const getToolById = (id: string): PDFTool | undefined => {
  return pdfTools.find(tool => tool.id === id);
};

export const getToolsByCategory = (category: string): PDFTool[] => {
  return pdfTools.filter(tool => tool.category === category);
};
