import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory rate limit store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Clean up old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateLimitStore.entries()) {
    if (now > value.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

export function middleware(request: NextRequest) {
  // Get client IP address from headers
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
             request.headers.get('x-real-ip')?.trim() ||
             'anonymous';

  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes window
  const maxRequests = 200; // Allow 200 requests per 15 minutes (reasonable for normal use)

  // Get or create rate limit data for this IP
  const rateLimitData = rateLimitStore.get(ip);

  if (!rateLimitData) {
    // First request from this IP
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    return NextResponse.next();
  }

  // Check if the time window has expired
  if (now > rateLimitData.resetTime) {
    // Reset the counter
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    return NextResponse.next();
  }

  // Check if the request limit has been exceeded
  if (rateLimitData.count >= maxRequests) {
    // Rate limit exceeded
    console.log(`Rate limit exceeded for IP: ${ip}`);
    return new NextResponse(
      JSON.stringify({ 
        error: 'Too many requests. Please wait a few minutes and try again.',
        retryAfter: Math.ceil((rateLimitData.resetTime - now) / 1000)
      }),
      { 
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': Math.ceil((rateLimitData.resetTime - now) / 1000).toString(),
        }
      }
    );
  }

  // Increment the request count
  rateLimitData.count += 1;

  // Add rate limit headers to response
  const response = NextResponse.next();
  response.headers.set('X-RateLimit-Limit', maxRequests.toString());
  response.headers.set('X-RateLimit-Remaining', (maxRequests - rateLimitData.count).toString());
  response.headers.set('X-RateLimit-Reset', rateLimitData.resetTime.toString());

  return response;
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    // Run on all paths except static files and API routes that should be excluded
    '/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)',
  ]
};