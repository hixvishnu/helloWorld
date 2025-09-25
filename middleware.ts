import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

// Define public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  '/',           // Home page
  '/login',      // Login page
  '/sign-up',    // Sign up page
  '/pricing',    // Pricing page
  '/privacy',    // Privacy policy
  '/terms',      // Terms of service
  '/about',      // About page
  '/contact',    // Contact page
  '/features',   // Features page
  '/help',       // Help page
  '/faq',        // FAQ page
  '/api/webhooks(.*)', // Webhooks (typically public)
]);

// Define auth routes (login, sign-up pages)
const isAuthRoute = createRouteMatcher([
  '/login',
  '/sign-up',
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  
  // If user is authenticated and trying to access auth routes, redirect to home
  if (userId && isAuthRoute(req)) {
    return NextResponse.redirect(new URL('/', req.url));
  }
  
  // If user is not authenticated and trying to access non-public routes, redirect to login
  if (!userId && !isPublicRoute(req)) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};