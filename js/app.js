
// OFFLINE COURSES & PROGRAMMES DATA
const offlineClassesData = {
  hsc_ebi: {
    id: 'hsc_ebi',
    name: 'HSC - EBI',
    banglaName: 'এইচএসসি - EBI',
    classLabel: 'এইচএসসি - EBI',
    subtitle: 'English • Bangla • ICT ফ্ল্যাগশিপ প্রোগ্রাম',
    tagline: 'এইচএসসি EBI - ইংলিশ, বাংলা ও আইসিটি পূর্ণাঙ্গ প্রস্তুতি...',
    bannerGradient: 'from-[#0B1E48] via-[#1E3A8A] to-[#0A1128]',
    glowColor: 'bg-blue-500/20',
    badgeBg: 'bg-blue-100 text-blue-700',
    labelColor: 'text-blue-600',
    routine: [
      { day: 'শনিবার', time: 'বিকাল ৪:০০ - ৫:৩০', subject: 'ইংরেজি (Grammar & Writing)', mentor: 'ইকরা ম্যাম / রাজিব ভাই' },
      { day: 'শনিবার', time: 'বিকাল ৫:৩০ - ৭:০০', subject: 'আইসিটি (Programming & Web)', mentor: 'স্বাধীন ভাই' },
      { day: 'সোমবার', time: 'বিকাল ৪:০০ - ৫:৩০', subject: 'বাংলা ১ম ও ২য় পত্র', mentor: 'রিফাত ভাই / প্রীতি ম্যাম' },
      { day: 'সোমবার', time: 'বিকাল ৫:৩০ - ৭:০০', subject: 'ইংরেজি স্পেশাল প্র্যাকটিস', mentor: 'ইকরা ম্যাম' },
      { day: 'বুধবার', time: 'বিকাল ৪:০০ - ৫:৩০', subject: 'আইসিটি প্র্যাকটিক্যাল ল্যাব', mentor: 'স্বাধীন ভাই' },
      { day: 'বুধবার', time: 'বিকাল ৫:৩০ - ৭:০০', subject: 'EBI উইকলি মডেল টেস্ট ও সল্ভ', mentor: 'মেন্টর প্যানেল' }
    ]
  },
  hsc_business: {
    id: 'hsc_business',
    name: 'HSC - Business',
    banglaName: 'এইচএসসি - Business',
    classLabel: 'এইচএসসি - Business',
    subtitle: 'হিসাববিজ্ঞান • ফিন্যান্স • ম্যানেজমেন্ট স্পেশাল কেয়ার',
    tagline: 'এইচএসসি বিজনেস স্টাডিজ - পূর্ণাঙ্গ অফলাইন কেয়ার...',
    bannerGradient: 'from-[#3B0764] via-[#581C87] to-[#1E1B4B]',
    glowColor: 'bg-purple-500/20',
    badgeBg: 'bg-purple-100 text-purple-700',
    labelColor: 'text-purple-600',
    routine: [
      { day: 'রবিবার', time: 'বিকাল ৪:৩০ - ৬:০০', subject: 'হিসাববিজ্ঞান (Accounting 1st)', mentor: 'রাকিব ভাই' },
      { day: 'রবিবার', time: 'বিকাল ৬:০০ - ৭:৩০', subject: 'ফিন্যান্স, ব্যাংকিং ও বিমা', mentor: 'নয়ন ভাই' },
      { day: 'মঙ্গলবার', time: 'বিকাল ৪:৩০ - ৬:০০', subject: 'হিসাববিজ্ঞান (Accounting 2nd)', mentor: 'তন্ময় ভাই' },
      { day: 'মঙ্গলবার', time: 'বিকাল ৬:০০ - ৭:৩০', subject: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা', mentor: 'বৈশাখী ম্যাম' },
      { day: 'বৃহস্পতিবার', time: 'বিকাল ৪:৩০ - ৬:০০', subject: 'ম্যাথমেটিক্যাল প্রবলেম সলভিং', mentor: 'নয়ন ভাই ও তন্ময় ভাই' },
      { day: 'বৃহস্পতিবার', time: 'বিকাল ৬:০০ - ৭:৩০', subject: 'কমার্স উইকলি মেগা টেস্ট', mentor: 'মূল্যায়ন বোর্ড' }
    ]
  },
  ssc26: {
    id: 'ssc26',
    name: 'SSC 26',
    banglaName: 'এসএসসি ২৬',
    classLabel: 'এসএসসি ২৬',
    subtitle: 'টেস্ট পেপার সল্ভ ও বোর্ড ফাইনাল ক্র্যাশ প্রোগ্রাম',
    tagline: 'এসএসসি ২৬ - টপ-নচ প্রিপারেশন শুরু হোক শুরু থেকেই...',
    bannerGradient: 'from-[#451A03] via-[#78350F] to-[#291002]',
    glowColor: 'bg-amber-500/20',
    badgeBg: 'bg-amber-100 text-amber-700',
    labelColor: 'text-amber-600',
    routine: [
      { day: 'শনিবার', time: 'বিকাল ৩:০০ - ৪:৩০', subject: 'সাধারণ গণিত', mentor: 'স্বাধীন ভাই' },
      { day: 'শনিবার', time: 'বিকাল ৪:৩০ - ৬:০০', subject: 'পদার্থবিজ্ঞান', mentor: 'অনিক ভাই' },
      { day: 'সোমবার', time: 'বিকাল ৩:০০ - ৪:৩০', subject: 'উচ্চতর গণিত', mentor: 'স্বাধীন ভাই' },
      { day: 'সোমবার', time: 'বিকাল ৪:৩০ - ৬:০০', subject: 'রসায়ন', mentor: 'অনিক ভাই / নয়ন ভাই' },
      { day: 'বুধবার', time: 'বিকাল ৩:০০ - ৪:৩০', subject: 'ইংরেজি ১ম ও ২য়', mentor: 'ইকরা ম্যাম / রাজিব ভাই' },
      { day: 'বুধবার', time: 'বিকাল ৪:৩০ - ৬:০০', subject: 'বোর্ড স্ট্যান্ডার্ড মেগা টেস্ট', mentor: 'মূল্যায়ন বোর্ড' }
    ]
  },
  ssc27: {
    id: 'ssc27',
    name: 'SSC 27',
    banglaName: 'এসএসসি ২৭',
    classLabel: 'এসএসসি ২৭',
    subtitle: 'সম্পূর্ণ সিলেবাস কভারেজ ও বেসিক টু অ্যাডভান্সড প্রোগ্রাম',
    tagline: 'এসএসসি ২৭ - টপ-নচ প্রিপারেশন শুরু হোক শুরু থেকেই...',
    bannerGradient: 'from-[#2E1065] via-[#581C87] to-[#1E0B4B]',
    glowColor: 'bg-purple-500/20',
    badgeBg: 'bg-purple-100 text-purple-700',
    labelColor: 'text-purple-600',
    routine: [
      { day: 'রবিবার', time: 'বিকাল ৩:৩০ - ৫:০০', subject: 'সাধারণ গণিত', mentor: 'স্বাধীন ভাই' },
      { day: 'রবিবার', time: 'বিকাল ৫:০০ - ৬:৩০', subject: 'পদার্থবিজ্ঞান ও রসায়ন', mentor: 'অনিক ভাই' },
      { day: 'মঙ্গলবার', time: 'বিকাল ৩:৩০ - ৫:০০', subject: 'ইংরেজি বেসিক ও গ্রামার', mentor: 'ইকরা ম্যাম' },
      { day: 'মঙ্গলবার', time: 'বিকাল ৫:০০ - ৬:৩০', subject: 'বাংলা ব্যাকরণ ও সাহিত্য', mentor: 'রিফাত ভাই / প্রীতি ম্যাম' },
      { day: 'বৃহস্পতিবার', time: 'বিকাল ৩:৩০ - ৫:০০', subject: 'গণিত স্পেশাল প্র্যাকটিস', mentor: 'স্বাধীন ভাই' },
      { day: 'বৃহস্পতিবার', time: 'বিকাল ৫:০০ - ৬:৩০', subject: 'উইকলি কুইজ ও প্র্যাকটিস টেস্ট', mentor: 'মেন্টর প্যানেল' }
    ]
  },
  class9: {
    id: 'class9',
    name: 'Class 9',
    banglaName: '৯ম শ্রেণি',
    classLabel: 'ক্লাস ৯',
    subtitle: 'নতুন কারিকুলাম ও বোর্ড ফাউন্ডেশন পূর্ণাঙ্গ কোর্স',
    tagline: '৯ম শ্রেণি - টপ-নচ প্রিপারেশন শুরু হোক শুরু থেকেই...',
    bannerGradient: 'from-[#064E3B] via-[#047857] to-[#022C22]',
    glowColor: 'bg-emerald-500/20',
    badgeBg: 'bg-emerald-100 text-emerald-700',
    labelColor: 'text-emerald-600',
    routine: [
      { day: 'শনিবার', time: 'সকাল ১০:০০ - ১১:৩০', subject: 'গণিত অনুশীলন', mentor: 'স্বাধীন ভাই ও প্যানেল' },
      { day: 'শনিবার', time: 'সকাল ১১:৩০ - ১:০০', subject: 'বিজ্ঞান অনুসন্ধান', mentor: 'অনিক ভাই ও নয়ন ভাই' },
      { day: 'সোমবার', time: 'সকাল ১০:০০ - ১১:৩০', subject: 'ইংরেজি ভাষা ও সাহিত্য', mentor: 'ইকরা ম্যাম' },
      { day: 'সোমবার', time: 'সকাল ১১:৩০ - ১:০০', subject: 'ডিজিটাল প্রযুক্তি ও আইসিটি', mentor: 'স্বাধীন ভাই' },
      { day: 'বুধবার', time: 'সকাল ১০:০০ - ১১:৩০', subject: 'বাংলা ও সাহিত্য', mentor: 'রিফাত ভাই ও প্রীতি ম্যাম' },
      { day: 'বুধবার', time: 'সকাল ১১:৩০ - ১:০০', subject: 'সাপ্তাহিক মূল্যায়ন ও কুইজ', mentor: 'মূল্যায়ন টিম' }
    ]
  },
  class8: {
    id: 'class8',
    name: 'Class 8',
    banglaName: '৮ম শ্রেণি',
    classLabel: 'ক্লাস ৮',
    subtitle: 'স্কুল সিলেবাস ও বোর্ড ফাউন্ডেশন একাডেমিক প্রোগ্রাম',
    tagline: '৮ম শ্রেণি - টপ-নচ প্রিপারেশন শুরু হোক শুরু থেকেই...',
    bannerGradient: 'from-[#4A0A0A] via-[#7F1D1D] to-[#1E0505]',
    glowColor: 'bg-red-500/20',
    badgeBg: 'bg-red-100 text-red-700',
    labelColor: 'text-red-600',
    routine: [
      { day: 'রবিবার', time: 'সকাল ১০:০০ - ১১:৩০', subject: 'গণিত (বীজগণিত ও জ্যামিতি)', mentor: 'স্বাধীন ভাই ও প্যানেল' },
      { day: 'রবিবার', time: 'সকাল ১১:৩০ - ১:০০', subject: 'বিজ্ঞান (পদার্থ ও রসায়ন বেসিক)', mentor: 'অনিক ভাই ও নয়ন ভাই' },
      { day: 'মঙ্গলবার', time: 'সকাল ১০:০০ - ১১:৩০', subject: 'ইংরেজি (Grammar & Reading)', mentor: 'ইকরা ম্যাম' },
      { day: 'মঙ্গলবার', time: 'সকাল ১১:৩০ - ১:০০', subject: 'বাংলা ব্যাকরণ ও সাহিত্য', mentor: 'প্রীতি ম্যাম ও রিফাত ভাই' },
      { day: 'বৃহস্পতিবার', time: 'সকাল ১০:০০ - ১১:৩০', subject: 'তথ্য ও যোগাযোগ প্রযুক্তি', mentor: 'স্বাধীন ভাই' },
      { day: 'বৃহস্পতিবার', time: 'সকাল ১১:৩০ - ১:০০', subject: 'উইকলি পরীক্ষা ও মডেল টেস্ট', mentor: 'মূল্যায়ন বোর্ড' }
    ]
  },
  class7: {
    id: 'class7',
    name: 'Class 7',
    banglaName: '৭ম শ্রেণি',
    classLabel: 'ক্লাস ৭',
    subtitle: 'মৌলিক ধারণা ও ধারাবাহিক শিখন একাডেমিয়া প্রোগ্রাম',
    tagline: '৭ম শ্রেণি - টপ-নচ প্রিপারেশন শুরু হোক শুরু থেকেই...',
    bannerGradient: 'from-[#042F2E] via-[#0F766E] to-[#011C1B]',
    glowColor: 'bg-teal-500/20',
    badgeBg: 'bg-teal-100 text-teal-700',
    labelColor: 'text-teal-600',
    routine: [
      { day: 'শনিবার', time: 'সকাল ১১:০০ - ১২:৩০', subject: 'গণিত (মৌলিক ধারণা ও প্র্যাকটিস)', mentor: 'স্বাধীন ভাই ও গণিত প্যানেল' },
      { day: 'শনিবার', time: 'দুপুর ১২:৩০ - ২:০০', subject: 'বিজ্ঞান (অনুসন্ধানী পাঠ)', mentor: 'অনিক ভাই ও বিজ্ঞান প্যানেল' },
      { day: 'সোমবার', time: 'সকাল ১১:০০ - ১২:৩০', subject: 'ইংরেজি বেসিক স্কিলস', mentor: 'ইকরা ম্যাম' },
      { day: 'সোমবার', time: 'দুপুর ১২:৩০ - ২:০০', subject: 'বাংলা ব্যাকরণ ও পাঠ', mentor: 'প্রীতি ম্যাম ও রিফাত ভাই' },
      { day: 'বুধবার', time: 'সকাল ১১:০০ - ১২:৩০', subject: 'আইসিটি ও ডিজিটাল সচেতনতা', mentor: 'স্বাধীন ভাই' },
      { day: 'বুধবার', time: 'দুপুর ১২:৩০ - ২:০০', subject: 'সাপ্তাহিক কুইজ টেস্ট', mentor: 'মূল্যায়ন টিম' }
    ]
  },
  class6: {
    id: 'class6',
    name: 'Class 6',
    banglaName: '৬ষ্ঠ শ্রেণি',
    classLabel: 'ক্লাস ৬',
    subtitle: 'আনন্দময় শিখন একাডেমিয়া প্রোগ্রাম',
    tagline: '৬ষ্ঠ শ্রেণি - টপ-নচ প্রিপারেশন শুরু হোক শুরু থেকেই...',
    bannerGradient: 'from-[#500724] via-[#9D174D] to-[#2B0313]',
    glowColor: 'bg-pink-500/20',
    badgeBg: 'bg-pink-100 text-pink-700',
    labelColor: 'text-pink-600',
    routine: [
      { day: 'রবিবার', time: 'সকাল ১১:০০ - ১২:৩০', subject: 'গণিত (সংখ্যা ও জ্যামিতির ভিত)', mentor: 'স্বাধীন ভাই ও গণিত প্যানেল' },
      { day: 'রবিবার', time: 'দুপুর ১২:৩০ - ২:০০', subject: 'বিজ্ঞান (মজার বিজ্ঞান ও পরীক্ষা)', mentor: 'অনিক ভাই ও বিজ্ঞান প্যানেল' },
      { day: 'মঙ্গলবার', time: 'সকাল ১১:০০ - ১২:৩০', subject: 'ইংরেজি স্পোকেন ও বেসিক গ্রামার', mentor: 'ইকরা ম্যাম ও প্যানেল' },
      { day: 'মঙ্গলবার', time: 'দুপুর ১২:৩০ - ২:০০', subject: 'বাংলা ও সুন্দর হাতের লেখা', mentor: 'প্রীতি ম্যাম' },
      { day: 'বৃহস্পতিবার', time: 'সকাল ১১:০০ - ১২:৩০', subject: 'কম্পিউটার ও তথ্যপ্রযুক্তি', mentor: 'স্বাধীন ভাই' },
      { day: 'বৃহস্পতিবার', time: 'দুপুর ১২:৩০ - ২:০০', subject: 'উইকলি আনন্দ কুইজ ও পুরষ্কার', mentor: 'মূল্যায়ন বোর্ড' }
    ]
  }
};

let currentOfflineClassId = 'class8';

function filterOfflineClass(classId) {
  // 1. Update Tabs styling
  const tabs = document.querySelectorAll('.offline-class-tab');
  tabs.forEach(tab => {
    tab.classList.remove('bg-slate-900', 'text-white');
    tab.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
  });
  const activeTab = document.getElementById('tab-off-' + classId);
  if (activeTab) {
    activeTab.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
    activeTab.classList.add('bg-slate-900', 'text-white');
  }

  // 2. Filter Cards Grid
  const cards = document.querySelectorAll('.offline-course-card');
  cards.forEach(card => {
    const itemClass = card.getAttribute('data-class') || '';
    if (classId === 'all') {
      card.classList.remove('hidden');
    } else if (classId === 'hsc') {
      if (itemClass.startsWith('hsc')) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    } else if (classId === 'ssc') {
      if (itemClass.startsWith('ssc')) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    } else {
      if (itemClass === classId) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    }
  });
}

const JUNIOR_MARQUEE_ORDER = ['rajib', 'ikra', 'prity', 'rifat', 'shadhin', 'emon', 'fahim'];

function updateOfflineMarqueeTeachers(classId) {
  const track = document.querySelector('#offline-details-view .offline-marquee-track');
  if (!track) return;
  const isJuniorClass = classId === 'class6' || classId === 'class7' || classId === 'class8';

  track.querySelectorAll('[data-marquee-teacher]').forEach(item => {
    const key = item.getAttribute('data-marquee-teacher');
    const setNum = parseInt(item.getAttribute('data-marquee-set') || '1', 10);
    if (isJuniorClass) {
      const idx = JUNIOR_MARQUEE_ORDER.indexOf(key);
      if (idx === -1) {
        item.classList.add('hidden');
        item.style.order = '';
      } else {
        item.classList.remove('hidden');
        item.style.order = String(setNum * 100 + idx);
      }
    } else {
      item.classList.remove('hidden');
      item.style.order = '';
    }
  });

  track.querySelectorAll('[data-subject-badge="fahim"]').forEach(badge => {
    badge.textContent = isJuniorClass ? 'বিজ্ঞান (Science)' : 'রসায়ন (Chemistry)';
  });

  track.style.animationDuration = isJuniorClass ? '22s' : '38s';
}

function openOfflineCourseDetails(classId) {
  if (!offlineClassesData[classId]) return;
  currentOfflineClassId = classId;
  const data = offlineClassesData[classId];
  updateOfflineMarqueeTeachers(classId);

  // Update Detail View Elements
  const badge = document.getElementById('detail-view-badge');
  if (badge) {
    badge.innerText = data.classLabel;
    badge.className = 'px-3 py-1 rounded-full text-xs font-black ' + data.badgeBg;
  }

  const classLabel = document.getElementById('detail-view-class-label');
  if (classLabel) {
    classLabel.innerText = data.classLabel;
    classLabel.className = 'text-2xl sm:text-3xl font-black ' + data.labelColor;
  }

  const summaryTag = document.getElementById('detail-summary-tag');
  if (summaryTag) {
    summaryTag.innerText = data.banglaName;
  }

  const summaryQuote = document.getElementById('detail-summary-quote');
  if (summaryQuote) {
    summaryQuote.innerText = data.tagline;
  }

  const summaryBanner = document.getElementById('detail-summary-banner');
  if (summaryBanner) {
    summaryBanner.className = 'p-6 bg-gradient-to-br ' + data.bannerGradient + ' text-white relative overflow-hidden transition-all duration-300';
  }

  // Show Details View, Hide Cards View
  const cardsView = document.getElementById('offline-cards-view');
  const detailsView = document.getElementById('offline-details-view');
  if (cardsView && detailsView) {
    cardsView.classList.add('hidden');
    detailsView.classList.remove('hidden');
  }

  // Scroll cleanly to offline section (instant on mobile to prevent scroll lag)
  const offlineSec = document.getElementById('wrapper-offline-section');
  if (offlineSec) {
    offlineSec.scrollIntoView({ behavior: window.innerWidth < 768 ? 'auto' : 'smooth', block: 'start' });
  }
}

function closeOfflineCourseDetails() {
  const cardsView = document.getElementById('offline-cards-view');
  const detailsView = document.getElementById('offline-details-view');
  if (cardsView && detailsView) {
    detailsView.classList.add('hidden');
    cardsView.classList.remove('hidden');
  }
  const offlineSec = document.getElementById('wrapper-offline-section');
  if (offlineSec) {
    offlineSec.scrollIntoView({ behavior: window.innerWidth < 768 ? 'auto' : 'smooth', block: 'start' });
  }
}

function openOfflineEnrollModal(classId) {
  if (!currentUser) {
    pendingPostLoginAction = { type: 'offline_enroll', classId: classId || 'class8' };
    showToast('কোর্সে এনরোল করতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    navigateTo('login');
    return;
  }
  const data = offlineClassesData[classId] || offlineClassesData['class8'];
  const modal = document.getElementById('offlineEnrollModal');
  const box = document.getElementById('offlineEnrollModalBox');
  const title = document.getElementById('enrollModalTitle');
  const waBtn = document.getElementById('enrollModalWhatsAppBtn');

  if (title) {
    title.innerText = data.classLabel + ' অফলাইন ব্যাচ';
  }
  if (waBtn) {
    const text = encodeURIComponent('আমি ' + data.classLabel + ' অফলাইন ব্যাচে ভর্তির জন্য সিট বুকিং করতে আগ্রহী।');
    waBtn.href = 'https://wa.me/8801748470620?text=' + text;
  }

  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }
}

function closeOfflineEnrollModal() {
  const modal = document.getElementById('offlineEnrollModal');
  const box = document.getElementById('offlineEnrollModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function openOfflineRoutineModal(classId) {
  const data = offlineClassesData[classId] || offlineClassesData['class8'];
  const modal = document.getElementById('offlineRoutineModal');
  const box = document.getElementById('offlineRoutineModalBox');
  const title = document.getElementById('routineModalTitle');
  const tbody = document.getElementById('routineTableBody');

  if (title) {
    title.innerText = data.classLabel + ' অফলাইন ক্লাস রুটিন ২০২৬';
  }
  if (tbody && data.routine) {
    tbody.innerHTML = data.routine.map(function(item) {
      return '<tr class="hover:bg-slate-50 transition">' +
        '<td class="p-3 font-bold text-slate-800">' + item.day + '</td>' +
        '<td class="p-3 font-medium text-slate-500">' + item.time + '</td>' +
        '<td class="p-3 font-semibold text-rose-600">' + item.subject + '</td>' +
        '<td class="p-3 text-slate-700 font-medium">' + item.mentor + '</td>' +
      '</tr>';
    }).join('');
  }

  if (modal && box) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }
}

function closeOfflineRoutineModal() {
  const modal = document.getElementById('offlineRoutineModal');
  const box = document.getElementById('offlineRoutineModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function submitOfflineEnrollForm(e) {
  e.preventDefault();
  const name = document.getElementById('offlineStudentName').value;
  const phone = document.getElementById('offlineStudentPhone').value;
  const school = document.getElementById('offlineStudentSchool').value || 'উল্লেখ করা হয়নি';
  const data = offlineClassesData[currentOfflineClassId] || offlineClassesData['class8'];

  const msg = 'আমি ' + data.classLabel + ' অফলাইন ব্যাচে সিট বুকিং করতে আগ্রহী।\n' +
    'শিক্ষার্থী: ' + name + '\n' +
    'ফোন নম্বর: ' + phone + '\n' +
    'প্রতিষ্ঠান: ' + school;

  closeOfflineEnrollModal();
  window.open('https://wa.me/8801748470620?text=' + encodeURIComponent(msg), '_blank');
}

function openOfflineEnrollWhatsApp() {
  const data = (typeof offlineClassesData !== 'undefined' && offlineClassesData[currentOfflineClassId]) ? offlineClassesData[currentOfflineClassId] : null;
  const classLabel = data ? data.classLabel : 'অফলাইন কোর্স';
  const programLabel = (data && data.programTitle) ? data.programTitle : 'Academic';
  const programTitle = ' - ' + programLabel;
  const msg = 'আসসালামু আলাইকুম, আমি Insight Academia-এর ' + classLabel + programTitle + ' কোর্সে ভর্তি সংক্রান্ত তথ্য ও সিট বুকিং সম্পর্কে জানতে চাই।';
  const url = 'https://wa.me/8801748470620?text=' + encodeURIComponent(msg);
  window.open(url, '_blank') || (window.location.href = url);
}

function navigateTo(pageId) {
  // Clear developer glowing card effect on normal navigation unless specifically requested
  if (!window._keepSakibGlow) {
    document.querySelectorAll('.sakib-card-glow').forEach(el => el.classList.remove('sakib-card-glow'));
  }

  const pages = document.querySelectorAll('.page-section');
  pages.forEach(p => p.classList.remove('active'));

  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    window.scrollTo(0, 0);
  }

  // Update clean URL for Googlebot and browser history
  if (window.history && window.history.pushState) {
    const newPath = pageId === 'home' ? '/' : '/' + pageId;
    if (window.location.pathname !== newPath) {
      window.history.pushState({ pageId: pageId }, '', newPath);
    }
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.className = 'nav-btn px-4 py-2 rounded-xl text-slate-600 hover:text-blue-600 transition-all';
  });
  const activeNav = document.getElementById('nav-' + pageId);
  if (activeNav && activeNav.classList.contains('nav-btn')) {
    activeNav.className = 'nav-btn px-4 py-2 rounded-xl text-blue-600 bg-white shadow-xs font-bold transition-all';
  }

  ['home', 'courses', 'teachers', 'ebooks'].forEach(id => {
    const mBtn = document.getElementById('m-nav-' + id);
    if (!mBtn) return;
    mBtn.className = id === pageId
      ? 'm-nav-btn text-blue-600 font-bold px-2.5 py-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-50/70'
      : 'm-nav-btn text-slate-600 px-2.5 py-1.5 whitespace-nowrap shrink-0 rounded-lg';
  });

  // Special rule: when entering teacher page, always show SSC teacher panel first!
  if (pageId === 'teachers') {
    switchTeacherPanel('ssc');
  }

  // Special rule: when entering courses page, ensure selected mode is strictly filtered
  if (pageId === 'courses') {
    setCourseOrder(currentCourseMode || 'online');
  }

  window.location.hash = pageId;
}

