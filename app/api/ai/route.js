import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { question } = await request.json();

    if (!question) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_key_here') {
      return NextResponse.json({
        answer: 'AI سروس دستیاب نہیں ہے۔ براہ کرم بعد میں کوشش کریں یا اپنا سوال بھیجیں۔',
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `آپ ایک اسلامی عالم ہیں۔ درج ذیل سوال کا جواب اردو میں دیں۔ جواب مختصر اور واضح ہو۔ حنفی فقہ کے مطابق جواب دیں۔ آخر میں لکھیں کہ مستند فتوی کے لیے کسی مفتی سے رجوع کریں۔

سوال: ${question}

جواب:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text();

    return NextResponse.json({ answer });
  } catch (err) {
    console.error('AI API error:', err);
    return NextResponse.json({
      answer: 'AI جواب حاصل کرنے میں مسئلہ آیا۔ براہ کرم بعد میں کوشش کریں۔',
    });
  }
}
