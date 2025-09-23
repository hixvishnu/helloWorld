"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  FileSpreadsheet,
  Github,
  Twitter,
  Linkedin,
  Mail,
  Heart,
  Shield,
  Zap,
  Download,
  Upload
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">AiStatementConverter.com</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Transform your PDF bank statements into structured Excel and CSV files using advanced AI technology.
            </p>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs">
                <Shield className="h-3 w-3 mr-1" />
                Privacy First
              </Badge>
              <Badge variant="secondary" className="text-xs">
                <Zap className="h-3 w-3 mr-1" />
                Fast & Accurate
              </Badge>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Features</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Upload className="h-4 w-4" />
                <span>PDF Upload & Processing</span>
              </li>
              <li className="flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Excel & CSV Export</span>
              </li>
              <li className="flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span>AI-Powered Extraction</span>
              </li>
              <li className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>Secure Processing</span>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Support</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Supported Banks
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Connect</h4>
            <div className="flex flex-col space-y-3">
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
              </div>
              <Button variant="outline" size="sm" className="w-fit" asChild>
                <a href="mailto:support@example.com">
                  <Mail className="h-4 w-4 mr-2" />
                  Get in Touch
                </a>
              </Button>
            </div>
            <div className="text-xs text-muted-foreground">
              <p>Need help? We&apos;re here to assist you with your bank statement conversion needs.</p>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>© {currentYear} AiStatementConverter.com</span>
            <span className="hidden md:inline">All rights reserved.</span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <Separator orientation="vertical" className="h-4" />
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <Separator orientation="vertical" className="h-4" />
            <div className="flex items-center space-x-1">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>for better finance management</span>
            </div>
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-muted/50 border-t">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <Shield className="h-4 w-4 text-green-500" />
            <span>
              Your data is processed locally and securely. We don&apos;t store your bank statements.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}