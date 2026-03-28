'use client';

import { useState } from 'react';

const CATEGORIES = [
  { label: 'نماز', value: 'نماز' },
  { label: 'روزہ', value: 'روزہ' },
  { label: 'زکوٰة', value: 'زکوٰة' },
  { label: 'نکاح', value: 'نکاح' },
  { label: 'طلاق', value: 'طلاق' },
  { label: 'خرید و فروخت', value: 'خرید و فروخت' },
  { label: 'متفرق', value: 'متفرق' },
];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const handleSearch = async (searchQuery = query, searchCategory = category) => {
    if (!searchQuery && !searchCategory) return;
    setLoading(true);
    setSearched(true);
    setAiAnswer('');

    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('q', searchQuery);
      if (searchCategory) params.set('category', searchCategory);

      const res = await fetch(`/api/search?${params.toString()}`);
      const data = await res.json();
      setResults(data.results || []);

      // If no results, get AI answer
      if ((data.results || []).length === 0 && searchQuery) {
        setAiLoading(true);
        try {
          const aiRes = await fetch('/api/ai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: searchQuery }),
          });
          const aiData = await aiRes.json();
          setAiAnswer(aiData.answer || '');
        } catch {
          setAiAnswer('AI جواب حاصل نہیں ہو سکا۔');
        }
        setAiLoading(false);
      }
    } catch {
      setResults([]);
    }
    setLoading(false);
  };

  const handleCategoryClick = (cat) => {
    const newCat = category === cat ? '' : cat;
    setCategory(newCat);
    handleSearch(query, newCat);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="rtl">
      {/* Hero Section */}
      <section className="text-center py-10 islamic-pattern rounded-2xl mb-8">
        <div className="mb-2">
          <span className="text-5xl">🕌</span>
        </div>
        <h2
          className="text-3xl font-bold text-[#1B4332] mb-2"
          style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
        >
          اسلامی مسائل کا حل
        </h2>
        <p className="text-[#555] mb-8 text-lg">
          اپنا سوال لکھیں اور فوری جواب حاصل کریں
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto px-4">
          <div className="search-glow flex items-center bg-white rounded-xl shadow-lg border-2 border-[#1B4332]/20 overflow-hidden transition-all">
            <input
              id="search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="سوال لکھیں... (Roman Urdu ya Urdu mein)"
              className="flex-1 px-5 py-4 text-lg outline-none bg-transparent rtl"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            />
            <button
              id="search-button"
              onClick={() => handleSearch()}
              disabled={loading}
              className="bg-[#1B4332] text-white px-8 py-4 text-lg font-bold hover:bg-[#2D6A4F] transition-colors disabled:opacity-50"
            >
              {loading ? '...' : '🔍 تلاش'}
            </button>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="mb-8">
        <div className="flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryClick(cat.value)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                category === cat.value
                  ? 'bg-[#1B4332] text-white shadow-md scale-105'
                  : 'bg-white text-[#1B4332] border-2 border-[#1B4332]/20 hover:border-[#1B4332] hover:bg-[#1B4332]/5'
              }`}
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Loading Skeleton */}
      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="shimmer h-6 w-3/4 rounded mb-3"></div>
              <div className="shimmer h-4 w-full rounded mb-2"></div>
              <div className="shimmer h-4 w-1/2 rounded"></div>
            </div>
          ))}
        </div>
      )}

      {/* Results */}
      {!loading && searched && results.length > 0 && (
        <section className="space-y-4 fade-in">
          <p className="text-[#555] text-sm mb-2">
            {results.length} نتائج ملے
          </p>
          {results.map((item, index) => (
            <a
              key={item.id}
              href={`/masail/${item.id}`}
              className="masail-card block bg-white rounded-xl p-6 shadow-sm border border-[#1B4332]/10 no-underline text-inherit"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3
                  className="text-lg font-bold text-[#1B4332] flex-1"
                  style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                >
                  {item.question_urdu}
                </h3>
                {item.category && (
                  <span className="category-badge whitespace-nowrap">
                    {item.category}
                  </span>
                )}
              </div>
              <p className="text-[#555] text-sm leading-relaxed mb-3">
                {item.answer_urdu?.substring(0, 100)}...
              </p>
              <div className="flex items-center gap-3 text-xs text-[#888]">
                {item.source && (
                  <span className="flex items-center gap-1">
                    📚 {item.source}
                  </span>
                )}
                {item.fatwa_number && (
                  <span className="flex items-center gap-1">
                    🔖 فتوی نمبر: {item.fatwa_number}
                  </span>
                )}
              </div>
            </a>
          ))}
        </section>
      )}

      {/* No Results + AI Answer */}
      {!loading && searched && results.length === 0 && (
        <section className="text-center fade-in">
          {aiLoading ? (
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="shimmer h-6 w-1/2 mx-auto rounded mb-3"></div>
              <div className="shimmer h-4 w-3/4 mx-auto rounded mb-2"></div>
              <div className="shimmer h-4 w-2/3 mx-auto rounded"></div>
              <p className="text-[#888] mt-4 text-sm">AI سے جواب حاصل کیا جا رہا ہے...</p>
            </div>
          ) : aiAnswer ? (
            <div className="bg-white rounded-xl p-8 shadow-sm border-2 border-[#FF6B35]/20">
              <div className="mb-4">
                <span className="ai-badge">🤖 یہ AI کا جواب ہے</span>
              </div>
              <div
                className="text-right leading-loose text-[#333] mb-6 whitespace-pre-wrap"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
              >
                {aiAnswer}
              </div>
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-[#888] mb-3">
                  ⚠️ یہ AI کا تخمینی جواب ہے۔ مستند فتوی کے لیے کسی عالم سے رجوع کریں۔
                </p>
                <a
                  href="/submit"
                  className="inline-block bg-[#1B4332] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#2D6A4F] transition-colors no-underline"
                >
                  ✉️ اپنا سوال بھیجیں
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <p className="text-5xl mb-4">📭</p>
              <p className="text-lg text-[#555] mb-4">
                کوئی نتیجہ نہیں ملا
              </p>
              <a
                href="/submit"
                className="inline-block bg-[#1B4332] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#2D6A4F] transition-colors no-underline"
              >
                ✉️ اپنا سوال بھیجیں
              </a>
            </div>
          )}
        </section>
      )}

      {/* Default State - no search yet */}
      {!searched && (
        <section className="text-center py-8 fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1B4332]/10">
              <p className="text-3xl mb-3">📖</p>
              <h3 className="text-[#1B4332] font-bold mb-2">مستند فتاوی</h3>
              <p className="text-sm text-[#555]">معتبر دارالافتاء سے تصدیق شدہ جوابات</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1B4332]/10">
              <p className="text-3xl mb-3">🔍</p>
              <h3 className="text-[#1B4332] font-bold mb-2">آسان تلاش</h3>
              <p className="text-sm text-[#555]">اردو یا رومن اردو میں تلاش کریں</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#1B4332]/10">
              <p className="text-3xl mb-3">🤖</p>
              <h3 className="text-[#1B4332] font-bold mb-2">AI معاون</h3>
              <p className="text-sm text-[#555]">جب جواب موجود نہ ہو تو AI تخمینی جواب دے</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
