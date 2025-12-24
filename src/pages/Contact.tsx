import { Layout } from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Globe, Smartphone } from 'lucide-react';

const Contact = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Contact</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Get in touch with us. Whether you have questions, feedback, or need support, 
            we're here to help you make the most of File Convert.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-6 p-6 bg-transparent"
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">Get in Touch</h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Email</h3>
                    <p className="text-muted-foreground">support@fileconvert.com</p>
                    <p className="text-sm text-muted-foreground mt-1">Typically respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Support</h3>
                    <p className="text-muted-foreground">help@fileconvert.com</p>
                    <p className="text-sm text-muted-foreground mt-1">Technical assistance and bug reports</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Website</h3>
                    <p className="text-muted-foreground">fileconvert.com</p>
                    <p className="text-sm text-muted-foreground mt-1">Visit our website for updates</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Feedback</h3>
                    <p className="text-muted-foreground">feedback@fileconvert.com</p>
                    <p className="text-sm text-muted-foreground mt-1">Share your suggestions and ideas</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="font-medium text-foreground mb-2">Response Time</h3>
                <p className="text-sm text-muted-foreground">
                  We aim to respond to all inquiries within 24 hours during business days.
                  For urgent matters, please include "URGENT" in your subject line.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6 p-6 bg-transparent"
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">Send Message</h2>
              
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1">
                    Subject
                  </label>
                  <select
                    id="subject"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  >
                    <option value="">Select a topic</option>
                    <option value="support">Technical Support</option>
                    <option value="feedback">Feedback & Suggestions</option>
                    <option value="business">Business Inquiry</option>
                    <option value="bug">Report a Bug</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 px-4 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Send Message
                </motion.button>
              </form>

              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  By contacting us, you agree to our privacy policy. Your data will be used 
                  solely for responding to your inquiry.
                </p>
              </div>
            </motion.div>
          </div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 p-6 bg-transparent"
          >
            <h2 className="text-2xl font-semibold text-foreground mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-4">
              <div className="pb-4 border-b border-border">
                <h3 className="font-medium text-foreground mb-1">Is File Convert really free?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes, all core conversion features are completely free. We may offer premium features in the future, but basic conversions will always remain free.
                </p>
              </div>

              <div className="pb-4 border-b border-border">
                <h3 className="font-medium text-foreground mb-1">Where are my files processed?</h3>
                <p className="text-muted-foreground text-sm">
                  Whenever possible, files are processed locally in your browser. For complex operations that require server processing, files are encrypted and deleted immediately after conversion.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">Can I suggest new features?</h3>
                <p className="text-muted-foreground text-sm">
                  Absolutely! We love hearing from our users. Send your suggestions to feedback@fileconvert.com and we'll consider them for future updates.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Contact;