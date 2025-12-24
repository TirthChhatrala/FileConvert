import { PDFDocument, degrees } from 'pdf-lib';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`;

export const mergePDFs = async (files: File[]): Promise<Blob> => {
  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(arrayBuffer);
    const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    pages.forEach((page) => mergedPdf.addPage(page));
  }

  const mergedBytes = await mergedPdf.save();
  return new Blob([new Uint8Array(mergedBytes)], { type: 'application/pdf' });
};

export const splitPDF = async (file: File): Promise<Blob[]> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFDocument.load(arrayBuffer);
  const pageCount = pdf.getPageCount();
  const splitBlobs: Blob[] = [];

  for (let i = 0; i < pageCount; i++) {
    const newPdf = await PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(pdf, [i]);
    newPdf.addPage(copiedPage);
    const pdfBytes = await newPdf.save();
    splitBlobs.push(new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }));
  }

  return splitBlobs;
};

export const removePages = async (file: File, pagesToRemove: number[]): Promise<Blob> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFDocument.load(arrayBuffer);
  const pageCount = pdf.getPageCount();
  
  const sortedPages = [...pagesToRemove].sort((a, b) => b - a);
  
  for (const pageNum of sortedPages) {
    if (pageNum >= 1 && pageNum <= pageCount) {
      pdf.removePage(pageNum - 1);
    }
  }

  const pdfBytes = await pdf.save();
  return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
};

export const extractPages = async (file: File, pageNumbers: number[]): Promise<Blob> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFDocument.load(arrayBuffer);
  const newPdf = await PDFDocument.create();

  const pageIndices = pageNumbers.map((p) => p - 1).filter((i) => i >= 0 && i < pdf.getPageCount());
  const copiedPages = await newPdf.copyPages(pdf, pageIndices);
  copiedPages.forEach((page) => newPdf.addPage(page));

  const pdfBytes = await newPdf.save();
  return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
};

export const rotatePDF = async (file: File, deg: number): Promise<Blob> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFDocument.load(arrayBuffer);
  const pages = pdf.getPages();

  pages.forEach((page) => {
    page.setRotation(degrees(deg));
  });

  const pdfBytes = await pdf.save();
  return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
};

export const compressPDF = async (file: File): Promise<Blob> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  
  const pdfBytes = await pdf.save({
    useObjectStreams: true,
    addDefaultPage: false,
  });
  
  return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
};

export const reorderPages = async (file: File, newOrder: number[]): Promise<Blob> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFDocument.load(arrayBuffer);
  const newPdf = await PDFDocument.create();

  const pageIndices = newOrder.map((p) => p - 1).filter((i) => i >= 0 && i < pdf.getPageCount());
  const copiedPages = await newPdf.copyPages(pdf, pageIndices);
  copiedPages.forEach((page) => newPdf.addPage(page));

  const pdfBytes = await newPdf.save();
  return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
};

export const downloadBlob = (blob: Blob, filename: string): void => {
  saveAs(blob, filename);
};

export const downloadMultipleAsZip = async (
  blobs: Blob[],
  filenames: string[],
  zipName: string
): Promise<void> => {
  const zip = new JSZip();

  blobs.forEach((blob, index) => {
    zip.file(filenames[index], blob);
  });

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  saveAs(zipBlob, zipName);
};

// Create a password-protected ZIP containing the provided PDF.
// This is a browser-friendly alternative to true PDF encryption.
export const protectPdfAsZip = async (file: File, password: string): Promise<Blob> => {
  if (!password) throw new Error('Password is required');
  const zipjs = await import('@zip.js/zip.js');
  const { ZipWriter, BlobWriter, BlobReader } = zipjs as unknown as {
    ZipWriter: any;
    BlobWriter: any;
    BlobReader: any;
  };

  const writer = new ZipWriter(new BlobWriter('application/zip'));
  await writer.add(file.name || 'document.pdf', new BlobReader(file), {
    password,
    encryptionStrength: 3, // AES-256
    level: 6,
  });
  const zipBlob = await writer.close();
  return zipBlob;
};

// Convert a PDF file to an array of JPG Blobs (one per page)
export const pdfToJpg = async (
  file: File,
  options?: { quality?: number; scale?: number }
): Promise<Blob[]> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const numPages = pdf.numPages;
  const results: Blob[] = [];

  const quality = options?.quality ?? 0.92; // JPEG quality 0..1
  const scale = options?.scale ?? 2; // render scale for better resolution

  for (let i = 1; i <= numPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);

    if (!ctx) throw new Error('Could not get 2D context for canvas');

    await page.render({ canvasContext: ctx, viewport }).promise;

    const blob: Blob = await new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Canvas toBlob failed'))), 'image/jpeg', quality);
    });

    results.push(blob);

    // Free canvas memory
    canvas.width = 0;
    canvas.height = 0;
  }

  return results;
};