// Developer Credit Action: Navigate directly to Teacher Panel & highlight Md. Sakibur Rahman's card with Green Glow
function highlightSakibTeacherCard() {
  window._keepSakibGlow = true;
  setTeacherMode('online');
  switchTeacherPanel('ssc');
  navigateTo('teachers');
  window._keepSakibGlow = false;

  // Remove any active glow before re-triggering
  document.querySelectorAll('.sakib-card-glow').forEach(el => el.classList.remove('sakib-card-glow'));

  // Smoothly scroll down to Md. Sakibur Rahman's teacher card and activate green glow
  setTimeout(() => {
    const card = document.getElementById('teacher-card-sakib');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('sakib-card-glow');
    }
  }, 200);
}

// Course Dropdown & Dynamic Ordering Logic (Online / Offline Priority)
let currentCourseMode = 'online';

let currentTeacherMode = 'online';

function toggleTeachersDropdown(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('teachersDropdownMenu');
  const arrow = document.getElementById('teacherNavArrow');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  if (isHidden) {
    menu.classList.remove('hidden');
    if (arrow) arrow.classList.remove('hidden');
  } else {
    menu.classList.add('hidden');
    if (arrow) arrow.classList.add('hidden');
  }
}

function selectTeacherMode(mode) {
  const menu = document.getElementById('teachersDropdownMenu');
  const arrow = document.getElementById('teacherNavArrow');
  if (menu) menu.classList.add('hidden');
  if (arrow) arrow.classList.add('hidden');

  navigateTo('teachers');
  setTeacherMode(mode);
}

