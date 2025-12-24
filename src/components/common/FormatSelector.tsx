import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { fileFormats, FileFormat, categories, getConversionTargets } from '@/lib/fileFormats';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface FormatSelectorProps {
  onConvert: (from: FileFormat, to: FileFormat) => void;
}

export const FormatSelector = ({ onConvert }: FormatSelectorProps) => {
  const [sourceFormat, setSourceFormat] = useState<FileFormat | null>(null);
  const [targetFormat, setTargetFormat] = useState<FileFormat | null>(null);
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);

  const filteredFromFormats = useMemo(() => {
    return fileFormats.filter(f => 
      f.extension.toLowerCase().includes(searchFrom.toLowerCase()) ||
      f.name.toLowerCase().includes(searchFrom.toLowerCase())
    );
  }, [searchFrom]);

  const availableTargets = useMemo(() => {
    if (!sourceFormat) return [];
    const targets = getConversionTargets(sourceFormat.extension);
    return targets.filter(f =>
      f.extension.toLowerCase().includes(searchTo.toLowerCase()) ||
      f.name.toLowerCase().includes(searchTo.toLowerCase())
    );
  }, [sourceFormat, searchTo]);

  const handleSourceSelect = (format: FileFormat) => {
    setSourceFormat(format);
    setTargetFormat(null);
    setFromOpen(false);
  };

  const handleTargetSelect = (format: FileFormat) => {
    setTargetFormat(format);
    setToOpen(false);
  };

  const formatsByCategory = useMemo(() => {
    const grouped: Record<string, FileFormat[]> = {};
    filteredFromFormats.forEach(format => {
      if (!grouped[format.category]) {
        grouped[format.category] = [];
      }
      grouped[format.category].push(format);
    });
    return grouped;
  }, [filteredFromFormats]);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-card rounded-2xl border border-border shadow-medium p-6 md:p-8">
        <h2 className="text-xl font-semibold text-foreground mb-6 text-center">
          Convert Your Files
        </h2>
        
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* From Format */}
          <Popover open={fromOpen} onOpenChange={setFromOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-48 justify-between h-14 text-left font-normal"
              >
                {sourceFormat ? (
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{sourceFormat.icon}</span>
                    <span className="font-medium">.{sourceFormat.extension}</span>
                  </span>
                ) : (
                  <span className="text-muted-foreground">From format</span>
                )}
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="start">
              <div className="p-3 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search formats..."
                    value={searchFrom}
                    onChange={(e) => setSearchFrom(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {Object.entries(formatsByCategory).map(([category, formats]) => (
                  <div key={category} className="mb-3">
                    <p className="text-xs font-medium text-muted-foreground uppercase px-2 py-1">
                      {categories.find(c => c.id === category)?.name || category}
                    </p>
                    <div className="grid grid-cols-3 gap-1">
                      {formats.map(format => (
                        <button
                          key={format.extension}
                          onClick={() => handleSourceSelect(format)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                            sourceFormat?.extension === format.extension
                              ? 'bg-primary text-primary-foreground'
                              : 'hover:bg-muted'
                          }`}
                        >
                          <span>{format.icon}</span>
                          <span className="font-medium">.{format.extension}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* Arrow */}
          <div className="hidden md:flex w-12 h-12 rounded-full bg-primary/10 items-center justify-center flex-shrink-0">
            <ArrowRight className="w-5 h-5 text-primary" />
          </div>

          {/* To Format */}
          <Popover open={toOpen} onOpenChange={setToOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-48 justify-between h-14 text-left font-normal"
                disabled={!sourceFormat}
              >
                {targetFormat ? (
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{targetFormat.icon}</span>
                    <span className="font-medium">.{targetFormat.extension}</span>
                  </span>
                ) : (
                  <span className="text-muted-foreground">To format</span>
                )}
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="start">
              <div className="p-3 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search formats..."
                    value={searchTo}
                    onChange={(e) => setSearchTo(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {availableTargets.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No conversion targets available
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-1">
                    {availableTargets.map(format => (
                      <button
                        key={format.extension}
                        onClick={() => handleTargetSelect(format)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                          targetFormat?.extension === format.extension
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted'
                        }`}
                      >
                        <span>{format.icon}</span>
                        <span className="font-medium">.{format.extension}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </PopoverContent>
          </Popover>

          {/* Convert Button */}
          <AnimatePresence>
            {sourceFormat && targetFormat && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Button
                  variant="hero"
                  onClick={() => onConvert(sourceFormat, targetFormat)}
                  className="w-full md:w-auto"
                >
                  Convert Now
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {sourceFormat && !targetFormat && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground text-center mt-4"
          >
            Select a target format to continue
          </motion.p>
        )}
      </div>
    </div>
  );
};
