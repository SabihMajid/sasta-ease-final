import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Eye, Lock, Users } from "lucide-react";

export default function Privacy() {
  const sections = [
    {
      icon: Shield,
      title: "Information We Collect",
      content: [
        "Personal information you provide when creating an account (name, email, address)",
        "Payment information processed securely through our payment partners",
        "Order history and preferences to improve your shopping experience",
        "Device and browser information for security and optimization purposes",
        "Cookies and similar technologies to enhance site functionality"
      ]
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: [
        "Process and fulfill your orders and provide customer support",
        "Send important updates about your orders and account",
        "Personalize your shopping experience and recommend products",
        "Improve our website, products, and services",
        "Comply with legal obligations and protect against fraud"
      ]
    },
    {
      icon: Users,
      title: "Information Sharing",
      content: [
        "We do not sell, rent, or trade your personal information to third parties",
        "Trusted service providers who help us operate our business (shipping, payments)",
        "Legal authorities when required by law or to protect our rights",
        "Business transfers in the event of a merger or acquisition",
        "With your explicit consent for specific purposes"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-hero text-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl md:text-2xl text-background/90 max-w-3xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
            <div className="mt-6 text-sm text-background/80">
              Last updated: september 2025
            </div>
          </motion.div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-16">
        {/* Introduction */}
        <motion.div
          className="max-w-4xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-card shadow-card">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Our Commitment to Your Privacy</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At Sasta-Ease, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our 
                website or make a purchase from us.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By using our website, you consent to the data practices described in this policy. If you do not agree with 
                the practices described in this policy, please do not use our website.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Privacy Sections */}
        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card shadow-card">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-primary p-3 rounded-full flex-shrink-0">
                      <section.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                      <ul className="space-y-3">
                        {section.content.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-muted-foreground leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Sections */}
        <div className="max-w-4xl mx-auto mt-12 space-y-8">
          {/* Cookies */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
          </motion.div>

          {/* Your Rights */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
           
          </motion.div>

          {/* Children's Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
          </motion.div>

          {/* Changes to Policy */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
           
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
           <Card className="bg-gradient-hero text-background shadow-card">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold mb-4">Questions About These Terms?</h3>
                <p className="text-background/90 leading-relaxed mb-6">
                  If you have any questions about these Terms and Conditions, 
                  please contact us using the information below.
                </p>
                <div className="space-y-2 text-background/80">
                  <p><strong>Email:</strong> sasta-ease@gmail.com</p>
                  <p><strong>Phone:</strong> +92 (310) 2578435</p>
                  <p><strong>Address:</strong> House # 2564 Street # 21, korangi District, karachi</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}