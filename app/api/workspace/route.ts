import { NextResponse } from 'next/server'

let taskCount = 4

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}))
  taskCount += 1
  return NextResponse.json({
    task: {
      id: `t${taskCount}`,
      title: typeof body.title === 'string' && body.title.trim() ? body.title : 'New autonomous task',
      status: 'Queued',
      meta: 'Workspace / New thread',
      progress: 0,
    },
  })
}

export async function GET() {
  return NextResponse.json({ status: 'online', workspace: 'creator-operations', activeThreads: 7 })
}
