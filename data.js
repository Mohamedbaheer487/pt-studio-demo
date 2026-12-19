/* PT Studio (Maadi) - demo content. English opens first.
   Photos: PT Studio's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'pt', lang: 'en',
 name: { ar: 'بي تي ستوديو', en: 'PT Studio' }, sub: { ar: 'جيم تدريب شخصي · المعادي', en: 'Personal training · Maadi' },
 title: { ar: 'بي تي ستوديو | جيم تدريب شخصي في المعادي', en: 'PT Studio | Personal training gym in Maadi' },
 phone: '01100206939', phoneShow: '011 0020 6939', wa: '201100206939',
 soc: [['Instagram', 'https://www.instagram.com/pt_studio_egypt'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=PT+Studio+Maadi']],
 rating: '4.6', ratingTxt: { ar: '97 تقييمًا على جوجل', en: '97 Google reviews' },
 stats: [{ v: '4.6', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '1:1', ar: 'مدرب ليك', en: 'coach to you' }, { v: '7:30', ar: 'بنفتح الصبح', en: 'we open (AM)' }, { v: '0', ar: 'زحمة', en: 'crowds' }],
 marquee: { ar: ['تدريب شخصي', 'خسارة وزن', 'بناء عضل', 'مرونة', 'قوة', 'بدون زحمة', 'نظيف دايمًا', 'المعادي'], en: ['Personal training', 'Weight loss', 'Muscle', 'Mobility', 'Strength', 'No crowds', 'Always clean', 'Maadi'] },
 hero: { v: ['gym', 'reformer', 'stretch'], cap: [{ ar: 'مدرب معاك', en: 'Coach by your side' }, { ar: 'أجهزة كاملة', en: 'Well equipped' }, { ar: 'مرونة وحركة', en: 'Move better' }] },
 cats: [{ id: 'pt', ar: 'التدريب الشخصي', en: 'Personal training' }, { id: 'more', ar: 'برامج أكتر', en: 'More programs' }],
 services: [
  { id: 'pt1', cat: 'pt', v: 'train', ar: 'تدريب شخصي 1 لـ 1', en: '1-to-1 personal training', dAr: 'مدرب معاك طول الحصة، يعلمك الأجهزة ويظبط التمرين على هدفك.', dEn: 'A coach with you the whole session, teaching the machines and shaping every workout around your goal.', meta: [{ ar: '60 دقيقة', en: '60 min' }], incAr: ['تقييم في الأول', 'برنامج مكتوب', 'متابعة التقدم'], incEn: ['Assessment first', 'Written program', 'Progress tracking'] },
  { id: 'loss', cat: 'pt', v: 'exer', ar: 'برنامج خسارة وزن', en: 'Weight-loss program', dAr: 'تمارين وكارديو ونصايح أكل بسيطة، بخطة واضحة لكل أسبوع.', dEn: 'Training, cardio and simple food tips, with a clear plan for every week.', meta: [{ ar: '12 أسبوع', en: '12 weeks' }], incAr: ['قياسات كل أسبوعين', 'خطة أكل بسيطة', 'متابعة على واتساب'], incEn: ['Measurements every 2 weeks', 'Simple meal guide', 'WhatsApp check-ins'] },
  { id: 'muscle', cat: 'pt', v: 'gym', ar: 'قوة وبناء عضل', en: 'Strength & muscle', dAr: 'تقنية صح وأوزان بتزيد بأمان، علشان تبني قوة حقيقية.', dEn: 'Correct technique and safely rising weights, so you build real strength.', meta: [{ ar: 'لكل المستويات', en: 'All levels' }], incAr: ['تعليم التكنيك', 'زيادة تدريجية', 'برنامج مكتوب'], incEn: ['Technique coaching', 'Progressive load', 'Written program'] },
  { id: 'mob', cat: 'more', v: 'stretch', ar: 'مرونة وحركة', en: 'Mobility & stretching', dAr: 'لظهر أريح ومفاصل أخف، خصوصًا لو قاعد على مكتب طول اليوم.', dEn: 'For an easier back and lighter joints, especially if you sit at a desk all day.', meta: [{ ar: '45 دقيقة', en: '45 min' }], incAr: ['تقييم الحركة', 'إطالات', 'تمارين للبيت'], incEn: ['Movement check', 'Stretching', 'Home routine'] },
  { id: 'women', cat: 'more', v: 'yoga', ar: 'تدريب للسيدات', en: 'Training for women', dAr: 'حصص بخصوصية وراحة، بتمارين تناسب أهدافك.', dEn: 'Private, comfortable sessions with training that fits your goals.', meta: [{ ar: 'بالحجز', en: 'By booking' }], incAr: ['خصوصية', 'تمارين قوة وشد', 'متابعة'], incEn: ['Privacy', 'Strength and toning', 'Follow-up'] },
  { id: 'small', cat: 'more', v: 'ball', ar: 'مجموعات صغيرة', en: 'Small groups', dAr: 'تمرن مع صحابك في مجموعة صغيرة مع مدرب.', dEn: 'Train with friends in a small group with a coach.', meta: [{ ar: '2–4 أشخاص', en: '2–4 people' }], incAr: ['مدرب للمجموعة', 'جو حماسي', 'مواعيد ثابتة'], incEn: ['Coach for the group', 'Fun energy', 'Fixed times'] }
 ],
 works: [
  { v: 'train', ar: 'التدريب', en: 'Training', sAr: 'مدرب جنبك', sEn: 'Coach beside you' },
  { v: 'reformer', ar: 'الأجهزة', en: 'Equipment', sAr: 'كل اللي تحتاجه', sEn: 'All you need' },
  { v: 'stretch', ar: 'المرونة', en: 'Mobility', sAr: 'جسم أخف', sEn: 'Feel lighter' },
  { v: 'class', ar: 'المجموعات', en: 'Groups', sAr: 'مع صحابك', sEn: 'With friends' },
  { v: 'exer', ar: 'التقدم', en: 'Progress', sAr: 'أسبوع ورا أسبوع', sEn: 'Week by week' },
  { v: 'ball', ar: 'الثبات', en: 'Core', sAr: 'قوة من جوه', sEn: 'Strength inside' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'بي تي ستوديو', en: 'PT Studio' }, { img: 'media/g1.jpg' }, { img: 'media/g2.jpg', ar: 'الأجهزة', en: 'Equipment' }, { img: 'media/g3.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g5.jpg' }, { img: 'media/g6.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g8.jpg' }],
 why: [
  { ar: 'صغير ومريح', en: 'Small and cosy', dAr: 'جيم صغير بس متجهز كويس، ومن غير زحمة.', dEn: 'Small but very well equipped, and never crowded.' },
  { ar: 'مدربين شاطرين', en: 'Skilled coaches', dAr: 'كابتن مجدي وفريق مدربين بيظبطوا التمرين على مستواك.', dEn: 'Coach Magdy and a team who adapt every workout to your level.' },
  { ar: 'نظيف وريحته حلوة', en: 'Clean, smells great', dAr: 'نظافة دايمة، وده أول حاجة زوارنا بيلاحظوها.', dEn: 'Always clean, and it is the first thing our members notice.' },
  { ar: 'هتكمل المرة دي', en: 'You will stick with it', dAr: 'أعضاؤنا بيقولوا إنهم لأول مرة يلتزموا بالتمرين شهور.', dEn: 'Members say it is the first time they stayed consistent for months.' }
 ],
 reviews: [
  { n: 'Max Kemper', native: true, en: 'PT Studio is a truly remarkable and unique place. Small and cozy but very well equipped, with a whole ensemble of competent coaching staff, and the big boss Magdi who is always ready to advise you.', ar: 'بي تي ستوديو مكان مميز جدًا. صغير ومريح بس متجهز كويس، وفيه فريق مدربين شاطر، والكبير مجدي دايمًا جاهز ينصحك.' },
  { n: 'Ning Ma', native: true, en: 'Great gym! It\'s always clean and well-maintained. The coach Magdy is professional, knowledgeable, and very supportive. Highly recommend this gym.', ar: 'جيم ممتاز! دايمًا نضيف ومتظبط. الكابتن مجدي محترف وفاهم وبيدعمك جدًا. أنصح بيه.' },
  { n: 'Jona Lai', native: true, en: 'I\'ve been working out here for nine months, which is saying something because I\'d never been consistent with my workouts. Knowledgeable trainers, great equipment and a chill atmosphere made it easy to stick with it.', ar: 'بتمرن هنا بقالي 9 شهور، وده إنجاز لأني عمري ما التزمت. مدربين فاهمين وأجهزة ممتازة وجو هادي خلوني أكمل.' },
  { n: 'Akram Hussein', native: true, en: 'A great place for anyone who wants to train without crowds. Very clean, smells great, and has friendly, supportive coaches.', ar: 'مكان ممتاز لأي حد عايز يتمرن من غير زحمة. نضيف جدًا وريحته حلوة والمدربين لطاف وبيساعدوا.' }
 ],
 visit: { addr: { ar: 'شارع 214، سرايات المعادي الغربية، المعادي', en: 'Street 214, Maadi Sarayat El Gharbeya, Maadi, Cairo' }, hours: { ar: 'السبت للخميس 7:30 ص – 10 م · الجمعة 10 ص – 10 م', en: 'Sat–Thu 7:30 AM – 10 PM · Fri 10 AM – 10 PM' }, map: 'https://www.google.com/maps/search/?api=1&query=PT+Studio+Maadi', q: '29.9608419,31.2743008' },
 form: {
  svcLabel: { ar: 'مهتم بإيه؟', en: 'What are you interested in?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'يوم الحصة التجريبية', en: 'Trial session day' },
   { k: 'time', type: 'times', opts: ['07:30', '09:00', '11:00', '13:00', '16:00', '18:00', '19:30', '21:00'], ar: 'الساعة', en: 'Time' },
   { k: 'goal', type: 'select', ar: 'هدفك', en: 'Your goal', opts: [{ v: 'loss', ar: 'خسارة وزن', en: 'Lose weight' }, { v: 'muscle', ar: 'قوة وعضل', en: 'Build strength' }, { v: 'mob', ar: 'مرونة وظهر', en: 'Mobility / back' }, { v: 'fit', ar: 'لياقة عامة', en: 'General fitness' }] }
  ]
 },
 T: {
  ar: {
   slogan: 'جيم تدريب شخصي في المعادي', navFeat: 'خطتك', navBook: 'حصة تجريبية',
   heroKick: 'تدريب شخصي · المعادي', heroTitle: 'مدرب ليك، <em>ومن غير زحمة.</em>', heroSub: 'جيم صغير ونضيف ومتجهز، ومدربين بيظبطوا كل تمرين على هدفك. اعرف خطتك في دقيقة واحجز حصة تقييم مجانية.',
   heroCta: 'اعرف خطتك', heroCta2: 'البرامج',
   svKick: 'البرامج', svTitle: 'تمرين على <em>مقاسك.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'جوه الجيم', wkTitle: 'كل تمرينة <em>بهدف.</em>',
   glKick: 'من الجيم', glTitle: 'صور حقيقية <em>من بي تي ستوديو.</em>',
   whyKick: 'ليه بي تي ستوديو', whyTitle: 'المكان اللي <em>هتكمل فيه.</em>',
   rvKick: 'آراء الأعضاء', rvTitle: '4.6 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'حصة تقييم مجانية، <em>وبعدها تقرر.</em>', bkSub: 'اختار اليوم والساعة ونأكدلك على واتساب.',
   st1: 'اختار هدفك والميعاد', st2: 'يوصلك تأكيد على واتساب', st3: 'تعال اتقيّم وابدأ',
   fNotesPh: 'أي إصابة أو حاجة لازم المدرب يعرفها',
   viKick: 'العنوان', viTitle: 'في قلب <em>المعادي.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة بي تي ستوديو على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Personal training gym in Maadi', navFeat: 'Your plan', navBook: 'Free trial',
   heroKick: 'Personal training · Maadi', heroTitle: 'Your own coach. <em>No crowds.</em>', heroSub: 'A small, spotless, well equipped gym with coaches who shape every workout around your goal. Get your plan in a minute and book a free assessment.',
   heroCta: 'Get your plan', heroCta2: 'Programs',
   svKick: 'Programs', svTitle: 'Training made <em>for you.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'Inside the gym', wkTitle: 'Every rep <em>has a reason.</em>',
   glKick: 'From the gym', glTitle: 'Real photos <em>from PT Studio.</em>',
   whyKick: 'Why PT Studio', whyTitle: 'The gym you will <em>actually stick with.</em>',
   rvKick: 'Reviews', rvTitle: '4.6 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'A free assessment, <em>then you decide.</em>', bkSub: 'Pick a day and time and we confirm on WhatsApp.',
   st1: 'Pick your goal and time', st2: 'Get a WhatsApp confirmation', st3: 'Get assessed and start',
   fNotesPh: 'Any injury or anything your coach should know',
   viKick: 'Address', viTitle: 'In the heart of <em>Maadi.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from PT Studio\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'PT', start: 100, money: false,
  item: { ar: 'عضو', en: 'member' },
  flow: [{ id: 'new', ar: 'مهتم', en: 'Lead' }, { id: 'trial', ar: 'حصة تجريبية', en: 'Trial booked' }, { id: 'active', ar: 'مشترك', en: 'Active member' }, { id: 'done', ar: 'خلص الاشتراك', en: 'Plan finished' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'ما كملش', en: 'Did not join' },
  kpi: ['new', 'trial', 'active'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'حصص النهارده' : 'Sessions today', I.filter(j => j.date === DB.off(0) && j.status !== 'lost').length]],
  sources: ['website', 'instagram', 'whatsapp', 'google', 'referral', 'walkin', 'repeat'],
  fields: [
   { k: 'goal', type: 'select', ar: 'الهدف', en: 'Goal', card: true, opts: [{ v: 'loss', ar: 'خسارة وزن', en: 'Lose weight' }, { v: 'muscle', ar: 'قوة وعضل', en: 'Strength' }, { v: 'mob', ar: 'مرونة', en: 'Mobility' }, { v: 'fit', ar: 'لياقة', en: 'Fitness' }] },
   { k: 'coach', type: 'select', ar: 'المدرب', en: 'Coach', card: true, opts: [{ v: 'magdy', ar: 'كابتن مجدي', en: 'Coach Magdy' }, { v: 'c2', ar: 'مدرب 2', en: 'Coach 2' }, { v: 'c3', ar: 'مدربة', en: 'Female coach' }] },
   { k: 'weight', ar: 'الوزن (البداية ← الآن)', en: 'Weight (start → now)' },
   { k: 'injury', ar: 'إصابات', en: 'Injuries', full: true },
   { k: 'days', grp: 'cust', ar: 'أيام التمرين', en: 'Training days' }
  ],
  blank: { coach: 'magdy', goal: 'fit', source: 'instagram' },
  custCol: 'days',
  line: (j, h) => h.fv(j, 'goal') + (j.coach ? ' · ' + h.fv(j, 'coach') : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الحصة التجريبية', en: 'Confirm trial', text: `أهلًا ${j.name}، حصتك التجريبية في بي تي ستوديو ${h.fmtD(j.date)} الساعة ${j.time || ''} مع ${h.fv(j, 'coach')}. هات لبس رياضي وزجاجة مية.` },
   { ar: 'تحفيز', en: 'Motivation', text: `أهلًا ${j.name}، أسبوع ممتاز! كمّل وإحنا معاك. ميعادك الجاي ${h.fmtD(j.date)}.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm trial', text: `Hi ${j.name}, your free trial at PT Studio is ${h.fmtD(j.date)} at ${j.time || ''} with ${h.fv(j, 'coach')}. Bring sportswear and a water bottle.` },
   { ar: 'تحفيز', en: 'Motivation', text: `Hi ${j.name}, great week! Keep going, we are with you. Your next session is ${h.fmtD(j.date)}.` }
  ],
  follow: { days: 7, ar: 'متابعة بعد الحصة التجريبية', en: 'After-trial follow-up', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, how did your body feel after the session at PT Studio? Shall we set your weekly training days?` : `أهلًا ${j.name}، جسمك عامل إيه بعد الحصة في بي تي ستوديو؟ نحددلك أيام التمرين في الأسبوع؟` },
  print: { ar: 'كارت العضو', en: 'Member card' },
  T: {
   ar: { newItem: '+ عضو جديد', v_board: 'الأعضاء', s_board: 'من الاهتمام للاشتراك', v_agenda: 'جدول الحصص', s_agenda: 'الحصص بالساعة والمدرب', v_cust: 'كل الأعضاء', v_follow: 'المتابعة', bySvc: 'البرامج الأكثر طلبًا', d_info: 'التدريب' },
   en: { newItem: '+ New member', v_board: 'Members', s_board: 'From lead to member', v_agenda: 'Session plan', s_agenda: 'Sessions by time and coach', v_cust: 'All members', d_info: 'Training' }
  },
  seed: [
   { name: 'Jonas Weber', phone: '01011223344', services: ['pt1', 'muscle'], d: 0, time: '07:30', status: 'active', goal: 'muscle', coach: 'magdy', weight: '74 → 77 kg', days: 'Sun, Tue, Thu', source: 'google' },
   { name: 'Maha Kamel', phone: '01122334455', services: ['loss'], d: 0, time: '18:00', status: 'active', goal: 'loss', coach: 'c3', weight: '82 → 71 kg', days: 'Sat, Mon, Wed', source: 'referral' },
   { name: 'Max Bauer', phone: '01233445566', services: ['pt1'], d: 0, time: '19:30', status: 'active', goal: 'fit', coach: 'magdy', days: 'Mon, Thu', source: 'walkin' },
   { name: 'Salma Fouad', phone: '01544556677', services: ['mob'], d: 1, time: '09:00', status: 'trial', goal: 'mob', coach: 'c2', injury: 'Lower back pain from desk work', source: 'website' },
   { name: 'Akram Tawfik', phone: '01066778899', services: ['muscle'], d: 1, time: '21:00', status: 'trial', goal: 'muscle', coach: 'magdy', source: 'instagram' },
   { name: 'Nada Samir', phone: '01277889900', services: ['women', 'loss'], d: 0, status: 'new', goal: 'loss', coach: 'c3', source: 'instagram' },
   { name: 'Omar Zaki', phone: '01188990011', services: ['small'], d: 2, time: '16:00', status: 'new', goal: 'fit', source: 'whatsapp', notes: 'Group of 3 friends' },
   { name: 'Lin Zhou', phone: '01099001122', services: ['pt1'], d: -9, time: '11:00', status: 'done', goal: 'fit', coach: 'magdy', source: 'google' },
   { name: 'Tarek Adel', phone: '01200112233', services: ['loss'], d: -8, time: '18:00', status: 'done', goal: 'loss', coach: 'c2', source: 'referral' },
   { name: 'Rana Mostafa', phone: '01511223344', services: ['mob'], d: -3, status: 'lost', goal: 'mob', source: 'website' }
  ]
 }
};
