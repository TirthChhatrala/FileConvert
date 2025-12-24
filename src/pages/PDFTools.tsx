import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ToolCard } from '@/components/common/ToolCard';
import { Input } from '@/components/ui/input';
import { pdfTools, toolCategories, getToolsByCategory } from '@/lib/pdfTools';

const PDFTools = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const categoryFilter = searchParams.get('category');

  const filteredTools = useMemo(() => {
    let tools = categoryFilter 
      ? getToolsByCategory(categoryFilter)
      : pdfTools;
    
    if (search) {
      tools = tools.filter(
        (tool) =>
          tool.name.toLowerCase().includes(search.toLowerCase()) ||
          tool.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    return tools;
  }, [search, categoryFilter]);

  const toolsByCategory = useMemo(() => {
    if (categoryFilter) {
      return { [categoryFilter]: filteredTools };
    }
    
    const grouped: Record<string, typeof pdfTools> = {};
    filteredTools.forEach((tool) => {
      if (!grouped[tool.category]) {
        grouped[tool.category] = [];
      }
      grouped[tool.category].push(tool);
    });
    return grouped;
  }, [filteredTools, categoryFilter]);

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
            PDF Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to work with PDFs. All tools work directly in your browser.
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
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-14 text-lg rounded-xl"
            />
          </div>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <a
            href="/pdf-tools"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              !categoryFilter
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            All
          </a>
          {toolCategories.map((category) => (
            <a
              key={category.id}
              href={`/pdf-tools?category=${category.id}`}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                categoryFilter === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {category.name}
            </a>
          ))}
        </motion.div>

        {/* Tools Grid */}
        {Object.entries(toolsByCategory).map(([category, tools]) => (
          <div key={category} className="mb-12">
            {!categoryFilter && (
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  {toolCategories.find((c) => c.id === category)?.name || category}
                </h2>
                <p className="text-muted-foreground">
                  {toolCategories.find((c) => c.id === category)?.description}
                </p>
              </div>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {tools.map((tool, index) => (
                <ToolCard key={tool.id} tool={tool} index={index} />
              ))}
            </div>
          </div>
        ))}

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No tools found matching your search.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default PDFTools;
