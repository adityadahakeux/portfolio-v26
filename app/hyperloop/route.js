import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// adityadahake.com/hyperloop
// Serves the self-contained prototype that lives in /public/hyperloop/.
export const dynamic = 'force-static';

export function GET() {
  const page = readFileSync(join(process.cwd(), 'public', 'hyperloop', 'index.html'), 'utf8');
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
