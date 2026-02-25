import { createClient } from '@/lib/supabase/server'
import { generateFromPrompt } from '@/lib/generation-engine'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { prompt, projectId } = body

  if (!prompt) {
    return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
  }

  // Generate code from prompt
  const result = generateFromPrompt(prompt)

  // Save generation to database if project ID is provided
  if (projectId) {
    await supabase.from('generations').insert({
      project_id: projectId,
      user_id: user.id,
      prompt,
      generated_code: result.code,
      template_used: result.templateUsed,
    })

    // Update project with latest code
    await supabase
      .from('projects')
      .update({
        generated_code: result.code,
        prompt: prompt,
        updated_at: new Date().toISOString(),
      })
      .eq('id', projectId)
      .eq('user_id', user.id)
  }

  return NextResponse.json(result)
}
