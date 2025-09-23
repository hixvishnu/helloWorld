"use client";

import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  X, 
  Crown,
  Zap,
  FileSpreadsheet,
  Download,
  Clock,
  Shield,
  Star
} from 'lucide-react';

export function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for occasional users",
      features: [
        { name: "Up to 5 files per month", included: true },
        { name: "Basic AI extraction", included: true },
        { name: "Excel & CSV export", included: true },
        { name: "Standard processing speed", included: true },
        { name: "Email support", included: true },
        { name: "Advanced analytics", included: false },
        { name: "Priority processing", included: false },
        { name: "Bulk operations", included: false }
      ],
      cta: "Start Free",
      popular: false,
      color: "border-muted"
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      description: "Ideal for professionals and small businesses",
      features: [
        { name: "Unlimited file conversions", included: true },
        { name: "Advanced AI extraction", included: true },
        { name: "All export formats (Excel, CSV, JSON)", included: true },
        { name: "Priority processing (3x faster)", included: true },
        { name: "Priority email & chat support", included: true },
        { name: "Advanced analytics & insights", included: true },
        { name: "Batch processing", included: true },
        { name: "API access", included: true }
      ],
      cta: "Start Pro Trial",
      popular: true,
      color: "border-primary"
    }
  ];

  const scrollToUpload = () => {
    const uploadSection = document.querySelector('[data-upload-section]');
    if (uploadSection) {
      uploadSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Badge variant="secondary" className="text-sm">
              <Crown className="h-4 w-4 mr-2" />
              Simple Pricing
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start free and upgrade when you need more. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative overflow-hidden ${plan.color} ${plan.popular ? 'shadow-2xl scale-105' : 'shadow-lg'} transition-all duration-300 hover:shadow-xl`}>
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-2 text-sm font-medium">
                  <Star className="inline h-4 w-4 mr-1" />
                  Most Popular
                </div>
              )}
              
              <CardHeader className={`text-center ${plan.popular ? 'pt-10' : 'pt-6'}`}>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-center space-x-1">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      {feature.included ? (
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-foreground' : 'text-muted-foreground'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/90'}`}
                  size="lg"
                  onClick={scrollToUpload}
                >
                  {plan.cta}
                </Button>

                {/* Additional Info */}
                {plan.name === "Free" && (
                  <p className="text-xs text-center text-muted-foreground">
                    No credit card required
                  </p>
                )}
                {plan.name === "Pro" && (
                  <p className="text-xs text-center text-muted-foreground">
                    14-day free trial • Cancel anytime
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="mt-16 text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Why Choose Pro?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Unlock the full potential of AI-powered bank statement conversion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600">
                <Zap className="h-6 w-6" />
              </div>
              <h4 className="font-semibold">3x Faster Processing</h4>
              <p className="text-sm text-muted-foreground">
                Priority processing queue for instant results
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <h4 className="font-semibold">Unlimited Conversions</h4>
              <p className="text-sm text-muted-foreground">
                Process as many bank statements as you need
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-purple-600">
                <Crown className="h-6 w-6" />
              </div>
              <h4 className="font-semibold">Premium Support</h4>
              <p className="text-sm text-muted-foreground">
                Priority email and chat support when you need help
              </p>
            </div>
          </div>
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center justify-center space-x-8 px-8 py-6 bg-background rounded-lg shadow-sm">
            <div className="flex items-center space-x-2 text-sm">
              <Shield className="h-5 w-5 text-green-500" />
              <span className="font-medium">30-day money-back guarantee</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Clock className="h-5 w-5 text-blue-500" />
              <span className="font-medium">Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="font-medium">No setup fees</span>
            </div>
          </div>
        </div>

        {/* FAQ Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Have questions about our pricing? 
            <a href="#faq" className="text-primary hover:underline ml-1">
              Check our FAQ
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}