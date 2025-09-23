"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Globe, 
  FileText, 
  Users, 
  Star,
  CheckCircle,
  Lock,
  Award,
  TrendingUp,
  Zap
} from 'lucide-react';

export function SocialProof() {
  const stats = [
    {
      icon: FileText,
      number: "250,000+",
      label: "Files Converted",
      description: "Successfully processed bank statements"
    },
    {
      icon: Users,
      number: "50,000+",
      label: "Happy Users",
      description: "Professionals trust our platform"
    },
    {
      icon: Globe,
      number: "120+",
      label: "Countries",
      description: "Users worldwide rely on our service"
    },
    {
      icon: TrendingUp,
      number: "99.2%",
      label: "Accuracy Rate",
      description: "Industry-leading precision"
    }
  ];

  const securityFeatures = [
    {
      icon: Shield,
      title: "SSL Encrypted",
      description: "256-bit SSL encryption protects all data transfers"
    },
    {
      icon: Lock,
      title: "Privacy First",
      description: "Your files are never stored or shared with third parties"
    },
    {
      icon: Award,
      title: "GDPR Compliant",
      description: "Full compliance with international data protection laws"
    },
    {
      icon: Zap,
      title: "Local Processing",
      description: "Data processed locally for maximum security"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Small Business Owner",
      content: "This tool saved me 15 hours of manual work every month. The accuracy is incredible!",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Mike Chen",
      role: "CPA",
      content: "Game-changer for my accounting practice. My clients love the quick turnaround time.",
      rating: 5,
      avatar: "MC"
    },
    {
      name: "Emma Rodriguez",
      role: "Financial Analyst",
      content: "Perfect for extracting data for financial analysis. Works with all bank formats I've tried.",
      rating: 5,
      avatar: "ER"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Badge variant="secondary" className="text-sm">
              <TrendingUp className="h-4 w-4 mr-2" />
              Trusted Globally
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Join Thousands of Satisfied Users
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professionals worldwide trust AiStatementConverter.com for their bank statement processing needs
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="border-0 shadow-lg text-center group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-bold text-primary">
                        {stat.number}
                      </div>
                      <div className="font-semibold text-foreground">
                        {stat.label}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.description}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Security Features */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">Security & Privacy First</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your data security is our top priority. We implement industry-leading security measures
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center space-y-4 p-6 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">What Our Users Say</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real feedback from professionals who use AiStatementConverter.com daily
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Rating */}
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                      ))}
                    </div>
                    
                    {/* Content */}
                    <p className="text-muted-foreground italic">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                    
                    {/* Author */}
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium text-sm">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{testimonial.name}</div>
                        <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center space-x-8 px-8 py-6 bg-muted/20 rounded-lg">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Shield className="h-5 w-5 text-green-500" />
              <span className="font-medium">SSL Protected</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Lock className="h-5 w-5 text-blue-500" />
              <span className="font-medium">GDPR Compliant</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="font-medium">99.9% Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}