function setTeacherMode(mode) {
  currentTeacherMode = mode;
  const onlineContainer = document.getElementById('container-teachers-online');
  const offlineContainer = document.getElementById('container-teachers-offline');
  const btnOnline = document.getElementById('btn-mode-online');
  const btnOffline = document.getElementById('btn-mode-offline');

  if (mode === 'offline') {
    if (onlineContainer) onlineContainer.classList.add('hidden');
    if (offlineContainer) offlineContainer.classList.remove('hidden');

    if (btnOnline) {
      btnOnline.className = 'px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2 cursor-pointer';
    }
    if (btnOffline) {
      btnOffline.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 bg-emerald-600 text-white shadow-xs cursor-pointer';
    }
  } else {
    if (offlineContainer) offlineContainer.classList.add('hidden');
    if (onlineContainer) onlineContainer.classList.remove('hidden');

    if (btnOnline) {
      btnOnline.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 bg-blue-600 text-white shadow-xs cursor-pointer';
    }
    if (btnOffline) {
      btnOffline.className = 'px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2 cursor-pointer';
    }
  }
}


// Filter Offline Faculty by Department (Science vs Business Studies)
function filterOfflineDept(panelType, dept) {
  const container = document.getElementById(panelType === 'ssc' ? 'panel-offline-teachers-ssc' : 'panel-offline-teachers-hsc');
  if (!container) return;
  
  const cards = container.querySelectorAll('.teacher-card-item');
  const btns = container.querySelectorAll('.dept-btn-' + panelType);
  
  btns.forEach(btn => {
    btn.className = 'dept-btn-' + panelType + ' px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-all cursor-pointer flex items-center';
  });
  
  const activeBtn = document.getElementById('btn-' + panelType + '-dept-' + dept);
  if (activeBtn) {
    activeBtn.className = 'dept-btn-' + panelType + ' px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white text-slate-800 shadow-xs transition-all cursor-pointer flex items-center';
  }
  
  // Reset any custom flex/grid ordering on all cards in this panel
  cards.forEach(card => {
    card.style.order = '';
  });

  // In SSC: Dynamic positioning for Science vs Humanities vs All/Business
  if (panelType === 'ssc') {
    const mahdiCard = document.getElementById('teacher-card-mahdi-ssc');
    const fahimCard = document.getElementById('teacher-card-fahim-ssc');
    const hridoyCard = document.getElementById('teacher-card-hridoy-ssc');
    const anikCard = document.getElementById('teacher-card-anik-ssc');
    const emonCard = document.getElementById('teacher-card-emon-ssc');
    const nituCard = document.getElementById('teacher-card-nitu-ssc');
    const humayunCard = document.getElementById('teacher-card-humayun-ssc');
    const grid = container.querySelector('.grid');
    if (mahdiCard && anikCard && grid) {
      if (dept === 'science') {
        anikCard.after(mahdiCard);
        if (fahimCard) mahdiCard.after(fahimCard);
        if (hridoyCard) (fahimCard || mahdiCard).after(hridoyCard);
        if (nituCard) grid.appendChild(nituCard);
        if (humayunCard) grid.appendChild(humayunCard);
      } else if (dept === 'humanities') {
        const humanitiesOrder = [
          'teacher-card-rajib-ssc',
          'teacher-card-ikra-ssc',
          'teacher-card-sakib-ssc',
          'teacher-card-emon-ssc',
          'teacher-card-nitu-ssc',
          'teacher-card-humayun-ssc',
          'teacher-card-prity-ssc',
          'teacher-card-rifat-ssc'
        ];
        humanitiesOrder.forEach((id, idx) => {
          const el = document.getElementById(id);
          if (el) el.style.order = String(idx + 1);
        });
      } else {
        grid.appendChild(mahdiCard);
        if (fahimCard) grid.appendChild(fahimCard);
        if (hridoyCard) grid.appendChild(hridoyCard);
        if (nituCard) grid.appendChild(nituCard);
        if (humayunCard) grid.appendChild(humayunCard);
      }
    }
  }
  
  cards.forEach(card => {
    const cardDepts = (card.getAttribute('data-dept') || '').split(/\s+/);
    if (dept === 'all' || cardDepts.includes(dept)) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

function switchOfflineTeacherPanel(panelId) {
  const sscPanel = document.getElementById('panel-offline-teachers-ssc');
  const hscPanel = document.getElementById('panel-offline-teachers-hsc');
  const allPanel = document.getElementById('panel-offline-teachers-all');
  const btnSsc = document.getElementById('t-off-filter-ssc');
  const btnHsc = document.getElementById('t-off-filter-hsc');
  const btnAll = document.getElementById('t-off-filter-all');

  if (!sscPanel || !hscPanel || !btnSsc || !btnHsc || !btnAll) return;

  btnSsc.className = 't-off-filter-btn px-6 py-3 rounded-2xl bg-white text-slate-700 hover:text-emerald-600 border border-slate-200 font-semibold text-xs sm:text-sm shadow-2xs transition-all flex items-center gap-2 cursor-pointer';
  btnHsc.className = 't-off-filter-btn px-6 py-3 rounded-2xl bg-white text-slate-700 hover:text-emerald-600 border border-slate-200 font-semibold text-xs sm:text-sm shadow-2xs transition-all flex items-center gap-2 cursor-pointer';
  btnAll.className = 't-off-filter-btn px-5 py-3 rounded-2xl bg-white text-slate-700 hover:text-emerald-600 border border-slate-200 font-semibold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer';

  if (panelId === 'ssc') {
    sscPanel.classList.remove('hidden');
    hscPanel.classList.add('hidden');
    if (allPanel) allPanel.classList.add('hidden');
    btnSsc.className = 't-off-filter-btn px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer';
  } else if (panelId === 'hsc') {
    sscPanel.classList.add('hidden');
    hscPanel.classList.remove('hidden');
    if (allPanel) allPanel.classList.add('hidden');
    btnHsc.className = 't-off-filter-btn px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer';
  } else {
    sscPanel.classList.add('hidden');
    hscPanel.classList.add('hidden');
    if (allPanel) allPanel.classList.remove('hidden');
    btnAll.className = 't-off-filter-btn px-5 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer';
  }
}

function toggleCoursesDropdown(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('coursesDropdownMenu');
  const arrow = document.getElementById('courseNavArrow');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  if (isHidden) {
    menu.classList.remove('hidden');
    if (arrow) arrow.classList.remove('hidden');
  } else {
    menu.classList.add('hidden');
    if (arrow) arrow.classList.add('hidden');
  }
}

document.addEventListener('click', (e) => {
  // Courses Dropdown click outside
  const cMenu = document.getElementById('coursesDropdownMenu');
  const cArrow = document.getElementById('courseNavArrow');
  const cWrapper = document.getElementById('coursesDropdownWrapper');
  if (cMenu && cWrapper && !cWrapper.contains(e.target)) {
    cMenu.classList.add('hidden');
    if (cArrow) cArrow.classList.add('hidden');
  }

  // Teachers Dropdown click outside
  const tMenu = document.getElementById('teachersDropdownMenu');
  const tArrow = document.getElementById('teacherNavArrow');
  const tWrapper = document.getElementById('teachersDropdownWrapper');
  if (tMenu && tWrapper && !tWrapper.contains(e.target)) {
    tMenu.classList.add('hidden');
    if (tArrow) tArrow.classList.add('hidden');
  }

  // Close login modal on backdrop click
  const loginModalEl = document.getElementById('loginModal');
  if (loginModalEl && e.target === loginModalEl) {
    closeLoginModal();
  }
});

function selectCourseMode(mode) {
  const menu = document.getElementById('coursesDropdownMenu');
  const arrow = document.getElementById('courseNavArrow');
  if (menu) menu.classList.add('hidden');
  if (arrow) arrow.classList.add('hidden');
  navigateTo('courses');
  setCourseOrder(mode);
}

function setCourseOrder(mode) {
  currentCourseMode = mode || 'online';
  const onlineSec = document.getElementById('wrapper-online-section');
  const offlineSec = document.getElementById('wrapper-offline-section');
  const sep = document.getElementById('courses-separator');
  const btnOnline = document.getElementById('btn-course-mode-online');
  const btnOffline = document.getElementById('btn-course-mode-offline');

  // Permanently hide the separator per user request (no dashed border or stacked interface)
  if (sep) {
    sep.classList.add('hidden');
    sep.innerHTML = '';
  }

  if (mode === 'offline') {
    // Show ONLY offline courses
    if (onlineSec) onlineSec.classList.add('hidden');
    if (offlineSec) offlineSec.classList.remove('hidden');

    if (btnOnline) {
      btnOnline.className = 'px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2 cursor-pointer';
    }
    if (btnOffline) {
      btnOffline.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 bg-emerald-600 text-white shadow-xs cursor-pointer';
    }
  } else {
    // Show ONLY online courses
    if (offlineSec) offlineSec.classList.add('hidden');
    if (onlineSec) onlineSec.classList.remove('hidden');

    if (btnOnline) {
      btnOnline.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 bg-blue-600 text-white shadow-xs cursor-pointer';
    }
    if (btnOffline) {
      btnOffline.className = 'px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2 cursor-pointer';
    }
  }
}

// Teacher Panel Switcher (SSC first by default)
function switchTeacherPanel(panelId) {
  const sscPanel = document.getElementById('panel-teachers-ssc');
  const hscPanel = document.getElementById('panel-teachers-hsc');
  const allPanel = document.getElementById('panel-teachers-all');
  const btnSsc = document.getElementById('t-filter-ssc');
  const btnHsc = document.getElementById('t-filter-hsc');
  const btnAll = document.getElementById('t-filter-all');

  if (!btnSsc || !btnHsc || !btnAll) return;

  btnSsc.className = 't-filter-btn px-6 py-3 rounded-2xl bg-white text-slate-700 hover:text-blue-600 border border-slate-200 font-semibold text-xs sm:text-sm shadow-2xs transition-all flex items-center gap-2 cursor-pointer';
  btnHsc.className = 't-filter-btn px-6 py-3 rounded-2xl bg-white text-slate-700 hover:text-blue-600 border border-slate-200 font-semibold text-xs sm:text-sm shadow-2xs transition-all flex items-center gap-2 cursor-pointer';
  btnAll.className = 't-filter-btn px-5 py-3 rounded-2xl bg-white text-slate-700 hover:text-blue-600 border border-slate-200 font-semibold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer';

  if (panelId === 'ssc') {
    if (sscPanel) sscPanel.classList.remove('hidden');
    if (hscPanel) hscPanel.classList.add('hidden');
    if (allPanel) allPanel.classList.add('hidden');
    btnSsc.className = 't-filter-btn px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer';
  } else if (panelId === 'hsc') {
    if (sscPanel) sscPanel.classList.add('hidden');
    if (hscPanel) hscPanel.classList.remove('hidden');
    if (allPanel) allPanel.classList.add('hidden');
    btnHsc.className = 't-filter-btn px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer';
  } else {
    // all: single unified panel without online/offline or SSC/HSC duplicate barriers
    if (sscPanel) sscPanel.classList.add('hidden');
    if (hscPanel) hscPanel.classList.add('hidden');
    if (allPanel) allPanel.classList.remove('hidden');
    btnAll.className = 't-filter-btn px-5 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer';
  }
}

// Toast Notification System
function showSecurityToast(msg) {
  let toast = document.getElementById('securityToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'securityToast';
    toast.className = 'fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl border border-rose-500/50 flex items-center gap-2 transform translate-y-10 opacity-0 transition-all duration-300';
    document.body.appendChild(toast);
  }
  toast.innerHTML = '<span>⚠️</span><span>' + msg + '</span>';
  toast.classList.remove('translate-y-10', 'opacity-0');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-10', 'opacity-0');
  }, 3500);
}

// 1. ANTI-COPY & SHORTCUT RESTRICTIONS
document.addEventListener('copy', (e) => {
  e.preventDefault();
  showSecurityToast('কপিরাইট প্রটেকশন: কোনো টেক্সট বা লেকচার কনটেন্ট কপি করা নিষিদ্ধ।');
});

document.addEventListener('cut', (e) => {
  e.preventDefault();
});

document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  showSecurityToast('সিকিউরিটি অ্যালার্ট: রাইট-ক্লিক অপশন নিষ্ক্রিয় করা আছে।');
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && ['c', 'u', 's', 'p'].includes(e.key.toLowerCase())) {
    e.preventDefault();
    showSecurityToast('সিকিউরিটি সতর্কতা: এই কমান্ডটি প্ল্যাটফর্মে অনুমোদিত নয়।');
  }
  if (e.key === 'PrintScreen') {
    try { navigator.clipboard.writeText(''); } catch(err){}
    showSecurityToast('স্ক্রিনশট নেওয়া নিষেধ: স্ক্রিনে ওয়াটারমার্ক সক্রিয়!');
  }
});



