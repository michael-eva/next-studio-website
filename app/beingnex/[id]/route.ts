import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

// Private client proposals: standalone HTML decks served as-is (no site layout), unlisted and kept
// out of search engines. Each file in content/beingnex is one proposal; its filename is the id.
const DIR = path.join(process.cwd(), 'content/beingnex')

export const dynamic = 'force-static'
export const dynamicParams = false

export async function generateStaticParams() {
  const files = await readdir(DIR)
  return files.filter((f) => f.endsWith('.html')).map((f) => ({ id: f.replace(/\.html$/, '') }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const html = await readFile(path.join(DIR, `${id}.html`), 'utf8')
  return new Response(html.replace('<head>', '<head><meta name="robots" content="noindex,nofollow">'), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
