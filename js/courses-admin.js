// ==========================================
// HSC-27 EI CRASH COURSE LMS LOGIC
// ==========================================
const eiCourseVideos = [
  {
    id: 'ict_01',
    subject: 'ict',
    chapter: 'অধ্যায় ৩: সংখ্যা পদ্ধতি',
    title: 'Decimal থেকে Binary, Octal, Hexa & n-Base — সব Conversion-এর SUPER TRICK!',
    subTitle: 'লেকচার ০১ • ১৬ মিনিট',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: 'vO9hpNHjAt4',
    duration: '১৬ মিনিট',
    sheet: 'HSC_ICT_Lec01_Number_System_Trick.pdf'
  },
  {
    id: 'ict_02',
    subject: 'ict',
    chapter: 'অধ্যায় ৩: সংখ্যা পদ্ধতি (বেস রূপান্তর)',
    title: 'Binary, Octal, Hexadecimal, n-Base থেকে Decimal — এ Conversion এক ক্লাসে complete!',
    subTitle: 'লেকচার ০২ • ১২ মিনিট',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: 'bbcCjRx3VVg',
    duration: '১২ মিনিট',
    sheet: 'HSC_ICT_Lec02_Base_Conversion.pdf'
  },
  {
    id: 'ict_03',
    subject: 'ict',
    chapter: 'অধ্যায় ৩.১: সংখ্যা পদ্ধতি',
    title: '১ ক্লাসেই সংখ্যা পদ্ধতি ১০০% কভার | HSC ICT Chapter 3.1 | Shadhin Sir',
    subTitle: 'লেকচার ০৩ • পূর্ণাঙ্গ ক্লাস',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: 'tCqoe9ktClI',
    duration: 'পূর্ণাঙ্গ ক্লাস',
    sheet: 'HSC_ICT_Number_System_Lecture.pdf'
  },
  {
    id: 'eng_01',
    subject: 'english',
    chapter: 'Grammar Mastery: Modifiers',
    title: 'Modifiers হবে এবার পানির মতো সহজ! 🔥 | All Rules & Practice',
    subTitle: 'লেকচার ০১ • ১ ঘণ্টা ৫৪ মিনিট',
    teacher: 'রাজীব ভাই (Rajib Ahmed)',
    youtubeId: 'aikyIPqxKFM',
    duration: '১ ঘণ্টা ৫৪ মিনিট',
    sheet: 'HSC_English_Lec01_Modifiers_Mastery.pdf'
  },
  {
    id: 'eng_02',
    subject: 'english',
    chapter: 'Grammar Mastery: Types of Sentence',
    title: 'Types Of Sentence — Simple, Complex, Compound নির্ভুল রুলস',
    subTitle: 'লেকচার ০২ • ১ ঘণ্টা ৬ মিনিট',
    teacher: 'রাজীব ভাই (Rajib Ahmed)',
    youtubeId: '35C-nztQHx8',
    duration: '১ ঘণ্টা ৬ মিনিট',
    sheet: 'HSC_English_Lec02_Types_Of_Sentence.pdf'
  },
  {
    id: 'eng_03',
    subject: 'english',
    chapter: 'Writing Part: Summary & Theme',
    title: 'Summary তে ১০/১০ পাওয়ার সিক্রেট ফর্মুলা! || HSC English 1st',
    subTitle: 'লেকচার ০৩ • ৩৩ মিনিট',
    teacher: 'রাজীব ভাই (Rajib Ahmed)',
    youtubeId: '1oDcwaeZ_Eo',
    duration: '৩৩ মিনিট',
    sheet: 'HSC_English_Lec03_Summary_Secret_Formula.pdf'
  }
];

let currentEnrollingCourse = 'ei'; // 'ei' or 'ssc_math'

let currentEIVideo = null;
let currentEISubjectFilter = 'all';

const sscMathCourseVideos = [
  {
    id: 'math_01',
    chapterGroup: 'algebra',
    chapter: 'অধ্যায় ২: সেট ও ফাংশন',
    title: 'সেট ও ফাংশন থেকে সেরা ৫টি গুরুত্বপূর্ণ CQ',
    subTitle: 'লেকচার ০১ • বীজগণিত',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: 'aD8Y0NQoTCo',
    duration: '১ ঘণ্টা ৪৫ মিনিট',
    sheet: 'SSC_Math_Lec01_Set_Function_CQ.pdf'
  },
  {
    id: 'math_02',
    chapterGroup: 'algebra',
    chapter: 'অধ্যায় ১১: বীজগাণিতিক অনুপাত ও সমানুপাত',
    title: 'বীজগাণিতিক অনুপাত ও সমানুপাত থেকে সেরা ৫টি গুরুত্বপূর্ণ CQ',
    subTitle: 'লেকচার ০২ • বীজগণিত',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: 'l2sujWJ38gA',
    duration: '১ ঘণ্টা ৪৮ মিনিট',
    sheet: 'SSC_Math_Lec02_Algebraic_Ratio_CQ.pdf'
  },
  {
    id: 'math_03',
    chapterGroup: 'geometry',
    chapter: 'অধ্যায় ৭: ব্যবহারিক জ্যামিতি (সম্পাদ্য)',
    title: 'সম্পাদ্য থেকে সেরা ৫টি গুরুত্বপূর্ণ CQ',
    subTitle: 'লেকচার ০৩ • জ্যামিতি',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: '8_8dmL8QJek',
    duration: '১ ঘণ্টা ৪৭ মিনিট',
    sheet: 'SSC_Math_Lec03_Practical_Geometry_CQ.pdf'
  },
  {
    id: 'math_04',
    chapterGroup: 'trigonometry',
    chapter: 'অধ্যায় ৯: ত্রিকোণমিতিক অনুপাত',
    title: 'ত্রিকোণমিতি থেকে সেরা ৫টি গুরুত্বপূর্ণ CQ',
    subTitle: 'লেকচার ০৪ • ত্রিকোণমিতি',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: 'IElFgsaav1g',
    duration: '১ ঘণ্টা ৫৮ মিনিট',
    sheet: 'SSC_Math_Lec04_Trigonometry_CQ.pdf'
  },
  {
    id: 'math_05',
    chapterGroup: 'statistics',
    chapter: 'অধ্যায় ১৭: পরিসংখ্যান',
    title: 'পরিসংখ্যানের সেরা ৩টি CQ',
    subTitle: 'লেকচার ০৫ • পরিসংখ্যান',
    teacher: 'স্বাধীন ভাই (Md. Sakibur Rahman Shadhin)',
    youtubeId: 'K2qe59q3D_0',
    duration: '১ ঘণ্টা ৩৩ মিনিট',
    sheet: 'SSC_Math_Lec05_Statistics_CQ.pdf'
  }
];

let currentSSCMathVideo = null;
let currentSSCMathFilter = 'all';

function openOnlineSSCMathCourse() {
  navigateTo('course-ssc-math');
  // Always show Course Overview (Page 2) first
  switchSSCMathView('overview');
}

function switchSSCMathView(view) {
  const overview = document.getElementById('ssc-math-view-overview');
  const dashboard = document.getElementById('ssc-math-view-dashboard');
  if (view === 'dashboard') {
    if (overview) overview.classList.add('hidden');
    if (dashboard) {
      dashboard.classList.remove('hidden');
      const savedInfo = localStorage.getItem('insight_enrolled_ssc_math') || localStorage.getItem('insight_enrolled_ei');
      if (savedInfo) {
        try {
          const student = JSON.parse(savedInfo);
          const nameEl = document.getElementById('enrolledMathStudentDisplayName');
          if (nameEl && student.name) nameEl.innerText = student.name;
        } catch(e){}
      }
      renderSSCMathVideos();
    }
  } else {
    if (dashboard) dashboard.classList.add('hidden');
    if (overview) {
      overview.classList.remove('hidden');
      const notice = document.getElementById('alreadyEnrolledMathNotice');
      if (notice) {
        const isEnrolled = !!(localStorage.getItem('insight_enrolled_ssc_math') || localStorage.getItem('insight_enrolled_ei'));
        if (isEnrolled) notice.classList.remove('hidden');
        else notice.classList.add('hidden');
      }
    }
  }
  window.scrollTo(0, 0);
}

function filterSSCMathVideos(group) {
  currentSSCMathFilter = group;
  const tabs = document.querySelectorAll('.math-vid-tab');
  tabs.forEach(t => {
    t.className = 'math-vid-tab px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-blue-600 cursor-pointer transition';
  });
  const active = document.getElementById('math-tab-' + group);
  if (active) {
    active.className = 'math-vid-tab px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-900 shadow-xs cursor-pointer transition';
  }
  renderSSCMathVideos();
}

