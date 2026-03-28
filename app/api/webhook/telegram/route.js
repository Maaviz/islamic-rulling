import { supabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Verify webhook secret
    const secretHeader = request.headers.get('x-telegram-bot-api-secret-token');
    const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

    if (secretHeader !== expectedSecret) {
      console.error('Webhook: Invalid secret token');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    console.log('Telegram webhook received:', JSON.stringify(body, null, 2));

    // Extract message from channel post or regular message
    const message = body.channel_post || body.message;

    if (!message || !message.text) {
      console.log('Webhook: No text message found');
      return NextResponse.json({ ok: true });
    }

    const text = message.text;
    const messageId = message.message_id?.toString();

    // Parse message: first paragraph = question, rest = answer
    const parts = text.split('\n\n');
    const questionUrdu = parts[0]?.trim() || '';
    const answerUrdu = parts.slice(1).join('\n\n').trim() || '';

    if (!questionUrdu) {
      console.log('Webhook: Empty question, skipping');
      return NextResponse.json({ ok: true });
    }

    // Check if this message was already processed
    if (messageId) {
      const { data: existing } = await supabaseAdmin
        .from('masail')
        .select('id')
        .eq('telegram_post_id', messageId)
        .single();

      if (existing) {
        console.log('Webhook: Message already processed, skipping');
        return NextResponse.json({ ok: true });
      }
    }

    // Insert into masail table
    const { data, error } = await supabaseAdmin
      .from('masail')
      .insert([
        {
          question_urdu: questionUrdu,
          answer_urdu: answerUrdu,
          telegram_post_id: messageId,
          category: 'متفرق', // Default category
          source: 'ٹیلیگرام چینل',
        },
      ])
      .select();

    if (error) {
      console.error('Webhook: Database error:', error);
      return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
    }

    console.log('Webhook: Successfully saved masail:', data);
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error('Webhook error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
