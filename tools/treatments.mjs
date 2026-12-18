// Treatment pages: one Bangla page at /treatments/<slug>/ and one English page at /en/treatments/<slug>/.
// Keep the content general and accurate: no prices, no guarantees, every plan follows an examination.
export const TREATMENTS = [
  {
    slug: 'wisdom-tooth-surgery',
    img: ['case-plating-opg.webp', 1400, 695],
    showImg: false,
    bn: {
      name: 'আক্কেল দাঁতের সার্জারি',
      title: 'আক্কেল দাঁত তোলা ও সার্জারি, রংপুর | ডা. মশিউর আলম রাফি',
      desc: 'রংপুরে আক্কেল দাঁত তোলা ও আটকে থাকা (ইমপ্যাক্টেড) আক্কেল দাঁতের সার্জারি, লোকাল অ্যানেস্থেশিয়ায়। ফ্রি ডিজিটাল এক্স-রে। ডা. মশিউর আলম রাফি, ওরাল এন্ড ডেন্টাল সার্জন। সিরিয়াল: ০১৬০১-০০৪৮৮৮।',
      h1: 'রংপুরে আক্কেল দাঁতের <em>সার্জারি</em>',
      lead: 'আক্কেল দাঁত আটকে গেলে, আংশিক উঠলে বা বারবার ব্যথা ও ফোলা হলে সেটি তুলে ফেলাই অনেক সময় সবচেয়ে ভালো সমাধান। ডা. মশিউর আলম রাফি এক্স-রে দেখে দাঁতের অবস্থান বুঝে পরিকল্পনা করেন, তারপর লোকাল অ্যানেস্থেশিয়ায় দাঁতটি তোলেন।',
      sections: [
        ['কখন আক্কেল দাঁত তোলা দরকার', 'list', ['পেছনের মাড়িতে বারবার ব্যথা বা ফোলা', 'দাঁত আংশিক উঠে খাবার আটকে থাকে, মুখে দুর্গন্ধ হয়', 'আক্কেল দাঁত পাশের দাঁতে চাপ দিচ্ছে বা পাশের দাঁতে ক্ষয় হচ্ছে', 'মুখ খুলতে কষ্ট, গাল বা চোয়াল ফুলে যাওয়া', 'এক্স-রেতে দাঁত বাঁকা বা হাড়ের ভেতরে আটকে থাকা (ইমপ্যাক্টেড) দেখা গেলে']],
        ['চিকিৎসা কীভাবে হয়', 'steps', [['পরীক্ষা ও এক্স-রে', 'মুখ পরীক্ষা ও ফ্রি ডিজিটাল এক্স-রে করে দাঁতের অবস্থান, শিকড় ও নার্ভের কাছাকাছি কিনা দেখা হয়।'], ['পরিকল্পনা বুঝিয়ে বলা', 'কী করা হবে, কতক্ষণ লাগবে ও পরে কী যত্ন নিতে হবে, আগেই বুঝিয়ে বলা হয়।'], ['লোকাল অ্যানেস্থেশিয়ায় সার্জারি', 'জায়গাটি অবশ করা হয়, তাই চিকিৎসার সময় ব্যথার বদলে শুধু চাপ অনুভব হয়।'], ['ফলো-আপ', 'প্রয়োজনে সেলাই কাটা ও ক্ষত দেখার জন্য আবার আসতে বলা হয়।']]],
        ['সার্জারির পর যত্ন', 'list', ['প্রথম দিন ক্ষতস্থানে চাপ দিয়ে গজ রাখুন, বারবার থুতু ফেলবেন না', 'প্রথম ২৪ ঘণ্টা গরম খাবার, স্ট্র ও ধূমপান এড়িয়ে চলুন', 'গালের বাইরে ঠান্ডা সেঁক দিলে ফোলা কম হয়', 'দেওয়া ওষুধ নিয়ম মেনে খান', 'রক্তপাত না থামলে বা ফোলা বাড়তে থাকলে সাথে সাথে কল করুন']],
      ],
      faq: [
        ['আক্কেল দাঁত তুলতে কি ব্যথা লাগে?', 'জায়গাটি লোকাল অ্যানেস্থেশিয়ায় অবশ করা হয়, তাই চিকিৎসার সময় ব্যথার বদলে চাপ অনুভব হয়। পরে কয়েক দিন হালকা ব্যথা ও ফোলা থাকতে পারে, যার জন্য ওষুধ ও যত্নের নিয়ম দেওয়া হয়।'],
        ['আক্কেল দাঁত তুলতে খরচ কত?', 'খরচ নির্ভর করে দাঁতটি সহজে তোলা যাবে নাকি সার্জারি লাগবে তার ওপর। এক্স-রে দেখে খরচ আগেই জানিয়ে দেওয়া হয়।'],
        ['কতদিনে সেরে ওঠা যায়?', 'বেশিরভাগ রোগী দুই-তিন দিনের মধ্যে স্বাভাবিক কাজে ফিরতে পারেন। পুরো ক্ষত শুকাতে কিছুটা বেশি সময় লাগে।'],
      ],
    },
    en: {
      name: 'Wisdom Tooth Surgery',
      title: 'Wisdom Tooth Removal & Surgery in Rangpur | Dr. Mosiur Alam Rafi',
      desc: 'Wisdom tooth removal and surgery for impacted wisdom teeth in Rangpur, under local anaesthesia, with a free digital X-ray. Dr. Mosiur Alam Rafi, oral & dental surgeon. Serial: 01601-004888.',
      h1: 'Wisdom Tooth <em>Surgery</em> in Rangpur',
      lead: 'When a wisdom tooth is stuck, only partly through, or keeps causing pain and swelling, removing it is often the best answer. Dr. Mosiur Alam Rafi plans each removal from the X-ray, then removes the tooth under local anaesthesia.',
      sections: [
        ['When a wisdom tooth should come out', 'list', ['Repeated pain or swelling in the gum at the back of the mouth', 'A partly erupted tooth that traps food and causes bad breath', 'The wisdom tooth is pushing on, or causing decay in, the tooth next to it', 'Difficulty opening the mouth, or swelling of the cheek or jaw', 'An X-ray shows the tooth tilted or trapped in the bone (impacted)']],
        ['How the treatment works', 'steps', [['Examination & X-ray', 'An examination and a free digital X-ray show the position of the tooth, its roots and how close it is to the nerve.'], ['The plan, explained', 'You are told what will be done, how long it takes and how to look after it afterwards.'], ['Surgery under local anaesthesia', 'The area is numbed, so you feel pressure rather than pain during the procedure.'], ['Follow-up', 'If needed, you come back to have stitches removed and the area checked.']]],
        ['Aftercare', 'list', ['Bite on the gauze on the first day and avoid spitting repeatedly', 'Avoid hot food, straws and smoking for the first 24 hours', 'A cold pack on the outside of the cheek reduces swelling', 'Take the prescribed medicine as directed', 'Call straight away if bleeding does not stop or swelling keeps growing']],
      ],
      faq: [
        ['Does wisdom tooth removal hurt?', 'The area is numbed with local anaesthesia, so you feel pressure rather than pain during the procedure. Some soreness and swelling for a few days afterwards is normal, and you get medicine and aftercare instructions for it.'],
        ['How much does wisdom tooth removal cost?', 'It depends on whether the tooth can be removed simply or needs surgery. The cost is told after the X-ray, before treatment.'],
        ['How long is recovery?', 'Most patients are back to normal activities within two or three days. Full healing of the socket takes a little longer.'],
      ],
    },
  },
  {
    slug: 'dental-implant',
    img: ['case-implant-series.webp', 1320, 765],
    showImg: true,
    bn: {
      name: 'ডেন্টাল ইমপ্লান্ট',
      title: 'ডেন্টাল ইমপ্লান্ট, রংপুর | হারানো দাঁতের স্থায়ী সমাধান | ডা. রাফি',
      desc: 'রংপুরে ডেন্টাল ইমপ্লান্ট: হারানো দাঁতের স্থায়ী প্রতিস্থাপন। দক্ষিণ কোরিয়ায় Osstem Implant Master Course ও জাপানে IAT ইমপ্লান্ট প্রশিক্ষণপ্রাপ্ত ডা. মশিউর আলম রাফি। ফ্রি ডিজিটাল এক্স-রে। সিরিয়াল: ০১৬০১-০০৪৮৮৮।',
      h1: 'রংপুরে <em>ডেন্টাল ইমপ্লান্ট</em>',
      lead: 'ডেন্টাল ইমপ্লান্ট হলো চোয়ালের হাড়ে বসানো একটি ছোট টাইটানিয়াম স্ক্রু, যার ওপর নতুন দাঁত (ক্রাউন) বসানো হয়। এটি খোলা-পরা করতে হয় না এবং পাশের ভালো দাঁত কাটতে হয় না। ডা. মশিউর আলম রাফি দক্ষিণ কোরিয়ায় Osstem Implant Master Course এবং জাপানে IAT Implant Training সম্পন্ন করেছেন।',
      sections: [
        ['কারা ইমপ্লান্ট করাতে পারেন', 'list', ['একটি বা একাধিক দাঁত হারিয়েছেন বা তুলে ফেলতে হয়েছে', 'নড়বড়ে বা অস্বস্তিকর ডেনচার (খোলা-পরা দাঁত) নিয়ে সমস্যায় আছেন', 'ব্রিজের জন্য পাশের ভালো দাঁত কাটাতে চান না', 'চোয়ালে যথেষ্ট হাড় আছে (এক্স-রে দেখে বোঝা যায়)', 'ডায়াবেটিস থাকলে তা নিয়ন্ত্রণে রেখে অনেক ক্ষেত্রেই ইমপ্লান্ট সম্ভব']],
        ['ইমপ্লান্ট কীভাবে করা হয়', 'steps', [['পরীক্ষা ও এক্স-রে', 'হাড়ের পরিমাণ ও মাড়ির অবস্থা দেখে ঠিক করা হয় ইমপ্লান্ট উপযুক্ত কিনা।'], ['ইমপ্লান্ট বসানো', 'লোকাল অ্যানেস্থেশিয়ায় চোয়ালের হাড়ে ইমপ্লান্ট বসানো হয়।'], ['হাড়ের সাথে জোড়া লাগা', 'ইমপ্লান্ট হাড়ের সাথে শক্তভাবে জোড়া লাগতে সাধারণত কয়েক মাস সময় দেওয়া হয়।'], ['নতুন দাঁত (ক্রাউন)', 'মাপ নিয়ে ইমপ্লান্টের ওপর স্থায়ী ক্রাউন বসানো হয়, যা দেখতে ও কাজে প্রাকৃতিক দাঁতের মতো।']]],
        ['ইমপ্লান্টের যত্ন', 'list', ['প্রাকৃতিক দাঁতের মতোই দিনে দুবার ব্রাশ ও ফ্লস করুন', 'ধূমপান ইমপ্লান্টের সাফল্য কমায়, এড়িয়ে চলুন', 'নিয়মিত চেক-আপে আসুন', 'ডায়াবেটিস থাকলে নিয়ন্ত্রণে রাখুন']],
      ],
      faq: [
        ['ডেন্টাল ইমপ্লান্টের খরচ কত?', 'খরচ নির্ভর করে কয়টি দাঁত, হাড়ের অবস্থা এবং কোন ইমপ্লান্ট ও ক্রাউন ব্যবহার হবে তার ওপর। পরীক্ষা ও এক্স-রের পর বিকল্পসহ খরচ আগেই জানানো হয়।'],
        ['ইমপ্লান্ট কতদিন টেকে?', 'ঠিকমতো যত্ন নিলে ইমপ্লান্ট বহু বছর, অনেক ক্ষেত্রে সারাজীবন টিকে থাকতে পারে।'],
        ['ইমপ্লান্ট বসাতে কি ব্যথা লাগে?', 'লোকাল অ্যানেস্থেশিয়ায় করা হয়, তাই চিকিৎসার সময় ব্যথা হয় না। পরে কয়েক দিন হালকা অস্বস্তি থাকতে পারে।'],
      ],
    },
    en: {
      name: 'Dental Implants',
      title: 'Dental Implants in Rangpur | Permanent Tooth Replacement | Dr. Rafi',
      desc: 'Dental implants in Rangpur: a permanent replacement for missing teeth. Dr. Mosiur Alam Rafi completed the Osstem Implant Master Course in South Korea and IAT Implant Training in Japan. Free digital X-ray. Serial: 01601-004888.',
      h1: '<em>Dental Implants</em> in Rangpur',
      lead: 'A dental implant is a small titanium screw placed in the jawbone, with a new tooth (crown) fixed on top. It does not come out like a denture, and the healthy teeth beside it do not need to be cut. Dr. Mosiur Alam Rafi completed the Osstem Implant Master Course in South Korea and IAT Implant Training in Japan.',
      sections: [
        ['Who can have an implant', 'list', ['You have lost, or had to remove, one or more teeth', 'A loose or uncomfortable denture is a daily problem', 'You would rather not have healthy neighbouring teeth cut for a bridge', 'There is enough bone in the jaw (an X-ray shows this)', 'With diabetes kept under control, implants are possible in many cases']],
        ['How an implant is done', 'steps', [['Examination & X-ray', 'The bone and gums are checked to decide whether an implant is suitable.'], ['Placing the implant', 'The implant is placed in the jawbone under local anaesthesia.'], ['Healing into the bone', 'The implant is usually given a few months to bond firmly with the bone.'], ['The new tooth', 'A permanent crown is made to measure and fixed on the implant, looking and working like a natural tooth.']]],
        ['Looking after an implant', 'list', ['Brush twice a day and floss, as with natural teeth', 'Smoking lowers the success of implants; avoid it', 'Come for regular check-ups', 'Keep diabetes under control']],
      ],
      faq: [
        ['How much does a dental implant cost?', 'It depends on the number of teeth, the condition of the bone and the implant and crown used. The options and the cost are explained after the examination and X-ray, before treatment.'],
        ['How long does an implant last?', 'Looked after well, an implant can last many years, often for life.'],
        ['Does getting an implant hurt?', 'It is done under local anaesthesia, so there is no pain during the procedure. There may be mild discomfort for a few days afterwards.'],
      ],
    },
  },
  {
    slug: 'braces',
    img: ['case-braces-collage.webp', 1000, 1000],
    showImg: true,
    bn: {
      name: 'দাঁতের ব্রেস',
      title: 'দাঁতের ব্রেস ও আঁকাবাঁকা দাঁতের চিকিৎসা, রংপুর | ডা. রাফি',
      desc: 'রংপুরে দাঁতের ব্রেস (অর্থোডন্টিক চিকিৎসা): আঁকাবাঁকা, উঁচু বা ফাঁকা দাঁত সোজা করা। ডা. মশিউর আলম রাফি, Dr. Rafi’s Dental। ফ্রি ডিজিটাল এক্স-রে। সিরিয়াল: ০১৬০১-০০৪৮৮৮।',
      h1: 'রংপুরে <em>দাঁতের ব্রেস</em>',
      lead: 'আঁকাবাঁকা, উঁচু, ফাঁকা বা ওপর-নিচের দাঁত ঠিকমতো না মিললে ব্রেস দিয়ে ধীরে ধীরে দাঁত সঠিক জায়গায় আনা যায়। এতে হাসি সুন্দর হয়, দাঁত পরিষ্কার রাখা সহজ হয় এবং চিবানো ঠিক হয়।',
      sections: [
        ['কখন ব্রেস লাগে', 'list', ['দাঁত আঁকাবাঁকা বা একটির ওপর আরেকটি উঠে গেছে', 'সামনের দাঁত উঁচু বা বাইরের দিকে বের হয়ে আছে', 'দাঁতের মাঝে ফাঁক', 'ওপর-নিচের দাঁত ঠিকমতো মেলে না (ক্রস বাইট, ডিপ বাইট)', 'শিশু-কিশোরদের দাঁত ওঠার সমস্যা']],
        ['চিকিৎসা কীভাবে হয়', 'steps', [['পরীক্ষা ও এক্স-রে', 'দাঁত ও চোয়ালের অবস্থান দেখে পরিকল্পনা করা হয়।'], ['ব্রেস বসানো', 'দাঁতে ব্র্যাকেট ও তার লাগানো হয়।'], ['নিয়মিত অ্যাডজাস্টমেন্ট', 'প্রতি কয়েক সপ্তাহ পরপর এসে তার ঠিক করাতে হয়। মোট সময় সাধারণত এক থেকে দুই বছর, কেস অনুযায়ী।'], ['রিটেইনার', 'ব্রেস খোলার পর দাঁত যেন আগের জায়গায় ফিরে না যায়, সেজন্য রিটেইনার দেওয়া হয়।']]],
        ['ব্রেস থাকাকালীন যত্ন', 'list', ['প্রতিবার খাওয়ার পর ভালো করে ব্রাশ করুন', 'শক্ত ও আঠালো খাবার (চুইংগাম, শক্ত বাদাম) এড়িয়ে চলুন', 'অ্যাডজাস্টমেন্টের তারিখ মিস করবেন না', 'তার বা ব্র্যাকেট খুলে গেলে কল করুন']],
      ],
      faq: [
        ['কোন বয়সে ব্রেস করানো যায়?', 'শিশু-কিশোর বয়সে সবচেয়ে সহজ হলেও প্রাপ্তবয়স্করাও ব্রেস করাতে পারেন, যদি দাঁত ও মাড়ি সুস্থ থাকে।'],
        ['ব্রেসের খরচ কত?', 'খরচ নির্ভর করে সমস্যার ধরন, ব্রেসের ধরন ও চিকিৎসার সময়ের ওপর। পরীক্ষার পর খরচ আগেই জানানো হয়।'],
        ['ব্রেস কি ব্যথা করে?', 'বসানো ও অ্যাডজাস্ট করার পর কয়েক দিন দাঁতে চাপ বা হালকা ব্যথা লাগতে পারে, যা নিজে থেকেই কমে যায়।'],
      ],
    },
    en: {
      name: 'Braces',
      title: 'Braces & Teeth Straightening in Rangpur | Dr. Mosiur Alam Rafi',
      desc: 'Braces (orthodontic treatment) in Rangpur to straighten crooked, protruding or gapped teeth. Dr. Mosiur Alam Rafi, Dr. Rafi’s Dental. Free digital X-ray. Serial: 01601-004888.',
      h1: '<em>Braces</em> in Rangpur',
      lead: 'Crooked, protruding or gapped teeth, or upper and lower teeth that do not meet properly, can be moved gradually into place with braces. The result is a better smile, teeth that are easier to clean and a more even bite.',
      sections: [
        ['When braces help', 'list', ['Crooked or overlapping teeth', 'Front teeth that stick out', 'Gaps between the teeth', 'Upper and lower teeth that do not meet properly (crossbite, deep bite)', 'Problems with how teeth are coming in, in children and teenagers']],
        ['How treatment works', 'steps', [['Examination & X-ray', 'The position of the teeth and jaws is checked and the treatment planned.'], ['Fitting the braces', 'Brackets and a wire are fitted to the teeth.'], ['Regular adjustments', 'You come back every few weeks to have the wire adjusted. Treatment usually takes one to two years, depending on the case.'], ['Retainer', 'After the braces come off, a retainer keeps the teeth from moving back.']]],
        ['Caring for braces', 'list', ['Brush carefully after every meal', 'Avoid hard and sticky food such as chewing gum and hard nuts', 'Keep every adjustment appointment', 'Call if a wire or bracket comes loose']],
      ],
      faq: [
        ['At what age can you get braces?', 'It is easiest in childhood and the teenage years, but adults can have braces too, as long as the teeth and gums are healthy.'],
        ['How much do braces cost?', 'It depends on the problem, the type of braces and how long treatment takes. The cost is told after the examination, before treatment begins.'],
        ['Do braces hurt?', 'The teeth may feel pressure or mild soreness for a few days after fitting and after each adjustment, which settles on its own.'],
      ],
    },
  },
  {
    slug: 'jaw-fracture',
    img: ['case-plating-opg.webp', 1400, 695],
    showImg: true,
    bn: {
      name: 'চোয়াল ভাঙার চিকিৎসা',
      title: 'চোয়াল ও মুখের হাড় ভাঙার চিকিৎসা, রংপুর | ডা. মশিউর আলম রাফি',
      desc: 'রংপুরে দুর্ঘটনায় চোয়াল ও মুখের হাড় ভাঙার জরুরি চিকিৎসা, প্লেট ও স্ক্রু দিয়ে সার্জারি। ডা. মশিউর আলম রাফি, ফেসিয়াল সার্জারি বিভাগ, রংপুর ডেন্টাল কলেজ ও হাসপাতাল। জরুরি: ০১৬০১-০০৪৮৮৮।',
      h1: 'রংপুরে <em>চোয়াল ভাঙার</em> চিকিৎসা',
      lead: 'সড়ক দুর্ঘটনা, পড়ে যাওয়া বা আঘাতে চোয়াল ও মুখের হাড় ভেঙে গেলে দ্রুত চিকিৎসা দরকার। ডা. মশিউর আলম রাফি রংপুর ডেন্টাল কলেজ ও হাসপাতালের ফেসিয়াল সার্জারি বিভাগে সহকারী রেজিস্ট্রার। নিচের এক্স-রেতে প্লেট ও স্ক্রু দিয়ে জোড়া লাগানো একটি চোয়াল দেখা যাচ্ছে, যা শুধুমাত্র লোকাল অবশের মাধ্যমে করা হয়েছে।',
      sections: [
        ['চোয়াল ভাঙার লক্ষণ', 'list', ['আঘাতের পর ওপর-নিচের দাঁত আগের মতো মেলে না', 'মুখ খুলতে বা চিবাতে ব্যথা ও কষ্ট', 'মুখ বা চোয়াল ফুলে যাওয়া, কালশিটে দাগ', 'ঠোঁট বা থুতনিতে অবশ ভাব', 'মুখ বা নাক দিয়ে রক্তপাত']],
        ['চিকিৎসা কীভাবে হয়', 'steps', [['জরুরি পরীক্ষা ও এক্স-রে', 'ভাঙার জায়গা ও ধরন বুঝতে এক্স-রে করা হয়।'], ['হাড় সঠিক জায়গায় আনা', 'ভাঙা হাড় ও দাঁতের মিল আগের অবস্থায় আনা হয়।'], ['প্লেট ও স্ক্রু দিয়ে স্থির করা', 'প্রয়োজনে টাইটানিয়াম প্লেট ও স্ক্রু দিয়ে হাড় জোড়া লাগানো হয়, অনেক ক্ষেত্রে লোকাল অ্যানেস্থেশিয়াতেই।'], ['ফলো-আপ', 'হাড় জোড়া লাগা পর্যন্ত নিয়মিত দেখা হয় এবং খাবারের নিয়ম বলে দেওয়া হয়।']]],
        ['চিকিৎসার পর', 'list', ['কয়েক সপ্তাহ নরম বা তরল খাবার খেতে হতে পারে', 'মুখ পরিষ্কার রাখতে নির্দেশিত মাউথওয়াশ ব্যবহার করুন', 'ওষুধ নিয়ম মেনে খান', 'ফলো-আপের দিন অবশ্যই আসুন']],
      ],
      faq: [
        ['চোয়াল ভাঙলে কী করব?', 'দেরি না করে ০১৬০১-০০৪৮৮৮ নম্বরে কল করুন। রক্তপাত হলে পরিষ্কার কাপড় দিয়ে চাপ দিন, এবং শ্বাস নিতে কষ্ট হলে সাথে সাথে নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।'],
        ['সব ক্ষেত্রেই কি অপারেশন লাগে?', 'না। ছোট ও স্থানচ্যুত না হওয়া ভাঙা অনেক সময় অপারেশন ছাড়াই সেরে যায়। এক্স-রে দেখে ঠিক করা হয় কোনটি দরকার।'],
        ['জোড়া লাগতে কতদিন লাগে?', 'সাধারণত কয়েক সপ্তাহ, তবে বয়স, ভাঙার ধরন ও স্বাস্থ্যের ওপর নির্ভর করে।'],
      ],
    },
    en: {
      name: 'Jaw Fracture Treatment',
      title: 'Jaw & Facial Fracture Treatment in Rangpur | Dr. Mosiur Alam Rafi',
      desc: 'Emergency treatment for broken jaw and facial bones in Rangpur, including fixation with plates and screws. Dr. Mosiur Alam Rafi, Department of Facial Surgery, Rangpur Dental College & Hospital. Emergency: 01601-004888.',
      h1: '<em>Jaw Fracture</em> Treatment in Rangpur',
      lead: 'A jaw or facial bone broken in a road accident, a fall or an assault needs prompt treatment. Dr. Mosiur Alam Rafi is Assistant Registrar in the Department of Facial Surgery at Rangpur Dental College & Hospital. The X-ray below shows a jaw fixed with plates and screws, done under local anaesthesia only.',
      sections: [
        ['Signs of a broken jaw', 'list', ['After an injury, the upper and lower teeth no longer meet as before', 'Pain or difficulty opening the mouth or chewing', 'Swelling or bruising of the face or jaw', 'Numbness of the lip or chin', 'Bleeding from the mouth or nose']],
        ['How it is treated', 'steps', [['Urgent examination & X-ray', 'An X-ray shows where and how the bone is broken.'], ['Setting the bone', 'The broken bone and the bite are brought back into position.'], ['Fixing with plates and screws', 'Where needed, titanium plates and screws hold the bone, in many cases under local anaesthesia.'], ['Follow-up', 'You are seen regularly until the bone has healed, with guidance on what to eat.']]],
        ['After treatment', 'list', ['A soft or liquid diet may be needed for a few weeks', 'Use the prescribed mouthwash to keep the mouth clean', 'Take medicine as directed', 'Do not miss follow-up visits']],
      ],
      faq: [
        ['What should I do if I think my jaw is broken?', 'Call 01601-004888 without delay. Press a clean cloth on any bleeding, and if breathing is difficult go straight to the nearest hospital emergency department.'],
        ['Does every fracture need an operation?', 'No. Small fractures that have not moved often heal without surgery. The X-ray decides which is needed.'],
        ['How long does the bone take to heal?', 'Usually several weeks, depending on age, the type of fracture and general health.'],
      ],
    },
  },
  {
    slug: 'root-canal',
    img: null,
    showImg: false,
    bn: {
      name: 'রুট ক্যানাল চিকিৎসা',
      title: 'রুট ক্যানাল চিকিৎসা, রংপুর | দাঁত না তুলে ব্যথা থেকে মুক্তি | ডা. রাফি',
      desc: 'রংপুরে রুট ক্যানাল চিকিৎসা (RCT): ক্ষয় বা সংক্রমণে নষ্ট হওয়া দাঁত না তুলে রক্ষা করা। ফ্রি ডিজিটাল এক্স-রে। ডা. মশিউর আলম রাফি, Dr. Rafi’s Dental। সিরিয়াল: ০১৬০১-০০৪৮৮৮।',
      h1: 'রংপুরে <em>রুট ক্যানাল</em> চিকিৎসা',
      lead: 'দাঁতের ক্ষয় বা আঘাত দাঁতের ভেতরের নার্ভ (পাল্প) পর্যন্ত পৌঁছালে তীব্র ব্যথা ও সংক্রমণ হয়। রুট ক্যানাল চিকিৎসায় দাঁতের ভেতর পরিষ্কার করে সিল করা হয়, ফলে দাঁতটি না তুলেই রক্ষা করা যায়।',
      sections: [
        ['কখন রুট ক্যানাল লাগে', 'list', ['দাঁতে তীব্র বা রাতে বেড়ে যাওয়া ব্যথা', 'গরম বা ঠান্ডায় অনেকক্ষণ ধরে শিরশির ভাব', 'দাঁতের পাশে মাড়িতে ফোলা বা পুঁজ', 'দাঁত কালচে হয়ে যাওয়া', 'গভীর ক্ষয় বা ভাঙা দাঁত']],
        ['চিকিৎসা কীভাবে হয়', 'steps', [['পরীক্ষা ও এক্স-রে', 'ফ্রি ডিজিটাল এক্স-রেতে দেখা হয় সংক্রমণ কতদূর ছড়িয়েছে।'], ['অবশ করে পরিষ্কার', 'লোকাল অ্যানেস্থেশিয়ায় দাঁতের ভেতরের সংক্রমিত পাল্প পরিষ্কার করা হয়।'], ['ক্যানাল সিল করা', 'পরিষ্কার ক্যানাল বিশেষ উপাদান দিয়ে ভরাট ও সিল করা হয়।'], ['ক্রাউন', 'দুর্বল দাঁত রক্ষা করতে অনেক ক্ষেত্রে ওপরে ক্রাউন (ক্যাপ) দেওয়ার পরামর্শ দেওয়া হয়।']]],
        ['চিকিৎসার পর', 'list', ['অবশ ভাব না কাটা পর্যন্ত খাবেন না', 'চিকিৎসা শেষ না হওয়া পর্যন্ত ওই দাঁতে শক্ত খাবার চিবাবেন না', 'পরামর্শ দেওয়া হলে ক্রাউন করিয়ে নিন', 'ব্যথা বা ফোলা বাড়লে কল করুন']],
      ],
      faq: [
        ['রুট ক্যানাল কি ব্যথাদায়ক?', 'লোকাল অ্যানেস্থেশিয়ায় করা হয়, তাই চিকিৎসার সময় সাধারণত ব্যথা হয় না। বরং আগের ব্যথা থেকে মুক্তি পাওয়াই এর উদ্দেশ্য।'],
        ['রুট ক্যানালে কয়বার আসতে হয়?', 'দাঁত ও সংক্রমণের অবস্থা অনুযায়ী এক বা একাধিক সিটিং লাগতে পারে। প্রথম দিনেই তা জানিয়ে দেওয়া হয়।'],
        ['রুট ক্যানালের খরচ কত?', 'খরচ নির্ভর করে কোন দাঁত, কয়টি ক্যানাল এবং ক্রাউন লাগবে কিনা তার ওপর। পরীক্ষার পর খরচ আগেই জানানো হয়।'],
      ],
    },
    en: {
      name: 'Root Canal Treatment',
      title: 'Root Canal Treatment in Rangpur | Save the Tooth | Dr. Mosiur Alam Rafi',
      desc: 'Root canal treatment (RCT) in Rangpur to save a tooth damaged by decay or infection instead of removing it. Free digital X-ray. Dr. Mosiur Alam Rafi, Dr. Rafi’s Dental. Serial: 01601-004888.',
      h1: '<em>Root Canal</em> Treatment in Rangpur',
      lead: 'When decay or an injury reaches the nerve inside a tooth (the pulp), it causes severe pain and infection. Root canal treatment cleans and seals the inside of the tooth, so the tooth can be kept instead of removed.',
      sections: [
        ['When a root canal is needed', 'list', ['Severe toothache, or pain that gets worse at night', 'Sensitivity to hot or cold that lingers', 'Swelling or pus in the gum next to the tooth', 'A tooth that has turned dark', 'Deep decay or a broken tooth']],
        ['How it is done', 'steps', [['Examination & X-ray', 'A free digital X-ray shows how far the infection has spread.'], ['Numbing and cleaning', 'Under local anaesthesia, the infected pulp inside the tooth is cleaned out.'], ['Sealing the canals', 'The cleaned canals are filled and sealed.'], ['Crown', 'A crown (cap) is often advised to protect the weakened tooth.']]],
        ['After treatment', 'list', ['Do not eat until the numbness wears off', 'Avoid chewing hard food on that tooth until treatment is complete', 'Have the crown made if it is advised', 'Call if pain or swelling increases']],
      ],
      faq: [
        ['Is a root canal painful?', 'It is done under local anaesthesia, so it is usually not painful during treatment. Its purpose is to relieve the pain you came in with.'],
        ['How many visits does a root canal take?', 'One or more visits, depending on the tooth and the infection. You are told on the first day.'],
        ['How much does a root canal cost?', 'It depends on the tooth, the number of canals and whether a crown is needed. The cost is told after the examination, before treatment.'],
      ],
    },
  },
];
