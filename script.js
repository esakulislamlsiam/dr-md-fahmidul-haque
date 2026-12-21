(function () {
  'use strict';

  const cfg = window.DOCTOR_CONFIG || {};
  let currentLang = localStorage.getItem('rfh_lang') || 'bn';

  const TEXT = {
    bn: {
      demoLabel: 'ডেমো ওয়েবসাইট',
      demoDashLink: 'অনলাইন তালিকা দেখুন →',
      brandName: 'ডাঃ মোঃ ফাহমিদুল হক (রিয়ন)',
      brandRole: 'ইউরোলজি বিশেষজ্ঞ ও সার্জন • কুমিল্লা ও ফেনী',
      navSchedule: 'সময়সূচি',
      navCare: 'চিকিৎসাসেবা',
      navChambers: 'চেম্বার',
      navSerial: 'সিরিয়াল',
      navFaq: 'প্রশ্নোত্তর',
      langSwitch: 'English',
      headerCta: 'সিরিয়াল নিন',
      workplace: 'কুমিল্লা মেডিকেল কলেজ এন্ড হাসপাতাল',
      heroName: 'ডাঃ মোঃ ফাহমিদুল হক (রিয়ন)',
      heroSpec: 'ইউরোলজি বিশেষজ্ঞ ও এন্ডো-ল্যাপারোস্কোপিক সার্জন',
      heroDeg: 'এমবিবিএস, বিসিএস (স্বাস্থ্য), এম.এস (ইউরোলজি) — বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয় (প্রাক্তন পিজি হাসপাতাল), ঢাকা',
      heroBmdc: 'বিএমডিসি রেজি: A-63275 • কনসালটেন্ট ইউরোলজিস্ট',
      btnSerial: 'চেম্বার সিরিয়াল নিন',
      btnWhatsapp: 'অনলাইন পরামর্শ (শুধু WhatsApp)',
      heroWaNote: 'অনলাইন পরামর্শ: ০১৯৫৭-১১০৮৮৫ (শুধু WhatsApp বার্তা — কোনো কল করবেন না)',
      scheduleTitle: 'সাপ্তাহিক রোগী দেখার সময়সূচি ও চেম্বার',
      scheduleSub: 'শনি–বৃহঃ ৩–৮টা ও শুক্রবার ৩–৫টা কুমিল্লায়; প্রতি রবিবার ৩:৩০–৭টা ফেনীতে নিয়মিত রোগী দেখেন।',
      cumillaTag: 'কুমিল্লা চেম্বার',
      cumillaHosp: 'মুন হসপিটাল লিমিটেড',
      cumillaDays: 'শনি – বৃহঃ: বিকাল ৩টা – রাত ৮টা',
      cumillaHours: 'শুক্রবার: বিকাল ৩টা – বিকাল ৫টা (রবিবার বন্ধ)',
      cumillaAddr: 'শহীদ খাজা নিজাম উদ্দিন রোড, ঝাউতলা, কুমিল্লা।',
      cumillaCall: 'সিরিয়াল (কুমিল্লা): ০১৭১৭-৬৩৬০০৩',
      mapBtn: 'ম্যাপে দেখুন',
      feniTag: 'ফেনী চেম্বার (সিরিয়াল নম্বর আলাদা)',
      feniHosp: 'ডিডি ল্যাব স্পেশালাইজড ডায়াগনস্টিক অ্যান্ড কনসালটেশন সেন্টার',
      feniDays: 'প্রতি রবিবার',
      feniHours: 'রোগী দেখার সময়: বিকাল ৩:৩০টা – রাত ৭টা',
      feniAddr: '৩৩৬, মা প্লাজা (জিয়া মহিলা কলেজের বিপরীতে), এসএসকে রোড, ফেনী।',
      feniCall: 'সিরিয়াল (ফেনী): ০১৮৯৮-২২১১১১',
      careTitle: 'কোন সমস্যায় পরামর্শ নেবেন',
      careIntro: 'কিডনি, মূত্রথলি, মূত্রনালি, প্রোস্টেট ও এন্ড্রোলজি সংক্রান্ত সমস্যার আধুনিক পরীক্ষা, ওষুধ ও এন্ডো-ল্যাপারোস্কোপিক সার্জারী চিকিৎসা।',
      carePrivacy: 'রোগীর ব্যক্তিগত গোপনীয়তা ও সম্মান সম্পূর্ণ বজায় রেখে মনোযোগের সাথে পরামর্শ দেওয়া হয়।',
      careItems: [
        { num: '01', key: 'kidney', title: 'কিডনি ও মূত্রনালি (Kidney & Ureter)', desc: 'কিডনি বা মূত্রনালির পাথর, কোমর-পেটে ব্যথা, প্রস্রাবে রক্ত এবং এন্ডো-ল্যাপারোস্কোপিক সার্জারী।' },
        { num: '02', key: 'prostate', title: 'প্রোস্টেট ও মূত্রথলি (Prostate & Bladder)', desc: 'প্রোস্টেট বড় হওয়া, প্রস্রাবে জ্বালাপোড়া, আটকে যাওয়া বা ঘন ঘন প্রস্রাবের চিকিৎসা।' },
        { num: '03', key: 'andrology', title: 'অণ্ডকোষ, এন্ড্রোলজি ও পুরুষ বন্ধ্যাত্ব', desc: 'অণ্ডকোষের ব্যথা বা ফোলা, হরমোনজনিত সমস্যা, পুরুষ বন্ধ্যাত্ব ও যৌন স্বাস্থ্য পরামর্শ।' },
        { num: '04', key: 'online', title: 'অনলাইন পরামর্শ (শুধু WhatsApp)', desc: 'দূরে থাকলে ০১৯৫৭-১১০৮৮৫ নম্বরে শুধু WhatsApp মেসেজে রিপোর্ট পাঠিয়ে পরামর্শ নিন (কল নয়)।' }
      ],
      careBook: 'পরামর্শ / সিরিয়াল →',
      bookingTitle: 'চেম্বার সিরিয়াল ও অনলাইন পরামর্শ',
      bookingSub: 'কুমিল্লা ও ফেনী চেম্বারে সরাসরি ফোনে সিরিয়াল নেওয়া হয়, আর অনলাইন পরামর্শের জন্য শুধু WhatsApp (কোনো কল নয়)।',
      modeCumilla: 'কুমিল্লা চেম্বার',
      modeCumillaSub: 'কল: ০১৭১৭-৬৩৬০০৩',
      modeFeni: 'ফেনী চেম্বার',
      modeFeniSub: 'কল: ০১৮৯৮-২২১১১১',
      modeOnline: 'অনলাইন পরামর্শ',
      modeOnlineSub: 'শুধু WhatsApp: ০১৯৫৭-১১০৮৮৫',
      lblDate: 'পরামর্শের সম্ভাব্য তারিখ *',
      lblName: 'রোগীর নাম *',
      lblPhone: 'আপনার WhatsApp / মোবাইল নম্বর *',
      lblAge: 'বয়স *',
      lblProblem: 'মূল সমস্যা ও রিপোর্টের তথ্য',
      btnSubmitWa: 'WhatsApp-এ বার্তা পাঠান (০১৯৫৭-১১০৮৮৫)',
      asideTitle: 'যোগাযোগের নিয়ম ও প্রস্তুতি',
      asideItems: [
        'কুমিল্লা চেম্বারের সিরিয়াল: ০১৭১৭-৬৩৬০০৩ (মুন হসপিটাল)',
        'ফেনী চেম্বারের সিরিয়াল আলাদা: ০১৮৯৮-২২১১১১ (ডিডি ল্যাব)',
        'আসার সময় পূর্ববর্তী USG / KUB, প্রস্রাব ও রক্তের ক্রিয়েটিনিন রিপোর্ট সাথে রাখবেন'
      ],
      asideOnlineTitle: 'অনলাইন পরামর্শ — শুধু WhatsApp',
      asideOnlineDesc: '০১৯৫৭-১১০৮৮৫ নম্বরে কল করবেন না; শুধু WhatsApp মেসেজে রিপোর্টের ছবি ও সমস্যা পাঠাবেন।',
      stickyCall: 'চেম্বার কল',
      stickyWa: 'অনলাইন (WhatsApp)',
      footerRole: 'এমবিবিএস, বিসিএস (স্বাস্থ্য), এম.এস (ইউরোলজি) • বিএমডিসি রেজি: A-63275',
      footerNotice: 'এই ওয়েবসাইটের তথ্য রোগীর সচেতনতার জন্য, জরুরি অবস্থায় নিকটস্থ হাসপাতালে যোগাযোগ করুন।',
      footerCreditLabel: 'ডিজাইন ও ডেভলপড বাই',
      footerReview: 'চিকিৎসা নিয়ে থাকলে গুগলে আপনার মতামত দিন',
      faqTitle: 'সাধারণ প্রশ্ন ও উত্তর',
      faqQ1: 'ডাঃ ফাহমিদুল হক কোথায় ও কখন রোগী দেখেন?',
      faqA1: 'কুমিল্লার মুন হসপিটাল লিমিটেডে (শহীদ খাজা নিজাম উদ্দিন রোড, ঝাউতলা) রবিবার বাদে শনি থেকে বৃহস্পতিবার বিকাল ৩টা থেকে রাত ৮টা, আর শুক্রবার বিকাল ৩টা থেকে ৫টা। প্রতি রবিবার ফেনীর ডিডি ল্যাবে (৩৩৬, মা প্লাজা, এসএসকে রোড) বিকাল ৩:৩০ থেকে সন্ধ্যা ৭টা।',
      faqQ2: 'কীভাবে সিরিয়াল নেব?',
      faqA2: 'দুই চেম্বারের সিরিয়াল নম্বর আলাদা। কুমিল্লার জন্য ০১৭১৭-৬৩৬০০৩ আর ফেনীর জন্য ০১৮৯৮-২২১১১১ নম্বরে ফোন করুন।',
      faqQ3: 'কোন কোন সমস্যায় দেখাতে পারি?',
      faqA3: 'কিডনি ও মূত্রনালির পাথর, প্রোস্টেট বড় হওয়া, প্রস্রাবে জ্বালাপোড়া বা রক্ত যাওয়া, মূত্রথলির সমস্যা, অণ্ডকোষের সমস্যা ও পুরুষ স্বাস্থ্য।',
      faqQ4: 'দূরে থাকলে কীভাবে পরামর্শ নেব?',
      faqA4: '০১৯৫৭-১১০৮৮৫ নম্বরে শুধু WhatsApp মেসেজে রিপোর্টের ছবি ও সমস্যা লিখে পাঠান। এই নম্বরে কল করবেন না।',
      faqQ5: 'চেম্বারে কী সাথে আনব?',
      faqA5: 'আগের USG / KUB, প্রস্রাব ও রক্তের ক্রিয়েটিনিন রিপোর্ট থাকলে সাথে আনবেন।',
      faqQ6: 'ডাক্তারের যোগ্যতা কী?',
      faqA6: 'এমবিবিএস, বিসিএস (স্বাস্থ্য), এম.এস (ইউরোলজি), বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয় (প্রাক্তন পিজি হাসপাতাল), ঢাকা। বিএমডিসি রেজি: A-63275।'
    },
    en: {
      demoLabel: 'Demo Website',
      demoDashLink: 'Online Requests →',
      brandName: 'Dr. Md. Fahmidul Haque',
      brandRole: 'Urology Specialist • Cumilla & Feni',
      navSchedule: 'Schedule',
      navCare: 'Treatments',
      navChambers: 'Chambers',
      navSerial: 'Appointment',
      navFaq: 'FAQ',
      langSwitch: 'বাংলা',
      headerCta: 'Book Serial',
      workplace: 'Cumilla Medical College & Hospital',
      heroName: 'Dr. Md. Fahmidul Haque (Reon)',
      heroSpec: 'Urology Specialist & Endo-Laparoscopic Surgeon',
      heroDeg: 'MBBS, BCS (Health), MS (Urology) — Bangladesh Medical University (Ex. PG Hospital), Dhaka',
      heroBmdc: 'BMDC Reg. No: A-63275 • Consultant Urologist',
      btnSerial: 'Chamber Serials',
      btnWhatsapp: 'Online Consultation (WhatsApp Only)',
      heroWaNote: 'Online Consultation: 01957-110885 (WhatsApp Messages Only — No Voice Calls)',
      scheduleTitle: 'Weekly Chamber Schedule',
      scheduleSub: 'Cumilla Sat–Thu (3–8 PM) & Friday (3–5 PM); Feni every Sunday (3:30–7 PM).',
      cumillaTag: 'Cumilla Chamber',
      cumillaHosp: 'Moon Hospital Limited',
      cumillaDays: 'Sat – Thu: 3:00 PM – 8:00 PM',
      cumillaHours: 'Friday: 3:00 PM – 5:00 PM (Closed Sunday)',
      cumillaAddr: 'Shahid Khawaja Nizamuddin Road, Jhautola, Cumilla.',
      cumillaCall: 'Cumilla Serial: 01717-636003',
      mapBtn: 'View Map',
      feniTag: 'Feni Chamber (Separate Serial)',
      feniHosp: 'DD Lab Specialised Diagnostic & Consultation Centre',
      feniDays: 'Every Sunday',
      feniHours: 'Visiting Hours: 3:30 PM – 7:00 PM',
      feniAddr: '336, Maa Plaza (Opposite to Zia Mohila College), SSK Road, Feni.',
      feniCall: 'Feni Serial: 01898-221111',
      careTitle: 'Clinical Areas & Care',
      careIntro: 'Evidence-based evaluation, medical management, and endo-laparoscopic urological surgery.',
      carePrivacy: 'Confidential, respectful consultation for kidney, bladder, prostate, and men’s health concerns.',
      careItems: [
        { num: '01', key: 'kidney', title: 'Kidneys, Ureter & Stone Disease', desc: 'Kidney and ureteric stones, flank pain, urinary blood, and endo-laparoscopic surgery.' },
        { num: '02', key: 'prostate', title: 'Prostate & Bladder Care', desc: 'Prostate enlargement, slow urinary stream, urinary retention, burning, and bladder infection.' },
        { num: '03', key: 'andrology', title: 'Testis, Andrology & Male Infertility', desc: 'Testicular pain or swelling, hormonal evaluation, male infertility, and confidential care.' },
        { num: '04', key: 'online', title: 'Online Consultation (WhatsApp Only)', desc: 'Send test reports via WhatsApp message at 01957-110885 (no phone calls on this number).' }
      ],
      careBook: 'Select →',
      bookingTitle: 'Chamber Serial & Online Consultation',
      bookingSub: 'Call the designated chamber numbers for in-person serials; use WhatsApp only for online consultations.',
      modeCumilla: 'Cumilla Chamber',
      modeCumillaSub: 'Call: 01717-636003',
      modeFeni: 'Feni Chamber',
      modeFeniSub: 'Call: 01898-221111',
      modeOnline: 'Online Consultation',
      modeOnlineSub: 'WhatsApp Only: 01957-110885',
      lblDate: 'Preferred Date *',
      lblName: 'Patient Name *',
      lblPhone: 'Your WhatsApp / Mobile Number *',
      lblAge: 'Age *',
      lblProblem: 'Symptoms & Report Summary',
      btnSubmitWa: 'Send WhatsApp Message (01957-110885)',
      asideTitle: 'Booking Rules & Preparation',
      asideItems: [
        'Cumilla Serial Desk: 01717-636003 (Moon Hospital Limited)',
        'Feni Serial Desk (Separate): 01898-221111 (DD Lab, Sunday Only)',
        'Bring previous USG / KUB, Urine R/E, and Serum Creatinine reports if done'
      ],
      asideOnlineTitle: 'Online Consultation — WhatsApp Only',
      asideOnlineDesc: 'Please do NOT call 01957-110885; send WhatsApp text/reports only.',
      stickyCall: 'Call Chamber',
      stickyWa: 'Online (WhatsApp)',
      footerRole: 'MBBS, BCS (Health), MS (Urology) • BMDC Reg: A-63275',
      footerNotice: 'Information on this website supports patient awareness; in emergencies visit the nearest hospital.',
      footerCreditLabel: 'Design & Developed by',
      footerReview: 'Treated here? Share your experience on Google',
      faqTitle: 'Frequently asked questions',
      faqQ1: 'Where and when does Dr. Fahmidul Haque see patients?',
      faqA1: 'At Moon Hospital Limited, Jhawtola, Cumilla: Saturday to Thursday except Sunday, 3 PM to 8 PM, Friday 3 PM to 5 PM. Every Sunday at DD Lab, 336 Maa Plaza, SSK Road, Feni: 3:30 PM to 7 PM.',
      faqQ2: 'How do I book a serial?',
      faqA2: 'Each chamber has its own serial line. Cumilla: 01717-636003. Feni: 01898-221111.',
      faqQ3: 'Which problems does he treat?',
      faqA3: 'Kidney and ureteric stones, enlarged prostate, burning or blood in urine, bladder problems, scrotal problems and men’s health.',
      faqQ4: 'Can I consult from far away?',
      faqA4: 'Send your problem and report photos by WhatsApp message to 01957-110885. Please do not call this number.',
      faqQ5: 'What should I bring to the chamber?',
      faqA5: 'Bring previous USG / KUB, urine R/E and serum creatinine reports if you have them.',
      faqQ6: 'What are the doctor’s qualifications?',
      faqA6: 'MBBS, BCS (Health), MS (Urology) from Bangladesh Medical University (former PG Hospital), Dhaka. BMDC Reg: A-63275.'
    }
  };

  function getDhakaNow() {
    const params = new URLSearchParams(window.location.search);
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const testDay = params.get('testDay');
    const testHour = params.get('testHour');

    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
    let todayYmd = `${parts.year}-${parts.month}-${parts.day}`;
    let weekday = dayMap[parts.weekday] ?? 0;
    let hour = parseInt(parts.hour, 10) % 24;

    if (testDay && Object.prototype.hasOwnProperty.call(dayMap, testDay)) {
      const target = dayMap[testDay];
      const diff = (target - weekday + 7) % 7;
      const [y, m, d] = todayYmd.split('-').map(Number);
      todayYmd = new Date(Date.UTC(y, m - 1, d + diff)).toISOString().slice(0, 10);
      weekday = target;
    }
    if (testHour !== null && /^\d{1,2}$/.test(testHour)) {
      hour = Math.max(0, Math.min(23, parseInt(testHour, 10)));
    }
    return { todayYmd, weekday, hour };
  }

  function computeLiveStatus(now) {
    const isEn = currentLang === 'en';
    const { weekday, hour } = now;

    if (weekday === 0) {
      // Sunday: Feni 3:30 PM – 7:00 PM
      if (hour >= 15 && hour < 19) {
        return {
          open: true,
          text: isEn
            ? 'Today in Feni (DD Lab) • Open until 7:00 PM'
            : 'আজ ফেনীতে রোগী দেখছেন (ডিডি ল্যাব) • রাত ৭টা পর্যন্ত'
        };
      }
      if (hour < 15) {
        return {
          open: false,
          text: isEn
            ? 'Sunday in Feni (DD Lab) • Opens today 3:30 PM – 7:00 PM'
            : 'আজ রবিবার ফেনী চেম্বার • বিকেল ৩:৩০টা – রাত ৭টা বসবেন'
        };
      }
      return {
        open: false,
        text: isEn
          ? 'Closed Now • Next session Monday 3:00 PM in Cumilla'
          : 'এখন বন্ধ • আগামীকাল সোমবার বিকাল ৩টায় কুমিল্লায় বসবেন'
      };
    }

    if (weekday === 5) {
      // Friday: Cumilla 3:00 PM – 5:00 PM ONLY
      if (hour >= 15 && hour < 17) {
        return {
          open: true,
          text: isEn
            ? 'Open Today (Friday) in Cumilla • Until 5:00 PM'
            : 'এখন কুমিল্লায় রোগী দেখছেন (মুন হসপিটাল) • আজ শুক্রবার বিকাল ৫টা পর্যন্ত'
        };
      }
      if (hour < 15) {
        return {
          open: false,
          text: isEn
            ? 'Friday in Cumilla (Moon Hospital) • Today 3:00 PM – 5:00 PM'
            : 'আজ শুক্রবার কুমিল্লা চেম্বার • বিকাল ৩টা – বিকাল ৫টা পর্যন্ত বসবেন'
        };
      }
      return {
        open: false,
        text: isEn
          ? 'Closed Now • Next session Saturday 3:00 PM in Cumilla'
          : 'এখন বন্ধ • আগামীকাল শনিবার বিকাল ৩টায় কুমিল্লায় বসবেন'
      };
    }

    // Sat, Mon, Tue, Wed, Thu: Cumilla 3:00 PM – 8:00 PM
    if (hour >= 15 && hour < 20) {
      return {
        open: true,
        text: isEn
          ? 'Open Today in Cumilla (Moon Hospital) • Until 8:00 PM'
          : 'এখন কুমিল্লায় রোগী দেখছেন (মুন হসপিটাল) • রাত ৮টা পর্যন্ত'
      };
    }
    if (hour < 15) {
      return {
        open: false,
        text: isEn
          ? 'Today in Cumilla (Moon Hospital) • Opens 3:00 PM – 8:00 PM'
          : 'আজ কুমিল্লা চেম্বার • বিকাল ৩টা – রাত ৮টা পর্যন্ত বসবেন'
      };
    }
    if (weekday === 6) {
      return {
        open: false,
        text: isEn
          ? 'Closed Now • Tomorrow Sunday 3:30 PM in Feni'
          : 'এখন বন্ধ • আগামীকাল রবিবার বিকাল ৩:৩০টায় ফেনীতে বসবেন'
      };
    }
    if (weekday === 4) {
      return {
        open: false,
        text: isEn
          ? 'Closed Now • Tomorrow Friday 3:00 PM – 5:00 PM in Cumilla'
          : 'এখন বন্ধ • আগামীকাল শুক্রবার বিকাল ৩টা – ৫টা কুমিল্লায় বসবেন'
      };
    }
    return {
      open: false,
      text: isEn
        ? 'Closed Now • Tomorrow 3:00 PM – 8:00 PM in Cumilla'
        : 'এখন বন্ধ • আগামীকাল বিকাল ৩টায় কুমিল্লায় বসবেন'
    };
  }

  function renderWeekStrip(now) {
    const el = document.getElementById('week-strip');
    if (!el) return;
    const isEn = currentLang === 'en';
    const order = [6, 0, 1, 2, 3, 4, 5];
    const names = {
      0: isEn ? 'Sunday' : 'রবিবার',
      1: isEn ? 'Monday' : 'সোমবার',
      2: isEn ? 'Tuesday' : 'মঙ্গলবার',
      3: isEn ? 'Wednesday' : 'বুধবার',
      4: isEn ? 'Thursday' : 'বৃহঃ',
      5: isEn ? 'Friday' : 'শুক্রবার',
      6: isEn ? 'Saturday' : 'শনিবার'
    };

    el.innerHTML = order.map((wd) => {
      const isFeni = wd === 0;
      const isFri = wd === 5;
      const isToday = wd === now.weekday;
      const place = isFeni ? (isEn ? 'Feni' : 'ফেনী') : (isEn ? 'Cumilla' : 'কুমিল্লা');
      const time = isFeni
        ? (isEn ? '3:30 – 7 PM' : '৩:৩০ – ৭টা')
        : isFri
          ? (isEn ? '3:00 – 5 PM' : '৩টা – ৫টা')
          : (isEn ? '3:00 – 8 PM' : '৩টা – ৮টা');
      const todayBadge = isToday ? `<span class="week-today-tag">${isEn ? 'Today' : 'আজ'}</span>` : '';
      return `<div class="week-cell ${isFeni ? 'is-feni' : ''} ${isToday ? 'is-today' : ''}">
        <span class="week-day">${names[wd]}</span>
        <span class="week-place">${place}</span>
        <span class="week-time">${time}</span>
        ${todayBadge}
      </div>`;
    }).join('');
  }

  function renderCareList() {
    const el = document.getElementById('care-list');
    if (!el) return;
    const t = TEXT[currentLang];
    el.innerHTML = t.careItems.map((item) => `
      <li class="care-row">
        <span class="care-num">${item.num}</span>
        <div class="care-body">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
        <a href="#booking" class="care-book-link" data-preselect-care="${item.key}">${t.careBook}</a>
      </li>
    `).join('');

    el.querySelectorAll('[data-preselect-care]').forEach((a) => {
      a.addEventListener('click', () => {
        const key = a.getAttribute('data-preselect-care');
        if (key === 'online') {
          selectBookingMode('online');
        } else {
          selectBookingMode('cumilla');
        }
      });
    });
  }

  let selectedMode = 'cumilla';

  function selectBookingMode(mode) {
    selectedMode = mode;
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      const active = btn.getAttribute('data-mode') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const inpersonPanel = document.getElementById('inperson-serial-panel');
    const onlineForm = document.getElementById('serial-form');
    const hoursEl = document.getElementById('inperson-hours-text');
    const descEl = document.getElementById('inperson-desc');
    const callBtn = document.getElementById('btn-call-chamber');
    const isEn = currentLang === 'en';
    const now = getDhakaNow();

    if (mode === 'online') {
      if (inpersonPanel) inpersonPanel.hidden = true;
      if (onlineForm) onlineForm.hidden = false;

      const dateInput = document.getElementById('f-date');
      if (dateInput) {
        dateInput.min = now.todayYmd;
        if (!dateInput.value || dateInput.value < now.todayYmd) {
          dateInput.value = now.todayYmd;
        }
      }
      const hint = document.getElementById('schedule-hint');
      if (hint) {
        hint.textContent = isEn
          ? 'Online Consultation: WhatsApp message ONLY at 01957-110885 (Do not call this number).'
          : 'অনলাইন পরামর্শ: ০১৯৫৭-১১০৮৮৫ নম্বরে শুধু WhatsApp মেসেজ পাঠান (কোনো কল করবেন না)।';
      }
      return;
    }

    if (inpersonPanel) inpersonPanel.hidden = false;
    if (onlineForm) onlineForm.hidden = true;

    if (mode === 'feni') {
      if (hoursEl) {
        hoursEl.textContent = isEn
          ? 'Feni Chamber (DD Lab) • Every Sunday, 3:30 PM – 7:00 PM'
          : 'ফেনী চেম্বার (ডিডি ল্যাব) • প্রতি রবিবার বিকাল ৩:৩০টা – রাত ৭টা';
      }
      if (descEl) {
        descEl.textContent = isEn
          ? 'Feni serial desk is handled separately at 01898-221111 (336 Maa Plaza, SSK Road, Feni).'
          : 'ফেনী চেম্বারের সিরিয়াল আলাদাভাবে সরাসরি ফোনে নেওয়া হয় (৩৩৬ মা প্লাজা, এসএসকে রোড, ফেনী)।';
      }
      if (callBtn) {
        callBtn.href = 'tel:' + (cfg.feniPhone || '01898221111');
        callBtn.textContent = isEn
          ? 'Call for Feni Serial: 01898-221111'
          : 'ফেনী সিরিয়ালের জন্য কল করুন: ০১৮৯৮-২২১১১১';
      }
    } else {
      if (hoursEl) {
        hoursEl.textContent = isEn
          ? 'Cumilla (Moon Hospital) • Sat–Thu 3–8 PM | Friday 3–5 PM (Closed Sunday)'
          : 'কুমিল্লা চেম্বার (মুন হসপিটাল) • শনি–বৃহঃ ৩টা–৮টা | শুক্রবার ৩টা–৫টা (রবিবার বন্ধ)';
      }
      if (descEl) {
        descEl.textContent = isEn
          ? 'Please call the Cumilla serial desk directly on 01717-636003 (Shahid Khawaja Nizamuddin Road, Jhautola).'
          : 'কুমিল্লা চেম্বারে দেখানোর জন্য সরাসরি ০১৭১৭-৬৩৬০০৩ নম্বরে কল করে সিরিয়াল নিন (ঝাউতলা, কুমিল্লা)।';
      }
      if (callBtn) {
        callBtn.href = 'tel:' + (cfg.cumillaPhone || '01717636003');
        callBtn.textContent = isEn
          ? 'Call for Cumilla Serial: 01717-636003'
          : 'কুমিল্লা সিরিয়ালের জন্য কল করুন: ০১৭১৭-৬৩৬০০৩';
      }
    }
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    const t = TEXT[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    const asideUl = document.getElementById('aside-list');
    if (asideUl) {
      asideUl.innerHTML = t.asideItems.map((line) => `<li>${line}</li>`).join('');
    }

    renderCareList();
    const now = getDhakaNow();
    renderWeekStrip(now);

    const st = computeLiveStatus(now);
    const liveBox = document.getElementById('hero-live-status');
    const liveTxt = document.getElementById('hero-live-text');
    if (liveBox && liveTxt) {
      liveTxt.textContent = st.text;
      liveBox.classList.toggle('is-closed', !st.open);
    }

    const stickyCall = document.getElementById('sticky-call-btn');
    if (stickyCall) {
      stickyCall.href = now.weekday === 0
        ? 'tel:' + (cfg.feniPhone || '01898221111')
        : 'tel:' + (cfg.cumillaPhone || '01717636003');
    }

    selectBookingMode(selectedMode);
  }

  function init() {
    if (cfg.demo) {
      const db = document.getElementById('demo-bar');
      if (db) db.hidden = false;
    }

    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', () => {
        const open = mobileNav.hidden;
        mobileNav.hidden = !open;
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobileNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mobileNav.hidden = true;
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'bn' ? 'en' : 'bn';
        localStorage.setItem('rfh_lang', currentLang);
        applyLanguage();
      });
    }

    // Smooth scroll-reveal choreography
    const revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectBookingMode(btn.getAttribute('data-mode')));
    });

    const form = document.getElementById('serial-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const err = document.getElementById('form-error');
        const info = document.getElementById('form-info');
        if (err) err.hidden = true;
        if (info) info.hidden = true;

        const now = getDhakaNow();
        const d = document.getElementById('f-date')?.value || '';
        const name = (document.getElementById('f-name')?.value || '').trim();
        const phone = (document.getElementById('f-phone')?.value || '').trim();
        const age = (document.getElementById('f-age')?.value || '').trim();
        const problem = (document.getElementById('f-problem')?.value || '').trim();
        const isEn = currentLang === 'en';

        if (!d || d < now.todayYmd) {
          if (err) {
            err.textContent = isEn ? 'Please choose today or an upcoming date.' : 'অনুগ্রহ করে আজ বা পরবর্তী কোনো তারিখ বেছে নিন।';
            err.hidden = false;
          }
          return;
        }
        if (!name || !phone || !age) {
          if (err) {
            err.textContent = isEn ? 'Please fill in name, phone number, and age.' : 'অনুগ্রহ করে নাম, মোবাইল নম্বর এবং বয়স লিখুন।';
            err.hidden = false;
          }
          return;
        }

        const placeLabel = isEn ? 'Online Consultation (WhatsApp Only)' : 'অনলাইন পরামর্শ (শুধু WhatsApp)';
        const store = JSON.parse(localStorage.getItem('rfh_demo_bookings_v1') || '[]');
        store.unshift({
          id: Date.now(),
          chamber: placeLabel,
          date: d,
          name,
          phone,
          age,
          problem,
          createdAt: new Date().toISOString()
        });
        localStorage.setItem('rfh_demo_bookings_v1', JSON.stringify(store));

        const waMsg = isEn
          ? `Assalamu Alaikum, I would like an Online Consultation with Dr. Md. Fahmidul Haque.\nPreferred Date: ${d}\nPatient Name: ${name}\nWhatsApp/Phone: ${phone}\nAge: ${age}${problem ? '\nProblem: ' + problem : ''}`
          : `আসসালামু আলাইকুম, আমি ডাঃ মোঃ ফাহমিদুল হক (রিয়ন)-এর অনলাইন পরামর্শ নিতে চাই।\nসম্ভাব্য তারিখ: ${d}\nরোগীর নাম: ${name}\nমোবাইল: ${phone}\nবয়স: ${age}${problem ? '\nসমস্যা: ' + problem : ''}`;

        const waUrl = `https://wa.me/${cfg.whatsappIntl || '8801957110885'}?text=${encodeURIComponent(waMsg)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        if (info) {
          info.textContent = isEn
            ? 'WhatsApp opened for 01957-110885.'
            : '০১৯৫৭-১১০৮৮৫ নম্বরে বার্তা পাঠাতে WhatsApp খোলা হয়েছে।';
          info.hidden = false;
        }
      });
    }

    applyLanguage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
