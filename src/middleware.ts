import { NextRequest, NextResponse } from 'next/server'

// Next's configuration redirects are case-insensitive. Check the actual path to avoid a loop.
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/About') {
    const destination = request.nextUrl.clone()
    destination.pathname = '/about'
    return NextResponse.redirect(destination, 308)
  }
  return NextResponse.next()
}

export const config = { matcher: '/About' }