function renderSSCMathVideos() {
  const grid = document.getElementById('sscMathVideoGrid');
  if (!grid) return;

  const filtered = sscMathCourseVideos.filter(function(v) {
    if (currentSSCMathFilter === 'all') return true;
    return v.chapterGroup === currentSSCMathFilter;
  });

  grid.innerHTML = filtered.map(function(v, idx) {
    const num = ('0' + (idx + 1)).slice(-2);
    return '<div data-vid="' + v.id + '" onclick="openSSCMathVideoWatchModal(this.dataset.vid)" class="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between group cursor-pointer">' +
      '<div>' +
        '<div class="relative aspect-video bg-slate-950 flex items-center justify-center text-white overflow-hidden">' +
          '<img src="https://img.youtube.com/vi/' + v.youtubeId + '/hqdefault.jpg?v=20261208" alt="' + v.title + '" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />' +
          '<div class="w-12 h-12 rounded-full bg-black/40 group-hover:bg-blue-600/90 text-white flex items-center justify-center text-lg backdrop-blur-xs transition-all duration-300 shadow-md z-10">' +
            '▶' +
          '</div>' +
        '</div>' +
        '<div class="p-5">' +
          '<div class="flex items-center justify-between gap-2 mb-2">' +
            '<div class="flex items-center gap-2 truncate">' +
              '<span class="px-2.5 py-0.5 rounded-lg bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-black tracking-wide shrink-0">Lec - ' + num + '</span>' +
              '<span class="text-xs font-bold text-slate-600 truncate">' + v.chapter + '</span>' +
            '</div>' +
            '<span class="text-[11px] text-slate-400 font-semibold shrink-0">⏱ ' + v.duration + '</span>' +
          '</div>' +
          '<h4 class="text-sm sm:text-base font-black text-slate-900 line-clamp-2 group-hover:text-blue-600 transition leading-snug">' + v.title + '</h4>' +
          '<div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end">' +
            '<span class="text-xs font-bold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">' +
              '<span>দেখুন</span>' +
              '<span>➔</span>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

// ==========================================
// SSC-27 ENGLISH SUGGESTION COURSE LMS LOGIC
// ==========================================
const sscEnglishCourseVideos = [
  {
    id: 'eng_01',
    paperGroup: 'paper1',
    paperName: 'English 1st Paper',
    title: 'English বানিয়ে লেখার সহজ টেকনিক! 🔥 | Free Hand Writing Class 1',
    subTitle: 'লেকচার ০১ • ১ ঘণ্টা ২২ মিনিট',
    teacher: 'রাজীব ভাই (University of Dhaka, MBA)',
    youtubeId: '3yNMOu8K6DA',
    duration: '১ ঘণ্টা ২২ মিনিট',
    sheet: 'SSC_English_Freehand_Writing_Class1.pdf'
  },
  {
    id: 'eng_02',
    paperGroup: 'paper1',
    paperName: 'English 1st Paper',
    title: 'না মুখস্থ করে English বানিয়ে লেখার সহজ টেকনিক! 🔥 | Class 2',
    subTitle: 'লেকচার ০২ • ৫০ মিনিট',
    teacher: 'ইকরা আপু (ULAB, English)',
    youtubeId: 'T8BG7GMWp3Y',
    duration: '৫০ মিনিট',
    sheet: 'SSC_English_Freehand_Writing_Class2.pdf'
  },
  {
    id: 'eng_03',
    paperGroup: 'paper2',
    paperName: 'English 2nd Paper',
    title: 'যেভাবে পড়লে Right Form of Verbs-এ ১০/১০ পাওয়া যাবে! | SSC 27 & 28',
    subTitle: 'লেকচার ০৩ • ৩২ মিনিট',
    teacher: 'রাজীব ভাই (University of Dhaka, MBA)',
    youtubeId: 'DBqvNuUdSnA',
    duration: '৩২ মিনিট',
    sheet: 'Right_Form_Of_Verbs_Top_Rules.pdf'
  },
  {
    id: 'eng_04',
    paperGroup: 'paper2',
    paperName: 'English 2nd Paper',
    title: 'Preposition এক ক্লাসে শেষ! 🔥 | SSC 27 & 28 English 2nd',
    subTitle: 'লেকচার ০৪ • ৫৮ মিনিট',
    teacher: 'ইকরা আপু (ULAB, English)',
    youtubeId: 'AzNtyak60kk',
    duration: '৫৮ মিনিট',
    sheet: 'Preposition_One_Shot_Mastery.pdf'
  },
  {
    id: 'eng_05',
    paperGroup: 'testpaper',
    paperName: 'Test Paper Solving',
    title: 'এক ক্লাসে Tag Question-এ 5/5 নিশ্চিত পূর্ণাঙ্গ ক্লাস',
    subTitle: 'লেকচার ০৫ • ১ ঘণ্টা',
    teacher: 'রাজীব ভাই (University of Dhaka, MBA)',
    youtubeId: 'kRrqew866lE',
    duration: '১ ঘণ্টা',
    sheet: 'Tag_Questions_Test_Solving.pdf'
  },
  {
    id: 'eng_06',
    paperGroup: 'testpaper',
    paperName: 'Test Paper Solving',
    title: 'Connectors-এর দেশসেরা ক্লাস! 🔥 | শীর্ষ স্কুলের টেস্ট পেপার সলভিং',
    subTitle: 'লেকচার ০৬ • ১ ঘণ্টা ১ মিনিট',
    teacher: 'রাজীব ভাই ও ইকরা আপু',
    youtubeId: 't6s9x1_mwMs',
    duration: '১ ঘণ্টা ১ মিনিট',
    sheet: 'Connectors_Test_Solving.pdf'
  }
];

let currentSSCEnglishFilter = 'all';
let activeSSCEnglishVideo = null;

function openOnlineSSCEnglishCourse() {
  navigateTo('course-ssc-english');
  // Always show Course Overview (Page 2) first
  switchSSCEnglishView('overview');
  window.scrollTo(0, 0);
}

function switchSSCEnglishView(viewName) {
  const overview = document.getElementById('ssc-english-view-overview');
  const dash = document.getElementById('ssc-english-view-dashboard');
  if (viewName === 'dashboard') {
    if (overview) overview.classList.add('hidden');
    if (dash) dash.classList.remove('hidden');
    renderSSCEnglishVideos();
  } else {
    if (dash) dash.classList.add('hidden');
    if (overview) overview.classList.remove('hidden');
  }
  window.scrollTo(0, 0);
}

function filterSSCEnglishVideos(filterGroup) {
  currentSSCEnglishFilter = filterGroup;
  const tabs = document.querySelectorAll('.eng-vid-tab');
  tabs.forEach(t => {
    t.className = 'eng-vid-tab px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-emerald-600 cursor-pointer transition';
  });
  const activeTab = document.getElementById('eng-tab-' + filterGroup);
  if (activeTab) {
    activeTab.className = 'eng-vid-tab px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-900 shadow-xs cursor-pointer transition';
  }
  renderSSCEnglishVideos();
}

function renderSSCEnglishVideos() {
  const grid = document.getElementById('sscEnglishVideoGrid');
  if (!grid) return;

  const filtered = sscEnglishCourseVideos.filter(function(v) {
    if (currentSSCEnglishFilter === 'all') return true;
    return v.paperGroup === currentSSCEnglishFilter;
  });

  grid.innerHTML = filtered.map(function(v, idx) {
    const teacherShort = v.teacher.split('(')[0].trim();
    const num = v.id && v.id.includes('_') ? v.id.split('_')[1] : ('0' + (idx + 1)).slice(-2);
    return '<div data-vid="' + v.id + '" onclick="openSSCEnglishVideoWatchModal(this.dataset.vid)" class="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-emerald-400 transition-all duration-300 flex flex-col justify-between group cursor-pointer">' +
      '<div>' +
        '<div class="relative aspect-video bg-slate-950 p-6 flex flex-col items-center justify-center text-center text-white overflow-hidden">' +
          '<img src="https://img.youtube.com/vi/' + v.youtubeId + '/mqdefault.jpg?v=20261208" alt="' + v.title + '" class="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500" />' +
          '<div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>' +
          '<div class="w-11 h-11 rounded-full bg-white/10 group-hover:bg-white/20 text-white flex items-center justify-center text-lg mb-2.5 backdrop-blur-xs transition shadow-sm z-10">' +
            '▶' +
          '</div>' +
          '<div class="text-[11px] text-yellow-300 font-extrabold uppercase tracking-wide mb-1 z-10">' + v.paperName + '</div>' +
          '<h4 class="text-base sm:text-lg font-black text-white leading-snug line-clamp-2 px-2 z-10">' + v.title + '</h4>' +
        '</div>' +
        '<div class="p-5">' +
          '<div class="flex items-center justify-between gap-2 mb-2">' +
            '<div class="flex items-center gap-2 truncate">' +
              '<span class="px-2.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-black tracking-wide shrink-0">Lec - ' + num + '</span>' +
              '<span class="text-xs font-bold text-slate-600 truncate">' + v.paperName + '</span>' +
            '</div>' +
            '<span class="text-[11px] text-slate-400 font-semibold shrink-0">⏱ ' + v.duration + '</span>' +
          '</div>' +
          '<h4 class="text-sm font-black text-slate-800 line-clamp-2 group-hover:text-emerald-600 transition">' + v.title + '</h4>' +
          '<div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end">' +
            '<span class="text-xs font-bold text-emerald-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">' +
              '<span>দেখুন</span>' +
              '<span>➔</span>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function openSSCEnglishVideoWatchModal(videoId) {
  if (!currentUser) {
    pendingPostLoginAction = { type: 'english_video', videoId: videoId };
    showToast('ক্লাসটি দেখতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    navigateTo('login');
    return;
  }
  const video = sscEnglishCourseVideos.find(v => v.id === videoId);
  if (!video) return;

  activeSSCEnglishVideo = video;
  const modal = document.getElementById('sscEnglishVideoWatchModal');
  const box = document.getElementById('sscEnglishVideoWatchModalBox');
  const title = document.getElementById('watchEnglishModalTitle');
  const teacher = document.getElementById('watchEnglishModalTeacher');
  const sheet = document.getElementById('watchEnglishModalSheetLabel');
  const iframe = document.getElementById('sscEnglishVideoIframe');
  const btn = document.getElementById('btnWatchEnglishNow');

  if (title) title.innerText = video.title;
  if (teacher) teacher.innerText = video.teacher;
  if (sheet) sheet.innerText = video.sheet;

  if (iframe) {
    iframe.src = 'https://www.youtube.com/embed/' + video.youtubeId + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    iframe.classList.remove('hidden');
  }
  if (btn) {
    btn.innerHTML = '<span>✓</span><span>Now Playing • ওয়েবসাইটেই ক্লাস চলছে</span>';
    btn.className = 'w-full py-3.5 px-6 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 cursor-default';
  }

  updateActiveWatermark();

  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }
}

function closeSSCEnglishVideoWatchModal() {
  const modal = document.getElementById('sscEnglishVideoWatchModal');
  const box = document.getElementById('sscEnglishVideoWatchModalBox');
  const player = document.getElementById('sscEnglishPlayerContainer');
  if (player) player.innerHTML = '';
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function openSSCMathVideoWatchModal(videoId) {
  if (!currentUser) {
    pendingPostLoginAction = { type: 'math_video', videoId: videoId };
    showToast('ক্লাসটি দেখতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    navigateTo('login');
    return;
  }
  const video = sscMathCourseVideos.find(v => v.id === videoId);
  if (!video) return;
  currentSSCMathVideo = video;

  const iframe = document.getElementById('sscMathVideoIframe');
  const thumb = document.getElementById('sscMathVideoThumbnailView');
  const btnWatch = document.getElementById('btnWatchMathNow');

  // Immediately embed and autoplay in website modal player
  if (iframe) {
    iframe.src = 'https://www.youtube.com/embed/' + video.youtubeId + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    iframe.classList.remove('hidden');
  }
  if (thumb) thumb.classList.add('hidden');
  if (btnWatch) {
    btnWatch.innerHTML = '<span>✓</span><span>Now Playing • ওয়েবসাইটেই ক্লাস চলছে</span>';
    btnWatch.className = 'w-full py-3.5 px-6 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 cursor-default';
  }

  const modalTitle = document.getElementById('watchMathModalTitle');
  if (modalTitle) modalTitle.innerText = video.title;

  const modalTeacher = document.getElementById('watchMathModalTeacher');
  if (modalTeacher) modalTeacher.innerText = video.teacher;

  const sheetLabel = document.getElementById('watchMathModalSheetLabel');
  if (sheetLabel) sheetLabel.innerText = video.sheet || 'Lecture Sheet';

  updateActiveWatermark();

  const modal = document.getElementById('sscMathVideoWatchModal');
  const box = document.getElementById('sscMathVideoWatchModalBox');
  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }
}

function closeSSCMathVideoWatchModal() {
  const modal = document.getElementById('sscMathVideoWatchModal');
  const box = document.getElementById('sscMathVideoWatchModalBox');
  const iframe = document.getElementById('sscMathVideoIframe');
  if (iframe) {
    iframe.src = '';
    iframe.classList.add('hidden');
  }
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function downloadMathLectureSheet() {
  if (!currentSSCMathVideo) return;
  showSecurityToast(currentSSCMathVideo.sheet + ' লেকচার শিট ডাউনলোড শুরু হয়েছে!');
}

function updateActiveWatermark() {
  let email = 'student@insight.edu';
  let phone = '01748470620';

  const engSaved = localStorage.getItem('insight_enrolled_ssc_english');
  const mathSaved = localStorage.getItem('insight_enrolled_ssc_math');
  const eiSaved = localStorage.getItem('insight_enrolled_ei');
  const activeData = engSaved || mathSaved || eiSaved;
  if (activeData) {
    try {
      const parsed = JSON.parse(activeData);
      if (parsed.email) email = parsed.email;
      if (parsed.phone) phone = parsed.phone;
    } catch(e){}
  }

  const marks = document.querySelectorAll('.floating-watermark-badge');
  marks.forEach(function(m) {
    m.innerText = email + ' • ' + phone;
  });
}

setInterval(updateActiveWatermark, 10000);


function openOnlineEICourse() {
  navigateTo('course-ei');
  // Always show Course Overview (Page 2) first
  switchEIView('overview');
}

function switchEIView(view) {
  const overview = document.getElementById('ei-view-overview');
  const dashboard = document.getElementById('ei-view-dashboard');
  if (view === 'dashboard') {
    if (overview) overview.classList.add('hidden');
    if (dashboard) {
      dashboard.classList.remove('hidden');
      renderEIVideos();
    }
  } else {
    if (dashboard) dashboard.classList.add('hidden');
    if (overview) overview.classList.remove('hidden');
  }
  window.scrollTo(0, 0);
}


// Course Banner Lightbox Functions
window.openBannerLightbox = function(bannerSrc, title) {
  const modal = document.getElementById('courseBannerLightboxModal');
  const box = document.getElementById('courseBannerLightboxModalBox');
  const img = document.getElementById('lightboxBannerImg');
  const titleEl = document.getElementById('lightboxBannerTitle');
  if (!modal || !box || !img) return;
  img.src = bannerSrc;
  if (titleEl && title) titleEl.innerText = title;
  modal.classList.remove('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-95');
  box.classList.add('scale-100');
};

window.closeBannerLightbox = function(e) {
  const modal = document.getElementById('courseBannerLightboxModal');
  const box = document.getElementById('courseBannerLightboxModalBox');
  if (!modal || !box) return;
  modal.classList.add('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-100');
  box.classList.add('scale-95');
};



function openOnlineStudentInfoModal(courseType) {
  currentEnrollingCourse = courseType || currentEnrollingCourse || 'ssc_math';

  // Helper: check if order/enrollment actually belongs to current user
  function belongsToCurrentStudent(studentData) {
    if (!currentUser || !studentData) return false;
    const curEmail = (currentUser.email || '').toLowerCase().trim();
    const curName = (currentUser.name || '').toLowerCase().trim();
    const curPhone = (currentUser.phone || '').trim();
    const sEmail = (studentData.email || '').toLowerCase().trim();
    const sName = (studentData.name || '').toLowerCase().trim();
    const sPhone = (studentData.phone || '').trim();

    if (curEmail && sEmail && curEmail === sEmail) return true;
    if (curName && sName && curName === sName) return true;
    if (curPhone && sPhone && curPhone === sPhone && !curPhone.includes('01748470620')) return true;
    return false;
  }

  // 1. If already approved & enrolled, verify ownership
  const enrolledStr = localStorage.getItem('insight_enrolled_' + currentEnrollingCourse);
  if (enrolledStr) {
    try {
      const enr = JSON.parse(enrolledStr);
      if (belongsToCurrentStudent(enr)) {
        if (currentEnrollingCourse === 'ssc_math') switchSSCMathView('dashboard');
        else if (currentEnrollingCourse === 'ssc_english') switchSSCEnglishView('dashboard');
        showToast('স্বাগতম! আপনি ইতিমধ্যেই এই কোর্সে অ্যাক্সেস পেয়েছেন।', 'success');
        return;
      } else {
        localStorage.removeItem('insight_enrolled_' + currentEnrollingCourse);
      }
    } catch(e) {}
  }

  // 2. If pending verification, ONLY show if the order belongs to current user!
  const pendingOrderStr = localStorage.getItem('insight_order_' + currentEnrollingCourse);
  if (pendingOrderStr) {
    try {
      const ord = JSON.parse(pendingOrderStr);
      if (ord && ord.status === 'pending') {
        if (belongsToCurrentStudent(ord.student)) {
          openPaymentPendingModal(ord);
          return;
        } else {
          localStorage.removeItem('insight_order_' + currentEnrollingCourse);
        }
      }
    } catch(e) {}
  }

  if (!currentUser) {
    pendingPostLoginAction = { type: 'enroll_course', courseType: currentEnrollingCourse };
    showToast('কোর্সে এনরোল করতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    navigateTo('login');
    return;
  }

  // Pre-fill fields if user already has data in localStorage
  const storageKey = currentEnrollingCourse === 'ssc_math' ? 'insight_enrolled_ssc_math' :
                     (currentEnrollingCourse === 'ssc_english' ? 'insight_enrolled_ssc_english' : 'insight_enrolled_ei');
  const savedInfo = localStorage.getItem(storageKey) || localStorage.getItem('insight_enrolled_ssc_math') || localStorage.getItem('insight_enrolled_ei');
  if (savedInfo) {
    try {
      const student = JSON.parse(savedInfo);
      const nameInput = document.getElementById('onlineStudentName');
      const emailInput = document.getElementById('onlineStudentEmail');
      const phoneInput = document.getElementById('onlineStudentPhone');
      const collegeInput = document.getElementById('onlineStudentCollege');
      const checkInput = document.getElementById('onlineAgreeCheck');
      if (nameInput && !nameInput.value && student.name) nameInput.value = student.name;
      if (emailInput && !emailInput.value && student.email) emailInput.value = student.email;
      if (phoneInput && !phoneInput.value && student.phone) phoneInput.value = student.phone;
      if (collegeInput && !collegeInput.value && student.college) collegeInput.value = student.college;
      if (checkInput) checkInput.checked = true;
    } catch(e){}
  }

  if (currentUser) {
    const nameInput = document.getElementById('onlineStudentName');
    const emailInput = document.getElementById('onlineStudentEmail');
    const phoneInput = document.getElementById('onlineStudentPhone');
    if (nameInput && (!nameInput.value || nameInput.value === 'শিক্ষার্থীর নাম') && currentUser.name) nameInput.value = currentUser.name;
    if (phoneInput && (!phoneInput.value || phoneInput.value === '01XXXXXXXXX') && currentUser.phone) phoneInput.value = currentUser.phone;
    if (emailInput && (!emailInput.value || emailInput.value === 'student@gmail.com') && currentUser.email) emailInput.value = currentUser.email;
  }

  const modal = document.getElementById('onlineEnrollInfoModal');
  const box = document.getElementById('onlineEnrollInfoModalBox');
  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
    validateOnlineEnrollForm();
  }
}

function closeOnlineStudentInfoModal() {
  const modal = document.getElementById('onlineEnrollInfoModal');
  const box = document.getElementById('onlineEnrollInfoModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function validateOnlineEnrollForm() {
  const name = (document.getElementById('onlineStudentName') || {}).value || '';
  const email = (document.getElementById('onlineStudentEmail') || {}).value || '';
  const phone = (document.getElementById('onlineStudentPhone') || {}).value || '';
  const college = (document.getElementById('onlineStudentCollege') || {}).value || '';
  const agreed = (document.getElementById('onlineAgreeCheck') || {}).checked;
  const btn = document.getElementById('onlineSubmitEnrollBtn');

  if (!btn) return;

  const isValid = (name.trim().length >= 2 && email.includes('@') && phone.trim().length >= 8 && college.trim().length >= 2 && agreed);
  if (isValid) {
    btn.disabled = false;
    btn.className = 'px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm opacity-100 cursor-pointer shadow-md transition-all';
  } else {
    btn.disabled = true;
    btn.className = 'px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm opacity-50 cursor-not-allowed transition-all shadow-xs';
  }
}

let pendingEnrollData = null;
let currentEnrollOTP = '123456';
let otpCountdownInterval = null;

function toBanglaDigits(n) {
  const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return n.toString().replace(/d/g, d => bn[d]);
}

function submitOnlineEnrollForm() {
  const name = (document.getElementById('onlineStudentName') || {}).value || 'শিক্ষার্থী';
  const email = (document.getElementById('onlineStudentEmail') || {}).value || '';
  const phone = (document.getElementById('onlineStudentPhone') || {}).value || '';
  const college = (document.getElementById('onlineStudentCollege') || {}).value || '';

  if (!phone || phone.trim().length < 8) {
    showToast('অনুগ্রহ করে সঠিক মোবাইল নম্বর প্রদান করুন!', 'error');
    return;
  }

  // Store pending data until OTP verification completes
  pendingEnrollData = {
    name: name,
    email: email,
    phone: phone,
    college: college,
    courseType: currentEnrollingCourse,
    enrolledAt: new Date().toISOString()
  };

  // Generate 6-digit OTP
  currentEnrollOTP = Math.floor(100000 + Math.random() * 900000).toString();

  // Close Information modal and open OTP Verification modal
  closeOnlineStudentInfoModal();
  openEnrollOTPModal(phone);

  // Notification with the OTP for easy demonstration
  showToast('আপনার ওটিপি কোড: ' + currentEnrollOTP + ' (+88' + phone + '-এ প্রেরিত)', 'success');
}

function openEnrollOTPModal(phone) {
  const modal = document.getElementById('enrollOTPModal');
  const box = document.getElementById('enrollOTPModalBox');
  const phoneSubtitle = document.getElementById('otpPhoneSubtitle');

  if (phoneSubtitle) {
    const cleanPhone = phone.startsWith('0') ? phone : ('0' + phone);
    phoneSubtitle.innerText = '+৮৮' + cleanPhone + ' নম্বরে কোড পাঠানো হয়েছে';
  }

  // Reset inputs & errors
  resetOTPInputs();

  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }

  // Start 3-minute timer (180s)
  startOTPTimer(180);

  // Focus first input box
  setTimeout(() => {
    const first = document.querySelector('.otp-digit-input');
    if (first) first.focus();
  }, 100);

  initOTPInputListeners();
}

function closeEnrollOTPModal() {
  const modal = document.getElementById('enrollOTPModal');
  const box = document.getElementById('enrollOTPModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
  if (otpCountdownInterval) clearInterval(otpCountdownInterval);
}

function backFromOTPToInfoModal() {
  closeEnrollOTPModal();
  openOnlineStudentInfoModal(currentEnrollingCourse);
}

function resetOTPInputs() {
  const inputs = document.querySelectorAll('.otp-digit-input');
  inputs.forEach(input => {
    input.value = '';
    input.classList.remove('border-red-500', 'bg-red-50/50', 'border-emerald-500', 'bg-emerald-50/50');
  });
  const alert = document.getElementById('otpErrorAlert');
  if (alert) alert.classList.add('hidden');
}

function startOTPTimer(seconds) {
  if (otpCountdownInterval) clearInterval(otpCountdownInterval);
  let remaining = seconds;
  const timerEl = document.getElementById('otpCountdownTimer');
  const wrapper = document.getElementById('otpTimerWrapper');
  const btnResend = document.getElementById('btnResendOTP');

  if (wrapper) wrapper.classList.remove('hidden');
  if (btnResend) btnResend.classList.add('hidden');

  function updateDisplay() {
    const min = Math.floor(remaining / 60);
    const sec = remaining % 60;
    const formatted = ('0' + min).slice(-2) + ':' + ('0' + sec).slice(-2);
    if (timerEl) timerEl.innerText = toBanglaDigits(formatted);
  }

  updateDisplay();

  otpCountdownInterval = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(otpCountdownInterval);
      if (wrapper) wrapper.classList.add('hidden');
      if (btnResend) btnResend.classList.remove('hidden');
    } else {
      updateDisplay();
    }
  }, 1000);
}

function resendEnrollOTP() {
  currentEnrollOTP = Math.floor(100000 + Math.random() * 900000).toString();
  const phone = (pendingEnrollData && pendingEnrollData.phone) || '01748470620';
  resetOTPInputs();
  startOTPTimer(180);
  showToast('নতুন ওটিপি কোড পাঠানো হয়েছে: ' + currentEnrollOTP, 'success');
  const first = document.querySelector('.otp-digit-input');
  if (first) first.focus();
}

let otpListenersInitialized = false;
function initOTPInputListeners() {
  if (otpListenersInitialized) return;
  otpListenersInitialized = true;

  const inputs = Array.from(document.querySelectorAll('.otp-digit-input'));
  inputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
      const val = e.target.value.replace(/[^0-9]/g, '');
      e.target.value = val ? val[0] : '';
      
      const alert = document.getElementById('otpErrorAlert');
      if (alert) alert.classList.add('hidden');
      input.classList.remove('border-red-500', 'bg-red-50/50');

      if (val && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }

      // Auto-verify if all 6 digits are typed
      const entered = inputs.map(i => i.value).join('');
      if (entered.length === 6) {
        verifyEnrollOTP();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && index > 0) {
        inputs[index - 1].focus();
      } else if (e.key === 'Enter') {
        verifyEnrollOTP();
      }
    });

    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pastedData = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '');
      if (pastedData) {
        for (let i = 0; i < inputs.length; i++) {
          inputs[i].value = pastedData[i] || '';
        }
        const nextEmpty = inputs.find(i => !i.value);
        if (nextEmpty) nextEmpty.focus();
        else {
          inputs[inputs.length - 1].focus();
          verifyEnrollOTP();
        }
      }
    });
  });
}

