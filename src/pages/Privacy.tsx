import { Layout } from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import { Shield, Lock, EyeOff, Server, Trash2, Cookie } from 'lucide-react';

const Privacy = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Privacy Policy</h1>
          </div>
          
          <p className="text-lg text-muted-foreground mb-8">
            Your privacy is paramount. This policy explains how File Convert handles your data—or more importantly, 
            how we avoid handling it whenever possible.
          </p>

          <div className="space-y-8">
            {/* Core Principle */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-primary/5 rounded-xl border border-primary/10"
            >
              <div className="flex items-start gap-4">
                <Lock className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">Our Core Principle</h2>
                  <p className="text-muted-foreground">
                    <strong>Local-first processing:</strong> Whenever technically possible, all file conversions 
                    happen directly in your browser. Your files never leave your device, ensuring maximum privacy.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Data Handling */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">Data Handling</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <EyeOff className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-foreground mb-1">No Data Collection</h3>
                    <p className="text-muted-foreground">
                      We do not collect, store, or have access to your files during local conversions. 
                      Your files remain entirely on your device.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Server className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-foreground mb-1">Server Processing</h3>
                    <p className="text-muted-foreground">
                      For operations requiring server processing (complex formats, large files), files are:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                      <li>Transmitted over encrypted connections (HTTPS)</li>
                      <li>Temporarily stored in secure, isolated environments</li>
                      <li>Automatically deleted immediately after processing</li>
                      <li>Never used for any purpose other than your requested conversion</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Trash2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-foreground mb-1">Automatic Deletion</h3>
                    <p className="text-muted-foreground">
                      All files processed on our servers are automatically deleted within 1 hour of conversion completion. 
                      No backups are kept.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Cookies & Analytics */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">Cookies & Analytics</h2>
              
              <div className="flex items-start gap-3">
                <Cookie className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    We use minimal, privacy-focused analytics to understand usage patterns and improve the service:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Cookies</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Essential session cookies only</li>
                        <li>• No tracking cookies</li>
                        <li>• No third-party cookies</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-card rounded-lg border">
                      <h4 className="font-medium text-foreground mb-2">Analytics</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Anonymous usage statistics</li>
                        <li>• No personal identification</li>
                        <li>• No file content analysis</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Your Rights */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="p-6 bg-card rounded-xl border"
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">Your Privacy Rights</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-foreground mb-2">Transparency</h3>
                  <p className="text-sm text-muted-foreground">
                    You have the right to know exactly how your data is processed. 
                    This policy aims to provide complete transparency.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-foreground mb-2">Control</h3>
                  <p className="text-sm text-muted-foreground">
                    You maintain full control over your files. You can choose to use 
                    only local conversions for maximum privacy.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Contact */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center p-6 bg-primary/5 rounded-xl"
            >
              <h3 className="text-lg font-medium text-foreground mb-2">Questions About Privacy?</h3>
              <p className="text-muted-foreground">
                Contact our privacy team at{' '}
                <a href="mailto:privacy@fileconvert.com" className="text-primary hover:underline">
                  privacy@fileconvert.com
                </a>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </motion.section>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Privacy;