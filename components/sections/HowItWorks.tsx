"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Upload, 
  Brain, 
  Download, 
  ArrowRight,
  FileUp,
  Cpu,
  FileSpreadsheet,
  PlayCircle
} from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      step: 1,
      icon: FileUp,
      title: "Upload Your PDF",
      description: "Simply drag and drop your bank statement PDF or click to browse and select your file.",
      details: "Supports all major bank formats",
      color: "bg-blue-500",
      lightColor: "bg-blue-100 text-blue-600"
    },
    {
      step: 2,
      icon: Cpu,
      title: "AI Processing",
      description: "Our advanced AI analyzes and extracts all transaction data with 99% accuracy.",
      details: "Processing typically takes 30-60 seconds",
      color: "bg-purple-500",
      lightColor: "bg-purple-100 text-purple-600"
    },
    {
      step: 3,
      icon: FileSpreadsheet,
      title: "Download Results",
      description: "Get your perfectly formatted Excel or CSV file ready for your accounting software.",
      details: "Excel, CSV, and JSON formats available",
      color: "bg-green-500",
      lightColor: "bg-green-100 text-green-600"
    }
  ];

  const scrollToUpload = () => {
    const uploadSection = document.querySelector('[data-upload-section]');
    if (uploadSection) {
      uploadSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Badge variant="secondary" className="text-sm">
              <PlayCircle className="h-4 w-4 mr-2" />
              Simple Process
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your bank statements in just 3 simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Desktop Connection Lines */}
          <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <div className="flex justify-between items-center px-32">
              <ArrowRight className="h-6 w-6 text-muted-foreground" />
              <ArrowRight className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center text-center space-y-6">
                        {/* Step Number */}
                        <div className="relative">
                          <div className={`w-16 h-16 rounded-full ${step.color} text-white flex items-center justify-center text-2xl font-bold group-hover:scale-110 transition-transform duration-300`}>
                            {step.step}
                          </div>
                          <div className="absolute -bottom-2 -right-2">
                            <div className={`p-2 rounded-full ${step.lightColor}`}>
                              <IconComponent className="h-4 w-4" />
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-4">
                          <h3 className="text-xl font-semibold">{step.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                          <div className="pt-2">
                            <Badge variant="outline" className="text-xs">
                              {step.details}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Mobile Arrow */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <ArrowRight className="h-6 w-6 text-muted-foreground transform rotate-90" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Ready to Convert Your Bank Statement?</h3>
            <p className="text-muted-foreground">
              Join thousands of users who trust AiStatementConverter.com
            </p>
            <Button size="lg" onClick={scrollToUpload} className="gap-2">
              <Upload className="h-5 w-5" />
              Start Converting Now - It&apos;s Free
            </Button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-sm text-muted-foreground">
          <div className="space-y-1">
            <div className="font-medium text-foreground">⚡ Fast Processing</div>
            <div>Most files processed in under 60 seconds</div>
          </div>
          <div className="space-y-1">
            <div className="font-medium text-foreground">🔒 Secure & Private</div>
            <div>Your data is never stored or shared</div>
          </div>
          <div className="space-y-1">
            <div className="font-medium text-foreground">📊 Multiple Formats</div>
            <div>Export to Excel, CSV, or JSON</div>
          </div>
        </div>
      </div>
    </section>
  );
}