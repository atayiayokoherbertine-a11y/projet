import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // IMPORTANT: Middleware runs on the server, cannot access browser localStorage
  // Instead, we rely on client-side auth checks in the pages themselves
  // The client-side pages will check localStorage and handle redirects appropriately
  
  // For now, just allow all requests through
  // Authentication is handled client-side in the page components
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Disabled - auth is handled client-side instead
    // '/vendeur/:path*',
  ],
};
