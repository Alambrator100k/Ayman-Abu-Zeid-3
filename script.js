/* ============================================
   ALAMBRATOR Portfolio — Complete Script
   ============================================ */

(function () {
  'use strict';

  const SKILL_DETAILS = {
    java: {
      title: 'Java',
      body: '<p><strong>ما هي؟</strong> لغة برمجة قوية وموجهة للكائنات تُستخدم على نطاق واسع في تطوير التطبيقات والخوادم.</p><p><strong>استخدامي:</strong> تطوير تطبيقات Android وأدوات برمجية وحلول خلفية.</p><p><strong>المشاريع:</strong> تطبيقات Android، أدوات تحليل، برامج سطح المكتب.</p>'
    },
    python: {
      title: 'Python',
      body: '<p><strong>ما هي؟</strong> لغة عالية المستوى مرنة ومناسبة للسكربتات، التحليل، والأتمتة.</p><p><strong>استخدامي:</strong> تطوير أدوات برمجية، تحليل البيانات، ومهام أمنية مساعدة.</p><p><strong>المشاريع:</strong> أدوات تحليل، سكربتات أتمتة، أدوات مساعدة أمنية.</p>'
    },
    javascript: {
      title: 'JavaScript',
      body: '<p><strong>ما هي؟</strong> لغة الويب الأساسية لبناء واجهات تفاعلية وتطبيقات ديناميكية.</p><p><strong>استخدامي:</strong> تطوير واجهات المستخدم وتطبيقات الويب التفاعلية.</p><p><strong>المشاريع:</strong> مواقع تفاعلية، أدوات ويب، واجهات مستخدم حديثة.</p>'
    },
    html: {
      title: 'HTML5',
      body: '<p><strong>ما هي؟</strong> لغة ترميز الصفحات الهيكلية للويب.</p><p><strong>استخدامي:</strong> بناء هيكل المواقع والصفحات الدلالية.</p><p><strong>المشاريع:</strong> مواقع شخصية، محافظ أعمال، صفحات هبوط.</p>'
    },
    css: {
      title: 'CSS3',
      body: '<p><strong>ما هي؟</strong> لغة تنسيق وتصميم واجهات الويب.</p><p><strong>استخدامي:</strong> تصميم واجهات حديثة، تأثيرات، وتجاوب كامل.</p><p><strong>المشاريع:</strong> تصميمات Glassmorphism، Cyber UI، Responsive Layouts.</p>'
    },
    frontend: {
      title: 'Front-End Development',
      body: '<p>بناء واجهات مستخدم جذابة وسريعة باستخدام HTML، CSS، وJavaScript مع التركيز على تجربة المستخدم.</p>'
    },
    responsive: {
      title: 'Responsive Design',
      body: '<p>تصميم مواقع تعمل بسلاسة على الهواتف والتابلت والحواسيب مع نهج Mobile-First.</p>'
    },
    uiux: {
      title: 'UI/UX',
      body: '<p>تصميم واجهات واضحة وتجربة مستخدم مريحة مع اهتمام بالتفاصيل البصرية والتفاعلية.</p>'
    },
    webapps: {
      title: 'Web Applications',
      body: '<p>تطوير تطبيقات ويب تفاعلية وأدوات تعمل في المتصفح.</p>'
    },
    'android-dev': {
      title: 'Android Development',
      body: '<p>تطوير تطبيقات Android باستخدام Java مع التركيز على الوظائف العملية وسهولة الاستخدام.</p>'
    },
    'apk-analysis': {
      title: 'APK Analysis',
      body: '<p>فحص ملفات APK وفهم هيكل التطبيق وسلوكه لأغراض التحليل الأمني.</p>'
    },
    'android-security': {
      title: 'Android Security',
      body: '<p>تأمين تطبيقات وأجهزة Android، اكتشاف السلوك المشبوه، وتحسين إعدادات الحماية.</p>'
    },
    hardening: {
      title: 'Security Hardening',
      body: '<p>تحصين الأنظمة والتطبيقات ضد التهديدات الشائعة ورفع مستوى الأمان.</p>'
    },
    'malware-removal': {
      title: 'Malware Removal',
      body: '<p>إزالة البرمجيات الضارة من أجهزة Android وتنظيف آثارها.</p>'
    },
    'ethical-hacking': {
      title: 'Ethical Hacking',
      body: '<p>اختبار أمني أخلاقي وقانوني للأنظمة بإذن صاحب النظام لاكتشاف نقاط الضعف.</p>'
    },
    pentest: {
      title: 'Penetration Testing',
      body: '<p>محاكاة هجمات آمنة ومنضبطة لتقييم قوة الحماية وتقديم توصيات تحسين.</p>'
    },
    vuln: {
      title: 'Vulnerability Assessment',
      body: '<p>تقييم الثغرات الأمنية وتحديد مستوى المخاطر واقتراح الحلول.</p>'
    },
    'malware-analysis': {
      title: 'Malware Analysis',
      body: '<p>تحليل البرمجيات والملفات المشبوهة لفهم سلوكها واكتشاف آثار الاختراق.</p>'
    },
    incident: {
      title: 'Incident Analysis',
      body: '<p>تحليل الحوادث الأمنية وفهم سلسلة الأحداث وتقديم تقارير واضحة.</p>'
    }
  };

  const PROJECTS = [
    {
      id: 1,
      title: 'سيرة ذاتية تفاعلية',
      desc: 'صفحة سيرة ذاتية حديثة ومتجاوبة باستخدام HTML/CSS/JS.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      category: ['web', 'javascript'],
      icon: 'fa-id-card',
      demo: 'https://alambrator100k.github.io/as/',
      github: 'https://github.com/Alambrator100k/as'
    },
    {
      id: 2,
      title: 'معرض المشاريع',
      desc: 'معرض لعرض المشاريع مع فلترة وتصنيف.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      category: ['web', 'javascript'],
      icon: 'fa-th-large',
      demo: 'https://alambrator100k.github.io/My-projects/',
      github: 'https://github.com/Alambrator100k/My-projects'
    },
    {
      id: 3,
      title: 'خدمات رقمية',
      desc: 'موقع خدمات متكامل مع نموذج طلب خدمة.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      category: ['web'],
      icon: 'fa-concierge-bell',
      demo: 'https://alambrator100k.github.io/Services/',
      github: 'https://github.com/Alambrator100k/Services'
    },
    {
      id: 4,
      title: 'مختصر الروابط وQR',
      desc: 'أداة لتقصير الروابط وإنشاء رموز QR وباركود.',
      tags: ['HTML', 'JavaScript'],
      category: ['web', 'tools', 'javascript'],
      icon: 'fa-link',
      demo: 'https://alambrator100k.github.io/Shorten-links-/',
      github: 'https://github.com/Alambrator100k/Shorten-links-'
    },
    {
      id: 5,
      title: 'مولد رموز QR',
      desc: 'أداة لإنشاء رموز QR مخصصة للروابط والنصوص.',
      tags: ['HTML', 'JavaScript'],
      category: ['tools', 'javascript'],
      icon: 'fa-qrcode',
      demo: 'https://alambrator100k.github.io/QR/',
      github: 'https://github.com/Alambrator100k/QR'
    },
    {
      id: 6,
      title: 'اختبار قوة الجهاز',
      desc: 'أداة لاختبار أداء الجهاز ومتانته.',
      tags: ['HTML', 'JavaScript'],
      category: ['tools', 'javascript'],
      icon: 'fa-tachometer-alt',
      demo: 'https://alambrator100k.github.io/-/',
      github: 'https://github.com/Alambrator100k/-'
    },
    {
      id: 7,
      title: 'System Stress Tools',
      desc: 'مجموعة أدوات لاختبار ضغط النظام (V1–V3).',
      tags: ['HTML', 'JavaScript'],
      category: ['tools', 'javascript'],
      icon: 'fa-server',
      demo: 'https://github.com/Alambrator100k/System-stress-V3',
      github: 'https://github.com/Alambrator100k/System-stress-V3'
    },
    {
      id: 8,
      title: 'تتبع المعلومات',
      desc: 'نظام تتبع معلومات تعليمي.',
      tags: ['HTML', 'JavaScript'],
      category: ['tools', 'web'],
      icon: 'fa-map-marker-alt',
      demo: 'https://github.com/Alambrator100k/Track-information',
      github: 'https://github.com/Alambrator100k/Track-information'
    },
    {
      id: 9,
      title: 'جمع معلومات الصور',
      desc: 'أدوات لاستخراج معلومات من الصور.',
      tags: ['HTML', 'JavaScript'],
      category: ['tools', 'javascript'],
      icon: 'fa-image',
      demo: 'https://github.com/Alambrator100k/Collect-image-information-1',
      github: 'https://github.com/Alambrator100k/Collect-image-information-1'
    },
    {
      id: 10,
      title: 'محاكاة أمنية تعليمية',
      desc: 'واجهات محاكاة لأغراض التعلم والبحث الأمني (غير هجومية).',
      tags: ['JavaScript', 'HTML'],
      category: ['security', 'javascript'],
      icon: 'fa-user-secret',
      demo: 'https://github.com/Alambrator100k/hak_v1',
      github: 'https://github.com/Alambrator100k/hak_v1'
    },
    {
      id: 11,
      title: 'متجر هواتف',
      desc: 'واجهة متجر إلكتروني للهواتف.',
      tags: ['HTML', 'CSS'],
      category: ['web'],
      icon: 'fa-store',
      demo: 'https://github.com/Alambrator100k/a-store-',
      github: 'https://github.com/Alambrator100k/a-store-'
    },
    {
      id: 12,
      title: 'موقع مكافحة التدخين',
      desc: 'موقع توعوي ضد التدخين.',
      tags: ['HTML', 'CSS'],
      category: ['web'],
      icon: 'fa-smoking-ban',
      demo: 'https://github.com/Alambrator100k/NFC',
      github: 'https://github.com/Alambrator100k/NFC'
    }
  ];

  const TOOLS = [
    {
      name: 'مختصر الروابط + QR',
      desc: 'تقصير الروابط وإنشاء رموز QR وباركود بسهولة.',
      tech: ['HTML', 'JavaScript'],
      status: 'متاح',
      link: 'https://alambrator100k.github.io/Shorten-links-/'
    },
    {
      name: 'مولد QR',
      desc: 'إنشاء رموز QR مخصصة للروابط والنصوص.',
      tech: ['HTML', 'JS'],
      status: 'متاح',
      link: 'https://alambrator100k.github.io/QR/'
    },
    {
      name: 'اختبار قوة الجهاز',
      desc: 'أداة لقياس أداء ومتانة الجهاز.',
      tech: ['JavaScript'],
      status: 'متاح',
      link: 'https://alambrator100k.github.io/-/'
    },
    {
      name: 'System Stress Suite',
      desc: 'مجموعة أدوات لاختبار ضغط النظام.',
      tech: ['HTML', 'JS'],
      status: 'متاح',
      link: 'https://github.com/Alambrator100k/System-stress-V3'
    },
    {
      name: 'تتبع المعلومات',
      desc: 'نظام تعليمي لتتبع المعلومات.',
      tech: ['HTML', 'JS'],
      status: 'متاح',
      link: 'https://github.com/Alambrator100k/Track-information'
    },
    {
      name: 'جمع معلومات الصور',
      desc: 'استخراج معلومات من ملفات الصور.',
      tech: ['HTML', 'JS'],
      status: 'متاح',
      link: 'https://github.com/Alambrator100k/Collect-image-information-1'
    }
  ];

  const BOT_REPLIES = {
    about: 'أنا ALAMBRATOR BOT. أيمن أبوزيد (ALAMBRATOR) مطور برمجيات ومتخصص أمن سيبراني من الإسكندرية. يركز على تطوير الويب وAndroid والأدوات والاختبار الأمني الأخلاقي.',
    skills: 'المهارات تشمل: Java, Python, JavaScript, HTML, CSS، تطوير ويب، Android، Ethical Hacking، Penetration Testing، Malware Analysis، وأمن Android.',
    projects: 'يمكنك استكشاف المشاريع في قسم المشاريع — مواقع ويب، أدوات، ومحاكاة أمنية تعليمية. استخدم الفلاتر للتصفية.',
    services: 'الخدمات: تطوير مواقع وتطبيقات Android، أدوات برمجية، اختبار أمني أخلاقي، تحليل برمجيات خبيثة، وتأمين Android. كل ذلك بشكل قانوني وبإذن.',
    cyber: 'في مجال الأمن السيبراني: اختبار أمني أخلاقي، تحليل الثغرات، تحليل البرمجيات، أمن Android، وتحليل الحوادث — دائمًا بإذن وضمن الإطار القانوني.',
    contact: 'للتواصل: استخدم النموذج في قسم Contact، أو WhatsApp وTelegram وGitHub الموجودين في الموقع.'
  };

  const TERMINAL_CMDS = {
    help: 'الأوامر المتاحة:\n  help      — عرض هذه القائمة\n  about     — نبذة عن ALAMBRATOR\n  skills    — المهارات الأساسية\n  projects  — ملخص المشاريع\n  contact   — طرق التواصل\n  clear     — مسح الشاشة\n  whoami    — الهوية\n  role      — الدور',
    about: 'أيمن أبوزيد | ALAMBRATOR\nمطور برمجيات ومتخصص أمن سيبراني من الإسكندرية، مصر.\nيهتم بتطوير الويب وAndroid والأدوات والبحث الأمني الأخلاقي.',
    skills: 'Java • Python • JavaScript • HTML5 • CSS3\nWeb Development • Android • Ethical Hacking\nPenetration Testing • Malware Analysis • Android Security',
    projects: 'مشاريع ويب، أدوات (QR، مختصر روابط، Stress Test)،\nومحاكاة أمنية تعليمية. زر قسم Projects للتفاصيل.',
    contact: 'WhatsApp • Telegram • GitHub • YouTube\nأو استخدم نموذج التواصل في الموقع.',
    whoami: 'ALAMBRATOR',
    role: 'Software Developer & Cybersecurity Specialist',
    clear: '__CLEAR__'
  };

  document.addEventListener('DOMContentLoaded', init);
  function init() {
    initLoader();
    initTheme();
    initNav();
    initScrollProgress();
    initAvatar();
    initParticles();
    initSkillsModal();
    initProjects();
    initTools();
    initTimeline();
    initTerminal();
    initBot();
    initContactForm();
    initScrollSpy();
    initRevealOnScroll();
  }

  function initLoader() {
    var loader = document.getElementById('loader');
    var textEl = document.getElementById('loader-text');
    if (!loader || !textEl) return;

    var lines = [
      'Initializing Portfolio...',
      'Loading Skills...',
      'Loading Projects...',
      'System Ready.'
    ];
    var i = 0;
    var interval = setInterval(function () {
      i++;
      if (i < lines.length) {
        textEl.textContent = lines[i];
      } else {
        clearInterval(interval);
      }
    }, 450);

    setTimeout(function () {
      loader.classList.add('hidden');
    }, 2000);
  }

  function initTheme() {
    var saved = localStorage.getItem('alambrator-theme') || 'cyber-blue';
    document.body.setAttribute('data-theme', saved);
    updateThemeActive(saved);

    var btn = document.getElementById('theme-btn');
    var panel = document.getElementById('theme-panel');
    var close = document.getElementById('theme-close');

    if (btn && panel) {
      btn.addEventListener('click', function () {
        panel.classList.toggle('open');
        panel.setAttribute('aria-hidden', panel.classList.contains('open') ? 'false' : 'true');
      });
    }

    if (close && panel) {
      close.addEventListener('click', function () {
        panel.classList.remove('open');
        panel.setAttribute('aria-hidden', 'true');
      });
    }

    document.querySelectorAll('.theme-option').forEach(function (opt) {
      opt.addEventListener('click', function () {
        var theme = opt.dataset.theme;
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('alambrator-theme', theme);
        updateThemeActive(theme);
        if (panel) panel.classList.remove('open');
      });
    });

    var langBtn = document.getElementById('lang-btn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        langBtn.textContent = langBtn.textContent === 'EN' ? 'ع' : 'EN';
      });
    }
  }

  function updateThemeActive(theme) {
    document.querySelectorAll('.theme-option').forEach(function (o) {
      o.classList.toggle('active', o.dataset.theme === theme);
    });
  }

  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    var header = document.getElementById('header');

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          menu.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (header) {
      window.addEventListener('scroll', function () {
        header.classList.toggle('scrolled', window.scrollY > 40);
      }, { passive: true });
    }
  }

  function initScrollProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;

    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = pct + '%';
      bar.setAttribute('aria-valuenow', Math.round(pct));
    }, { passive: true });
  }

  function initAvatar() {
    var img = document.getElementById('avatar-img');
    if (!img) return;

    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', function () {
        img.classList.add('loaded');
      });
    }
  }

  function initParticles() {
    var canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ctx = canvas.getContext('2d');
    var w, h;
    var particles = [];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    var count = Math.min(40, Math.floor((w || 800) / 30));
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * (w || 800),
        y: Math.random() * (h || 600),
        r: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var accent = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#00b4ff';
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.35;

      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    draw();
  }

  function initSkillsModal() {
    var modal = document.getElementById('skill-modal');
    var title = document.getElementById('skill-modal-title');
    var body = document.getElementById('skill-modal-body');
    if (!modal || !title || !body) return;

    document.querySelectorAll('.skill-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var key = card.dataset.skill;
        var data = SKILL_DETAILS[key];
        if (!data) return;
        title.textContent = data.title;
        body.innerHTML = data.body;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    modal.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  function initProjects() {
    var grid = document.getElementById('projects-grid');
    if (!grid) return;

    PROJECTS.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'project-card';
      card.dataset.categories = p.category.join(' ');

      var actionsHtml = '';
      if (p.demo) {
        actionsHtml += '<a href="' + p.demo + '" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> Demo</a>';
      }
      if (p.github) {
        actionsHtml += '<a href="' + p.github + '" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>';
      }

      var tagsHtml = p.tags.map(function (t) {
        return '<span>' + t + '</span>';
      }).join('');

      card.innerHTML =
        '<div class="project-preview"><i class="fas ' + p.icon + '"></i></div>' +
        '<div class="project-body">' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<div class="project-tags">' + tagsHtml + '</div>' +
        '<div class="project-actions">' + actionsHtml + '</div>' +
        '</div>';

      grid.appendChild(card);
    });

    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        var filter = btn.dataset.filter;

        document.querySelectorAll('.project-card').forEach(function (card) {
          if (filter === 'all' || card.dataset.categories.indexOf(filter) !== -1) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  function initTools() {
    var grid = document.getElementById('tools-grid');
    if (!grid) return;

    TOOLS.forEach(function (t) {
      var card = document.createElement('div');
      card.className = 'tool-card glass-card';

      var techHtml = t.tech.map(function (x) {
        return '<span>' + x + '</span>';
      }).join('');

      card.innerHTML =
        '<h3>' + t.name + '</h3>' +
        '<p>' + t.desc + '</p>' +
        '<div class="tool-meta">' + techHtml + '</div>' +
        '<span class="tool-status">' + t.status + '</span>' +
        '<div><a href="' + t.link + '" target="_blank" rel="noopener" class="btn btn-outline" style="padding:0.45rem 1rem;font-size:0.82rem">' +
        '<i class="fas fa-external-link-alt"></i> فتح</a></div>';

      grid.appendChild(card);
    });
  }

  function initTimeline() {
    var items = document.querySelectorAll('.timeline-item');
    if (!items.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.2 });

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function initTerminal() {
    var output = document.getElementById('term-output');
    var input = document.getElementById('term-input');
    if (!output || !input) return;

    appendTerm('Welcome to ALAMBRATOR Terminal. Type <span class="cmd">help</span> for commands.');

    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var cmd = input.value.trim().toLowerCase();
      input.value = '';
      if (!cmd) return;

      appendTerm('<span class="cmd">$ ' + cmd + '</span>');

      if (cmd === 'clear') {
        output.innerHTML = '';
        return;
      }

      var res = TERMINAL_CMDS[cmd];
      if (res) {
        appendTerm('<span class="res">' + res.replace(/\n/g, '<br>') + '</span>');
      } else {
        appendTerm('<span class="res">أمر غير معروف: ' + cmd + '. اكتب help للقائمة.</span>');
      }
    });

    function appendTerm(html) {
      var div = document.createElement('div');
      div.className = 'line';
      div.innerHTML = html;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    }
  }
  function initBot() {
    var toggle = document.getElementById('bot-toggle');
    var win = document.getElementById('bot-window');
    var close = document.getElementById('bot-close');
    var messages = document.getElementById('bot-messages');
    if (!toggle || !win || !messages) return;

    var isOpen = false;

    win.hidden = true;
    win.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');

    function openBot() {
      isOpen = true;
      win.hidden = false;
      win.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }

    function closeBot() {
      isOpen = false;
      win.classList.remove('open');
      win.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (isOpen) {
        closeBot();
      } else {
        openBot();
      }
    });

    if (close) {
      close.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeBot();
      });
    }

    document.addEventListener('click', function (e) {
      if (!isOpen) return;
      if (win.contains(e.target) || toggle.contains(e.target)) return;
      closeBot();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) closeBot();
    });

    document.querySelectorAll('.bot-actions button').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var topic = btn.dataset.topic;
        var reply = BOT_REPLIES[topic] || 'لا توجد معلومات إضافية.';
        addBotMsg(btn.textContent, true);
        setTimeout(function () {
          addBotMsg(reply, false);
        }, 400);
      });
    });

    function addBotMsg(text, isUser) {
      var div = document.createElement('div');
      div.className = 'bot-msg ' + (isUser ? 'user' : 'bot');
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var subject = form.subject.value.trim();
      var message = form.message.value.trim();

      if (!name || !email || !subject || !message) {
        alert('يرجى ملء جميع الحقول.');
        return;
      }

      alert('شكرًا لتواصلك! النموذج جاهز للربط مع خدمة إرسال فعلي (Formspree أو Backend).\n\nيمكنك أيضًا التواصل عبر WhatsApp أو Telegram.');
      form.reset();
    });
  }

  function initScrollSpy() {
    var sections = document.querySelectorAll('section[id]');
    var links = document.querySelectorAll('.nav-link');
    if (!sections.length || !links.length) return;

    window.addEventListener('scroll', function () {
      var current = '';
      sections.forEach(function (sec) {
        var top = sec.offsetTop - 100;
        if (window.scrollY >= top) current = sec.getAttribute('id');
      });
      links.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    }, { passive: true });
  }

  function initRevealOnScroll() {
    var els = document.querySelectorAll('.section-header, .skill-category, .sec-card, .service-card, .android-card, .stat-box');
    if (!els.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (e.isIntersecting) {
          setTimeout(function () {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
          }, i * 50);
        }
      });
    }, { threshold: 0.1 });

    els.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(25px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

})();
