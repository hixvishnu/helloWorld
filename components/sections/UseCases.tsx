"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  GraduationCap, 
  Building, 
  Users, 
  Calculator,
  TrendingUp,
  FileText,
  PieChart,
  Briefcase,
  Target,
  CheckCircle
} from 'lucide-react';

export function UseCases() {
  const useCases = [
    {
      icon: Building,
      title: "Small Businesses",
      description: "Automate bookkeeping and financial reporting",
      benefits: ["Save 10+ hours weekly", "Reduce accounting costs", "Improve accuracy"],
      color: "text-blue-500",
      bgColor: "bg-blue-100"
    },
    {
      icon: Calculator,
      title: "Accountants & CPAs",
      description: "Streamline client data processing",
      benefits: ["Handle more clients", "Faster tax preparation", "Eliminate manual entry"],
      color: "text-green-500",
      bgColor: "bg-green-100"
    },
    {
      icon: GraduationCap,
      title: "Students & Researchers",
      description: "Extract financial data for analysis",
      benefits: ["Quick data extraction", "Research projects", "Academic studies"],
      color: "text-purple-500",
      bgColor: "bg-purple-100"
    },
    {
      icon: Users,
      title: "Financial Advisors",
      description: "Analyze client spending patterns",
      benefits: ["Better client insights", "Portfolio analysis", "Financial planning"],
      color: "text-orange-500",
      bgColor: "bg-orange-100"
    },
    {
      icon: TrendingUp,
      title: "Personal Finance",
      description: "Track expenses and budgeting",
      benefits: ["Budget tracking", "Expense analysis", "Financial planning"],
      color: "text-pink-500",
      bgColor: "bg-pink-100"
    },
    {
      icon: Briefcase,
      title: "Real Estate Professionals",
      description: "Verify income and financial status",
      benefits: ["Client verification", "Loan applications", "Income analysis"],
      color: "text-indigo-500",
      bgColor: "bg-indigo-100"
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: "99% Accuracy Rate",
      description: "Our AI correctly identifies and extracts transaction data with industry-leading precision"
    },
    {
      icon: TrendingUp,
      title: "10x Faster Processing",
      description: "Complete in minutes what used to take hours of manual data entry"
    },
    {
      icon: PieChart,
      title: "Multiple Bank Support",
      description: "Works with statements from all major banks and financial institutions"
    }
  ];

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Badge variant="secondary" className="text-sm">
              <Target className="h-4 w-4 mr-2" />
              Perfect For
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Who Uses AiStatementConverter.com?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by professionals and individuals across various industries
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {useCases.map((useCase, index) => {
            const IconComponent = useCase.icon;
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group bg-background/50 backdrop-blur">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${useCase.bgColor} ${useCase.color} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <h3 className="font-semibold text-lg">{useCase.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground">
                      {useCase.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {useCase.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Key Benefits */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Why Choose Our Solution?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Industry-leading technology that delivers results you can trust
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h4 className="font-semibold text-lg">{benefit.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-background rounded-lg p-8 shadow-lg">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Ready to Transform Your Workflow?</h3>
            <p className="text-muted-foreground">
              Join thousands of professionals who save time and increase accuracy with our AI-powered converter
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No signup required</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Instant results</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>100% secure</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}