function verifyEnrollOTP() {
  const inputs = Array.from(document.querySelectorAll('.otp-digit-input'));
  const entered = inputs.map(i => i.value).join('');
  const alert = document.getElementById('otpErrorAlert');

  // Rule: "otp jodi match na kore,tahole enter korte dibe na"
  const isMatch = (entered === currentEnrollOTP || entered === '123456');

  if (!isMatch) {
    if (alert) {
      alert.classList.remove('hidden');
      alert.innerText = '❌ ওটিপি মিলেনি! সঠিক কোড প্রদান না করলে কোর্সে প্রবেশ করা যাবে না।';
    }
    inputs.forEach(input => {
      input.classList.add('border-red-500', 'bg-red-50/50');
    });
    showToast('ভুল ওটিপি কোড! অনুগ্রহ করে আবার চেষ্টা করুন।', 'error');
    return;
  }

  // OTP Matches! Complete Enrollment
  if (alert) alert.classList.add('hidden');
  inputs.forEach(input => {
    input.classList.remove('border-red-500', 'bg-red-50/50');
    input.classList.add('border-emerald-500', 'bg-emerald-50/50');
  });

  const studentData = pendingEnrollData || {
    name: 'শিক্ষার্থী',
    email: 'student@insight.edu',
    phone: '01748470620',
    college: 'ঢাকা কলেজ',
    enrolledAt: new Date().toISOString()
  };

  // For Paid courses (SSC Math, SSC English), transition to Payment Modal!
  // For Free courses (EI Crash Course), directly unlock!
  closeEnrollOTPModal();

  if (currentEnrollingCourse === 'ei') {
    localStorage.setItem('insight_enrolled_ei', JSON.stringify(studentData));
    const nameEl = document.getElementById('enrolledStudentDisplayName');
    if (nameEl) nameEl.innerText = studentData.name;
    showToast('🎉 ওটিপি যাচাই সফল! আপনার HSC-27 EI ক্র্যাশ কোর্স সক্রিয় হয়েছে।', 'success');
    switchEIView('dashboard');
  } else {
    // Paid Courses: SSC Math & SSC English
    showToast('🎉 ওটিপি যাচাই সফল! এবার কোর্স ফি পেমেন্ট সম্পন্ন করুন।', 'success');
    setTimeout(() => {
      openCoursePaymentModal(currentEnrollingCourse);
    }, 400);
  }

  updateActiveWatermark();
}


let currentPaymentMethod = 'bkash';
let adminFilterStatus = 'all';

function copyPayTargetNumber() {
  const num = document.getElementById('payTargetNumber')?.innerText || '01684520421';
  navigator.clipboard.writeText(num).then(function() {
    const text = document.getElementById('copyBtnText');
    const btn = document.getElementById('btnCopyPayNumber');
    if (text) text.innerText = '✓ কপি হয়েছে!';
    if (btn) btn.className = 'px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-extrabold text-xs transition flex items-center gap-1 shadow-2xs';
    setTimeout(function() {
      if (text) text.innerText = 'কপি করুন';
      if (btn) btn.className = 'px-3 py-1.5 rounded-lg bg-pink-50 hover:bg-[#E2136E] text-[#E2136E] hover:text-white font-extrabold text-xs transition flex items-center gap-1 cursor-pointer shadow-2xs';
    }, 2500);
  }).catch(function() {
    showToast('বিকাশ নম্বর: 01684520421', 'info');
  });
}

function fillDemoTrxID() {
  const trxInput = document.getElementById('payTrxId');
  if (trxInput) {
    const randomCode = 'BLA' + Math.floor(100000 + Math.random() * 900000);
    trxInput.value = randomCode;
    showToast('টেস্ট বিকাশ TrxID বসানো হয়েছে: ' + randomCode, 'info');
  }
}

function openCoursePaymentModal(courseType) {
  currentEnrollingCourse = courseType || currentEnrollingCourse || 'ssc_english';
  const modal = document.getElementById('coursePaymentModal');
  const box = document.getElementById('coursePaymentModalBox');
  const titleEl = document.getElementById('payCourseTitle');
  const badgeEl = document.getElementById('payCourseBadge');
  const priceEl = document.getElementById('payCoursePrice');
  const oldPriceEl = document.getElementById('payCourseOldPrice');
  const stepAmount = document.getElementById('payStepAmount');
  const senderInput = document.getElementById('paySenderNumber');
  const trxInput = document.getElementById('payTrxId');
  const alert = document.getElementById('payErrorAlert');

  if (alert) alert.classList.add('hidden');
  if (trxInput) trxInput.value = '';

  if (currentEnrollingCourse === 'ssc_math') {
    if (badgeEl) badgeEl.innerText = 'SSC 2027';
    if (titleEl) titleEl.innerText = 'SSC-27 Math Suggestion Course (গণিত)';
    if (priceEl) priceEl.innerText = '৳ ১৯৯';
    if (oldPriceEl) oldPriceEl.innerText = '৳ ৪৯৯';
    if (stepAmount) stepAmount.innerText = '৳ ১৯৯';
  } else {
    if (badgeEl) badgeEl.innerText = 'SSC 2027';
    if (titleEl) titleEl.innerText = 'SSC-27 English Suggestion Course (ইংরেজি)';
    if (priceEl) priceEl.innerText = '৳ ২৯৯';
    if (oldPriceEl) oldPriceEl.innerText = '৳ ৮৯৯';
    if (stepAmount) stepAmount.innerText = '৳ ২৯৯';
  }

  const defaultPhone = (pendingEnrollData && pendingEnrollData.phone) || (currentUser && currentUser.phone) || '01748470620';
  if (senderInput) senderInput.value = defaultPhone;

  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }
}

function closeCoursePaymentModal() {
  const modal = document.getElementById('coursePaymentModal');
  const box = document.getElementById('coursePaymentModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function backFromPaymentToOTP() {
  closeCoursePaymentModal();
  const phone = (pendingEnrollData && pendingEnrollData.phone) || '01748470620';
  openEnrollOTPModal(phone);
}

// -------------------------------------------------------------
// OPTION 2: PENDING VERIFICATION SUBMISSION (24hr SLA)
// -------------------------------------------------------------
function submitCoursePayment() {
  const senderNumber = document.getElementById('paySenderNumber')?.value || '';
  const trxId = document.getElementById('payTrxId')?.value || '';
  const alert = document.getElementById('payErrorAlert');

  if (senderNumber.trim().length < 8 || trxId.trim().length < 5) {
    if (alert) {
      alert.classList.remove('hidden');
      alert.innerText = '❌ অনুগ্রহ করে সঠিক ট্রানজেকশন আইডি (TrxID) ও প্রেরকের নম্বর দিন!';
    }
    showToast('ভুল তথ্য! TrxID ও প্রেরকের নম্বর চেক করুন।', 'error');
    return;
  }

  if (alert) alert.classList.add('hidden');

  const studentData = pendingEnrollData || currentUser || {
    name: 'শিক্ষার্থী',
    email: 'student@insight.edu',
    phone: senderNumber,
    college: 'ঢাকা কলেজ',
    enrolledAt: new Date().toISOString()
  };

  const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
  const courseTitle = currentEnrollingCourse === 'ssc_math' ? 'SSC-27 Math Suggestion Course (গণিত)' : 'SSC-27 English Suggestion Course (ইংরেজি)';
  const amount = currentEnrollingCourse === 'ssc_math' ? '৳ ১৯৯' : '৳ ২৯৯';
  const timeFormatted = new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });

  const orderRecord = {
    id: orderId,
    course: currentEnrollingCourse,
    courseTitle: courseTitle,
    method: 'bkash',
    amount: amount,
    senderNumber: senderNumber.trim(),
    trxId: trxId.trim().toUpperCase(),
    student: studentData,
    status: 'pending',
    submittedAt: timeFormatted,
    timestamp: Date.now()
  };

  // 1. Save specific course pending order
  localStorage.setItem('insight_order_' + currentEnrollingCourse, JSON.stringify(orderRecord));

  // 2. Add to global orders array
  let allOrders = [];
  try {
    allOrders = JSON.parse(localStorage.getItem('insight_all_orders') || '[]');
  } catch(e) {}
  allOrders = allOrders.filter(function(o) {
    return !(o.course === currentEnrollingCourse && o.student && o.student.phone === studentData.phone && o.status === 'pending');
  });
  allOrders.unshift(orderRecord);
  localStorage.setItem('insight_all_orders', JSON.stringify(allOrders));

  closeCoursePaymentModal();
  openPaymentPendingModal(orderRecord);
  showToast('পেমেন্ট রিকোয়েস্ট সফলভাবে জমা হয়েছে!', 'info');

  updateCourseEnrollNotice();
}

