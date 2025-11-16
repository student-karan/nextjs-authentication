import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';


// routes we want to protect from unauthenticated users
const isProtectedRoute = createRouteMatcher(["/user-profile"]);

// routes unauthenticated users access
const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-out(.*)"]);

// routes for admin
// imp: /admin/(.*) means any route after /admin/:path
// admin(.*) means any route after /admin/:path and /admin
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, redirectToSignIn, sessionClaims, isAuthenticated } = await auth();

  // userId denotes if the user is signed in
  if (!isAuthenticated && !isPublicRoute(req)) {
    return redirectToSignIn();
  }

  if (isAdminRoute(req) && !isAuthenticated) {
    return redirectToSignIn();
  }

  console.log(sessionClaims?.metadata.role);
  if (isAdminRoute(req) && sessionClaims?.metadata.role !== "admin") {
    const url = new URL("/", req.url);
    return NextResponse.redirect(url);
  }

  if (isProtectedRoute(req)) await auth.protect();
  if (!isPublicRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};