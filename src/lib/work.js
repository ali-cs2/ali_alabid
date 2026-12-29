// The index of a layer matches the base, body or top assembly in exhibits.js.
export function collection(ar) {
  const t = (en, arabic) => (ar ? arabic : en);
  return [
    {
      id: 'mattai',
      title: t('Mar Mattai Monastery', 'دير مار متى'),
      field: t('Digital twin', 'توأم رقمي'),
      role: t('Co-author', 'باحث مشارك'),
      copy: t(
        'We used overlapping photographs to reconstruct the monastery in 3D. The digital twin preserves a record of the site that can be studied away from the mountain.',
        'استخدمنا صوراً متداخلة لإعادة بناء الدير ثلاثي الأبعاد. يوثّق التوأم الرقمي معمار الدير ويتيح دراسته عن بُعد.',
      ),
      parts: [
        [
          t('Capture', 'التصوير'),
          t(
            'Photographs from different angles record the same stonework.',
            'توثّق الصور تفاصيل الحجر نفسه من زوايا متعددة.',
          ),
        ],
        [
          t('Reconstruct', 'إعادة البناء'),
          t(
            'Matching features across photographs gives the walls their 3D shape.',
            'تحدّد النقاط المتطابقة بين الصور شكل الجدران في الفضاء.',
          ),
        ],
        [
          t('Preserve', 'الحفظ'),
          t(
            'The digital twin brings the separate architectural details together.',
            'يجمع النموذج تفاصيل المعمار ضمن توأم رقمي واحد.',
          ),
        ],
      ],
      links: [
        [t('Read the paper', 'اقرأ البحث'), 'https://doi.org/10.18420/inf2025_60'],
        [t('Showcase', 'المعرض'), 'https://pih.education/projects'],
      ],
    },
    {
      id: 'signal',
      title: 'SmartSignal AI',
      field: t('Computer vision', 'رؤية حاسوبية'),
      role: t('Team lead · AI integration', 'قيادة الفريق ودمج الذكاء الاصطناعي'),
      copy: t(
        'I led a team of four building an adaptive traffic signal. I trained a YOLO model to estimate lane occupancy and connected its predictions to the signal controller.',
        'قدت فريقاً من أربعة أشخاص لبناء إشارة مرور متكيّفة. درّبت نموذج YOLO لتقدير إشغال المسارات وربطت نتائجه بوحدة التحكم بالإشارة.',
      ),
      parts: [
        [
          t('Controller', 'التحكم'),
          t(
            'The controller weighs lane occupancy and emergency vehicle priority.',
            'توازن وحدة التحكم بين إشغال المسارات وأولوية مركبات الطوارئ.',
          ),
        ],
        [
          t('Signal', 'الإشارة'),
          t(
            'The light timings change as demand shifts between lanes.',
            'يتغيّر توقيت الأضواء حسب كثافة السير في المسارات.',
          ),
        ],
        [
          t('Camera', 'الكاميرا'),
          t(
            'YOLO detects vehicles in frames from a live traffic camera.',
            'يرصد نموذج YOLO المركبات في صور كاميرا المرور المباشرة.',
          ),
        ],
      ],
      links: [],
    },
    {
      id: 'library',
      title: t('Al-Noor Library', 'مكتبة النور'),
      field: t('Full-stack software', 'تطوير البرمجيات'),
      role: t('Full-stack developer', 'مطوّر متكامل'),
      copy: t(
        'I built a library system in PHP and MySQL that grew from 200 books to over 5,000 indexed records. We piloted the borrowing workflow with 150 users.',
        'طوّرت نظام مكتبة بلغة PHP وقاعدة MySQL توسّع من 200 كتاب إلى أكثر من 5,000 سجل مفهرس. اختبرنا نظام الاستعارة مع 150 مستخدماً.',
      ),
      parts: [
        [
          t('Database', 'البيانات'),
          t(
            'Devices on the library network share one catalog.',
            'تتشارك أجهزة المكتبة فهرساً واحداً عبر الشبكة المحلية.',
          ),
        ],
        [
          t('NFC reader', 'قارئ NFC'),
          t('A tap identifies the borrower at the desk.', 'يتعرّف القارئ على المستعير عند تمرير البطاقة.'),
        ],
        [
          t('Books', 'الكتب'),
          t(
            'The borrowing record connects a reader to an indexed book.',
            'يربط سجل الاستعارة القارئ بالكتاب المفهرس.',
          ),
        ],
      ],
      links: [],
    },
    {
      id: 'camera',
      title: t('360° Virtual Tours', 'جولات افتراضية بزاوية ٣٦٠°'),
      field: t('Immersive media', 'تجارب غامرة'),
      role: t('Lead developer', 'المطوّر الرئيسي'),
      copy: t(
        'I built virtual walks through Al-Noor University, Mosul Museum and the Baitna Foundation. In a separate experiment, I used generated imagery to imagine ancient Babylon.',
        'طوّرت جولات في جامعة النور ومتحف الموصل ومؤسسة بيتنا. وفي تجربة منفصلة تخيّلت بابل القديمة باستخدام صور مولّدة بالذكاء الاصطناعي.',
      ),
      parts: [
        [
          t('Route', 'المسار'),
          t(
            'Each viewpoint becomes a stop on a walk through the site.',
            'تصبح كل نقطة مشاهدة محطة على مسار الجولة.',
          ),
        ],
        [
          t('Panorama', 'البانوراما'),
          t(
            'A panoramic scene lets visitors look in every direction.',
            'يتيح المشهد البانورامي للزائر النظر في كل الاتجاهات.',
          ),
        ],
        [
          t('Navigation', 'التنقّل'),
          t(
            'Linked viewpoints let visitors choose where to go next.',
            'يختار الزائر وجهته التالية عبر نقاط مترابطة.',
          ),
        ],
      ],
      links: [
        [t('Al-Noor', 'جامعة النور'), 'https://virtualtour.alnoor.edu.iq/'],
        [t('Baitna', 'بيتنا'), 'https://bytna.vercel.app/'],
        [t('Babylon', 'بابل'), 'https://babl360.vercel.app/'],
      ],
    },
    {
      id: 'city',
      title: t('Discover Mosul', 'اكتشف الموصل'),
      field: t('Tourism platform', 'منصة سياحية'),
      role: t('Content team lead', 'قائد فريق المحتوى'),
      copy: t(
        'I led 21 people collecting and checking local tourism data. We organized each landmark’s history and location so visitors could explore Mosul through its places.',
        'قدت فريقاً من 21 شخصاً لجمع البيانات السياحية وتدقيقها. نظّمنا تاريخ كل معلم وموقعه ليكتشف الزوّار الموصل من خلال أماكنها.',
      ),
      parts: [
        [
          t('Collect', 'الجمع'),
          t(
            'The team gathered records of landmarks across Mosul.',
            'جمع الفريق بيانات المعالم في أنحاء الموصل.',
          ),
        ],
        [
          t('Verify', 'التدقيق'),
          t('We checked each record and standardized its fields.', 'دقّقنا كل سجل ووحّدنا حقوله.'),
        ],
        [
          t('Explore', 'الاستكشاف'),
          t(
            'Visitors can browse the verified places in the app.',
            'يتصفّح الزوّار الأماكن الموثّقة في التطبيق.',
          ),
        ],
      ],
      links: [[t('Explore the app', 'افتح التطبيق'), 'https://yalla-mosul.web.app/']],
    },
    {
      id: 'film',
      title: t('Epic of Gilgamesh', 'ملحمة جلجامش'),
      field: t('Concept trailer', 'إعلان سينمائي تصوّري'),
      role: t('Storyboards & visual content', 'السيناريو المصوّر والمحتوى البصري'),
      copy: t(
        'I helped plan the trailer shot by shot, created and selected imagery, and worked on the rhythm of the cuts to carry the story from scene to scene.',
        'شاركت في تخطيط الإعلان لقطة بلقطة، وأعددت الصور واخترتها، وعملت على إيقاع المونتاج لربط المشاهد ببعضها.',
      ),
      parts: [
        [
          t('Storyboard', 'التخطيط'),
          t(
            'A storyboard lays out the narrative in individual shots.',
            'تقسم لوحة القصة السرد إلى لقطات منفردة.',
          ),
        ],
        [
          t('Frames', 'اللقطات'),
          t('Compositions establish a visual link between scenes.', 'يربط تكوين الصور المشاهد بصرياً.'),
        ],
        [
          t('Edit', 'المونتاج'),
          t(
            'Shot length and transitions set the trailer’s pace.',
            'يتحدّد إيقاع الإعلان بطول اللقطات وانتقالاتها.',
          ),
        ],
      ],
      links: [[t('Watch trailer', 'شاهد الإعلان'), 'https://youtu.be/04HklFVki94']],
    },
  ];
}