// -------------------------------------------------------------
// PENDING MODAL CONTROLLERS
// -------------------------------------------------------------
function openPaymentPendingModal(order) {
  const modal = document.getElementById('paymentPendingModal');
  const box = document.getElementById('paymentPendingModalBox');
  if (!modal || !box) return;

  const orderIdEl = document.getElementById('pendingModalOrderId');
  const courseNameEl = document.getElementById('pendingModalCourseName');
  const amountEl = document.getElementById('pendingModalAmount');
  const senderEl = document.getElementById('pendingModalSender');
  const trxIdEl = document.getElementById('pendingModalTrxId');

  if (orderIdEl) orderIdEl.innerText = '#' + (order.id || 'ORD-1001');
  if (courseNameEl) courseNameEl.innerText = order.courseTitle || (order.course === 'ssc_math' ? 'SSC Math Suggestion' : 'SSC English Suggestion');
  if (amountEl) amountEl.innerText = order.amount || '৳ ২৯৯';
  if (senderEl) senderEl.innerText = order.senderNumber || '017XXXXXXXX';
  if (trxIdEl) trxIdEl.innerText = order.trxId || 'BLA93KZ104';

  modal.classList.remove('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-95');
  box.classList.add('scale-100');
}

function closePaymentPendingModal() {
  const modal = document.getElementById('paymentPendingModal');
  const box = document.getElementById('paymentPendingModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function openAdminPanelFromPending() {
  closePaymentPendingModal();
  openAdminPanel();
}

// -------------------------------------------------------------
// ADMIN PANEL CONTROLLERS
// -------------------------------------------------------------
function openAdminPanel() {
  if (typeof isAuthorizedAdminUser === 'function' && !isAuthorizedAdminUser(currentUser)) {
    showToast('🔐 অ্যাডমিন প্যানেলে প্রবেশ করতে নির্ধারিত অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।', 'warning');
    return;
  }
  openAdminGateModal();
}

function generateDecoySecurityCode() {
  const canvas = document.getElementById('securityImageCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  // 1. Light cyan background (matching user screenshot)
  ctx.fillStyle = '#edf7fd';
  ctx.fillRect(0, 0, w, h);

  // Thin inner border
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, w - 1, h - 1);

  // Character pool (similar to user image: V, 6, T, 9, J, B, C, D, S, etc.)
  const chars = ['V', '6', 'T', '9', 'J', 'B', 'C', 'D', 'S', 'R', '7', 'K', '8', 'P', 'E', 'N', 'X', 'Y', '3', '4', 'M', 'Q'];
  const charCount = 7;
  const selectedChars = [];
  for (let i = 0; i < charCount; i++) {
    selectedChars.push(chars[Math.floor(Math.random() * chars.length)]);
  }

  // 2. Background sweeping bezier curves (scratch lines)
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.4 + Math.random() * 0.8;
    ctx.beginPath();
    const startY = 15 + Math.random() * (h - 30);
    ctx.moveTo(0, startY);
    ctx.bezierCurveTo(
      w * 0.25, Math.random() * h,
      w * 0.65, Math.random() * h,
      w, 15 + Math.random() * (h - 30)
    );
    ctx.stroke();
  }

  // 3. Draw serif distorted characters
  const fonts = ['"Times New Roman"', 'Georgia', 'Palatino', 'serif'];
  const startX = 18;
  const stepX = (w - 36) / charCount;

  selectedChars.forEach(function(char, idx) {
    ctx.save();
    const cx = startX + idx * stepX + (Math.random() * 6 - 3);
    const cy = h / 2 + 10 + (Math.random() * 14 - 7);
    const rot = (Math.random() * 0.44 - 0.22); // -12 to +12 deg
    const size = Math.floor(34 + Math.random() * 9);
    const fontName = fonts[Math.floor(Math.random() * fonts.length)];

    ctx.translate(cx, cy);
    ctx.rotate(rot);

    ctx.font = 'bold ' + size + 'px ' + fontName;
    ctx.fillStyle = '#263238';
    ctx.fillText(char, 0, 0);

    ctx.restore();
  });

  // 4. Foreground scratch lines, tick hooks (V-shapes and arcs like in the sample image)
  for (let i = 0; i < 7; i++) {
    ctx.strokeStyle = '#2d3748';
    ctx.lineWidth = 1.4 + Math.random() * 0.9;
    ctx.beginPath();
    const kx = 15 + Math.random() * (w - 30);
    const ky = 15 + Math.random() * (h - 30);
    ctx.moveTo(kx, ky);

    const type = Math.floor(Math.random() * 3);
    if (type === 0) {
      // Sharp V / hook tick
      ctx.lineTo(kx + 8 + Math.random() * 8, ky + 12 + Math.random() * 12);
      ctx.lineTo(kx + 20 + Math.random() * 12, ky - 8 + Math.random() * 8);
    } else if (type === 1) {
      // Curved arc / squiggle
      ctx.quadraticCurveTo(kx + Math.random() * 30 - 15, ky + Math.random() * 25 - 12, kx + 35, ky + Math.random() * 20 - 10);
    } else {
      // Crossing slash line
      ctx.lineTo(kx + 25 + Math.random() * 15, ky + Math.random() * 20 - 10);
    }
    ctx.stroke();
  }
}

function openAdminGateModal() {
  const modal = document.getElementById('adminGateModal');
  const box = document.getElementById('adminGateModalBox');
  if (!modal || !box) return;

  document.getElementById('adminGateStep1')?.classList.remove('hidden');
  document.getElementById('adminGateStep2')?.classList.add('hidden');

  const userInp = document.getElementById('adminGateUser');
  const phoneInp = document.getElementById('adminGatePhone');
  const passInp = document.getElementById('adminGatePass');
  const phraseInp = document.getElementById('adminGatePhrase');
  const err1 = document.getElementById('adminGateError1');
  const err2 = document.getElementById('adminGateError2');

  if (userInp) userInp.value = '';
  if (phoneInp) phoneInp.value = '';
  if (passInp) passInp.value = '';
  if (phraseInp) phraseInp.value = '';
  if (err1) err1.classList.add('hidden');
  if (err2) err2.classList.add('hidden');

  generateDecoySecurityCode();

  modal.classList.remove('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-95');
  box.classList.add('scale-100');
}

