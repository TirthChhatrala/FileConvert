import { Layout } from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import { FileText, AlertTriangle, Scale, Globe, Zap, Shield } from 'lucide-react';

const Terms = () => {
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
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Terms of Service</h1>
          </div>
          
          <p className="text-lg text-muted-foreground mb-8">
            By using File Convert, you agree to these terms. Please read them carefully.
          </p>

          <div className="space-y-8">
            {/* Important Notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-xl"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">Important Notice</h2>
                  <p className="text-muted-foreground">
                    File Convert is a tool for <strong>legal, personal use only</strong>. You are responsible 
                    for ensuring you have the right to convert any files you process.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Acceptance */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using File Convert, you accept and agree to be bound by these Terms of Service. 
                If you do not agree, please discontinue use immediately.
              </p>
            </motion.section>

            {/* Service Description */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">2. Service Description</h2>
                  <p className="text-muted-foreground mb-3">
                    File Convert provides file conversion services through:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Browser-based local processing (files stay on your device)</li>
                    <li>Server processing for complex operations (files encrypted in transit)</li>
                    <li>Free basic conversion services</li>
                    <li>Optional premium features (if available)</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* User Responsibilities */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. User Responsibilities</h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-card rounded-lg border">
                  <h3 className="font-medium text-foreground mb-2">Legal Use</h3>
                  <p className="text-sm text-muted-foreground">
                    You agree to use File Convert only for lawful purposes and in compliance with all 
                    applicable laws, including copyright and intellectual property laws.
                  </p>
                </div>

                <div className="p-4 bg-card rounded-lg border">
                  <h3 className="font-medium text-foreground mb-2">Prohibited Content</h3>
                  <p className="text-sm text-muted-foreground">
                    Do not use File Convert to process:
                  </p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                    <li>Copyrighted material without permission</li>
                    <li>Malicious software or code</li>
                    <li>Illegal or harmful content</li>
                    <li>Personal data of others without consent</li>
                  </ul>
                </div>

                <div className="p-4 bg-card rounded-lg border">
                  <h3 className="font-medium text-foreground mb-2">Account Security</h3>
                  <p className="text-sm text-muted-foreground">
                    If we introduce accounts in the future, you are responsible for maintaining 
                    the confidentiality of your account credentials.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Limitations */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <div className="flex items-start gap-3">
                <Scale className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">4. Limitations & Disclaimers</h2>
                  
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-medium text-foreground">Service Availability</h3>
                      <p className="text-muted-foreground text-sm">
                        File Convert is provided "as is" and "as available." We do not guarantee 
                        uninterrupted or error-free service.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground">File Integrity</h3>
                      <p className="text-muted-foreground text-sm">
                        While we strive for accurate conversions, we cannot guarantee perfect 
                        results for all file types. Always verify important conversions.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground">Limitation of Liability</h3>
                      <p className="text-muted-foreground text-sm">
                        File Convert is not liable for any direct, indirect, incidental, or 
                        consequential damages resulting from use of the service.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Intellectual Property */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Intellectual Property</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-card rounded-lg border">
                  <h3 className="font-medium text-foreground mb-2">Your Content</h3>
                  <p className="text-sm text-muted-foreground">
                    You retain all rights to files you upload. We only process them as 
                    instructed and do not claim ownership.
                  </p>
                </div>
                
                <div className="p-4 bg-card rounded-lg border">
                  <h3 className="font-medium text-foreground mb-2">Our Service</h3>
                  <p className="text-sm text-muted-foreground">
                    File Convert software, design, and branding are our intellectual property. 
                    Unauthorized use is prohibited.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Changes & Termination */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="space-y-4"
            >
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">6. Changes & Termination</h2>
                  
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-medium text-foreground">Terms Updates</h3>
                      <p className="text-muted-foreground text-sm">
                        We may update these terms periodically. Continued use after changes 
                        constitutes acceptance of new terms.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground">Service Termination</h3>
                      <p className="text-muted-foreground text-sm">
                        We reserve the right to terminate or restrict access to users who 
                        violate these terms or engage in abusive behavior.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Governing Law */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="p-6 bg-primary/5 rounded-xl"
            >
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">7. Governing Law & Contact</h2>
                  <p className="text-muted-foreground mb-2">
                    These terms are governed by the laws of the jurisdiction where File Convert operates.
                  </p>
                  <p className="text-muted-foreground">
                    For questions about these terms, contact:{' '}
                    <a href="mailto:legal@fileconvert.com" className="text-primary hover:underline">
                      legal@fileconvert.com
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    Effective: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </motion.section>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Terms;