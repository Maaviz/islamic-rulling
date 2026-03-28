'use client';

export default function DetailClient({ masail, related }) {
  const shareText = `سوال: ${masail.question_urdu}\n\nجواب: ${masail.answer_urdu?.substring(0, 200)}...\n\nمکمل جواب کے لیے: ${typeof window !== 'undefined' ? window.location.href : ''}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="rtl">
      {/* Back Button */}
      <a
        href="/"
        className="inline-flex items-center gap-2 text-[#1B4332] font-bold mb-6 hover:text-[#2D6A4F] transition-colors no-underline"
      >
        → واپس جائیں
      </a>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-[#1B4332]/10 overflow-hidden fade-in">
        {/* Question Header */}
        <div className="bg-gradient-to-l from-[#1B4332] to-[#2D6A4F] px-8 py-6">
          <div className="flex items-start gap-3">
            <span className="text-3xl">❓</span>
            <h1
              className="text-xl font-bold text-white leading-relaxed"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              {masail.question_urdu}
            </h1>
          </div>
        </div>

        {/* Answer Section */}
        <div className="px-8 py-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📝</span>
            <h2
              className="text-lg font-bold text-[#1B4332]"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              جواب
            </h2>
          </div>
          <div
            className="text-[#333] leading-loose text-lg whitespace-pre-wrap border-r-4 border-[#D4AF37] pr-6"
            style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
          >
            {masail.answer_urdu}
          </div>
        </div>

        {/* Meta Info */}
        <div className="px-8 py-4 bg-[#FAFAFA] border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {masail.category && (
              <span className="category-badge">
                {masail.category}
              </span>
            )}
            {masail.source && (
              <span className="flex items-center gap-1 text-[#555]">
                📚 ماخذ: {masail.source}
              </span>
            )}
            {masail.fatwa_number && (
              <span className="flex items-center gap-1 text-[#555]">
                🔖 فتوی نمبر: {masail.fatwa_number}
              </span>
            )}
          </div>
        </div>

        {/* Share Section */}
        <div className="px-8 py-4 border-t border-gray-200 flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-lg font-bold hover:bg-[#1DA851] transition-colors no-underline text-sm"
          >
            واٹس ایپ پر شیئر کریں 📱
          </a>
          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                alert('لنک کاپی ہو گیا!');
              }
            }}
            className="inline-flex items-center gap-2 bg-gray-200 text-[#333] px-5 py-2.5 rounded-lg font-bold hover:bg-gray-300 transition-colors text-sm"
          >
            🔗 لنک کاپی کریں
          </button>
        </div>
      </div>

      {/* Related Questions */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2
            className="text-xl font-bold text-[#1B4332] mb-4"
            style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
          >
            متعلقہ مسائل
          </h2>
          <div className="space-y-3">
            {related.map((item) => (
              <a
                key={item.id}
                href={`/masail/${item.id}`}
                className="masail-card block bg-white rounded-xl p-5 shadow-sm border border-[#1B4332]/10 no-underline text-inherit"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className="text-[#1B4332] font-bold flex-1"
                    style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                  >
                    {item.question_urdu}
                  </h3>
                  <span className="text-[#D4AF37]">←</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