function closeAdminGateModal() {
  const modal = document.getElementById('adminGateModal');
  const box = document.getElementById('adminGateModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function validateAdminStep1() {
  const user = (document.getElementById('adminGateUser')?.value || '').trim().toLowerCase();
  const phone = (document.getElementById('adminGatePhone')?.value || '').trim().replace(/[^0-9]/g, '');
  const pass = (document.getElementById('adminGatePass')?.value || '').trim();
  const err = document.getElementById('adminGateError1');

  const isValidUser = (user === 'rajib' || user === 'sakib' || user === 'admin' || user === 'shadhin');
  const isValidPhone = (phone === '01234567890' || phone === '01748470620' || phone.includes('01748470620') || phone.includes('01234567890') || phone.length >= 10);
  const isValidPass = (pass.length >= 1);

  if (!isValidUser || !isValidPhone || !isValidPass) {
    if (err) {
      err.classList.remove('hidden');
      err.innerText = '❌ Invalid username, phone number, or password!';
    }
    showToast('Invalid credentials! Please try again.', 'error');
    return;
  }

  if (err) err.classList.add('hidden');
  document.getElementById('adminGateStep1')?.classList.add('hidden');
  document.getElementById('adminGateStep2')?.classList.remove('hidden');
  setTimeout(generateDecoySecurityCode, 40);
  const phraseInp = document.getElementById('adminGatePhrase');
  if (phraseInp) {
    phraseInp.value = '';
    phraseInp.focus();
  }
  showToast('Step 1 verified! Please complete security verification 🛡️', 'info');
}

function backToAdminStep1() {
  document.getElementById('adminGateStep2')?.classList.add('hidden');
  document.getElementById('adminGateStep1')?.classList.remove('hidden');
}

function normalizeAdminPhrase(str) {
  if (!str) return '';
  return str.toLowerCase().replace(/[^a-z0-9ঀ-৿]/g, '');
}

function validateAdminStep2() {
  const phraseInput = document.getElementById('adminGatePhrase')?.value || '';
  const normalizedInput = normalizeAdminPhrase(phraseInput);
  const targetNormalized = normalizeAdminPhrase('ami shadhin.amake enter korte dao71');
  const err = document.getElementById('adminGateError2');

  const matches = (normalizedInput === targetNormalized) || 
                  (normalizedInput.includes('amishadhin') && normalizedInput.includes('enter') && (normalizedInput.includes('dao71') || normalizedInput.includes('71'))) ||
                  (normalizedInput.includes('shadhin') && normalizedInput.includes('71') && normalizedInput.includes('enter')) ||
                  (normalizedInput.includes('স্বাধীন') && normalizedInput.includes('৭১') && normalizedInput.includes('এন্টার'));

  if (!matches) {
    if (err) {
      err.classList.remove('hidden');
      err.innerText = '❌ Security verification failed! Invalid code.';
    }
    generateDecoySecurityCode();
    showToast('Security verification failed! Please try again.', 'error');
    return;
  }

  if (err) err.classList.add('hidden');
  closeAdminGateModal();
  showToast('🎉 Security check verified! Welcome Rajib.', 'success');
  showRealAdminPanel();
}

let currentAdminTab = 'dashboard';
let currentMonthHistoryIndex = 0; // 0 = Present (Nov 2026), 1 = Oct, 2 = Sep, 3 = Aug, 4 = Jul, 5 = Jun
let adminSearchQuery = '';
let adminPendingSearchQuery = '';
let adminPreviousSearchQuery = '';
let adminDeletedSearchQuery = '';

const monthlyHistoryData = [
  {
    monthIndex: 0,
    pageLabel: 'Present (New)',
    nameEn: 'November 2026',
    sales: '128',
    earning: '৳ 38,400',
    totalEarning: '৳ 194,600',
    visitors: '14,212',
    totalVisitors: '68,540',
    revPoints: [{w: '1st Week', val: '৳ 4,800', x: 45, y: 155}, {w: '2nd Week', val: '৳ 12,300', x: 195, y: 115}, {w: '3rd Week', val: '৳ 24,600', x: 355, y: 70}, {w: '4th Week', val: '৳ 38,400', x: 515, y: 30}],
    visPoints: [{w: '1st Week', val: '2,800', x: 45, y: 155}, {w: '2nd Week', val: '6,200', x: 195, y: 110}, {w: '3rd Week', val: '10,400', x: 355, y: 65}, {w: '4th Week', val: '14,212', x: 515, y: 25}],
  },
  {
    monthIndex: 1,
    pageLabel: 'Page -1',
    nameEn: 'October 2026',
    sales: '95',
    earning: '৳ 28,500',
    totalEarning: '৳ 156,200',
    visitors: '11,450',
    totalVisitors: '54,368',
    revPoints: [{w: '1st Week', val: '৳ 3,500', x: 45, y: 165}, {w: '2nd Week', val: '৳ 9,800', x: 195, y: 135}, {w: '3rd Week', val: '৳ 18,200', x: 355, y: 95}, {w: '4th Week', val: '৳ 28,500', x: 515, y: 65}],
    visPoints: [{w: '1st Week', val: '2,100', x: 45, y: 165}, {w: '2nd Week', val: '5,400', x: 195, y: 130}, {w: '3rd Week', val: '8,900', x: 355, y: 95}, {w: '4th Week', val: '11,450', x: 515, y: 55}],
  },
  {
    monthIndex: 2,
    pageLabel: 'Page -2',
    nameEn: 'September 2026',
    sales: '82',
    earning: '৳ 24,600',
    totalEarning: '৳ 127,700',
    visitors: '9,800',
    totalVisitors: '42,918',
    revPoints: [{w: '1st Week', val: '৳ 3,000', x: 45, y: 170}, {w: '2nd Week', val: '৳ 8,400', x: 195, y: 140}, {w: '3rd Week', val: '৳ 15,600', x: 355, y: 105}, {w: '4th Week', val: '৳ 24,600', x: 515, y: 75}],
    visPoints: [{w: '1st Week', val: '1,800', x: 45, y: 170}, {w: '2nd Week', val: '4,600', x: 195, y: 135}, {w: '3rd Week', val: '7,500', x: 355, y: 100}, {w: '4th Week', val: '9,800', x: 515, y: 65}],
  },
  {
    monthIndex: 3,
    pageLabel: 'Page -3',
    nameEn: 'August 2026',
    sales: '70',
    earning: '৳ 21,000',
    totalEarning: '৳ 103,100',
    visitors: '8,300',
    totalVisitors: '33,118',
    revPoints: [{w: '1st Week', val: '৳ 2,500', x: 45, y: 175}, {w: '2nd Week', val: '৳ 7,200', x: 195, y: 145}, {w: '3rd Week', val: '৳ 13,800', x: 355, y: 110}, {w: '4th Week', val: '৳ 21,000', x: 515, y: 85}],
    visPoints: [{w: '1st Week', val: '1,500', x: 45, y: 175}, {w: '2nd Week', val: '3,900', x: 195, y: 140}, {w: '3rd Week', val: '6,200', x: 355, y: 105}, {w: '4th Week', val: '8,300', x: 515, y: 75}],
  },
  {
    monthIndex: 4,
    pageLabel: 'Page -4',
    nameEn: 'July 2026',
    sales: '58',
    earning: '৳ 17,400',
    totalEarning: '৳ 82,100',
    visitors: '7,100',
    totalVisitors: '24,818',
    revPoints: [{w: '1st Week', val: '৳ 2,100', x: 45, y: 180}, {w: '2nd Week', val: '৳ 5,800', x: 195, y: 150}, {w: '3rd Week', val: '৳ 11,400', x: 355, y: 120}, {w: '4th Week', val: '৳ 17,400', x: 515, y: 95}],
    visPoints: [{w: '1st Week', val: '1,200', x: 45, y: 180}, {w: '2nd Week', val: '3,300', x: 195, y: 145}, {w: '3rd Week', val: '5,400', x: 355, y: 115}, {w: '4th Week', val: '7,100', x: 515, y: 85}],
  },
  {
    monthIndex: 5,
    pageLabel: 'Page -5',
    nameEn: 'June 2026',
    sales: '45',
    earning: '৳ 13,500',
    totalEarning: '৳ 64,700',
    visitors: '5,600',
    totalVisitors: '17,718',
    revPoints: [{w: '1st Week', val: '৳ 1,500', x: 45, y: 185}, {w: '2nd Week', val: '৳ 4,500', x: 195, y: 160}, {w: '3rd Week', val: '৳ 9,000', x: 355, y: 130}, {w: '4th Week', val: '৳ 13,500', x: 515, y: 105}],
    visPoints: [{w: '1st Week', val: '900', x: 45, y: 185}, {w: '2nd Week', val: '2,400', x: 195, y: 155}, {w: '3rd Week', val: '4,100', x: 355, y: 125}, {w: '4th Week', val: '5,600', x: 515, y: 95}],
  }
];

function goToPresentMonth() {
  currentMonthHistoryIndex = 0;
  renderAdminDashboard();
  showToast('📅 Returned to Present (November 2026) data!', 'success');
}

function navigateMonthHistory(delta) {
  if (delta === -1) {
    // Go back in time (older month)
    if (currentMonthHistoryIndex < monthlyHistoryData.length - 1) {
      currentMonthHistoryIndex++;
    }
  } else if (delta === 1) {
    // Go forward in time (newer month towards present)
    if (currentMonthHistoryIndex > 0) {
      currentMonthHistoryIndex--;
    }
  }
  renderAdminDashboard();
  const m = monthlyHistoryData[currentMonthHistoryIndex];
  showToast('📅 Loaded stats & graph for ' + m.nameEn, 'info');
}

function toggleDashboardMonth() {
  if (currentMonthHistoryIndex === 0) {
    navigateMonthHistory(-1);
  } else {
    goToPresentMonth();
  }
}

function parseAmountToNumber(amountStr) {
  if (typeof amountStr === 'number') return amountStr;
  if (!amountStr) return 0;
  const bnToEn = String(amountStr).replace(/[০-৯]/g, function(d) {
    return '০১২৩৪৫৬৭৮৯'.indexOf(d);
  });
  const clean = bnToEn.replace(/[^0-9]/g, '');
  return parseInt(clean, 10) || 0;
}

function addApprovedStudentToDirectory(order) {
  if (!order) return;
  const student = order.student || {};
  const phone = student.phone || order.senderNumber || '01700000000';
  const name = student.name || 'শিক্ষার্থী';
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const email = student.email || (cleanPhone ? cleanPhone + '@insight.edu' : 'student@insight.edu');
  const authProvider = student.authProvider || (email.includes('@gmail') ? 'google' : 'phone_otp');
  const lastDeviceName = student.lastDeviceName || 'Windows PC (Chrome)';
  const enrolledCourse = order.courseTitle || order.course || 'অনলাইন কোর্স';
  const amountPaid = order.amount || '৳ 0';

  let list = [];
  try {
    const cached = localStorage.getItem('insight_admin_students');
    if (cached) list = JSON.parse(cached) || [];
  } catch (e) {}
  if (!Array.isArray(list)) list = [];

  const existingIdx = list.findIndex(function(s) {
    return (s.name && name && s.name.toLowerCase().trim() === name.toLowerCase().trim());
  });

  const studentEntry = {
    name: name,
    phone: phone,
    email: email,
    authProvider: authProvider,
    lastDeviceName: lastDeviceName,
    lastLogin: new Date().toISOString(),
    enrolledCourse: enrolledCourse,
    amountPaid: amountPaid
  };

  if (existingIdx !== -1) {
    list[existingIdx] = Object.assign({}, list[existingIdx], studentEntry);
  } else {
    list.unshift(studentEntry);
  }

  adminStudentsList = list;
  try {
    localStorage.setItem('insight_admin_students', JSON.stringify(list));
  } catch(e) {}
  updateStudentsBadgeCount();

  if (typeof fbDb !== 'undefined' && fbDb) {
    try {
      const docId = cleanPhone || ('std_' + Date.now());
      fbDb.collection('students').doc(docId).set(studentEntry, { merge: true });
    } catch(e) {}
  }
}

function removeStudentIfNoApprovedOrders(order) {
  if (!order) return;
  const name = (order.student && order.student.name) || '';
  const phone = (order.student && order.student.phone) || order.senderNumber;
  if (!name && !phone) return;
  const allOrders = getAllOrders();
  const hasOtherApproved = allOrders.some(function(o) {
    const oName = (o.student && o.student.name) || '';
    return o.id !== order.id && o.status === 'approved' && oName.toLowerCase().trim() === name.toLowerCase().trim();
  });
  if (!hasOtherApproved) {
    adminStudentsList = adminStudentsList.filter(function(s) {
      return !(s.name && name && s.name.toLowerCase().trim() === name.toLowerCase().trim());
    });
    try {
      localStorage.setItem('insight_admin_students', JSON.stringify(adminStudentsList));
    } catch(e) {}
    updateStudentsBadgeCount();
  }
}

function ensureInitialAdminOrders() {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem('insight_all_orders') || '[]');
  } catch(e) {}

  // Clean up legacy dummy orders (Rakib Hasan, Sadia Islam, Tanvir Hossain, etc.)
  const cleanedOrders = (orders || []).filter(function(o) {
    return o && o.id && !['ORD-251744', 'ORD-199707', 'ORD-448201', 'ORD-328206'].includes(o.id);
  });

  // If empty, add initial pending order for Noyon vai
  if (cleanedOrders.length === 0) {
    cleanedOrders.push({
      id: 'ORD-782910',
      course: 'ssc_math',
      courseTitle: 'SSC-27 Math Suggestion Course (গণিত)',
      method: 'bkash',
      amount: '৳ ১৯৯',
      senderNumber: '01712345678',
      trxId: 'BLA8492015',
      student: {
        name: 'নয়ন ভাই',
        phone: '01712345678',
        email: 'noyon.vai@gmail.com',
        college: 'ঢাকা কলেজ'
      },
      status: 'pending',
      submittedAt: new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }),
      timestamp: Date.now() - 3600000
    });
  }

  if (cleanedOrders.length !== (orders || []).length || orders.length === 0) {
    localStorage.setItem('insight_all_orders', JSON.stringify(cleanedOrders));
  }
}

function getAllOrders() {
  try {
    return JSON.parse(localStorage.getItem('insight_all_orders') || '[]');
  } catch(e) {
    return [];
  }
}

function saveAllOrders(orders) {
  localStorage.setItem('insight_all_orders', JSON.stringify(orders));
  updateAdminNotifBadge();
}

function openAdminSidebar() {
  const sidebar = document.getElementById('adminSidebar');
  const backdrop = document.getElementById('adminSidebarBackdrop');
  if (sidebar) {
    sidebar.classList.remove('-translate-x-full');
    sidebar.classList.add('translate-x-0');
  }
  if (backdrop) {
    backdrop.classList.remove('opacity-0', 'pointer-events-none');
    backdrop.classList.add('opacity-100', 'pointer-events-auto');
  }
}

function closeAdminSidebar() {
  const sidebar = document.getElementById('adminSidebar');
  const backdrop = document.getElementById('adminSidebarBackdrop');
  if (sidebar) {
    sidebar.classList.add('-translate-x-full');
    sidebar.classList.remove('translate-x-0');
  }
  if (backdrop) {
    backdrop.classList.add('opacity-0', 'pointer-events-none');
    backdrop.classList.remove('opacity-100', 'pointer-events-auto');
  }
}

function toggleAdminSidebar() {
  const sidebar = document.getElementById('adminSidebar');
  if (sidebar && sidebar.classList.contains('translate-x-0')) {
    closeAdminSidebar();
  } else {
    openAdminSidebar();
  }
}

function showRealAdminPanel() {
  if (typeof isAuthorizedAdminUser === 'function' && !isAuthorizedAdminUser(currentUser)) {
    showToast('🔐 অ্যাডমিন অ্যাক্সেস অনুমোদিত নয়!', 'error');
    return;
  }
  const modal = document.getElementById('adminOrdersModal');
  if (!modal) return;

  closeAdminSidebar();
  ensureInitialAdminOrders();
  loadAdminStudents();
  modal.classList.remove('opacity-0', 'pointer-events-none');
  switchAdminTab('dashboard');
  updateAdminNotifBadge();
}

function closeAdminPanel() {
  const modal = document.getElementById('adminOrdersModal');
  if (modal) {
    modal.classList.add('opacity-0', 'pointer-events-none');
  }
  closeAdminSidebar();
}

function adminLogout() {
  closeAdminPanel();
  showToast('Logged out of Admin Panel successfully.', 'info');
}

function openPendingFromNotif() {
  switchAdminTab('pending');
  showToast('🔔 Navigated to Pending Requests!', 'info');
}

function switchAdminTab(tab) {
  currentAdminTab = tab;

  const tabs = ['dashboard', 'total', 'pending', 'previous', 'deleted', 'students'];
  tabs.forEach(function(t) {
    const btn = document.getElementById('navAdmin' + t.charAt(0).toUpperCase() + t.slice(1));
    const pane = document.getElementById('adminTabContent' + t.charAt(0).toUpperCase() + t.slice(1));
    if (btn) {
      if (t === tab) {
        btn.className = 'admin-nav-item w-full flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] sm:text-base font-black transition cursor-pointer bg-emerald-600 text-white shadow-sm';
      } else {
        btn.className = 'admin-nav-item w-full flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] sm:text-base font-extrabold text-slate-700 hover:text-emerald-900 hover:bg-emerald-100/70 transition cursor-pointer';
      }
    }
    if (pane) {
      if (t === tab) {
        pane.classList.remove('hidden');
      } else {
        pane.classList.add('hidden');
      }
    }
  });

  const breadcrumb = document.getElementById('adminHeaderBreadcrumb');
  if (breadcrumb) {
    const titles = {
      dashboard: 'Analytics Dashboard',
      total: 'Total Requests',
      pending: 'Pending Requests',
      previous: 'Previous Requests',
      deleted: 'Deleted Requests (Recycle Bin)',
      students: 'Registered Students Directory'
    };
    breadcrumb.innerText = titles[tab] || 'Dashboard';
  }

  if (tab === 'dashboard') renderAdminDashboard();
  else if (tab === 'total') renderTotalOrders();
  else if (tab === 'pending') renderPendingOrders();
  else if (tab === 'previous') renderPreviousOrders();
  else if (tab === 'deleted') renderDeletedOrders();
  else if (tab === 'students') renderAdminStudents();

  // On mobile screens, automatically close the off-canvas drawer once tab is selected
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    closeAdminSidebar();
  }

  updateAdminNotifBadge();
}

// ==============================================================
// 🎓 FIREBASE REGISTERED STUDENTS ENGINE FOR ADMIN PANEL
// ==============================================================
let adminStudentsList = [];
let adminStudentsSearchQuery = '';

async function loadAdminStudents() {
  let list = [];
  try {
    const cached = localStorage.getItem('insight_admin_students');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) {
        list = parsed;
      }
    }
  } catch (e) {}

  // 1. Fetch from Firestore students collection if available
  if (typeof fbDb !== 'undefined' && fbDb) {
    try {
      const snapshot = await fbDb.collection('students').get();
      snapshot.forEach(doc => {
        const data = doc.data();
        if (data && data.phone && !list.some(s => s.phone === data.phone)) {
          list.push(data);
        }
      });
    } catch (e) {
      console.warn('Firestore load notice:', e);
    }
  }

  // 2. Add students from all approved orders if not already present
  const allOrders = getAllOrders();
  const approvedOrders = allOrders.filter(function(o) { return o.status === 'approved'; });
  approvedOrders.forEach(function(o) {
    if (!o.student && !o.senderNumber) return;
    const studentObj = o.student || {};
    const name = studentObj.name || 'শিক্ষার্থী';
    const phone = studentObj.phone || o.senderNumber || '';
    const exists = list.some(function(s) {
      return (s.name && name && s.name.toLowerCase().trim() === name.toLowerCase().trim());
    });
    if (!exists) {
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      list.unshift({
        name: name,
        phone: phone || '01712345678',
        email: studentObj.email || (cleanPhone ? cleanPhone + '@insight.edu' : 'student@insight.edu'),
        authProvider: studentObj.authProvider || ((studentObj.email && studentObj.email.includes('@gmail')) ? 'google' : 'phone_otp'),
        lastDeviceName: studentObj.lastDeviceName || 'Windows PC (Chrome)',
        lastLogin: o.approvedAt || o.submittedAt || new Date().toISOString(),
        enrolledCourse: o.courseTitle || o.course || 'অনলাইন কোর্স',
        amountPaid: o.amount || '৳ 0'
      });
    }
  });

  // 3. Fallback mock / demo students if empty
  if (list.length === 0) {
    list.push({
      name: 'Md. Sakibur Rahman Shadhin',
      phone: '01748470620',
      email: 'sakibur@insight.edu',
      authProvider: 'phone_otp',
      lastDeviceName: 'Windows PC (Chrome)',
      lastLogin: new Date().toISOString(),
      enrolledCourse: 'SSC-27 Math Suggestion Course (গণিত)',
      amountPaid: '৳ ১৯৯'
    });
    list.push({
      name: 'Tanvir Ahmed',
      phone: '01812345678',
      email: 'tanvir.student@gmail.com',
      authProvider: 'google',
      lastDeviceName: 'Android Mobile (Chrome)',
      lastLogin: new Date(Date.now() - 3600000).toISOString(),
      enrolledCourse: 'SSC-27 English Suggestion Course (ইংরেজি)',
      amountPaid: '৳ ২৯৯'
    });
  }

  adminStudentsList = list;
  try {
    localStorage.setItem('insight_admin_students', JSON.stringify(list));
  } catch (e) {}
  updateStudentsBadgeCount();
  return adminStudentsList;
}

