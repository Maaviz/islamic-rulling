import { supabaseAdmin } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import DetailClient from './DetailClient';

export async function generateMetadata({ params }) {
  const { data } = await supabaseAdmin
    .from('masail')
    .select('question_urdu')
    .eq('id', params.id)
    .single();

  return {
    title: data?.question_urdu || 'مسئلہ - اسلامی مسائل',
    description: data?.question_urdu || 'اسلامی سوالات و جوابات',
  };
}

export default async function MasailDetailPage({ params }) {
  const { data: masail, error } = await supabaseAdmin
    .from('masail')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !masail) {
    notFound();
  }

  // Fetch related questions (same category, exclude current)
  const { data: related } = await supabaseAdmin
    .from('masail')
    .select('id, question_urdu, category')
    .eq('category', masail.category)
    .neq('id', masail.id)
    .limit(3);

  return <DetailClient masail={masail} related={related || []} />;
}
