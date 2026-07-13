import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const url = typeof body.url === 'string' ? body.url : ''
  if (!url) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 6000)

  try {
    let res: Response
    try {
      res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: controller.signal })
    } catch {
      res = await fetch(url, { method: 'GET', redirect: 'follow', signal: controller.signal })
    }
    return NextResponse.json({ ok: true, status: res.status })
  } catch {
    return NextResponse.json({ ok: false })
  } finally {
    clearTimeout(timeout)
  }
}
