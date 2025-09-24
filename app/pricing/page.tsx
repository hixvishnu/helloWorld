import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter",
    price: "$19",
    period: "month",
    pages: "500 pages",
    description: "Perfect for individuals getting started",
    features: [
      "Convert PDF → Excel",
      "Supports basic scanned PDFs",
      "Preserves formatting",
      "Email support",
      "Single user"
    ],
    popular: false,
    buttonText: "Get Started"
  },
  {
    name: "Professional",
    price: "$35",
    period: "month",
    pages: "1000 pages",
    description: "Great for small teams and businesses",
    features: [
      "All Starter features",
      "Faster processing speed",
      "Multi-bank format support",
      "Priority email support",
      "1 user, team-friendly export"
    ],
    popular: true,
    buttonText: "Start Free Trial"
  },
  {
    name: "Business",
    price: "$60",
    period: "month",
    pages: "4000 pages",
    description: "Advanced features for growing teams",
    features: [
      "All Professional features",
      "Batch upload support",
      "API access for automation",
      "Advanced formatting retention",
      "Multi-user / team accounts"
    ],
    popular: false,
    buttonText: "Start Free Trial"
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    pages: "Unlimited pages",
    description: "Custom solutions for large organizations",
    features: [
      "All Business features",
      "Dedicated account manager",
      "SLA guaranteed uptime",
      "On-premise or private cloud option",
      "Custom integration support"
    ],
    popular: false,
    buttonText: "Contact Sales"
  }
];

export default function PricingPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Simple, transparent pricing
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose the perfect plan for your PDF to Excel conversion needs. 
          Upgrade or downgrade at any time.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {pricingPlans.map((plan, index) => (
          <Card 
            key={plan.name} 
            className={`relative ${
              plan.popular 
                ? 'border-primary shadow-lg scale-105' 
                : 'border-border'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}
            
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
              <CardDescription className="text-sm">{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== "Custom" && (
                  <span className="text-muted-foreground ml-1">/{plan.period}</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-2">{plan.pages} / month</p>
            </CardHeader>

            <CardContent className="pt-4">
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              <Button 
                className={`w-full ${
                  plan.popular 
                    ? 'bg-primary hover:bg-primary/90' 
                    : plan.name === 'Enterprise'
                    ? 'variant-outline'
                    : ''
                }`}
                variant={plan.name === 'Enterprise' ? 'outline' : 'default'}
              >
                {plan.buttonText}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
        <div className="max-w-2xl mx-auto space-y-4 text-left">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Can I change my plan anytime?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">What happens if I exceed my page limit?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                You'll be notified when approaching your limit. You can either upgrade your plan or purchase additional pages as needed.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </div>
  );
}