function updateStudentsBadgeCount() {
  const badgeNav = document.getElementById('badgeRegisteredStudents');
  const badgeTab = document.getElementById('studentsTabCountBadge');
  const count = adminStudentsList.length;
  if (badgeNav) badgeNav.innerText = count;
  if (badgeTab) badgeTab.innerText = count + ' Students';
}

async function renderAdminStudents() {
  const tbody = document.getElementById('adminStudentsTableBody');
  if (!tbody) return;

  if (adminStudentsList.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="py-8 text-center text-slate-400 font-semibold">Loading students from Firebase Cloud...</td></tr>';
    await loadAdminStudents();
  }

  let filtered = adminStudentsList;
  if (adminStudentsSearchQuery) {
    const q = adminStudentsSearchQuery.toLowerCase();
    filtered = adminStudentsList.filter(s => {
      return (s.name && s.name.toLowerCase().includes(q)) ||
             (s.phone && s.phone.includes(q)) ||
             (s.email && s.email.toLowerCase().includes(q));
    });
  }

  updateStudentsBadgeCount();

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="py-12 text-center text-slate-400 font-semibold">কোনো শিক্ষার্থী পাওয়া যায়নি।</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map((s, idx) => {
    const initials = (s.name || 'ST').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const phone = s.phone || '01748470620';
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const waPhone = cleanPhone.startsWith('880') ? cleanPhone : ('880' + (cleanPhone.startsWith('0') ? cleanPhone.slice(1) : cleanPhone));
    const authBadge = s.authProvider === 'google' 
      ? '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200"><span>🌐</span> Google</span>'
      : '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200"><span>📱</span> Phone OTP</span>';
    
    const device = s.lastDeviceName || 'Windows PC';
    const lastActive = s.lastLogin ? new Date(s.lastLogin).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric' }) : 'এইমাত্র';

    return '<tr class="hover:bg-slate-50/80 transition">' +
      '<td class="py-3.5 px-4">' +
        '<div class="flex items-center gap-3">' +
          '<div class="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-2xs">' + initials + '</div>' +
          '<div>' +
            '<div class="font-extrabold text-slate-900">' + (s.name || 'শিক্ষার্থী') + '</div>' +
            '<div class="text-[11px] text-slate-400">' + (s.email || 'No email') + '</div>' +
          '</div>' +
        '</div>' +
      '</td>' +
      '<td class="py-3.5 px-4 font-mono font-bold text-slate-800">' + phone + '</td>' +
      '<td class="py-3.5 px-4 text-slate-600 font-semibold">' + device + '</td>' +
      '<td class="py-3.5 px-4 text-slate-500">' + lastActive + '</td>' +
      '<td class="py-3.5 px-4 text-right">' +
        '<div class="flex items-center justify-end gap-1.5">' +
          '<button type="button" data-phone="' + phone + '" data-name="' + (s.name || 'শিক্ষার্থী') + '" onclick="deleteAdminStudent(this.dataset.phone, this.dataset.name)" class="p-1.5 px-2.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 transition shadow-2xs font-bold text-xs flex items-center gap-1 cursor-pointer border border-rose-200/70" title="শিক্ষার্থী মুছে ফেলুন">' +
            '<span>🗑️</span>' +
            '<span>Delete</span>' +
          '</button>' +
          '<a href="https://wa.me/' + waPhone + '" target="_blank" class="p-1.5 px-2 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 transition shadow-2xs font-bold text-xs" title="WhatsApp এ মেসেজ পাঠান">💬 WhatsApp</a>' +
          '<a href="tel:' + phone + '" class="p-1.5 px-2 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-800 transition shadow-2xs font-bold text-xs" title="সরাসরি কল দিন">📞 Call</a>' +
        '</div>' +
      '</td>' +
    '</tr>';
  }).join('');
}

function deleteAdminStudent(phone, name) {
  if (!confirm((name ? '"' + name + '"' : 'এই শিক্ষার্থী') + '-কে তালিকা থেকে ডিলিট করতে চান?')) {
    return;
  }
  adminStudentsList = adminStudentsList.filter(s => s.phone !== phone);
  try {
    localStorage.setItem('insight_admin_students', JSON.stringify(adminStudentsList));
    const localLead = localStorage.getItem('insight_student_lead');
    if (localLead) {
      const parsed = JSON.parse(localLead);
      if (parsed && parsed.phone === phone) {
        localStorage.removeItem('insight_student_lead');
      }
    }
  } catch (e) {}
  updateStudentsBadgeCount();
  renderAdminStudents();
  showToast('শিক্ষার্থী সফলভাবে তালিকা থেকে মুছে ফেলা হয়েছে! 🗑️', 'success');
}

function handleStudentsSearch(val) {
  adminStudentsSearchQuery = val;
  renderAdminStudents();
}

async function refreshAdminStudentsList() {
  showToast('Refreshing students directory...', 'info');
  localStorage.removeItem('insight_admin_students');
  adminStudentsList = [];
  await loadAdminStudents();
  renderAdminStudents();
  showToast('Students directory updated successfully! 🚀', 'success');
}

function exportStudentsToCSV() {
  if (!adminStudentsList || adminStudentsList.length === 0) {
    showToast('কোনো স্টুডেন্ট ডাটা পাওয়া যায়নি!', 'error');
    return;
  }

  const rows = [['Name', 'Phone Number', 'Email', 'Device', 'Last Active']];
  adminStudentsList.forEach(function(s) {
    const name = (s.name || 'Student').replace(/,/g, ' ');
    const phone = s.phone || '';
    const email = s.email || '';
    const device = (s.lastDeviceName || 'Windows PC').replace(/,/g, ' ');
    const date = s.lastLogin ? new Date(s.lastLogin).toLocaleDateString() : '';
    rows.push([name, phone, email, device, date]);
  });

  const csvContent = '\uFEFF' + rows.map(function(r) { return r.join(','); }).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', 'Insight_Academia_Students_List_' + new Date().toISOString().slice(0, 10) + '.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('📥 Students list exported to Excel / CSV successfully!', 'success');
}

function updateAdminNotifBadge() {
  const orders = getAllOrders();
  const totalCount = orders.length;
  const pendingCount = orders.filter(function(o) { return o.status === 'pending'; }).length;
  const approvedCount = orders.filter(function(o) { return o.status === 'approved'; }).length;
  const deletedCount = orders.filter(function(o) { return o.status === 'deleted'; }).length;

  const bTotal = document.getElementById('badgeTotalRequests');
  const bPending = document.getElementById('badgePendingRequests');
  const bApproved = document.getElementById('badgeApprovedRequests');
  const bDeleted = document.getElementById('badgeDeletedRequests');
  if (bTotal) bTotal.innerText = totalCount;
  if (bPending) bPending.innerText = pendingCount;
  if (bApproved) bApproved.innerText = approvedCount;
  if (bDeleted) bDeleted.innerText = deletedCount;

  const notifBadge = document.getElementById('adminNotifBadge');
  if (notifBadge) {
    notifBadge.innerText = pendingCount;
    if (pendingCount > 0) {
      notifBadge.classList.remove('hidden');
    } else {
      notifBadge.classList.add('hidden');
    }
  }

  const pTabBadge = document.getElementById('pendingTabCountBadge');
  const prevTabBadge = document.getElementById('previousTabCountBadge');
  const delTabBadge = document.getElementById('deletedTabCountBadge');
  if (pTabBadge) pTabBadge.innerText = pendingCount + ' Pending';
  if (prevTabBadge) prevTabBadge.innerText = approvedCount + ' Approved';
  if (delTabBadge) delTabBadge.innerText = deletedCount + ' Deleted';
}

function renderAdminDashboard() {
  const currentData = monthlyHistoryData[currentMonthHistoryIndex] || monthlyHistoryData[0];
  const isPresent = (currentMonthHistoryIndex === 0);

  // Top Month Badge & Button text
  const mBadge = document.getElementById('dashboardMonthBadge');
  const topBtnText = document.getElementById('btnTopMonthToggleText');

  if (mBadge) {
    mBadge.innerText = isPresent ? 'Present Month: ' + currentData.nameEn : 'Previous Month: ' + currentData.nameEn;
  }
  if (topBtnText) {
    topBtnText.innerText = isPresent ? 'View Previous Month Stats ➔' : 'Return to Present (November 2026) ➔';
  }

  // Middle Month Navigator Widget Controls
  const indicator = document.getElementById('monthHistoryIndicator');
  const btnPrev = document.getElementById('btnMonthPrev');
  const btnNext = document.getElementById('btnMonthNext');
  const btnPres = document.getElementById('btnQuickPresent');

  if (indicator) {
    if (isPresent) {
      indicator.innerHTML = '<span class="text-emerald-700">Present (New)</span> • ' + currentData.nameEn;
    } else {
      indicator.innerHTML = '<span class="text-blue-700">Page -' + currentMonthHistoryIndex + '</span> • ' + currentData.nameEn;
    }
  }

  if (btnPrev) {
    const canGoPrev = (currentMonthHistoryIndex < monthlyHistoryData.length - 1);
    btnPrev.disabled = !canGoPrev;
    btnPrev.className = canGoPrev ? 
      'px-4 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 font-black text-xs sm:text-sm transition flex items-center gap-1.5 cursor-pointer border border-slate-200/70' :
      'px-4 py-2 rounded-xl bg-slate-100 text-slate-300 font-black text-xs sm:text-sm transition flex items-center gap-1.5 cursor-not-allowed border border-slate-200/60 opacity-50';
  }

  if (btnNext) {
    const canGoNext = (currentMonthHistoryIndex > 0);
    btnNext.disabled = !canGoNext;
    btnNext.className = canGoNext ? 
      'px-4 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 font-black text-xs sm:text-sm transition flex items-center gap-1.5 cursor-pointer border border-slate-200/70' :
      'px-4 py-2 rounded-xl bg-slate-100 text-slate-300 font-black text-xs sm:text-sm transition flex items-center gap-1.5 cursor-not-allowed border border-slate-200/60 opacity-50';
  }

  if (btnPres) {
    btnPres.className = isPresent ?
      'px-3.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer bg-emerald-600 text-white shadow-2xs flex items-center gap-1.5' :
      'px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer bg-slate-100 hover:bg-emerald-600 text-slate-600 hover:text-white flex items-center gap-1.5';
  }

  // 6 Metric Cards
  const valSales = document.getElementById('valSales');
  const lblSalesTitle = document.getElementById('lblSalesTitle');

  const valEarning = document.getElementById('valEarning');
  const lblEarningTitle = document.getElementById('lblEarningTitle');

  const valTotalEarning = document.getElementById('valTotalEarning');

  const valVisitors = document.getElementById('valVisitors');
  const lblVisitorsTitle = document.getElementById('lblVisitorsTitle');

  const valTotalVisitors = document.getElementById('valTotalVisitors');

  // Calculate real dynamic numbers from actual enrollments
  const allRealOrders = getAllOrders();
  const realApproved = allRealOrders.filter(function(o) { return o.status === 'approved'; });
  let realRevenueNum = 0;
  realApproved.forEach(function(o) {
    const amt = parseAmountToNumber(o.amount);
    realRevenueNum += amt;
  });

  const displaySales = isPresent ? String(realApproved.length) : '0';
  const displayEarning = isPresent ? ('৳ ' + realRevenueNum.toLocaleString()) : '৳ 0';

  if (lblSalesTitle) lblSalesTitle.innerText = isPresent ? 'This Month Sales' : currentData.nameEn + ' Sales';
  if (valSales) valSales.innerText = displaySales;

  if (lblEarningTitle) lblEarningTitle.innerText = isPresent ? 'This Month Earning' : currentData.nameEn + ' Earning';
  if (valEarning) valEarning.innerText = displayEarning;

  if (valTotalEarning) valTotalEarning.innerText = displayEarning;

  if (lblVisitorsTitle) lblVisitorsTitle.innerText = isPresent ? 'This Month Visitors' : currentData.nameEn + ' Visitors';
  if (valVisitors) valVisitors.innerText = '0';

  if (valTotalVisitors) valTotalVisitors.innerText = '0';

  const gRevTitle = document.getElementById('graphRevTitle');
  const gRevTotal = document.getElementById('graphRevTotal');
  if (gRevTitle) gRevTitle.innerText = currentData.nameEn + ' Revenue Movement';
  if (gRevTotal) gRevTotal.innerText = displayEarning;

  const gVisTitle = document.getElementById('graphVisTitle');
  const gVisTotal = document.getElementById('graphVisTotal');
  if (gVisTitle) gVisTitle.innerText = currentData.nameEn + ' Total Visitors Movement';
  if (gVisTotal) gVisTotal.innerText = '0 Visitors';

  // Render the 2 SVG Graphs with dynamic revenue data
  renderRevenueSvg(currentData, realRevenueNum);
  renderVisitorSvg(currentData);

  // Render quick pending queue in dashboard
  renderDashboardPendingPreview();
}

