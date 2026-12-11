export const dynamic = 'force-static';

export function GET() {
  // Browsers probe this path even when the site has no small icon to declare.
  return new Response(null, { status: 204 });
}