// 3. THEATER MODE & FULLSCREEN CONTROLS
let isTheaterMode = false;
function toggleTheaterMode() {
  isTheaterMode = !isTheaterMode;
  const playerCol = document.getElementById('classroomPlayerCol');
  const playlistCol = document.getElementById('classroomPlaylistCol');
  const btnText = document.getElementById('theaterBtnText');
  const btn = document.getElementById('theaterModeBtn');

  if (!playerCol || !playlistCol) return;

  if (isTheaterMode) {
    playerCol.classList.remove('lg:col-span-8');
    playerCol.classList.add('lg:col-span-12');
    playlistCol.classList.remove('lg:col-span-4');
    playlistCol.classList.add('lg:col-span-12');
    if (btnText) btnText.innerText = 'স্ট্যান্ডার্ড মোড';
    if (btn) btn.classList.add('bg-blue-600', 'text-white');
  } else {
    playerCol.classList.remove('lg:col-span-12');
    playerCol.classList.add('lg:col-span-8');
    playlistCol.classList.remove('lg:col-span-12');
    playlistCol.classList.add('lg:col-span-4');
    if (btnText) btnText.innerText = 'থিয়েটার মোড';
    if (btn) btn.classList.remove('bg-blue-600', 'text-white');
  }
}

function togglePlayerFullscreen() {
  const wrapper = document.getElementById('classroomVideoWrapper');
  if (!wrapper) return;
  if (!document.fullscreenElement) {
    if (wrapper.requestFullscreen) wrapper.requestFullscreen();
    else if (wrapper.webkitRequestFullscreen) wrapper.webkitRequestFullscreen();
    else if (wrapper.msRequestFullscreen) wrapper.msRequestFullscreen();
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
  }
}

