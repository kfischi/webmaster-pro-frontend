// Presentation slides content for WebMaster Pro
// Each slide declares a `layout` which maps to a renderer in page.js

export const slides = [
  {
    layout: 'title',
    icon: '🚀',
    title: 'WebMaster Pro',
    subtitle: 'פלטפורמת בניית אתרים מתקדמת עם בינה מלאכותית',
    tagline: 'The Future of Web Building',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    layout: 'content',
    eyebrow: 'הבעיה',
    title: 'בניית אתר איכותי היא תהליך ארוך ויקר',
    body: 'בעלי עסקים מבזבזים שבועות ועשרות אלפי שקלים על בניית אתר שיגיע לרמה מקצועית. התהליך מסורבל, דורש ידע טכני, ותלוי בזמינות של מתכנתים ומעצבים.',
    background: 'linear-gradient(135deg, #2c3e50 0%, #4a6073 100%)',
  },
  {
    layout: 'content',
    eyebrow: 'הפתרון',
    title: 'אתר מקצועי בדקות - לא בשבועות',
    body: 'WebMaster Pro משלב 500+ תבניות מקצועיות, עריכה ויזואלית חלקה, ובינה מלאכותית שיוצרת עבורכם תוכן מותאם אישית. הכל במקום אחד, ללא צורך בידע תכנותי.',
    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
  },
  {
    layout: 'features',
    title: 'מה מייחד אותנו',
    background: 'linear-gradient(135deg, #4776E6 0%, #8E54E9 100%)',
    items: [
      {
        icon: '🎨',
        title: '500+ תבניות',
        description: 'עיצובים מקצועיים לכל תחום - יופי, ספורט, חינוך, משפטים ועוד',
      },
      {
        icon: '🤖',
        title: 'AI מתקדם',
        description: 'GPT-4 מייצר עבורכם תוכן שיווקי מדויק לעסק שלכם',
      },
      {
        icon: '⚡',
        title: 'ביצועים מעולים',
        description: 'טעינה מהירה, ציון 100 ב-SEO, וחוויית משתמש חלקה',
      },
      {
        icon: '📱',
        title: 'רספונסיבי מלא',
        description: 'נראה מעולה על מחשב, טאבלט ונייד - אוטומטית',
      },
      {
        icon: '🔒',
        title: 'אבטחה מתקדמת',
        description: 'HTTPS, CSP ובקרת גישה מקצה לקצה',
      },
      {
        icon: '🌐',
        title: 'רב-לשוני',
        description: 'תמיכה מלאה בעברית, אנגלית, ערבית ו-20+ שפות נוספות',
      },
    ],
  },
  {
    layout: 'stats',
    title: 'המספרים מדברים בעד עצמם',
    background: 'linear-gradient(135deg, #1a2980 0%, #26d0ce 100%)',
    stats: [
      { value: '500+', label: 'תבניות מוכנות' },
      { value: '10K+', label: 'אתרים פעילים' },
      { value: '<3 דק׳', label: 'זמן הקמה' },
      { value: '100/100', label: 'ציון SEO' },
    ],
  },
  {
    layout: 'steps',
    title: 'איך זה עובד?',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    steps: [
      {
        title: 'בחרו תבנית',
        description: 'עברו על גלריית התבניות ובחרו את זו שמתאימה לעסק שלכם',
      },
      {
        title: 'ערכו ועצבו',
        description: 'השתמשו בעורך הוויזואלי וב-AI כדי להתאים הכל לעצמכם',
      },
      {
        title: 'פרסמו באינטרנט',
        description: 'לחצו על כפתור הפרסום והאתר שלכם עולה לאוויר מיד',
      },
    ],
  },
  {
    layout: 'content',
    eyebrow: 'טכנולוגיה',
    title: 'בנוי על המחסנית הטכנולוגית המתקדמת ביותר',
    body: 'Next.js 14, React 18, Tailwind CSS, Framer Motion ו-GPT-4. כל אתר נבנה עם best practices של ארכיטקטורה מודרנית, ביצועים ואבטחה.',
    background: 'linear-gradient(135deg, #0f2027 0%, #2c5364 100%)',
  },
  {
    layout: 'quote',
    quote: 'תוך שלוש דקות היה לי אתר מקצועי שנראה טוב יותר מזה שמתכנת בנה לי שנה שעברה בעשרת אלפים שקל.',
    author: 'יעל כהן, בעלת סטודיו יוגה',
    background: 'linear-gradient(135deg, #654ea3 0%, #eaafc8 100%)',
  },
  {
    layout: 'features',
    title: 'תבניות לכל תחום',
    background: 'linear-gradient(135deg, #8360c3 0%, #2ebf91 100%)',
    items: [
      { icon: '💇‍♂️', title: 'יופי ואסתטיקה', description: 'מספרות, קליניקות, סטודיו יופי' },
      { icon: '💪', title: 'ספורט וכושר', description: 'חדרי כושר, מאמנים אישיים, יוגה' },
      { icon: '⚖️', title: 'משפטים ועסקים', description: 'עורכי דין, רואי חשבון, יועצים' },
      { icon: '📚', title: 'חינוך', description: 'מורים פרטיים, קורסים, מכללות' },
      { icon: '🧘‍♀️', title: 'בריאות', description: 'פסיכולוגים, מטפלים, רופאים' },
      { icon: '🍽️', title: 'מזון ומסעדנות', description: 'מסעדות, בתי קפה, שפים' },
    ],
  },
  {
    layout: 'content',
    eyebrow: 'מחירים',
    title: 'מחיר שלא יעצור אתכם',
    body: 'מסלול Starter חינמי לחלוטין, מסלול Pro ב-49₪ לחודש, ו-Business ב-199₪ לחודש עם כל הפיצ׳רים המתקדמים. ללא עמלות נסתרות, ללא הפתעות.',
    background: 'linear-gradient(135deg, #fc5c7d 0%, #6a82fb 100%)',
  },
  {
    layout: 'cta',
    icon: '✨',
    title: 'מוכנים להתחיל?',
    subtitle: 'הצטרפו לאלפי עסקים שכבר בנו את האתר שלהם עם WebMaster Pro',
    cta: { label: '🚀 נסו חינם עכשיו', href: '/templates' },
    contact: ['📧 info@webmaster-pro.co.il', '📱 050-123-4567', '🌐 webmaster-pro.co.il'],
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
];
