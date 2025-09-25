"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileSpreadsheet, 
  Menu, 
  X,
  Sparkles,
  Shield,
  Zap,
  CreditCard,
  User,
  LayoutDashboard,
  LogOut
} from 'lucide-react';
import { useState } from 'react';
import { useAuth, useUser, SignOutButton } from '@clerk/nextjs';
import { UserButton } from '@clerk/nextjs';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isSignedIn } = useAuth();
  const { user } = useUser();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight">
                AiStatementConverter.com
              </h1>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  <Sparkles className="h-3 w-3 mr-1" />
                  AI-Powered
                </Badge>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-6">
              <Link href="/pricing" className="text-sm font-medium transition-colors hover:text-primary">
                Pricing
              </Link>
              {isSignedIn && (
                <Link href="/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
                  Dashboard
                </Link>
              )}
            </div>
            <div className="flex items-center space-x-3">
              {isSignedIn ? (
                <>
                  <span className="text-sm text-muted-foreground hidden sm:inline">
                    Welcome, {user?.firstName || user?.emailAddresses[0]?.emailAddress}
                  </span>
                  <UserButton 
                    appearance={{
                      elements: {
                        avatarBox: "w-8 h-8"
                      }
                    }}
                    userProfileMode="navigation"
                    userProfileUrl="/profile"
                  />
                </>
              ) : (
                <>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/login">
                      <User className="h-4 w-4 mr-2" />
                      Sign In
                    </Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link href="/sign-up">
                      Get Started
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background/95 backdrop-blur">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-4">
                <div className="flex flex-col space-y-3">
                  <Link href="/pricing" className="flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                    <CreditCard className="h-4 w-4" />
                    <span>Pricing</span>
                  </Link>
                  {isSignedIn && (
                    <Link href="/dashboard" className="flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  )}
                  {isSignedIn ? (
                    <>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground py-2">
                        <User className="h-4 w-4" />
                        <span>{user?.firstName || user?.emailAddresses[0]?.emailAddress}</span>
                      </div>
                      <SignOutButton>
                        <button className="flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary text-left" onClick={() => setIsMenuOpen(false)}>
                          <LogOut className="h-4 w-4" />
                          <span>Sign Out</span>
                        </button>
                      </SignOutButton>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                        <User className="h-4 w-4" />
                        <span>Sign In</span>
                      </Link>
                      <Link href="/sign-up" className="flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                        <Sparkles className="h-4 w-4" />
                        <span>Get Started</span>
                      </Link>
                    </>
                  )}
                </div>
              </nav>
            </div>
          </div>
        )}
      </div>

      {/* Feature Banner */}
      <div className="border-b bg-muted/50">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-center text-sm text-muted-foreground">
            <span className="hidden sm:inline">
              Convert PDF bank statements to CSV or Excel format with AI-powered extraction
            </span>
            <span className="sm:hidden">
              AI-powered PDF to Excel/CSV converter
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}