// 4. CLASSROOM VIDEO SWITCHER
function switchClassroomVideo(videoId, title, teacher, element) {
  window.open('https://youtu.be/' + videoId, '_blank');
  const titleEl = document.getElementById('classroomVideoTitle');
  const tagEl = document.getElementById('classroomPlayingTag');
  const instEl = document.getElementById('classroomInstructor');
  if (titleEl) titleEl.innerText = title;
  if (tagEl) tagEl.innerText = title;
  if (instEl) instEl.innerHTML = '👨‍🏫 ইনস্ট্রাক্টর: <strong class="text-slate-800">' + teacher + '</strong>';
  const directBtn = document.getElementById('classroomDirectYtBtn');
  if (directBtn) directBtn.href = 'https://youtu.be/' + videoId;

  // Update active styling in playlist
  document.querySelectorAll('.playlist-item').forEach(item => {
    item.className = 'playlist-item p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-blue-300 flex items-center justify-between cursor-pointer transition';
    const b = item.querySelector('.lecture-badge');
    if (b) {
      b.className = 'lecture-badge text-[10px] text-slate-400 shrink-0';
      b.innerText = 'প্লে করুন';
    }
  });

  if (element) {
    element.className = 'playlist-item p-2.5 rounded-xl bg-blue-50 border-2 border-blue-500 text-blue-900 font-bold active-lecture flex items-center justify-between cursor-pointer transition';
    const b = element.querySelector('.lecture-badge');
    if (b) {
      b.className = 'lecture-badge text-[10px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded shrink-0';
      b.innerText = 'চলছে';
    }
  }
}

// Check file protocol on load
if (window.location.protocol === 'file:') {
  const b = document.getElementById('localFileAlertBanner');
  if (b) b.classList.remove('hidden');
}