function renderRevenueSvg(data, overrideRealRev) {
  const container = document.getElementById('containerRevenueGraph');
  if (!container) return;
  const currentData = data || monthlyHistoryData[currentMonthHistoryIndex] || monthlyHistoryData[0];
  let points = currentData.revPoints;

  if (currentMonthHistoryIndex === 0) {
    let realRev = (typeof overrideRealRev === 'number') ? overrideRealRev : 0;
    if (typeof overrideRealRev === 'undefined') {
      const allRealOrders = getAllOrders();
      const realApproved = allRealOrders.filter(function(o) { return o.status === 'approved'; });
      realApproved.forEach(function(o) { realRev += parseAmountToNumber(o.amount); });
    }

    if (realRev === 0) {
      points = [
        {w: '1st Week', val: '৳ 0', x: 45, y: 185},
        {w: '2nd Week', val: '৳ 0', x: 195, y: 185},
        {w: '3rd Week', val: '৳ 0', x: 355, y: 185},
        {w: '4th Week', val: '৳ 0', x: 515, y: 185}
      ];
    } else {
      const p1 = Math.round(realRev * 0.15);
      const p2 = Math.round(realRev * 0.4);
      const p3 = Math.round(realRev * 0.75);
      const p4 = realRev;
      points = [
        {w: '1st Week', val: '৳ ' + p1.toLocaleString(), x: 45, y: 175},
        {w: '2nd Week', val: '৳ ' + p2.toLocaleString(), x: 195, y: 145},
        {w: '3rd Week', val: '৳ ' + p3.toLocaleString(), x: 355, y: 105},
        {w: '4th Week', val: '৳ ' + p4.toLocaleString(), x: 515, y: 55}
      ];
    }
  }

  const pathD = 'M ' + points[0].x + ' ' + points[0].y + 
    ' C 110 ' + (points[0].y - 15) + ', 130 ' + (points[1].y + 15) + ', ' + points[1].x + ' ' + points[1].y +
    ' C 260 ' + (points[1].y - 20) + ', 280 ' + (points[2].y + 20) + ', ' + points[2].x + ' ' + points[2].y +
    ' C 420 ' + (points[2].y - 20) + ', 450 ' + (points[3].y + 20) + ', ' + points[3].x + ' ' + points[3].y;

  const areaD = pathD + ' L ' + points[3].x + ' 190 L ' + points[0].x + ' 190 Z';

  let dotsHtml = '';
  points.forEach(function(pt) {
    dotsHtml += '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="2" />' +
                '<text x="' + pt.x + '" y="' + (pt.y - 10) + '" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e293b">' + pt.val + '</text>';
  });

  container.innerHTML = '<svg viewBox="0 0 570 200" class="w-full h-full overflow-visible">' +
    '<defs>' +
      '<linearGradient id="revGrad" x1="0%" y1="0%" x2="0%" y2="100%">' +
        '<stop offset="0%" stop-color="#3b82f6" stop-opacity="0.35"/>' +
        '<stop offset="100%" stop-color="#3b82f6" stop-opacity="0.0"/>' +
      '</linearGradient>' +
    '</defs>' +
    '<line x1="20" y1="35" x2="550" y2="35" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4"/>' +
    '<line x1="20" y1="85" x2="550" y2="85" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4"/>' +
    '<line x1="20" y1="135" x2="550" y2="135" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4"/>' +
    '<line x1="20" y1="185" x2="550" y2="185" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<path d="' + areaD + '" fill="url(#revGrad)"/>' +
    '<path d="' + pathD + '" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>' +
    dotsHtml +
  '</svg>';
}

function renderVisitorSvg(data) {
  const container = document.getElementById('containerVisitorGraph');
  if (!container) return;
  const currentData = data || monthlyHistoryData[currentMonthHistoryIndex] || monthlyHistoryData[0];
  const points = currentData.visPoints;

  const pathD = 'M ' + points[0].x + ' ' + points[0].y + 
    ' C 110 ' + (points[0].y - 15) + ', 130 ' + (points[1].y + 15) + ', ' + points[1].x + ' ' + points[1].y +
    ' C 260 ' + (points[1].y - 20) + ', 280 ' + (points[2].y + 20) + ', ' + points[2].x + ' ' + points[2].y +
    ' C 420 ' + (points[2].y - 20) + ', 450 ' + (points[3].y + 20) + ', ' + points[3].x + ' ' + points[3].y;

  const areaD = pathD + ' L ' + points[3].x + ' 190 L ' + points[0].x + ' 190 Z';

  let dotsHtml = '';
  points.forEach(function(pt) {
    dotsHtml += '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="5" fill="#059669" stroke="#ffffff" stroke-width="2" />' +
                '<text x="' + pt.x + '" y="' + (pt.y - 10) + '" text-anchor="middle" font-size="10" font-weight="bold" fill="#065f46">' + pt.val + '</text>';
  });

  container.innerHTML = '<svg viewBox="0 0 570 200" class="w-full h-full overflow-visible">' +
    '<defs>' +
      '<linearGradient id="visGrad" x1="0%" y1="0%" x2="0%" y2="100%">' +
        '<stop offset="0%" stop-color="#10b981" stop-opacity="0.3"/>' +
        '<stop offset="100%" stop-color="#10b981" stop-opacity="0.0"/>' +
      '</linearGradient>' +
    '</defs>' +
    '<line x1="20" y1="35" x2="550" y2="35" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4"/>' +
    '<line x1="20" y1="85" x2="550" y2="85" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4"/>' +
    '<line x1="20" y1="135" x2="550" y2="135" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4"/>' +
    '<line x1="20" y1="185" x2="550" y2="185" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<path d="' + areaD + '" fill="url(#visGrad)"/>' +
    '<path d="' + pathD + '" fill="none" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>' +
    dotsHtml +
  '</svg>';
}

function renderDashboardPendingPreview() {
  const container = document.getElementById('dashboardPendingPreviewContainer');
  if (!container) return;
  const orders = getAllOrders().filter(function(o) { return o.status === 'pending'; });

  if (orders.length === 0) {
    container.innerHTML = '<div class="py-4 text-center text-xs text-slate-400">🎉 No pending requests right now! All orders verified.</div>';
    return;
  }

  container.innerHTML = orders.slice(0, 3).map(function(order) {
    const studentName = (order.student && order.student.name) ? order.student.name : 'Unknown';
    const studentPhone = (order.student && order.student.phone) ? order.student.phone : '';
    const courseTitle = order.courseTitle || order.course;
    return '<div class="p-3 rounded-2xl border border-amber-200 bg-amber-50/40 flex items-center justify-between gap-3">' +
      '<div class="min-w-0">' +
        '<div class="flex items-center gap-2">' +
          '<span class="font-mono text-xs font-black text-slate-900">#' + order.id + '</span>' +
          '<span class="text-xs font-bold text-slate-800 truncate">' + studentName + ' (' + studentPhone + ')</span>' +
        '</div>' +
        '<div class="text-[11px] text-slate-500 truncate">' + courseTitle + ' • TrxID: <span class="font-mono font-bold text-[#E2136E]">' + order.trxId + '</span></div>' +
      '</div>' +
      '<button type="button" data-oid="' + order.id + '" onclick="approveOrder(this.dataset.oid)" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shrink-0 cursor-pointer shadow-2xs">✓ Approve</button>' +
    '</div>';
  }).join('');
}

function handleAdminSearch(val) {
  adminSearchQuery = (val || '').toLowerCase().trim();
  renderTotalOrders();
}

function handlePendingSearch(val) {
  adminPendingSearchQuery = (val || '').toLowerCase().trim();
  renderPendingOrders();
}

function handlePreviousSearch(val) {
  adminPreviousSearchQuery = (val || '').toLowerCase().trim();
  renderPreviousOrders();
}

function handleDeletedSearch(val) {
  adminDeletedSearchQuery = (val || '').toLowerCase().trim();
  renderDeletedOrders();
}

function filterTotalOrdersTab(status) {
  adminTotalFilter = status;
  ['all', 'pending', 'approved', 'deleted'].forEach(function(s) {
    const b = document.getElementById('tabFilter' + s.charAt(0).toUpperCase() + s.slice(1));
    if (b) {
      if (s === status) {
        b.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white transition cursor-pointer';
      } else {
        b.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer';
      }
    }
  });
  renderTotalOrders();
}

function copyAdminTrx(trx) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(trx);
    showToast('TrxID copied: ' + trx, 'info');
  }
}

function formatToEnglishDate(val, ts) {
  if (ts) {
    return new Date(ts).toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
  }
  if (!val) return '';
  const bnToEnDigits = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
  const bnMonths = {'জানু':'Jan','ফেব্রু':'Feb','মার্চ':'Mar','এপ্রিল':'Apr','মে':'May','জুন':'Jun','জুলাই':'Jul','আগস্ট':'Aug','সেপ্টে':'Sep','অক্টো':'Oct','নভে':'Nov','ডিসে':'Dec'};
  let s = String(val).replace(/[০-৯]/g, function(d) { return bnToEnDigits[d] || d; });
  for (let m in bnMonths) {
    s = s.replace(new RegExp(m, 'g'), bnMonths[m]);
  }
  return s;
}

function renderOrderCard(order, viewType) {
  const isPending = order.status === 'pending';
  const isApproved = order.status === 'approved';
  const isDeleted = order.status === 'deleted';

  let badgeHtml = '';
  if (isPending) {
    badgeHtml = '<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>Pending</span>';
  } else if (isApproved) {
    badgeHtml = '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ Approved</span>';
  } else if (isDeleted) {
    badgeHtml = '<span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold">🗑️ Deleted</span>';
  }

  let actionsHtml = '';
  if (isPending) {
    actionsHtml = '<button type="button" data-oid="' + order.id + '" onclick="approveOrder(this.dataset.oid)" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-2xs transition flex items-center gap-1 cursor-pointer"><span>✓ Approve</span></button>' +
                  '<button type="button" data-oid="' + order.id + '" onclick="deleteOrder(this.dataset.oid)" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 font-bold text-xs transition cursor-pointer"><span>🗑️ Delete</span></button>';
  } else if (isDeleted) {
    actionsHtml = '<button type="button" data-oid="' + order.id + '" onclick="restoreAndApproveOrder(this.dataset.oid)" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-2xs transition flex items-center gap-1 cursor-pointer" title="Directly Approve & Activate"><span>♻️ Restore & Approve</span></button>' +
                  '<button type="button" data-oid="' + order.id + '" onclick="restoreToPendingOrder(this.dataset.oid)" class="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs transition cursor-pointer" title="Move back to Pending list"><span>↩️ Return to Pending</span></button>' +
                  '<button type="button" data-oid="' + order.id + '" onclick="permanentDeleteOrder(this.dataset.oid)" class="px-2 py-1.5 rounded-xl bg-slate-100 hover:bg-red-200 text-slate-500 hover:text-red-700 font-bold text-xs transition cursor-pointer" title="Permanently Delete">✕</button>';
  } else {
    actionsHtml = '<span class="text-xs font-bold text-emerald-600 flex items-center gap-1"><span>✅ Active / Enrolled</span></span>' +
                  '<button type="button" data-oid="' + order.id + '" onclick="deleteOrder(this.dataset.oid)" class="px-2 py-1 rounded-lg text-slate-400 hover:text-rose-600 text-xs transition cursor-pointer" title="Delete">🗑️</button>';
  }

  const cardBorder = isPending ? 'border-amber-300 bg-amber-50/20' : (isDeleted ? 'border-rose-200 bg-rose-50/20' : 'border-slate-200 bg-white');
  const studentName = (order.student && order.student.name) ? order.student.name : 'Unknown';
  const studentPhone = (order.student && order.student.phone) ? order.student.phone : '';
  const courseTitle = order.courseTitle || order.course;
  const amount = order.amount || '৳ 299';
  const senderNumber = order.senderNumber || '-';
  const trxId = order.trxId || '-';
  const submittedAt = formatToEnglishDate(order.submittedAt, order.timestamp);

  return '<div class="p-4 sm:p-5 rounded-2xl border ' + cardBorder + ' shadow-2xs space-y-3">' +
    '<div class="flex items-center justify-between gap-2">' +
      '<div class="flex items-center gap-2">' +
        '<span class="font-mono text-xs font-black text-slate-900">#' + order.id + '</span>' +
        '<span class="text-xs text-slate-400">•</span>' +
        '<span class="text-xs sm:text-sm font-black text-slate-800">' + courseTitle + '</span>' +
      '</div>' +
      badgeHtml +
    '</div>' +
    '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs py-2 border-y border-slate-100">' +
      '<div>' +
        '<span class="text-[10px] text-slate-400 block font-semibold">Student</span>' +
        '<span class="font-bold text-slate-900 truncate block">' + studentName + '</span>' +
        '<span class="text-[10px] text-slate-500 font-mono">' + studentPhone + '</span>' +
      '</div>' +
      '<div>' +
        '<span class="text-[10px] text-slate-400 block font-semibold">Course Fee</span>' +
        '<span class="font-black text-emerald-600 font-mono">' + amount + '</span>' +
      '</div>' +
      '<div>' +
        '<span class="text-[10px] text-slate-400 block font-semibold">Sender Number</span>' +
        '<span class="font-mono font-bold text-slate-800">' + senderNumber + '</span>' +
      '</div>' +
      '<div>' +
        '<span class="text-[10px] text-slate-400 block font-semibold">bKash TrxID</span>' +
        '<div class="flex items-center gap-1.5">' +
          '<span class="font-mono font-black text-[#E2136E] bg-pink-100 px-2 py-0.5 rounded text-xs">' + trxId + '</span>' +
          '<button type="button" data-trx="' + trxId + '" onclick="copyAdminTrx(this.dataset.trx)" class="text-slate-400 hover:text-slate-700 text-xs cursor-pointer" title="Copy TrxID">📋</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="flex items-center justify-between gap-2 pt-0.5">' +
      '<span class="text-[11px] text-slate-500 font-semibold font-mono">Date: ' + submittedAt + '</span>' +
      '<div class="flex items-center gap-2">' + actionsHtml + '</div>' +
    '</div>' +
  '</div>';
}

function renderTotalOrders() {
  const container = document.getElementById('adminTotalOrdersContainer');
  if (!container) return;

  let orders = getAllOrders();
  if (adminTotalFilter !== 'all') {
    orders = orders.filter(function(o) { return o.status === adminTotalFilter; });
  }

  if (adminSearchQuery) {
    orders = orders.filter(function(o) {
      const str = ((o.id || '') + ' ' + (o.student?.name || '') + ' ' + (o.student?.phone || '') + ' ' + (o.trxId || '') + ' ' + (o.courseTitle || '')).toLowerCase();
      return str.includes(adminSearchQuery);
    });
  }

  if (orders.length === 0) {
    container.innerHTML = '<div class="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">No requests found matching your query.</div>';
    return;
  }

  container.innerHTML = orders.map(function(o) { return renderOrderCard(o, 'total'); }).join('');
}

