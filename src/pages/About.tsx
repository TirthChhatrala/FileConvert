import { Layout } from '@/components/layout/Layout';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Users, Cpu, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast",
      description: "Convert files in seconds with our optimized processing engine"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Privacy First",
      description: "Your files never leave your device when using local conversion"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "No Installation",
      description: "Works directly in your browser on any device"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "User Friendly",
      description: "Simple interface designed for everyone"
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Powerful Processing",
      description: "Handle complex conversions with ease"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Completely Free",
      description: "Core features always free to use"
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          {/* Hero Section */}
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Transforming Files,{" "}
              <span className="text-primary">Simplifying Work</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            >
              File Convert is an all-in-one, browser-based toolkit designed to handle your 
              file conversion needs with speed, privacy, and simplicity at its core.
            </motion.p>
          </div>

          {/* Mission Statement */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-16 p-8 bg-primary/5 rounded-2xl border border-primary/10"
          >
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                To provide accessible, secure, and efficient file conversion tools that empower 
                individuals and businesses to work smarter without compromising their privacy.
              </p>
            </div>
          </motion.section>

          {/* Features Grid */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Why Choose File Convert?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index + 0.4 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  className="p-6 bg-card rounded-xl border hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                    <div className="text-primary">{feature.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Privacy Focus Section */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Your Privacy,{" "}
                  <span className="text-primary">Our Priority</span>
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg mt-1">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Local Processing</h3>
                      <p className="text-muted-foreground">
                        Most conversions happen directly in your browser. Your files stay on your device.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg mt-1">
                      <Globe className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Secure Cloud</h3>
                      <p className="text-muted-foreground">
                        When server processing is needed, files are encrypted and deleted immediately.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg mt-1">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">No Sign-up Required</h3>
                      <p className="text-muted-foreground">
                        Start converting immediately without creating an account.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border"
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">Supported Formats</h3>
                <div className="grid grid-cols-2 gap-4">
                  {["PDF", "DOCX", "JPG", "PNG", "MP4", "MP3", "SVG", "GIF"].map((format, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index + 0.8 }}
                      className="p-3 bg-background rounded-lg text-center font-medium text-foreground border"
                    >
                      {format}
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-center">
                  And many more formats supported
                </p>
              </motion.div>
            </div>
          </motion.section>

          {/* How It Works */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Upload", desc: "Select your file or drag it into the browser" },
                { step: "2", title: "Convert", desc: "Choose format and let our engine work its magic" },
                { step: "3", title: "Download", desc: "Get your converted file instantly" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index + 0.8 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="text-center p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border border-primary/20"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Convert Your Files?
            </h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join thousands of users who trust File Convert for their daily file conversion needs.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Start Converting Now
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default About;