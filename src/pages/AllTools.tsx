import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ToolCard } from '@/components/common/ToolCard';
import { Input } from '@/components/ui/input';
import { pdfTools } from '@/lib/pdfTools';
import { fileFormats, categories as formatCategories } from '@/lib/fileFormats';

const AllTools = () => {
  const [search, setSearch] = useState('');

  const filteredPdfTools = useMemo(() => {
    if (!search) return pdfTools;
    return pdfTools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const filteredFormats = useMemo(() => {
    if (!search) return formatCategories;
    return formatCategories.filter((category) => {
      const formats = fileFormats.filter((f) => f.category === category.id);
      return (
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        formats.some(
          (f) =>
            f.extension.toLowerCase().includes(search.toLowerCase()) ||
            f.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    });
  }, [search]);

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
            All Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse all available tools for file conversion and PDF manipulation.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search tools and formats..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-14 text-lg rounded-xl"
            />
          </div>
        </motion.div>

        {/* PDF Tools Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-foreground">PDF Tools</h2>
              <p className="text-muted-foreground">
                {filteredPdfTools.length} tools available
              </p>
            </div>
            <Link
              to="/pdf-tools"
              className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredPdfTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>

          {filteredPdfTools.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No PDF tools found matching your search.
            </p>
          )}
        </section>

        {/* File Formats Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-foreground">File Conversions</h2>
            <p className="text-muted-foreground">
              Convert between different file formats
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredFormats.map((category, index) => {
              const formats = fileFormats.filter((f) => f.category === category.id);
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={`/convert?category=${category.id}`}
                    className="block p-6 bg-card rounded-2xl border border-border shadow-soft hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <div className="text-4xl mb-4">{category.icon}</div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {formats.length} formats
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {formats.slice(0, 4).map((format) => (
                        <span
                          key={format.extension}
                          className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground"
                        >
                          .{format.extension}
                        </span>
                      ))}
                      {formats.length > 4 && (
                        <span className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground">
                          +{formats.length - 4}
                        </span>
                      )}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {filteredFormats.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No formats found matching your search.
            </p>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default AllTools;
