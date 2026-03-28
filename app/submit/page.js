'use client';

import { useState } from 'react';

export default function SubmitPage() {
  const [name, setName] = useState('');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      setError('براہ کرم سوال لکھیں');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() || 'نامعلوم', question: question.trim() }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError('سوال بھیجنے میں مسئلہ آیا۔ دوبارہ کوشش کریں۔');
      }
    } catch {
      setError('نیٹ ورک مسئلہ۔ دوبارہ کوشش کریں۔');
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="rtl text-center py-16 fade-in">
        <div className="bg-white rounded-2xl p-10 shadow-lg max-w-lg mx-auto border border-[#1B4332]/10">
          <p className="text-5xl mb-4">✅</p>
          <h2
            className="text-2xl font-bold text-[#1B4332] mb-3"
            style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
          >
            سوال کامیابی سے بھیج دیا گیا
          </h2>
          <p className="text-[#555] mb-6 leading-relaxed">
            آپ کا سوال موصول ہو گیا ہے۔ ان شاء اللہ جلد جواب دیا جائے گا۔
          </p>
          <div className="flex gap-3 justify-center">
            <a
              href="/"
              className="inline-block bg-[#1B4332] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#2D6A4F] transition-colors no-underline"
            >
              🏠 ہوم پیج
            </a>
            <button
              onClick={() => {
                setSubmitted(false);
                setName('');
                setQuestion('');
              }}
              className="bg-white text-[#1B4332] border-2 border-[#1B4332] px-6 py-3 rounded-lg font-bold hover:bg-[#1B4332]/5 transition-colors"
            >
              ✉️ نیا سوال
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rtl fade-in">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-4xl mb-3">✉️</p>
          <h2
            className="text-2xl font-bold text-[#1B4332] mb-2"
            style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
          >
            اپنا سوال بھیجیں
          </h2>
          <p className="text-[#555]">
            اپنا شرعی سوال لکھیں، ہم جلد از جلد جواب دینے کی کوشش کریں گے
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg border border-[#1B4332]/10">
          {/* Name Field */}
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-[#1B4332] font-bold mb-2"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              نام (اختیاری)
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اپنا نام لکھیں"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#1B4332] outline-none transition-colors rtl"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            />
          </div>

          {/* Question Field */}
          <div className="mb-6">
            <label
              htmlFor="question"
              className="block text-[#1B4332] font-bold mb-2"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              سوال <span className="text-red-500">*</span>
            </label>
            <textarea
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="اپنا سوال تفصیل سے لکھیں..."
              rows={6}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#1B4332] outline-none transition-colors resize-none rtl"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-4 text-sm">
              ⚠️ {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1B4332] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2D6A4F] transition-colors disabled:opacity-50"
            style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
          >
            {loading ? 'بھیجا جا رہا ہے...' : '📤 سوال بھیجیں'}
          </button>
        </form>
      </div>
    </div>
  );
}
