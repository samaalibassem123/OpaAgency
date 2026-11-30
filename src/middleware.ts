import { NextRequest, NextResponse } from "next/server";

/**
 * Builds the per-request Content Security Policy header string.
 * Derives allowlists strictly from audited application origins:
 * - GTM (GTM-NCV9XNKN) & Google Analytics
 * - Unsplash (WorkflowTimeline imagery)
 * - OpenStreetMap (FooterMap embedded iframes)
 * - WhatsApp (Contact form/CTA form-action)
 */
function buildCspHeader(
  nonce: string,
  isDev: boolean,
  isHttps: boolean,
  isPreview: boolean
): string {
  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    ...(isPreview ? ["https://vercel.live"] : []),
    ...(isDev ? ["'unsafe-eval'"] : []),
  ].join(" ");

  const styleSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isPreview ? ["https://vercel.live"] : []),
  ].join(" ");

  const imgSrc = [
    "'self'",
    "blob:",
    "data:",
    "https://images.unsplash.com",
    "https://*.unsplash.com",
    "https://*.openstreetmap.org",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    ...(isPreview ? ["https://vercel.live", "https://vercel.com"] : []),
  ].join(" ");

  const fontSrc = [
    "'self'",
    "data:",
    ...(isPreview ? ["https://vercel.live", "https://assets.vercel.com"] : []),
  ].join(" ");

  const frameSrc = [
    "'self'",
    "https://www.openstreetmap.org",
    "https://www.googletagmanager.com",
    ...(isPreview ? ["https://vercel.live"] : []),
  ].join(" ");

  const connectSrc = [
    "'self'",
    "https://www.googletagmanager.com",
    "https://*.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    ...(isPreview ? ["https://vercel.live", "wss://ws-us3.pusher.com"] : []),
    ...(isDev ? ["ws:", "wss:"] : []),
  ].join(" ");

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    `style-src ${styleSrc}`,
    `img-src ${imgSrc}`,
    `font-src ${fontSrc}`,
    `frame-src ${frameSrc}`,
    `connect-src ${connectSrc}`,
    "media-src 'self' blob: data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://wa.me",
    "frame-ancestors 'none'",
    ...(isHttps ? ["upgrade-insecure-requests"] : []),
  ];

  return directives.join("; ");
}

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";
  const isPreview = process.env.VERCEL_ENV === "preview";
  const isHttps =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";
  const isReportOnly = process.env.CSP_REPORT_ONLY === "true";

  const cspValue = buildCspHeader(nonce, isDev, isHttps, isPreview);
  const cspHeaderName = isReportOnly
    ? "Content-Security-Policy-Report-Only"
    : "Content-Security-Policy";

  // Forward nonce and CSP in request headers so Next.js SSR extracts and applies the nonce
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspValue);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set(cspHeaderName, cspValue);
  return response;
}

export const config = {
  matcher: [
    {
      source:
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
