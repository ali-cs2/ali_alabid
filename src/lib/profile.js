export function profile(t) {
  const more = [
    [
      t('NABU · Seals of Nineveh', 'نَبو · ألواح نينوى المفقودة'),
      t('Narrative game', 'لعبة قصصية'),
      'https://seals-of-nineveh.vercel.app/',
    ],
    [
      t('Mesopotamia Museum', 'متحف بلاد الرافدين'),
      t('Digital museum', 'متحف رقمي'),
      'https://mesopotamia-museum.vercel.app/',
    ],
    [
      t('Dr. Wael Ali Al-Nahhas Museum', 'متحف د. وائل علي النحاس'),
      t('Digital archive', 'أرشيف رقمي'),
      'https://dr-wael-digital-museum.vercel.app/',
    ],
  ];
  const achievements = [
    [
      t('Best Student Poster', 'أفضل ملصق طلابي'),
      t(
        'Digitalization of Cultural Heritage Conference · Cyprus, 2025',
        'مؤتمر رقمنة التراث الثقافي · قبرص، 2025',
      ),
    ],
    [
      t('Informatik Festival', 'مهرجان إنفورماتيك'),
      t(
        'Represented digital heritage and AI initiatives in Germany, 2025',
        'مثّلت مبادرات التراث الرقمي والذكاء الاصطناعي في ألمانيا، 2025',
      ),
    ],
    [
      t('AI Heritage Exhibition', 'معرض التراث والذكاء الاصطناعي'),
      t(
        'Led seven people restoring and animating 24 historical artworks.',
        'قدت فريقاً من سبعة أشخاص لترميم وتحريك 24 عملاً فنياً تاريخياً.',
      ),
    ],
    [
      t('Iraqi Innovation & Creativity Challenge', 'تحدّي العراق للابتكار والإبداع'),
      t('Eighth place nationwide', 'المركز الثامن على مستوى العراق'),
    ],
    [
      t('Archaeological Tourism Conference', 'مؤتمر السياحة الآثارية'),
      t(
        'Mentored 12 students presenting local archaeology through posters.',
        'أشرفت على 12 طالباً لعرض آثار المنطقة عبر ملصقات بحثية.',
      ),
    ],
  ];
  return { more, achievements };
}
