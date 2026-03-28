// Seed script for initial masail data
// Run: node scripts/seed.js

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey || supabaseServiceKey === 'your_service_key_here') {
  console.error('❌ Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const seedMasail = [
  {
    question_urdu: 'نماز میں موبائل کی آواز آنے کا حکم',
    question_roman: 'namaz mein mobile ki awaaz aane ka hukum',
    answer_urdu: 'اگر نماز میں موبائل بجے تو نماز نہیں ٹوٹتی، لیکن بند کر لینا بہتر ہے',
    category: 'نماز',
    source: 'دارالافتاء دیوبند',
    keywords: 'نماز موبائل فون رنگ ٹون namaz mobile phone',
  },
  {
    question_urdu: 'چوری کی بجلی سے عبادت کا حکم',
    question_roman: 'chori ki bijli se ibadat ka hukum',
    answer_urdu: 'چوری کرنا قانوناً جرم اور شرعاً حرام ہے، ایسی بجلی سے عبادت مکروہ ہوگی',
    category: 'متفرق',
    source: 'دارالافتاء دیوبند',
    keywords: 'بجلی چوری عبادت حرام bijli chori ibadat',
  },
  {
    question_urdu: 'بیوی کا شوہر کی اجازت کے بغیر روزہ رکھنا',
    question_roman: 'biwi ka shohar ki ijazat ke baghair roza rakhna',
    answer_urdu: 'نفلی روزے کے لیے شوہر کی اجازت ضروری ہے، فرض روزے کے لیے نہیں',
    category: 'روزہ',
    source: 'دارالافتاء دیوبند',
    keywords: 'روزہ بیوی شوہر اجازت نفل فرض roza wife husband permission',
  },
  {
    question_urdu: 'زکوٰة کا نصاب کیا ہے',
    question_roman: 'zakat ka nisab kya hai',
    answer_urdu: 'ساڑھے سات تولہ سونا یا ساڑھے باون تولہ چاندی یا اس کے برابر رقم',
    category: 'زکوٰة',
    source: 'دارالافتاء دیوبند',
    keywords: 'زکوٰة نصاب سونا چاندی zakat nisab gold silver',
  },
  {
    question_urdu: 'طلاق کے بعد عدت کا وقت',
    question_roman: 'talaq ke baad iddat ka waqt',
    answer_urdu: 'طلاق کے بعد تین حیض تک عدت ہے، حاملہ کے لیے وضع حمل تک',
    category: 'طلاق',
    source: 'دارالافتاء دیوبند',
    keywords: 'طلاق عدت حیض حاملہ talaq iddat divorce',
  },
];

const pendingQuestionsSchema = `
CREATE TABLE IF NOT EXISTS pending_questions (
  id BIGSERIAL PRIMARY KEY,
  name TEXT,
  question TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
`;

async function seed() {
  console.log('🌱 Starting seed process...\n');

  // Check if pending_questions table exists by trying to query it
  const { error: tableCheckError } = await supabase
    .from('pending_questions')
    .select('id')
    .limit(1);

  if (tableCheckError) {
    console.log('⚠️  pending_questions table may not exist. Please create it in Supabase SQL Editor:');
    console.log(pendingQuestionsSchema);
    console.log('');
  } else {
    console.log('✅ pending_questions table exists\n');
  }

  // Check existing masail count
  const { count } = await supabase
    .from('masail')
    .select('*', { count: 'exact', head: true });

  if (count > 0) {
    console.log(`ℹ️  masail table already has ${count} records.`);
    console.log('   Skipping seed to avoid duplicates.\n');
    console.log('   To force seed, delete existing records first.\n');
    return;
  }

  // Insert seed data
  const { data, error } = await supabase
    .from('masail')
    .insert(seedMasail)
    .select();

  if (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }

  console.log(`✅ Successfully seeded ${data.length} masail records:\n`);
  data.forEach((item, i) => {
    console.log(`   ${i + 1}. ${item.question_urdu}`);
  });
  console.log('\n🎉 Seed complete!');
}

seed().catch(console.error);
