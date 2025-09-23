"use client";

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronDown, 
  ChevronUp,
  HelpCircle,
  Shield,
  FileText,
  Clock,
  CreditCard,
  Settings,
  Download
} from 'lucide-react';

export function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      icon: Shield,
      question: "Is my financial data safe and secure?",
      answer: "Absolutely! Your security is our top priority. All files are processed locally using client-side encryption. We never store, share, or access your bank statement data. Your files are automatically deleted from our servers immediately after processing. We're also GDPR compliant and use industry-standard 256-bit SSL encryption for all data transfers."
    },
    {
      icon: FileText,
      question: "What's the maximum file size I can upload?",
      answer: "Free users can upload files up to 10MB in size. Pro users can upload files up to 50MB. Most bank statements fall well within these limits. If you have a particularly large file, try splitting it into smaller sections or contact our support team for assistance."
    },
    {
      icon: CreditCard,
      question: "Do I need to sign up or create an account?",
      answer: "No! You can start converting bank statements immediately without any signup or registration. Simply upload your PDF and get your converted Excel/CSV file instantly. Creating an account is optional and only needed if you want to track your usage or upgrade to Pro features."
    },
    {
      icon: Settings,
      question: "Which banks and statement formats are supported?",
      answer: "Our AI works with bank statements from virtually all major banks and financial institutions worldwide, including Chase, Bank of America, Wells Fargo, Citi, HDFC, SBI, Barclays, HSBC, and hundreds of others. The AI automatically adapts to different statement formats and layouts."
    },
    {
      icon: Clock,
      question: "How long does it take to process a bank statement?",
      answer: "Most bank statements are processed within 30-60 seconds. Processing time depends on the file size and complexity. Free users get standard processing speed, while Pro users get priority processing that's up to 3x faster. Very large statements (20+ pages) may take up to 2-3 minutes."
    },
    {
      icon: Download,
      question: "What file formats can I export to?",
      answer: "You can export your converted data to multiple formats: Excel (.xlsx), CSV (.csv), and JSON. The Excel format includes formatted tables with headers, while CSV is perfect for importing into accounting software. Pro users also get access to advanced export options and custom formatting."
    },
    {
      icon: HelpCircle,
      question: "What if the AI doesn't extract my data correctly?",
      answer: "Our AI has a 99.2% accuracy rate, but if you encounter any issues, our Pro users get priority support to help resolve any extraction problems. We continuously improve our AI based on user feedback. You can also try re-uploading the file or contact our support team for assistance."
    },
    {
      icon: CreditCard,
      question: "Can I cancel my Pro subscription anytime?",
      answer: "Yes! You can cancel your Pro subscription at any time with no questions asked. There are no cancellation fees or hidden charges. You'll continue to have Pro access until the end of your current billing period, and you can always resubscribe later if needed."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Badge variant="secondary" className="text-sm">
              <HelpCircle className="h-4 w-4 mr-2" />
              Got Questions?
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about AiStatementConverter.com
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const IconComponent = faq.icon;
              const isOpen = openItems.includes(index);
              
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-0">
                    <button
                      onClick={() => toggleItem(index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/20 transition-colors duration-200"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                      </div>
                      <div className="flex-shrink-0">
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                    </button>
                    
                    {isOpen && (
                      <div className="px-6 pb-6 pt-0">
                        <div className="pl-16">
                          <p className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Still have questions? */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-muted/20 rounded-lg">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground">
                <HelpCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Still have questions?</h3>
                <p className="text-muted-foreground mb-4">
                  Can&apos;t find the answer you&apos;re looking for? Our support team is here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a 
                    href="mailto:support@aistatementconverter.com"
                    className="inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Contact Support
                  </a>
                  <a 
                    href="#pricing"
                    className="inline-flex items-center justify-center px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors"
                  >
                    View Pricing
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">&lt; 60s</div>
            <div className="text-sm text-muted-foreground">Average processing time</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">99.2%</div>
            <div className="text-sm text-muted-foreground">Accuracy rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground">Service availability</div>
          </div>
        </div>
      </div>
    </section>
  );
}