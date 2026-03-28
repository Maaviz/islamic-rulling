import { supabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, question } = body;

    if (!question || !question.trim()) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('pending_questions')
      .insert([
        {
          name: name?.trim() || 'نامعلوم',
          question: question.trim(),
          status: 'pending',
        },
      ])
      .select();

    if (error) {
      console.error('Submit error:', error);
      return NextResponse.json({ error: 'Failed to submit question' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('Submit API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
