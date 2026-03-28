import { supabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';

    let query = supabaseAdmin.from('masail').select('*');

    if (q) {
      // Search across multiple columns using OR with ilike
      query = query.or(
        `question_urdu.ilike.%${q}%,question_roman.ilike.%${q}%,keywords.ilike.%${q}%,answer_urdu.ilike.%${q}%`
      );
    }

    if (category) {
      query = query.eq('category', category);
    }

    query = query.order('created_at', { ascending: false }).limit(20);

    const { data, error } = await query;

    if (error) {
      console.error('Search error:', error);
      return NextResponse.json({ error: 'Search failed' }, { status: 500 });
    }

    return NextResponse.json({ results: data || [] });
  } catch (err) {
    console.error('Search API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
