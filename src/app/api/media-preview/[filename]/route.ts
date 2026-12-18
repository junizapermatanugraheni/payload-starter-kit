import { NextRequest, NextResponse } from 'next/server'
import fs from 'node:fs/promises'
import path from 'node:path'

const MIME_MAP: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
}

export async function GET(_req: NextRequest, context: { params: Promise<{ filename: string }> }) {
  const { filename } = await context.params
  const safeName = path.basename(filename)
  const mediaDir = path.resolve(process.cwd(), 'media')
  const filePath = path.join(mediaDir, safeName)

  const ext = path.extname(safeName).toLowerCase()
  const contentType = MIME_MAP[ext] || 'application/octet-stream'

  try {
    const fileBuffer = await fs.readFile(filePath)
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'no-store',
      },
    })
  } catch {
    return NextResponse.json(
      { error: `File "${safeName}" tidak ditemukan di folder media/` },
      { status: 404 },
    )
  }
}
