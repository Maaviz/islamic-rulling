import { supabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Verify admin secret
    const authHeader = request.headers.get('x-admin-secret');
    const expectedSecret = process.env.ADMIN_SECRET_KEY;

    if (authHeader !== expectedSecret) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      question_urdu,
      question_roman,
      answer_urdu,
      category,
      source,
      fatwa_number,
      keywords,
    } = body;

    if (!question_urdu || !answer_urdu) {
      return NextResponse.json(
        { error: 'question_urdu and answer_urdu are required' },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('masail')
      .insert([
        {
          question_urdu,
          question_roman: question_roman || null,
          answer_urdu,
          category: category || 'متفرق',
          source: source || null,
          fatwa_number: fatwa_number || null,
          keywords: keywords || null,
        },
      ])
      .select();

    if (error) {
      console.error('Admin add error:', error);
      return NextResponse.json({ error: 'Failed to add masail' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('Admin API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
