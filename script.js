(function () {
  'use strict';

  const cfg = window.DOCTOR_CONFIG || {};
  let currentLang = localStorage.getItem('rfh_lang') || 'bn';

  const TEXT = {
    bn: {
      demoLabel: 'ডেমো ওয়েবসাইট',
      demoDashLink: 'সিরিয়াল তালিকা দেখুন →',
      brandName: 'ডাঃ মোঃ ফাহমিদুল হক (রিয়ন)',
      brandRole: 'ইউরোলজি বিশেষজ্ঞ ও সার্জন • কুমিল্লা ও ফেনী',
      navSchedule: 'সময়সূচি',
      navCare: 'চিকিৎসাসেবা',
      navChambers: 'চেম্বার',
      navSerial: 'সিরিয়াল',
      langSwitch: 'English',
      headerCta: 'সিরিয়াল নিন',
      workplace: 'কুমিল্লা মেডিকেল কলেজ এন্ড হাসপাতাল',
      heroName: 'ডাঃ মোঃ ফাহমিদুল হক (রিয়ন)',
      heroSpec: 'ইউরোলজি বিশেষজ্ঞ ও এন্ডো-ল্যাপারোস্কোপিক সার্জন',
      heroDeg: 'এমবিবিএস, বিসিএস (স্বাস্থ্য), এম.এস (ইউরোলজি) — বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয় (প্রাক্তন পিজি হাসপাতাল), ঢাকা',
      heroBmdc: 'বিএমডিসি রেজি: A-63275 • কনসালটেন্ট ইউরোলজিস্ট',
      btnSerial: 'সিরিয়াল নিন',
      btnWhatsapp: 'WhatsApp: ০১৯৫৭-১১০৮৮৫',
      scheduleTitle: 'সাপ্তাহিক রোগী দেখার সময়সূচি ও চেম্বার',
      scheduleSub: 'শনি থেকে শুক্রবার কুমিল্লায় (রবিবার বন্ধ) এবং প্রতি রবিবার ফেনীতে নিয়মিত রোগী দেখেন।',
      cumillaTag: 'কুমিল্লা চেম্বার',
      cumillaHosp: 'মুন হসপিটাল লিমিটেড',
      cumillaDays: 'শনিবার – শুক্রবার (রবিবার বন্ধ)',
      cumillaHours: 'রোগী দেখার সময়: বিকাল ৩টা – রাত ৮টা',
      cumillaAddr: 'শহীদ খাজা নিজাম উদ্দিন রোড, ঝাউতলা, কুমিল্লা।',
      cumillaCall: 'সিরিয়াল (কুমিল্লা): ০১৭১৭-৬৩৬০০৩',
      mapBtn: 'ম্যাপে দেখুন',
      feniTag: 'ফেনী চেম্বার',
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
        { num: '04', key: 'online', title: 'অনলাইন পরামর্শ (WhatsApp)', desc: 'দূরে থাকলে আগের রিপোর্ট WhatsApp-এ পাঠিয়ে পরামর্শ নেওয়ার সুযোগ (০১৯৫৭-১১০৮৮৫)।' }
      ],
      careBook: 'সিরিয়াল নিন →',
      bookingTitle: 'সিরিয়াল বা অনলাইন পরামর্শ নিন',
      bookingSub: 'চেম্বার বেছে নিয়ে তথ্য পূরণ করুন—WhatsApp খুলে যাবে, অথবা সরাসরি সিরিয়াল নম্বরে কল করুন।',
      modeCumilla: 'কুমিল্লা চেম্বার',
      modeCumillaSub: 'শনি–শুক্র (রবি বাদে)',
      modeFeni: 'ফেনী চেম্বার',
      modeFeniSub: 'প্রতি রবিবার',
      modeOnline: 'অনলাইন পরামর্শ',
      modeOnlineSub: 'WhatsApp: ০১৯৫৭-১১০৮৮৫',
      lblDate: 'দেখানোর তারিখ *',
      lblName: 'রোগীর নাম *',
      lblPhone: 'মোবাইল নম্বর *',
      lblAge: 'বয়স *',
      lblProblem: 'মূল সমস্যা (সংক্ষেপে)',
      btnSubmitWa: 'WhatsApp-এ সিরিয়াল পাঠান',
      btnCallChamber: 'সরাসরি কল করুন',
      asideTitle: 'আসার আগে সাথে রাখবেন',
      asideItems: [
        'পূর্ববর্তী প্রস্রাব পরীক্ষা, USG / KUB বা রক্তের ক্রিয়েটিনিন রিপোর্ট (থাকলে)',
        'আগে খাওয়া ওষুধের নাম বা পুরনো প্রেসক্রিপশন',
        'ডায়াবেটিস বা উচ্চ রক্তচাপ থাকলে তার রিপোর্ট'
      ],
      asideOnlineTitle: 'অনলাইন পরামর্শের নম্বর',
      asideOnlineDesc: '০১৯৫৭-১১০৮৮৫ (WhatsApp) — রিপোর্টের স্পষ্ট ছবি পাঠিয়ে সিরিয়াল কনফার্ম করুন।',
      stickyCall: 'কল করুন',
      stickyWa: 'WhatsApp সিরিয়াল',
      footerRole: 'এমবিবিএস, বিসিএস (স্বাস্থ্য), এম.এস (ইউরোলজি) • বিএমডিসি রেজি: A-63275',
      footerNotice: 'এই ওয়েবসাইটের তথ্য রোগীর সচেতনতার জন্য, জরুরি অবস্থায় নিকটস্থ হাসপাতালে যোগাযোগ করুন।',
      footerCredit: 'ওয়েবসাইট: Zayvik'
    },
    en: {
      demoLabel: 'Demo Website — Dr. Md. Fahmidul Haque (Riyon)',
      demoDashLink: 'Open Demo Dashboard →',
      brandName: 'Dr. Md. Fahmidul Haque',
      brandRole: 'Urology Specialist • Cumilla & Feni',
      navSchedule: 'Schedule',
      navCare: 'Treatments',
      navChambers: 'Chambers',
      navSerial: 'Appointment',
      langSwitch: 'বাংলা',
      headerCta: 'Book Serial',
      workplace: 'Cumilla Medical College & Hospital',
      heroName: 'Dr. Md. Fahmidul Haque (Riyon)',
      heroSpec: 'Urology Specialist & Endo-Laparoscopic Surgeon',
      heroDeg: 'MBBS, BCS (Health), MS (Urology) — Bangladesh Medical University (Ex. PG Hospital), Dhaka',
      heroBmdc: 'BMDC Reg. No: A-63275 • Consultant Urologist',
      btnSerial: 'Book Appointment',
      btnWhatsapp: 'WhatsApp: 01957-110885',
      scheduleTitle: 'Weekly Chamber Schedule',
      scheduleSub: 'Available in Cumilla Saturday–Friday (closed Sunday) and in Feni every Sunday.',
      cumillaTag: 'Cumilla Chamber',
      cumillaHosp: 'Moon Hospital Limited',
      cumillaDays: 'Saturday – Friday (Closed Sunday)',
      cumillaHours: 'Visiting Hours: 3:00 PM – 8:00 PM (From 2:30 PM)',
      cumillaAddr: 'Shahid Khawaja Nizamuddin Road, Jhautola, Cumilla.',
      cumillaCall: 'Cumilla Serial: 01717-636003',
      mapBtn: 'View Map',
      feniTag: 'Feni Chamber',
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
        { num: '04', key: 'online', title: 'Online Consultation (WhatsApp)', desc: 'Share test reports via WhatsApp at 01957-110885 for guided follow-up and initial review.' }
      ],
      careBook: 'Book →',
      bookingTitle: 'Book Serial or Online Consultation',
      bookingSub: 'Select your preferred location—WhatsApp opens with your filled appointment request, or call the chamber directly.',
      modeCumilla: 'Cumilla Chamber',
      modeCumillaSub: 'Sat–Fri (Excl. Sun)',
      modeFeni: 'Feni Chamber',
      modeFeniSub: 'Every Sunday',
      modeOnline: 'Online Consultation',
      modeOnlineSub: 'WhatsApp: 01957-110885',
      lblDate: 'Preferred Date *',
      lblName: 'Patient Name *',
      lblPhone: 'Mobile Number *',
      lblAge: 'Age *',
      lblProblem: 'Brief Symptoms (Optional)',
      btnSubmitWa: 'Send via WhatsApp',
      btnCallChamber: 'Call Chamber',
      asideTitle: 'What to Keep Ready',
      asideItems: [
        'Previous USG / KUB, Urine R/E or C/S, and Serum Creatinine reports (if done)',
        'List of current medications or previous prescriptions',
        'Recent diabetes or blood pressure records if applicable'
      ],
      asideOnlineTitle: 'Online Consultation',
      asideOnlineDesc: '01957-110885 (WhatsApp) — Send clear photos of your reports when scheduling.',
      stickyCall: 'Call Now',
      stickyWa: 'WhatsApp',
      footerRole: 'MBBS, BCS (Health), MS (Urology) • BMDC Reg: A-63275',
      footerNotice: 'Information on this website supports patient awareness; in emergencies visit the nearest hospital.',
      footerCredit: 'Website: Zayvik'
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

  function addDaysYmd(ymd, n) {
    const [y, m, d] = ymd.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
  }

  function weekdayOfYmd(ymd) {
    const [y, m, d] = ymd.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  }

  function computeLiveStatus(now) {
    const isEn = currentLang === 'en';
    const { weekday, hour } = now;
    if (weekday === 0) {
      // Sunday: Feni 3:30 PM - 7:00 PM
      if (hour >= 15 && hour < 19) {
        return {
          open: true,
          text: isEn
            ? 'Open Today in Feni (DD Lab) • Until 7:00 PM'
            : 'আজ ফেনীতে রোগী দেখছেন (ডিডি ল্যাব) • রাত ৭টা পর্যন্ত'
        };
      }
      if (hour < 15) {
        return {
          open: false,
          text: isEn
            ? 'Sunday in Feni (DD Lab) • Opens today at 3:30 PM'
            : 'আজ রবিবার ফেনী চেম্বার • বিকেল ৩:৩০টায় বসবেন'
        };
      }
      return {
        open: false,
        text: isEn
          ? 'Closed Now • Next session Monday 3:00 PM in Cumilla'
          : 'এখন বন্ধ • আগামীকাল সোমবার বিকাল ৩টায় কুমিল্লায় বসবেন'
      };
    }

    // Sat–Fri (excluding Sunday): Cumilla 3 PM - 8 PM
    if (hour >= 15 && hour < 20) {
      return {
        open: true,
        text: isEn
          ? 'Open Today in Cumilla (Moon Hospital) • Until 8:00 PM'
          : 'এখন কুমিল্লায় রোগী দেখছেন (মুন হসপিটাল) • রাত ৮টা পর্যন্ত'
      };
    }
    if (hour < 15) {
      return {
        open: false,
        text: isEn
          ? 'Cumilla Chamber (Moon Hospital) • Today from 3:00 PM – 8:00 PM'
          : 'আজ কুমিল্লা চেম্বার • বিকাল ৩টা – রাত ৮টা পর্যন্ত বসবেন'
      };
    }
    if (weekday === 6) {
      return {
        open: false,
        text: isEn
          ? 'Closed Now • Tomorrow Sunday 3:30 PM in Feni'
          : 'এখন বন্ধ • আগামীকাল রবিবার বিকাল ৩:৩০টায় ফেনীতে বসবেন'
      };
    }
    return {
      open: false,
      text: isEn
        ? 'Closed Now • Next session tomorrow 3:00 PM in Cumilla'
        : 'এখন বন্ধ • আগামীকাল বিকাল ৩টায় কুমিল্লায় বসবেন'
    };
  }

  function renderWeekStrip(now) {
    const el = document.getElementById('week-strip');
    if (!el) return;
    const isEn = currentLang === 'en';
    const order = [6, 0, 1, 2, 3, 4, 5]; // Sat..Fri
    const names = isEn
      ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      : ['রবিবার', 'শনি', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহঃ', 'শুক্রবার'];
    names[0] = isEn ? 'Sunday' : 'রবিবার';
    names[1] = isEn ? 'Monday' : 'সোমবার';
    names[2] = isEn ? 'Tuesday' : 'মঙ্গলবার';
    names[3] = isEn ? 'Wednesday' : 'বুধবার';
    names[4] = isEn ? 'Thursday' : 'বৃহঃ';
    names[5] = isEn ? 'Friday' : 'শুক্রবার';
    names[6] = isEn ? 'Saturday' : 'শনিবার';

    el.innerHTML = order.map((wd) => {
      const isFeni = wd === 0;
      const isToday = wd === now.weekday;
      const place = isFeni ? (isEn ? 'Feni' : 'ফেনী') : (isEn ? 'Cumilla' : 'কুমিল্লা');
      const time = isFeni ? (isEn ? '3:30 – 7 PM' : '৩:৩০ – ৭টা') : (isEn ? '3:00 – 8 PM' : '৩টা – ৮টা');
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
        const prob = document.getElementById('f-problem');
        if (key === 'online') {
          selectBookingMode('online');
        } else if (prob) {
          const hit = t.careItems.find((x) => x.key === key);
          if (hit) prob.value = hit.title;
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

    const dateInput = document.getElementById('f-date');
    const callBtn = document.getElementById('btn-call-chamber');
    const now = getDhakaNow();

    if (dateInput) {
      dateInput.min = now.todayYmd;
      if (mode === 'feni') {
        for (let i = 0; i <= 7; i++) {
          const cand = addDaysYmd(now.todayYmd, i);
          if (weekdayOfYmd(cand) === 0) {
            dateInput.value = cand;
            break;
          }
        }
      } else if (mode === 'cumilla') {
        if (!dateInput.value || dateInput.value < now.todayYmd || weekdayOfYmd(dateInput.value) === 0) {
          for (let i = 0; i <= 7; i++) {
            const cand = addDaysYmd(now.todayYmd, i);
            if (weekdayOfYmd(cand) !== 0) {
              dateInput.value = cand;
              break;
            }
          }
        }
      } else if (!dateInput.value || dateInput.value < now.todayYmd) {
        dateInput.value = now.todayYmd;
      }
      updateScheduleHint();
    }

    if (callBtn) {
      if (mode === 'feni') {
        callBtn.href = 'tel:' + (cfg.feniPhone || '01898221111');
        callBtn.textContent = currentLang === 'en' ? 'Call Feni: 01898-221111' : 'কল করুন (ফেনী): ০১৮৯৮-২২১১১১';
      } else if (mode === 'cumilla') {
        callBtn.href = 'tel:' + (cfg.cumillaPhone || '01717636003');
        callBtn.textContent = currentLang === 'en' ? 'Call Cumilla: 01717-636003' : 'কল করুন (কুমিল্লা): ০১৭১৭-৬৩৬০০৩';
      } else {
        callBtn.href = 'https://wa.me/' + (cfg.whatsappIntl || '8801957110885');
        callBtn.textContent = currentLang === 'en' ? 'WhatsApp: 01957-110885' : 'WhatsApp: ০১৯৫৭-১১০৮৮৫';
      }
    }
  }

  function updateScheduleHint() {
    const hint = document.getElementById('schedule-hint');
    const dateInput = document.getElementById('f-date');
    if (!hint || !dateInput) return;
    const isEn = currentLang === 'en';
    const d = dateInput.value;
    if (!d) return;
    const wd = weekdayOfYmd(d);

    if (selectedMode === 'online') {
      hint.textContent = isEn
        ? 'Online Consultation: Reports are reviewed via WhatsApp (01957-110885).'
        : 'অনলাইন পরামর্শ: WhatsApp-এ (০১৯৫৭-১১০৮৮৫) রিপোর্ট পাঠিয়ে সময় নির্ধারণ করুন।';
      return;
    }

    if (wd === 0) {
      if (selectedMode === 'cumilla') selectBookingMode('feni');
      hint.textContent = isEn
        ? 'Sunday selected — Feni Chamber (DD Lab, 3:30 PM – 7:00 PM) is active.'
        : 'রবিবার — ফেনী চেম্বার (ডিডি ল্যাব, বিকাল ৩:৩০টা – রাত ৭টা) নির্ধারিত হয়েছে।';
    } else {
      if (selectedMode === 'feni') selectBookingMode('cumilla');
      hint.textContent = isEn
        ? 'Cumilla Chamber (Moon Hospital, 3:00 PM – 8:00 PM) is selected.'
        : 'কুমিল্লা চেম্বার (মুন হসপিটাল, বিকাল ৩টা – রাত ৮টা) নির্ধারিত হয়েছে।';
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

    const stickyCall = document.querySelector('.sticky-call');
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

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectBookingMode(btn.getAttribute('data-mode')));
    });

    const dateInput = document.getElementById('f-date');
    if (dateInput) {
      dateInput.addEventListener('change', updateScheduleHint);
    }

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

        const placeLabel = selectedMode === 'feni'
          ? (isEn ? 'Feni (DD Lab - Sunday 3:30-7 PM)' : 'ফেনী চেম্বার (ডিডি ল্যাব - রবিবার বিকাল ৩:৩০–৭টা)')
          : selectedMode === 'online'
            ? (isEn ? 'Online Consultation' : 'অনলাইন পরামর্শ')
            : (isEn ? 'Cumilla (Moon Hospital - 3-8 PM)' : 'কুমিল্লা চেম্বার (মুন হসপিটাল - বিকাল ৩–৮টা)');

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
          ? `Assalamu Alaikum, I would like an appointment with Dr. Md. Fahmidul Haque.\nLocation: ${placeLabel}\nDate: ${d}\nName: ${name}\nPhone: ${phone}\nAge: ${age}${problem ? '\nProblem: ' + problem : ''}`
          : `আসসালামু আলাইকুম, আমি ডাঃ মোঃ ফাহমিদুল হক (রিয়ন)-এর সিরিয়াল নিতে চাই।\nচেম্বার/ধরন: ${placeLabel}\nতারিখ: ${d}\nরোগীর নাম: ${name}\nমোবাইল: ${phone}\nবয়স: ${age}${problem ? '\nসমস্যা: ' + problem : ''}`;

        const waUrl = `https://wa.me/${cfg.whatsappIntl || '8801957110885'}?text=${encodeURIComponent(waMsg)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        if (info) {
          info.textContent = isEn
            ? 'WhatsApp opened with your serial details.'
            : 'আপনার সিরিয়ালের তথ্যসহ WhatsApp খোলা হয়েছে।';
          info.hidden = false;
        }
      });
    }

    applyLanguage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
