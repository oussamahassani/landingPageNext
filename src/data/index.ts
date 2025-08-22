import { First, Second, Third, Fourth, Fifth } from '@/icons/ApproachIcons';

export const NAV_ITEMS = [
  {
    title: 'الرئيسية',
    href: 'main',
  },
  {
    title: 'من نحن',
    href: 'about',
  },
  {
    title: 'الخدمات',
    href: 'services',
  },
  {
    title: 'المنهجية',
    href: 'approach',
  },
  {
    title: 'اتصل بنا',
    href: 'contact',
  },
];

export const CARDS = [
  {
    title: 'التصميم',
    description:
      'لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة النشر والطباعة، ويُعتبر المعيار للنصوص التجريبية منذ القرن الخامس عشر.',
    services: [
      ['تطبيق ويب', 'الهوية البصرية'],
      ['تطبيق جوال', 'تصميم الشعار'],
    ],
    number: '01.',
    classes: '',
  },
  {
    title: 'تطوير الويب الكامل',
    description:
      'لوريم إيبسوم هو ببساطة نص شكلي يُستخدم لتقديم نموذج بصري لمحتوى مستقبلي، يُستخدم على نطاق واسع منذ عقود.',
    services: [
      ['متجر إلكتروني', 'تطبيق ويب'],
      ['نظام إدارة محتوى', 'تطوير API'],
    ],
    number: '02.',
    classes: 'border-t border-gray-1/50',
  },
  {
    title: 'تطوير تطبيقات الجوال',
    description:
      'نقوم بتصميم وتطوير تطبيقات Android وiOS عالية الأداء، تلبي احتياجات السوق وتمنح المستخدم تجربة سلسة.',
    services: [['أندرويد', 'iOS']],
    number: '03.',
    classes: 'border-t border-gray-1/50',
  },
];

export const APPROACH_CARDS = [
  {
    icon: First,
    title: 'الاستشارة',
    description:
      'نستمع بعناية لأفكار ومتطلبات العميل، ثم نشارك رؤيتنا، ومن خلال هذا التبادل نصل إلى اتفاق مشترك.',
  },
  {
    icon: Second,
    title: 'مراجعة مشتركة',
    description:
      'نبدأ في تصميم المشروع، وبعد الانتهاء نجري مراجعة مشتركة مع العميل لتقديم ملاحظاته وإجراء التعديلات اللازمة.',
  },
  {
    icon: Third,
    title: 'التطوير',
    description: 'بعد اعتماد التصميم، ننتقل إلى مرحلة تطوير المنتج البرمجي بشكل فعلي.',
  },
  {
    icon: Fourth,
    title: 'الاختبار',
    description:
      'بعد الانتهاء من التطوير، نُجري اختبارات شاملة لكل جزء من النظام، وندعو العميل لاختباره بنفسه.',
  },
  {
    icon: Fifth,
    title: 'النتيجة النهائية',
    description:
      'نقوم بتسليم المنتج النهائي الجاهز للاستخدام، متوافق مع أعلى معايير الجودة والأداء وملبيًا لتطلعات العميل.',
  },
];

export const RADIO_FIELDS = [
  {
    title: 'ما نوع الخدمات التي تحتاجها؟',
    classes: 'mr-[2.25vw]',
    radioArray: [
      { name: 'تصميم / هوية بصرية', value: 'design/branding' },
      { name: 'تطوير الويب', value: 'web-dev' },
      { name: 'تطوير تطبيقات الجوال', value: 'mobile-dev' },
      { name: 'جميع ما سبق', value: 'all-types' },
      { name: 'أخرى', value: 'other-service' },
    ],
    formKey: '_service',
  },
  {
    title: 'ما هي ميزانيتك المتوقعة؟',
    classes: '',
    radioArray: [
      { name: '$2000 - $4000', value: '2-4' },
      { name: '$4000 - $8000', value: '4-8' },
      { name: '$8000 - $10000', value: '8-10' },
      { name: 'أكثر من $10000', value: '10+' },
    ],
    formKey: '_budget',
  },
  {
    title: 'كم عدد الصفحات المتوقع للمشروع؟',
    classes: 'mr-[2.25vw]',
    radioArray: [
      { name: 'أقل من 5 صفحات', value: '<5' },
      { name: 'من 6 إلى 10 صفحات', value: '6-10' },
      { name: 'من 11 إلى 20 صفحة', value: '11-20' },
      { name: 'أكثر من 20 صفحة', value: '20+' },
    ],
    formKey: '_pages',
  },
  {
    title: 'ما مدى سرعة احتياجك للمشروع؟',
    classes: '',
    radioArray: [
      { name: 'بأسرع وقت ممكن', value: 'max-fast' },
      { name: 'أولوية عالية', value: 'high-prio' },
      { name: 'الوقت الطبيعي المعتاد', value: 'regular' },
      { name: 'لا يوجد استعجال', value: 'take-your-time' },
    ],
    formKey: '_quickness',
  },
];

export const INPUT_FIELDS = [
  {
    label: 'الاسم الكامل',
    name: 'first',
    classes: 'inline-block !w-[calc(50%-2vw)] mr-[4vw]',
    required: true,
  },
  {
    label: 'رقم الهاتف',
    name: 'phone',
    classes: 'inline-block !w-[calc(50%-2vw)]',
    type: 'number',
    required: true,
  },
  {
    label: 'البريد الإلكتروني',
    name: 'email',
    classes: '',
    type: 'email',
  },
  {
    label: 'اسم الشركة',
    name: 'company',
    classes: '',
    required: true,
  },
  {
    label: 'رابط موقع الشركة',
    name: 'websiteUrl',
    classes: '',
  },
];

export const BOOK_FORM_DEFAULT_STATE = {
  _service: null,
  _budget: null,
  _pages: null,
  _quickness: null,

  first: '',
  phone: '',
  email: '',
  company: '',
  websiteUrl: '',
  message: '',
};
