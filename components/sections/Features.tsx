"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Shield, 
  FileSpreadsheet, 
  Brain,
  Clock,
  Download,
  Lock,
  CheckCircle
} from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Extraction",
      description: "Advanced AI technology that accurately reads and extracts transaction data from any bank statement format.",
      badge: "Smart",
      color: "text-purple-500"
    },
    {
      icon: Zap,
      title: "Lightning Fast Processing",
      description: "Process large bank statements in seconds, not minutes. Optimized for speed and efficiency.",
      badge: "Fast",
      color: "text-yellow-500"
    },
    {
      icon: Shield,
      title: "100% Secure & Private",
      description: "Your data is processed locally and never stored. Complete privacy and security guaranteed.",
      badge: "Secure",
      color: "text-green-500"
    },
    {
      icon: FileSpreadsheet,
      title: "Multiple Export Formats",
      description: "Export to Excel, CSV, or structured JSON. Compatible with all major financial software.",
      badge: "Flexible",
      color: "text-blue-500"
    }
  ];

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Badge variant="secondary" className="text-sm">
              <CheckCircle className="h-4 w-4 mr-2" />
              Trusted Features
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Why Choose AiStatementConverter.com?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your PDF bank statements into structured data with cutting-edge AI technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-0 bg-background/50 backdrop-blur">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className={`p-3 rounded-full bg-muted/50 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-center space-x-2">
                        <h3 className="font-semibold text-lg">{feature.title}</h3>
                        <Badge variant="outline" className="text-xs">
                          {feature.badge}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Benefits Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center space-y-2">
            <div className="p-2 rounded-full bg-green-100 text-green-600">
              <Clock className="h-5 w-5" />
            </div>
            <h4 className="font-medium">Saves Hours of Work</h4>
            <p className="text-sm text-muted-foreground">Automate tedious manual data entry</p>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <div className="p-2 rounded-full bg-blue-100 text-blue-600">
              <Download className="h-5 w-5" />
            </div>
            <h4 className="font-medium">Instant Downloads</h4>
            <p className="text-sm text-muted-foreground">Get your converted files immediately</p>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <div className="p-2 rounded-full bg-purple-100 text-purple-600">
              <Lock className="h-5 w-5" />
            </div>
            <h4 className="font-medium">No Registration Required</h4>
            <p className="text-sm text-muted-foreground">Start converting right away</p>
          </div>
        </div>
      </div>
    </section>
  );
}