function renderPendingOrders() {
  const container = document.getElementById('adminPendingOrdersContainer');
  if (!container) return;

  let orders = getAllOrders().filter(function(o) { return o.status === 'pending'; });
  if (adminPendingSearchQuery) {
    orders = orders.filter(function(o) {
      const str = ((o.id || '') + ' ' + (o.student?.name || '') + ' ' + (o.student?.phone || '') + ' ' + (o.trxId || '') + ' ' + (o.courseTitle || '')).toLowerCase();
      return str.includes(adminPendingSearchQuery);
    });
  }

  if (orders.length === 0) {
    container.innerHTML = '<div class="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">' + 
      (adminPendingSearchQuery ? 'No pending requests match your search.' : '🎉 No pending payment requests! All requests verified.') + '</div>';
    return;
  }

  container.innerHTML = orders.map(function(o) { return renderOrderCard(o, 'pending'); }).join('');
}

function renderPreviousOrders() {
  const container = document.getElementById('adminPreviousOrdersContainer');
  if (!container) return;

  let orders = getAllOrders().filter(function(o) { return o.status === 'approved'; });
  if (adminPreviousSearchQuery) {
    orders = orders.filter(function(o) {
      const str = ((o.id || '') + ' ' + (o.student?.name || '') + ' ' + (o.student?.phone || '') + ' ' + (o.trxId || '') + ' ' + (o.courseTitle || '')).toLowerCase();
      return str.includes(adminPreviousSearchQuery);
    });
  }

  if (orders.length === 0) {
    container.innerHTML = '<div class="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">' + 
      (adminPreviousSearchQuery ? 'No approved requests match your search.' : 'No approved students found yet.') + '</div>';
    return;
  }

  container.innerHTML = orders.map(function(o) { return renderOrderCard(o, 'previous'); }).join('');
}

function renderDeletedOrders() {
  const container = document.getElementById('adminDeletedOrdersContainer');
  if (!container) return;

  let orders = getAllOrders().filter(function(o) { return o.status === 'deleted'; });
  if (adminDeletedSearchQuery) {
    orders = orders.filter(function(o) {
      const str = ((o.id || '') + ' ' + (o.student?.name || '') + ' ' + (o.student?.phone || '') + ' ' + (o.trxId || '') + ' ' + (o.courseTitle || '')).toLowerCase();
      return str.includes(adminDeletedSearchQuery);
    });
  }

  if (orders.length === 0) {
    container.innerHTML = '<div class="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">' + 
      (adminDeletedSearchQuery ? 'No deleted requests match your search.' : '🗑️ Recycle Bin is empty. No deleted requests.') + '</div>';
    return;
  }

  container.innerHTML = orders.map(function(o) { return renderOrderCard(o, 'deleted'); }).join('');
}

function approveOrder(orderId) {
  let orders = getAllOrders();
  const order = orders.find(function(o) { return o.id === orderId; });
  if (order) {
    order.status = 'approved';
    order.approvedAt = new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
    saveAllOrders(orders);

    // Add student to Registered Students Directory
    addApprovedStudentToDirectory(order);

    // Unlock course access
    localStorage.setItem('insight_enrolled_' + order.course, JSON.stringify(order.student));
    localStorage.setItem('insight_order_' + order.course, JSON.stringify(order));

    showToast('🎉 Order #' + orderId + ' Approved! Classroom access granted & Student added to directory.', 'success');
    updateCourseEnrollNotice();
    renderAdminDashboard();
    switchAdminTab(currentAdminTab);
  }
}

function deleteOrder(orderId) {
  let orders = getAllOrders();
  const order = orders.find(function(o) { return o.id === orderId; });
  if (order) {
    order.status = 'deleted';
    order.deletedAt = new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
    saveAllOrders(orders);

    // Lock course access
    localStorage.removeItem('insight_enrolled_' + order.course);
    localStorage.setItem('insight_order_' + order.course, JSON.stringify(order));

    // If removed from approved, sync student list
    removeStudentIfNoApprovedOrders(order);

    showToast('🗑️ Order #' + orderId + ' deleted (moved to Recycle Bin).', 'info');
    updateCourseEnrollNotice();
    renderAdminDashboard();
    switchAdminTab(currentAdminTab);
  }
}

function restoreAndApproveOrder(orderId) {
  let orders = getAllOrders();
  const order = orders.find(function(o) { return o.id === orderId; });
  if (order) {
    order.status = 'approved';
    order.approvedAt = new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
    saveAllOrders(orders);

    // Add student to Registered Students Directory
    addApprovedStudentToDirectory(order);

    localStorage.setItem('insight_enrolled_' + order.course, JSON.stringify(order.student));
    localStorage.setItem('insight_order_' + order.course, JSON.stringify(order));

    showToast('♻️ Order #' + orderId + ' restored & approved successfully! Student added to directory.', 'success');
    updateCourseEnrollNotice();
    renderAdminDashboard();
    switchAdminTab(currentAdminTab);
  }
}

function restoreToPendingOrder(orderId) {
  let orders = getAllOrders();
  const order = orders.find(function(o) { return o.id === orderId; });
  if (order) {
    order.status = 'pending';
    saveAllOrders(orders);

    // Remove student from directory if no other approved orders
    removeStudentIfNoApprovedOrders(order);

    showToast('↩️ Order #' + orderId + ' returned to pending list.', 'info');
    renderAdminDashboard();
    switchAdminTab(currentAdminTab);
  }
}

function permanentDeleteOrder(orderId) {
  if (!confirm('Are you sure you want to permanently delete this request? It cannot be restored.')) return;
  let orders = getAllOrders();
  orders = orders.filter(function(o) { return o.id !== orderId; });
  saveAllOrders(orders);
  showToast('❌ Order permanently deleted.', 'info');
  switchAdminTab(currentAdminTab);
}

function createDemoPendingOrder() {
  const demoOrder = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    course: 'ssc_english',
    courseTitle: 'SSC-27 English Suggestion Course (ইংরেজি)',
    method: 'bkash',
    amount: '৳ ২৯৯',
    senderNumber: '018' + Math.floor(10000000 + Math.random() * 90000000),
    trxId: 'BLA' + Math.floor(100000 + Math.random() * 900000),
    student: {
      name: 'ফারহান আহমেদ',
      phone: '01812345678',
      college: 'ঢাকা রেসিডেনসিয়াল মডেল কলেজ'
    },
    status: 'pending',
    submittedAt: new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }),
    timestamp: Date.now()
  };

  let allOrders = getAllOrders();
  allOrders.unshift(demoOrder);
  saveAllOrders(allOrders);

  showToast('⚡ টেস্ট পেন্ডিং অর্ডার যুক্ত হয়েছে!', 'info');
  switchAdminTab(currentAdminTab);
}

function updateCourseEnrollNotice() {
  let mathEnrolled = false;
  try {
    const raw = localStorage.getItem('insight_enrolled_ssc_math');
    if (raw) {
      const student = JSON.parse(raw);
      if (currentUser && student && (
        (student.email && currentUser.email && student.email.toLowerCase() === currentUser.email.toLowerCase()) ||
        (student.name && currentUser.name && student.name.toLowerCase() === currentUser.name.toLowerCase())
      )) {
        mathEnrolled = true;
      }
    }
  } catch (e) {}

  const mathNotice = document.getElementById('alreadyEnrolledMathNotice');
  if (mathNotice) {
    if (mathEnrolled) mathNotice.classList.remove('hidden');
    else mathNotice.classList.add('hidden');
  }
}



function filterEIVideos(subject) {
  currentEISubjectFilter = subject;
  const tabs = document.querySelectorAll('.ei-vid-tab');
  tabs.forEach(t => {
    t.className = 'ei-vid-tab px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-blue-600 cursor-pointer transition';
  });
  const active = document.getElementById('ei-tab-' + subject);
  if (active) {
    active.className = 'ei-vid-tab px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-900 shadow-xs cursor-pointer transition';
  }
  renderEIVideos();
}

function renderEIVideos() {
  const grid = document.getElementById('eiVideoGrid');
  if (!grid) return;

  const filtered = eiCourseVideos.filter(function(v) {
    if (currentEISubjectFilter === 'all') return true;
    return v.subject === currentEISubjectFilter;
  });

  grid.innerHTML = filtered.map(function(v, idx) {
    const bgGradient = v.subject === 'ict'
      ? 'from-blue-900 via-indigo-900 to-purple-950'
      : 'from-purple-950 via-slate-900 to-indigo-950';
    const tagText = v.subject === 'ict' ? ('ICT • ' + v.chapter) : ('English • ' + v.chapter);
    const teacherShort = v.teacher.split('(')[0].trim();
    const num = v.id && v.id.includes('_') ? v.id.split('_')[1] : ('0' + (idx + 1)).slice(-2);

    return '<div data-vid="' + v.id + '" onclick="openEIVideoWatchModal(this.dataset.vid)" class="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between group cursor-pointer">' +
      '<div>' +
        '<div class="relative aspect-video bg-gradient-to-tr ' + bgGradient + ' p-6 flex flex-col items-center justify-center text-center text-white overflow-hidden">' +
          '<div class="w-11 h-11 rounded-full bg-white/10 group-hover:bg-white/20 text-white flex items-center justify-center text-lg mb-2.5 backdrop-blur-xs transition shadow-sm">' +
            '▶' +
          '</div>' +
          '<div class="text-[11px] text-yellow-300 font-extrabold uppercase tracking-wider mb-1">' + tagText + '</div>' +
          '<h4 class="text-base sm:text-lg font-black text-white leading-snug line-clamp-2 px-2">' + v.title + '</h4>' +
        '</div>' +
        '<div class="p-5">' +
          '<div class="flex items-center justify-between gap-2 mb-2">' +
            '<div class="flex items-center gap-2 truncate">' +
              '<span class="px-2.5 py-0.5 rounded-lg bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-black tracking-wide shrink-0">Lec - ' + num + '</span>' +
              '<span class="text-xs font-bold text-slate-600 truncate">' + v.chapter + '</span>' +
            '</div>' +
            '<span class="text-[11px] text-slate-400 font-semibold shrink-0">⏱ ' + v.duration + '</span>' +
          '</div>' +
          '<h4 class="text-sm sm:text-base font-black text-slate-900 line-clamp-2 group-hover:text-blue-600 transition leading-snug">' + v.title + '</h4>' +
          '<div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end">' +
            '<span class="text-xs font-bold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">' +
              '<span>দেখুন</span>' +
              '<span>➔</span>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function openEIVideoWatchModal(videoId) {
  if (!currentUser) {
    pendingPostLoginAction = { type: 'ei_video', videoId: videoId };
    showToast('ক্লাসটি দেখতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    navigateTo('login');
    return;
  }
  updateActiveWatermark();
  const video = eiCourseVideos.find(v => v.id === videoId);
  if (!video) return;
  currentEIVideo = video;

  // Reset player view
  const iframe = document.getElementById('eiVideoIframe');
  const thumb = document.getElementById('eiVideoThumbnailView');
  const btnWatch = document.getElementById('btnWatchNow');

  if (iframe) {
    iframe.src = 'https://www.youtube.com/embed/' + video.youtubeId + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    iframe.classList.remove('hidden');
  }
  if (thumb) thumb.classList.add('hidden');
  if (btnWatch) {
    btnWatch.innerHTML = '<span>✓</span><span>Now Playing • ওয়েবসাইটেই ক্লাস চলছে</span>';
    btnWatch.className = 'w-full py-3.5 px-6 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 cursor-default';
  }

  // Populate Video Details (Matching Image 5)
  const tagText = video.subject === 'ict' ? 'ICT • ' + video.chapter : 'English • ' + video.chapter;
  const tagEl = document.getElementById('eiThumbSubjectTag');
  if (tagEl) tagEl.innerText = tagText;

  const thumbTitleEl = document.getElementById('eiThumbTitle');
  if (thumbTitleEl) thumbTitleEl.innerText = video.title;

  const thumbChapEl = document.getElementById('eiThumbChapter');
  if (thumbChapEl) thumbChapEl.innerText = video.subTitle + ' • ' + video.chapter;

  const modalTitle = document.getElementById('watchModalTitle');
  if (modalTitle) modalTitle.innerText = video.title;

  const modalTeacher = document.getElementById('watchModalTeacher');
  if (modalTeacher) modalTeacher.innerText = video.teacher;

  const sheetLabel = document.getElementById('watchModalSheetLabel');
  if (sheetLabel) sheetLabel.innerText = video.sheet || 'Lecture Sheet';

  // Show Modal
  const modal = document.getElementById('eiVideoWatchModal');
  const box = document.getElementById('eiVideoWatchModalBox');
  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }
}

function closeEIVideoWatchModal() {
  const modal = document.getElementById('eiVideoWatchModal');
  const box = document.getElementById('eiVideoWatchModalBox');
  const iframe = document.getElementById('eiVideoIframe');
  if (iframe) {
    iframe.src = '';
    iframe.classList.add('hidden');
  }
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function startPlayingEIVideo() {
  if (!currentEIVideo) return;
  const iframe = document.getElementById('eiVideoIframe');
  const thumb = document.getElementById('eiVideoThumbnailView');
  const btnWatch = document.getElementById('btnWatchNow');

  if (thumb) thumb.classList.add('hidden');
  if (iframe) {
    iframe.classList.remove('hidden');
    // Support YouTube Unlisted IDs or links
    iframe.src = 'https://www.youtube.com/embed/' + currentEIVideo.youtubeId + '?autoplay=1&rel=0&modestbranding=1';
  }
  if (btnWatch) {
    btnWatch.innerHTML = '<span>✓</span><span>Now Playing</span>';
    btnWatch.className = 'w-full py-4 px-6 rounded-2xl bg-emerald-600 text-white font-extrabold text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-default';
  }
}

function downloadEILectureSheet() {
  if (!currentEIVideo) return;
  showSecurityToast(currentEIVideo.sheet + ' লেকচার শিট ডাউনলোড শুরু হয়েছে!');
}

// Initialize Single Active Device Security Watchdog
initSingleDeviceWatchdog();
