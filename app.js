(function(){
  const $ = (sel)=>document.querySelector(sel);
  const $$ = (sel)=>document.querySelectorAll(sel);

  // Language state
  let lang = 'en';

  const dict = {
    en: {
      intro: "If you have a problem, we will fix it. Our team is available 24/7.",
      helpTitle: "How would you like to get help?",
      btnLog: "Log a ticket",
      talkTitle: "Talk to a live agent",
      talkSubtitle: "Choose your preferred channel. If chat is offline, leave your number for a quick callback.",
      callUs: "Call us",
      waUs: "WhatsApp us",
      webchat: "Web chat",
      cbBtn: "Request a callback",
      qrTitle: "QR & tracking",
      qrNote: "Scan to open this page. You can replace this image with your production QR later.",
      tabList: "Recent tickets (demo)",
      tabCallbacks: "Callback requests",
      formTitle: "Log a ticket",
      lblName: "Name",
      lblPhone: "Phone",
      lblEmail: "Email (optional)",
      lblAgreement: "Agreement no. (optional)",
      lblPlate: "Plate (optional)",
      lblLocation: "Location (optional)",
      lblCategory: "Issue category",
      lblDesc: "Describe the issue",
      consent: "By submitting, you agree to be contacted about this request. Source: QR",
      created: "Ticket created successfully",
      cbTitle: "Request a callback",
      cbLblName: "Name",
      cbLblPhone: "Phone",
      cbLblTime: "Preferred time (optional)",
      cbLblNotes: "Notes (optional)",
      cbConsent: "By submitting, you agree to be contacted about this request. Source: QR",
      cbCreated: "Callback request submitted",
      noTickets: "No tickets yet. Create one to see it appear here (stored in your browser for demo).",
      noCallbacks: "No callback requests yet.",
      langBtn: "العربية"
    },
    ar: {
      intro: "إذا كانت لديك مشكلة، سنقوم بحلها. فريقنا متاح على مدار الساعة طوال أيام الأسبوع.",
      helpTitle: "كيف تفضّل الحصول على المساعدة؟",
      btnLog: "تسجيل تذكرة",
      talkTitle: "التحدث إلى مندوب مباشر",
      talkSubtitle: "اختر القناة المناسبة لك. إذا كانت الدردشة غير متاحة، اترك رقمك لنعاود الاتصال بسرعة.",
      callUs: "اتصل بنا",
      waUs: "واتساب",
      webchat: "محادثة الويب",
      cbBtn: "طلب معاودة الاتصال",
      qrTitle: "رمز الاستجابة والتتبع",
      qrNote: "امسح لفتح هذه الصفحة. يمكنك استبدال الصورة برمز QR الخاص بالإنتاج لاحقًا.",
      tabList: "التذاكر الحديثة (تجريبي)",
      tabCallbacks: "طلبات المعاودة",
      formTitle: "تسجيل تذكرة",
      lblName: "الاسم",
      lblPhone: "الهاتف",
      lblEmail: "البريد الإلكتروني (اختياري)",
      lblAgreement: "رقم الاتفاقية (اختياري)",
      lblPlate: "اللوحة (اختياري)",
      lblLocation: "الموقع (اختياري)",
      lblCategory: "فئة المشكلة",
      lblDesc: "صف المشكلة",
      consent: "بتقديمك الطلب، فإنك توافق على التواصل معك بخصوص هذه الحالة. المصدر: QR",
      created: "تم إنشاء التذكرة بنجاح",
      cbTitle: "طلب معاودة الاتصال",
      cbLblName: "الاسم",
      cbLblPhone: "الهاتف",
      cbLblTime: "الوقت المفضل (اختياري)",
      cbLblNotes: "ملاحظات (اختياري)",
      cbConsent: "بتقديمك الطلب، فإنك توافق على التواصل معك بخصوص هذه الحالة. المصدر: QR",
      cbCreated: "تم إرسال طلب المعاودة",
      noTickets: "لا توجد تذاكر حتى الآن. أنشئ تذكرة لتظهر هنا (يتم التخزين على المتصفح للتجربة).",
      noCallbacks: "لا توجد طلبات معاودة حتى الآن.",
      langBtn: "English"
    }
  };

  function applyLang(){
    const t = dict[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    $('#introText').textContent = t.intro;
    $('#helpTitle').textContent = t.helpTitle;
    $('#btnLog').textContent = t.btnLog;
    const titleNode = document.getElementById('talkTitle').firstChild;
    if (titleNode) titleNode.nodeValue = t.talkTitle + " ";
    $('#talkSubtitle').textContent = t.talkSubtitle;
    $('#callUs').textContent = t.callUs;
    $('#waUs').textContent = t.waUs;
    $('#webchatBtn').textContent = t.webchat;
    $('#callbackBtn').textContent = t.cbBtn;
    $('#qrTitle').textContent = t.qrTitle;
    $('#qrNote').textContent = t.qrNote;
    $('#tabListBtn').textContent = t.tabList;
    $('#tabCbBtn').textContent = t.tabCallbacks;

    // Toggle logos
    if (lang === 'ar') {
      document.getElementById('logoAr').classList.remove('hidden');
      document.getElementById('logoEn').classList.add('hidden');
    } else {
      document.getElementById('logoEn').classList.remove('hidden');
      document.getElementById('logoAr').classList.add('hidden');
    }

    // Form labels (ticket)
    $('#formTitle').textContent = t.formTitle;
    $('#lblName').textContent = t.lblName;
    $('#lblPhone').textContent = t.lblPhone;
    $('#lblEmail').textContent = t.lblEmail;
    $('#lblAgreement').textContent = t.lblAgreement;
    $('#lblPlate').textContent = t.lblPlate;
    $('#lblLocation').textContent = t.lblLocation;
    $('#lblCategory').textContent = t.lblCategory;
    $('#lblDesc').textContent = t.lblDesc;
    $('#consent').textContent = t.consent;

    // Callback labels
    $('#cbTitle').textContent = t.cbTitle;
    $('#cbLblName').textContent = t.cbLblName;
    $('#cbLblPhone').textContent = t.cbLblPhone;
    $('#cbLblTime').textContent = t.cbLblTime;
    $('#cbLblNotes').textContent = t.cbLblNotes;
    $('#cbConsent').textContent = t.cbConsent;

    // Empty states
    $('#noTickets').textContent = t.noTickets;
    $('#noCallbacks').textContent = t.noCallbacks;

    // Lang toggle label
    $('#langToggle').textContent = t.langBtn;
  }

  // Toggle language
  $('#langToggle').addEventListener('click', ()=>{
    lang = (lang === 'en') ? 'ar' : 'en';
    applyLang();
  });

  // Tabs
  $$('.tab').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      $$('.tab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      $$('.tabpane').forEach(p=>p.classList.add('hidden'));
      document.getElementById('tab-'+btn.dataset.tab).classList.remove('hidden');
    });
  });

  // Open/close modals
  const ticketModal = document.getElementById('ticketModal');
  document.getElementById('openForm').addEventListener('click', ()=> ticketModal.showModal());
  document.getElementById('cancelBtn').addEventListener('click', ()=> ticketModal.close());

  const cbModal = document.getElementById('callbackModal');
  document.getElementById('callbackBtn').addEventListener('click', ()=> cbModal.showModal());
  document.getElementById('cbCancelBtn').addEventListener('click', ()=> cbModal.close());

  // Helpers
  function validateUaePhone(v){ return /^\+?971\d{8,9}$/.test(v||''); }

  // Submit ticket (demo storage)
  document.getElementById('ticketForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      name: (fd.get('name')||'').toString().trim(),
      phone: (fd.get('phone')||'').toString().trim(),
      email: (fd.get('email')||'').toString().trim() || null,
      agreement: (fd.get('agreement')||'').toString().trim() || null,
      plate: (fd.get('plate')||'').toString().trim() || null,
      location: (fd.get('location')||'').toString().trim() || null,
      category: (fd.get('category')||'').toString(),
      description: (fd.get('description')||'').toString(),
      channel: 'QR'
    };
    if(!payload.name){ return alert(lang==='ar'?'الاسم مطلوب':'Name is required'); }
    if(!payload.phone){ return alert(lang==='ar'?'رقم الهاتف مطلوب':'Phone is required'); }
    if(!validateUaePhone(payload.phone)){ return alert(lang==='ar'?'اكتب رقم الإمارات بصيغة صحيحة، مثال: ‎+9715xxxxxxx':'Enter UAE number, e.g. +9715xxxxxxx'); }
    if(!payload.description){ return alert(lang==='ar'?'الوصف مطلوب':'Description is required'); }

    const localId = 'QR' + Math.floor(100000 + Math.random()*900000);
    const ticket = { id:localId, createdAt:new Date().toISOString(), status:'Received', ...payload };
    const existing = JSON.parse(localStorage.getItem('qr_tickets') || '[]');
    localStorage.setItem('qr_tickets', JSON.stringify([ticket, ...existing]));

    document.getElementById('ticketId').textContent = localId;
    document.getElementById('successCard').classList.remove('hidden');
    ticketModal.close();
    renderTickets();
  });

  // Submit callback (demo storage)
  document.getElementById('callbackForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      name: (fd.get('name')||'').toString().trim(),
      phone: (fd.get('phone')||'').toString().trim(),
      time: (fd.get('time')||'').toString().trim() || null,
      notes: (fd.get('notes')||'').toString().trim() || null,
      channel: 'QR', type:'callback'
    };
    if(!payload.name){ return alert(lang==='ar'?'الاسم مطلوب':'Name is required'); }
    if(!payload.phone){ return alert(lang==='ar'?'رقم الهاتف مطلوب':'Phone is required'); }
    if(!validateUaePhone(payload.phone)){ return alert(lang==='ar'?'اكتب رقم الإمارات بصيغة صحيحة، مثال: ‎+9715xxxxxxx':'Enter UAE number, e.g. +9715xxxxxxx'); }

    const localId = 'CB' + Math.floor(100000 + Math.random()*900000);
    const req = { id:localId, createdAt:new Date().toISOString(), status:'Requested', ...payload };
    const existing = JSON.parse(localStorage.getItem('qr_callbacks') || '[]');
    localStorage.setItem('qr_callbacks', JSON.stringify([req, ...existing]));

    document.getElementById('cbId').textContent = localId;
    document.getElementById('cbSuccessCard').classList.remove('hidden');
    cbModal.close();
    renderCallbacks();
  });

  // Render lists
  function renderTickets(){
    const container = document.getElementById('tickets');
    const empty = document.getElementById('noTickets');
    const list = JSON.parse(localStorage.getItem('qr_tickets') || '[]');
    container.innerHTML='';
    if(!list.length){ empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');
    list.forEach(t=>{
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>${t.category} — <span class="muted">${t.id}</span></h3>
        <div class="tiny muted">${new Date(t.createdAt).toLocaleString()}</div>
        <div style="margin-top:8px">
          <div><strong>${lang==='ar'?'الاسم':'Name'}:</strong> ${t.name}</div>
          <div><strong>${lang==='ar'?'الهاتف':'Phone'}:</strong> ${t.phone}</div>
          ${t.agreement?`<div><strong>${lang==='ar'?'الاتفاقية':'Agreement'}:</strong> ${t.agreement}</div>`:''}
          ${t.plate?`<div><strong>${lang==='ar'?'اللوحة':'Plate'}:</strong> ${t.plate}</div>`:''}
          <div><strong>Status:</strong> ${t.status}</div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function renderCallbacks(){
    const container = document.getElementById('callbacks');
    const empty = document.getElementById('noCallbacks');
    const list = JSON.parse(localStorage.getItem('qr_callbacks') || '[]');
    container.innerHTML='';
    if(!list.length){ empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');
    list.forEach(t=>{
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>${lang==='ar'?'طلب معاودة':'Callback'} — <span class="muted">${t.id}</span></h3>
        <div class="tiny muted">${new Date(t.createdAt).toLocaleString()}</div>
        <div style="margin-top:8px">
          <div><strong>${lang==='ar'?'الاسم':'Name'}:</strong> ${t.name}</div>
          <div><strong>${lang==='ar'?'الهاتف':'Phone'}:</strong> ${t.phone}</div>
          ${t.time?`<div><strong>${lang==='ar'?'الوقت المفضل':'Preferred time'}:</strong> ${t.time}</div>`:''}
          ${t.notes?`<div><strong>${lang==='ar'?'ملاحظات':'Notes'}:</strong> ${t.notes}</div>`:''}
          <div><strong>Status:</strong> ${t.status}</div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // Init
  applyLang();
  renderTickets();
  renderCallbacks();
})();