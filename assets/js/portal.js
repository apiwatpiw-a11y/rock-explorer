/* ROCK EXPLORER — หน้าแรก: เลือกหัวข้อเรียน (ก่อนเข้าสู่ระบบ) และหน้าของฉัน (นักเรียนหลังเข้าสู่ระบบ)
 * รายการหัวข้ออยู่ใน assets/js/courses.js · แต่ละหัวข้อเป็นหน้าเว็บของตัวเอง (rock.html, mineral.html)
 * ใช้บัญชีและระบบหลังบ้านเดียวกัน ความก้าวหน้าแต่ละหัวข้อดึงด้วย course ของหัวข้อนั้น */
(function () {
  'use strict';
  var API = window.RockAPI;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bg(url) { return url ? "background-image:url('" + String(url).replace(/['"()\\\s]/g, encodeURIComponent) + "')" : ''; }
  /* แอป LINE: เปิดในเบราว์เซอร์ภายนอก (กล้อง AR ใช้ได้) */
  (function () {
    if (!/\bLine\//i.test(navigator.userAgent || '') || /[?&]openExternalBrowser=1/.test(location.search)) return;
    try { location.replace(location.pathname + (location.search ? location.search + '&' : '?') + 'openExternalBrowser=1' + location.hash); } catch (e) { /* ข้าม */ }
  })();
  /* ---------- ไอคอน ---------- */
  var I = {
    quiz: '<path d="M15 4h2a2 2 0 0 1 2 2v5"/><path d="M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5"/><rect x="9" y="2.5" width="6" height="3.5" rx="1"/><path d="M8.5 11h6M8.5 15h3"/><path d="M18.4 13.6a1.5 1.5 0 0 1 2.1 2.1l-5 5-2.9.8.8-2.9z"/>',
    book: '<path d="M2.5 5.5c2.8-1.2 6-1.2 9.5.6v14c-3.5-1.8-6.7-1.8-9.5-.6z"/><path d="M21.5 5.5c-2.8-1.2-6-1.2-9.5.6v14c3.5-1.8 6.7-1.8 9.5-.6z"/>',
    cube: '<path d="M12 2.8 20.2 7.4v9.2L12 21.2l-8.2-4.6V7.4z"/><path d="M3.8 7.4 12 12l8.2-4.6M12 12v9.2"/>',
    sheet: '<rect x="5" y="3.5" width="14" height="18" rx="2"/><path d="M9 2.5h6v3H9z"/><path d="m8.5 10.5 1.2 1.2 2-2.2M13.5 11H16M8.5 15.5l1.2 1.2 2-2.2M13.5 16H16"/>',
    quizok: '<path d="M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h4.5"/><path d="M14 2.5V7h4.5M14 2.5 18.5 7v4"/><path d="M8.5 11h6M8.5 14.5H12"/><circle cx="17.5" cy="17.5" r="4"/><path d="m15.8 17.6 1.2 1.2 2.2-2.4"/>',
    chart: '<rect x="3.5" y="13" width="4" height="7.5" rx="1"/><rect x="10" y="8.5" width="4" height="12" rx="1"/><rect x="16.5" y="3.5" width="4" height="17" rx="1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.6-4 4.5-6 8-6s6.4 2 8 6"/>',
    chevdown: '<path d="m6 9 6 6 6-6"/>',
    chevright: '<path d="m9 6 6 6-6 6"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.2h5c0-.8.3-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    mountain: '<path d="M2 20 9 7l4 7 2.5-4L22 20z"/><path d="m7.2 10.4 1.8 1.6 1.5-1.4"/>',
    volcano: '<path d="m3 21 5-9h8l5 9z"/><path d="m9 12 1.5-3h3L15 12"/><path d="M11 6c-1-1.5 0-3 1.5-3 .8-1 2.6-.9 3 .6 1.4 0 2 1.6 1 2.6"/>',
    layers: '<path d="M12 3 2.5 8 12 13l9.5-5z"/><path d="m2.5 12 9.5 5 9.5-5"/><path d="m2.5 16 9.5 5 9.5-5"/>',
    leaf: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-7-8-7 0 4.5 3 7 8 7z"/><path d="M12 10c0-3.5 2.5-6 7-6 0 4-2.5 6-7 6z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5M8 11h6M11 8v6"/>',
    crosshair: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    home: '<path d="M3.5 11 12 3.5 20.5 11"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-6h4v6"/>',
    camera: '<path d="M4 7.5h3.5L9 5h6l1.5 2.5H20A1.5 1.5 0 0 1 21.5 9v9.5A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5V9A1.5 1.5 0 0 1 4 7.5z"/><circle cx="12" cy="13.5" r="3.8"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/>',
    orbit: '<path d="M12 9.5c4.7 0 8.5 1.6 8.5 3.5s-3.8 3.5-8.5 3.5S3.5 14.9 3.5 13"/><path d="m6 15.5-2.5-2.5L6 10.5"/><path d="M12 3.5 15 7H9z"/><path d="M12 7v6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.2-2.4 3.7"/><path d="M12 17.3v.2"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17"/>',
    clip: '<path d="m20.5 11.5-8.2 8.2a5 5 0 0 1-7-7l8.5-8.6a3.3 3.3 0 0 1 4.7 4.7L10 17.3a1.7 1.7 0 0 1-2.4-2.4l7.6-7.5"/>',
    send: '<path d="M21 3 10.5 13.5"/><path d="m21 3-6.5 18-4-7.5L3 9.5z"/>',
    save: '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z"/><path d="M14 2.5V8h5.5"/><path d="M8.5 13h7M8.5 17h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    thermo: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',
    press: '<path d="M12 3v11M7 9.5l5 5 5-5"/><path d="M4 20h16"/>',
    drop: '<path d="M12 3s6.5 7.2 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.2 12 3 12 3z"/>',
    pebbles: '<path d="M7.5 20C4.7 20 3 18.7 3 16.7c0-2.2 2-3.9 4.4-3.9 2.5 0 4.1 1.6 4.1 3.6S9.9 20 7.5 20z"/><path d="M16.8 20.5c-2.4 0-4.1-1.1-4.1-2.9s1.7-3.5 4-3.5 4.3 1.4 4.3 3.3-1.8 3.1-4.2 3.1z"/><path d="M12 12c-2 0-3.5-1.2-3.5-3 0-2 1.7-3.8 3.9-3.8S16 6.8 16 8.8 14.2 12 12 12z"/>',
    crystal: '<path d="M12 2.5 18 8l-6 13.5L6 8z"/><path d="M6 8h12M9.5 8 12 21.5 14.5 8 12 2.5"/>',
    shell: '<path d="M3 15.5C3 9.5 7 5 12 5s9 4.5 9 10.5"/><path d="M3 15.5c2 2 4 3 9 3s7-1 9-3"/><path d="M12 5v13.5M7.5 6.5 9 18M16.5 6.5 15 18M4.5 10 6 17M19.5 10 18 17"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/>',
    logout: '<path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14"/><path d="M10 16.5 5.5 12 10 7.5M5.5 12H16"/>',
    menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    upload: '<path d="M12 16V5M7 9.5l5-5 5 5"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17"/>',
    bookmark: '<path d="M6.5 3.5h11v17L12 16.5l-5.5 4z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14.5 8.5l2 2"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    gem: '<path d="M6 3.5h12l3.5 5L12 21 2.5 8.5z"/><path d="M2.5 8.5h19M9 3.5 7.5 8.5 12 21l4.5-12.5L15 3.5"/>'
  };
  function ic(name, cls) { return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || '') + '</svg>'; }
  var LOGO = '<svg viewBox="0 0 48 48" fill="none" stroke="#153E3D" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 19 16.5 7.5l15.5 1L41.5 21 37.5 37 22.5 42.5 9.5 33.5z"/><path d="m16.5 7.5 4 12.5L32 8.5M20.5 20 7 19M20.5 20l2 22.5M20.5 20l17 17M20.5 20l21-1"/></svg>';

  /* ---------- สถานะ ---------- */
  var COURSES = (window.ROCK_COURSES || []).filter(function (c) { return c && c.id && c.th; });
  var OPEN = COURSES.filter(function (c) { return c.status === 'open'; });
  var SOON = COURSES.filter(function (c) { return c.status !== 'open'; });
  var S = { user: null, me: {}, settings: null, route: '' };
  var LAST_KEY = 'rockexplorer.lastCourse';
  function isStudent() { return S.user && S.user.role === 'student'; }
  function isTeacher() { return S.user && S.user.role === 'teacher'; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ข้าม */ } }

  /* เส้นทางในหน้าแรกมีแค่หน้าหลักและเข้าสู่ระบบ ลิงก์เก่าของบทเรียนหิน (index.html#/...) ส่งต่อไป rock.html */
  function hashRoute() { var h = location.hash || ''; if (h.indexOf('#/') !== 0) return ''; try { return decodeURIComponent(h.slice(2)); } catch (e) { return h.slice(2); } }
  (function legacy() {
    var r = hashRoute();
    if (r && r !== 'login' && r !== 'register') location.replace('rock.html' + location.search + location.hash);
  })();
  function go(r) { S.route = r; try { history.pushState(null, '', r ? '#/' + r : location.pathname + location.search); } catch (e) { /* ข้าม */ } render(); window.scrollTo(0, 0); }
  window.addEventListener('hashchange', function () { var r = hashRoute(); if (r && r !== 'login' && r !== 'register') { location.replace('rock.html' + location.hash); return; } if (r !== S.route) { S.route = r; render(); } });
  window.addEventListener('popstate', function () { var r = hashRoute(); if (r !== S.route) { S.route = r; render(); } });

  /* ---------- ส่วนหัว ---------- */
  function topbar() {
    var nav = '<a href="#topics" data-act="topics"' + (S.route ? '' : ' aria-current="page"') + '>หัวข้อเรียน</a>' +
      (isStudent() ? '<a href="#scores" data-act="scores">ผลการเรียนของฉัน</a>' : '');
    var acct;
    if (!S.user) acct = '<a class="btn ghost" href="#/login" style="border-color:var(--ink);min-height:46px">เข้าสู่ระบบ</a>';
    else {
      acct = '<div class="acct"><button type="button" data-act="acct" aria-expanded="false" aria-haspopup="true">' + ic('user') + '<span class="lbl">' + (isTeacher() ? 'ครู' : 'นักเรียน') + '</span>' + ic('chevdown') + '</button>' +
        '<div class="menu" hidden><div class="who"><b>' + esc(S.user.name || S.user.id) + '</b><span>' + (isTeacher() ? 'ครูผู้สอน' : 'เลขประจำตัว ' + esc(S.user.id) + (S.user.room ? ' · ม.' + esc(S.user.room) : '') + (S.user.no ? ' เลขที่ ' + esc(S.user.no) : '')) + '</span></div>' +
        (isTeacher() ? OPEN.map(function (c) { return '<a href="' + esc(c.href) + '#/admin">' + ic('gear') + 'จัดการบทเรียน' + esc(c.th) + '</a>'; }).join('') : '<a href="' + esc((OPEN[0] || {}).href || 'rock.html') + '#/account">' + ic('user') + 'บัญชีผู้เรียน</a>') +
        '<button type="button" data-act="logout">' + ic('logout') + 'ออกจากระบบ</button></div></div>';
    }
    var demo = API.remote ? '' : '<div class="demobar"><div class="in gutter"><span><b>โหมดทดลอง</b> ข้อมูลเก็บในเบราว์เซอร์นี้เท่านั้น · <span class="why">' + esc(API.configProblem) + '</span></span>' +
      '<span>บัญชีครู <code>teacher</code> รหัส <code>teacher1234</code></span><span>รหัสชั้นเรียน <code>' + esc(API.demoClassCode() || 'ไม่ต้องใช้') + '</code></span>' +
      '<button type="button" data-act="resetdemo">ล้างข้อมูลทดลอง</button></div></div>';
    var st = S.settings || {};
    var school = st.schoolName ? '<div class="pt-school"><div class="in gutter">' + esc(st.schoolName) + (st.contact ? ' · ' + esc(st.contact) : '') + '</div></div>' : '';
    return '<header class="topbar" id="topbar"><div class="in gutter"><a class="brand" href="#/" data-act="home" aria-label="ROCK EXPLORER หน้าแรก">' + LOGO +
      '<span><b>ROCK EXPLORER</b><small>ห้องเรียนออนไลน์ วิทยาศาสตร์โลก</small></span></a>' +
      '<button class="navtoggle" type="button" data-act="nav" aria-label="เปิดเมนู" aria-expanded="false">' + ic('menu') + '</button>' +
      '<nav class="mainnav" aria-label="เมนูหลัก">' + nav + '</nav>' + acct + '</div></header>' + demo + school;
  }

  /* ---------- ข้อมูลความก้าวหน้า ---------- */
  function meOf(c) { var m = S.me[c.course]; return m && m.steps ? m : null; }
  function stepInfo(c, m) {
    var cur = m && m.steps.current;
    var i = 0; (c.steps || []).forEach(function (s, k) { if (s[0] === cur) i = k; });
    return { index: i, route: (c.steps[i] || ['pretest'])[0], label: (c.steps[i] || ['', ''])[1] };
  }
  function continueTarget(c, m) {
    var si = stepInfo(c, m);
    var r = m && m.lastRoute && m.steps.count > 0 ? m.lastRoute : si.route;
    return c.href + '#/' + r;
  }
  function score(a) { return a ? a.score + '/' + a.total : '–'; }

  /* ---------- การ์ดหัวข้อ (แบบ A) ---------- */
  function topicCard(c, i) {
    var m = isStudent() ? meOf(c) : null;
    var img = c.fit === 'contain'
      ? '<div class="pt-img contain"><img src="' + esc(c.image) + '" alt="' + esc(c.alt || '') + '"></div>'
      : '<div class="pt-img"><img src="' + esc(c.image) + '" alt="' + esc(c.alt || '') + '"></div>';
    var prog = '';
    if (m) {
      var n = m.steps.count;
      prog = '<div class="pt-prog"><div><span>ความก้าวหน้าของฉัน</span><b>' + (n ? n + '/6 ขั้นตอน' : 'ยังไม่เริ่ม') + '</b></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="6" aria-valuenow="' + n + '" aria-label="ความก้าวหน้าเรื่อง' + esc(c.th) + '"><i style="width:' + Math.round(n / 6 * 100) + '%"></i></div></div>';
    }
    var label = isTeacher() ? 'เปิดบทเรียน' : (m && m.steps.count >= 6 ? 'ทบทวนเรื่อง' : (m && m.steps.count ? 'เรียนต่อเรื่อง' : 'เริ่มเรียนเรื่อง')) + c.th;
    var href = m ? continueTarget(c, m) : c.href + '#/';
    return '<article class="card pt-card">' + img.replace('</div>', '<span class="pt-no">หัวข้อที่ ' + (i + 1) + (c.badge ? ' · ' + esc(c.badge) : '') + '</span></div>') +
      '<div class="pt-bd"><div class="pt-title"><h2>' + esc(c.th) + '</h2><span>' + esc(c.en || '') + '</span></div><p>' + esc(c.desc || '') + '</p>' +
      '<div class="pt-chips">' + (c.chips || []).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' + prog +
      '<div class="pt-actions"><a class="btn lg' + (i === 0 || (m && m.steps.count) ? '' : ' ghost') + '" href="' + esc(href) + '" data-course="' + esc(c.id) + '">' + label + ' ' + ic('arrow') + '</a>' +
      (isTeacher() ? '<a class="btn ghost lg" href="' + esc(c.href) + '#/admin">' + ic('gear') + 'จัดการ</a>' : '') + '</div></div></article>';
  }
  function soonRow(c, i) {
    return '<section class="pt-soon" aria-label="หัวข้อที่กำลังจัดทำ"><span class="ico">' + ic('drop') + '</span><div><b>หัวข้อที่ ' + (i + 1) + ' · ' + esc(c.th) + '</b><span>' + esc(c.desc || 'กำลังจัดทำ') + '</span></div><span class="pt-tag soon">เร็ว ๆ นี้</span></section>';
  }
  function stepsStrip() {
    var L = ['ทดสอบก่อนเรียน', 'ศึกษาเนื้อหา', 'กิจกรรมเสมือนจริง', 'ทำใบงาน', 'ทดสอบหลังเรียน', 'ความพึงพอใจ'];
    return '<section class="pt-steps"><h2>ทุกหัวข้อเรียน 6 ขั้นตอนเหมือนกัน</h2><ol>' + L.map(function (s, i) { return '<li><b>' + (i + 1) + '</b><span>' + s + '</span></li>'; }).join('') + '</ol></section>';
  }
  function viewChooser() {
    var hero = '<section class="pt-hero"><span class="eyebrow">' + esc((S.settings && S.settings.subject) || 'วิทยาศาสตร์โลก • ม.4–6') + ' • หน่วยทรัพยากรธรณี</span>' +
      '<h1>' + (isTeacher() ? 'สวัสดีครู ' + esc(S.user.name || '') : 'วันนี้อยากสำรวจเรื่องอะไร?') + '</h1>' +
      '<p>' + (isTeacher() ? 'เลือกหัวข้อเพื่อดูบทเรียนหรือเข้าหน้าจัดการ แต่ละหัวข้อเก็บคะแนนและตั้งค่าแยกกัน ใช้บัญชีนักเรียนร่วมกัน' : 'เลือกหัวข้อด้านล่างเพื่อเริ่มเรียน แต่ละหัวข้อมีแบบทดสอบ เนื้อหา กิจกรรมเสมือนจริง และใบงานครบในตัว ใช้บัญชีเดียวเรียนได้ทุกหัวข้อ') + '</p></section>';
    var cards = '<section id="topics" class="pt-grid" aria-label="หัวข้อเรียน">' + OPEN.map(topicCard).join('') + '</section>';
    var soon = SOON.map(function (c) { return soonRow(c, COURSES.indexOf(c)); }).join('');
    return '<main class="pt-main gutter">' + hero + cards + soon + stepsStrip() + '</main>';
  }

  /* ---------- แดชบอร์ดผู้เรียน (แบบ C) ---------- */
  function pickContinue() {
    var last = lsGet(LAST_KEY);
    var prog = OPEN.filter(function (c) { var m = meOf(c); return m && m.steps.count < 6; });
    var byLast = prog.filter(function (c) { return c.id === last; })[0];
    return byLast || prog.filter(function (c) { return meOf(c).steps.count > 0; })[0] || prog[0] || null;
  }
  function ring(n, done) {
    var C = 201, len = Math.round(n / 6 * C);
    return '<svg class="pt-ring" width="76" height="76" viewBox="0 0 76 76" role="img" aria-label="ทำแล้ว ' + n + ' จาก 6 ขั้นตอน"><circle cx="38" cy="38" r="32" fill="none" stroke="#DDEFE8" stroke-width="8"/>' +
      (n ? '<circle cx="38" cy="38" r="32" fill="none" stroke="' + (done ? '#2F9E68' : '#188878') + '" stroke-width="8" stroke-dasharray="' + len + ' ' + C + '"' + (done ? '' : ' stroke-linecap="round"') + ' transform="rotate(-90 38 38)"/>' : '') +
      '<text x="38" y="44" text-anchor="middle" font-size="17" font-weight="800" fill="#153E3D">' + n + '/6</text></svg>';
  }
  function viewDashboard() {
    var u = S.user;
    var head = '<div class="pt-hello"><h1>สวัสดี ' + esc(u.name || u.id) + '</h1><span>' + (u.room ? 'ม.' + esc(u.room) : '') + (u.no ? ' เลขที่ ' + esc(u.no) : '') + '</span></div>';
    var c = pickContinue(), cont;
    if (c) {
      var m = meOf(c), si = stepInfo(c, m), started = m.steps.count > 0;
      cont = '<section class="pt-cont" aria-label="เรียนต่อจากครั้งก่อน"><img class="' + (c.fit === 'contain' ? 'contain' : '') + '" src="' + esc(c.image) + '" alt="">' +
        '<div class="tx"><span>' + (started ? 'เรียนต่อจากครั้งก่อน' : 'เริ่มเรียนหัวข้อแรก') + '</span><h2>' + esc(c.th) + '</h2>' +
        '<p>ขั้นที่ ' + (si.index + 1) + ' จาก 6 · ' + esc(si.label) + '</p>' +
        '<a class="btn lg pt-gold" href="' + esc(continueTarget(c, m)) + '" data-course="' + esc(c.id) + '">' + (started ? 'เรียนต่อ' : 'เริ่มเรียน') + ' ' + ic('arrow') + '</a></div></section>';
    } else {
      cont = '<section class="pt-cont done" aria-label="สรุป"><div class="tx"><span>ยอดเยี่ยม</span><h2>เรียนครบทุกหัวข้อที่เปิดแล้ว</h2><p>ทบทวนเนื้อหาหรือดูผลการเรียนของแต่ละหัวข้อได้ตลอด</p></div></section>';
    }
    var mine = OPEN.map(function (c) {
      var m = meOf(c);
      if (!m) return '<a class="card pt-row" href="' + esc(c.href) + '#/" data-course="' + esc(c.id) + '"><img class="' + (c.fit === 'contain' ? 'contain' : '') + '" src="' + esc(c.image) + '" alt=""><span><b>' + esc(c.th) + '</b><span>โหลดความก้าวหน้าไม่สำเร็จ แตะเพื่อเข้าบทเรียน</span></span></a>';
      var n = m.steps.count, done = n >= 6;
      var line = done ? 'เรียนครบ 6 ขั้นตอน · ก่อนเรียน ' + score(m.pre) + ' → หลังเรียน ' + score(m.post)
        : n ? 'กำลังเรียน · ขั้นต่อไป: ' + stepInfo(c, m).label + (m.pre ? ' · ก่อนเรียน ' + score(m.pre) : '')
        : 'ยังไม่เริ่ม · เริ่มจากทดสอบก่อนเรียน';
      return '<a class="card pt-row" href="' + esc(continueTarget(c, m)) + '" data-course="' + esc(c.id) + '"><img class="' + (c.fit === 'contain' ? 'contain' : '') + '" src="' + esc(c.image) + '" alt=""><span><b>' + esc(c.th) + '</b><span>' + esc(line) + '</span></span>' + ring(n, done) + '</a>';
    }).join('');
    var others = SOON.length ? '<h2 class="pt-h2">หัวข้ออื่น</h2><div class="pt-others">' + SOON.map(function (c) { return '<div class="pt-other"><b>' + esc(c.th) + '</b><span>เร็ว ๆ นี้</span></div>'; }).join('') + '</div>' : '';
    // สิ่งที่ต้องทำ
    var todo = [];
    OPEN.forEach(function (c) {
      var m = meOf(c); if (!m) return;
      if (m.worksheet && m.worksheet.status === 'returned') todo.push({ tone: 'warn', icon: 'edit', t: 'แก้ไขใบงานเรื่อง' + c.th, s: 'ครูส่งกลับพร้อมข้อเสนอแนะ', href: c.href + '#/worksheet', id: c.id });
      var left = (m.postMaxAttempts || 1) - (m.postAttempts || 0);
      if (m.post && m.post.passed === false && left > 0) todo.push({ tone: 'warn', icon: 'quizok', t: 'สอบหลังเรียนเรื่อง' + c.th + 'อีกครั้ง', s: 'ยังไม่ผ่านเกณฑ์ · เหลือ ' + left + ' ครั้ง', href: c.href + '#/posttest', id: c.id });
    });
    OPEN.forEach(function (c) {
      var m = meOf(c); if (!m || !m.steps.count || m.steps.count >= 6) return;
      var si = stepInfo(c, m);
      if (!todo.some(function (x) { return x.id === c.id; })) todo.push({ tone: '', icon: 'arrow', t: 'เรื่อง' + c.th + ': ' + si.label, s: 'ขั้นที่ ' + (si.index + 1) + ' จาก 6', href: c.href + '#/' + si.route, id: c.id });
    });
    var todoHtml = '<section class="card pt-side"><h2>สิ่งที่ต้องทำ</h2>' + (todo.length ? todo.slice(0, 4).map(function (x) {
      return '<a class="pt-todo ' + x.tone + '" href="' + esc(x.href) + '" data-course="' + esc(x.id) + '">' + ic(x.icon) + '<span><b>' + esc(x.t) + '</b><span>' + esc(x.s) + '</span></span></a>';
    }).join('') : '<p class="muted" style="margin:0">ไม่มีงานค้าง</p>') + '</section>';
    var rows = [];
    OPEN.forEach(function (c) {
      var m = meOf(c); if (!m) return;
      if (m.post) rows.push('<div><span>' + esc(c.th) + ' · หลังเรียน</span><b class="' + (m.post.passed ? 'ok' : '') + '">' + score(m.post) + (m.post.passed === true ? ' ผ่าน' : m.post.passed === false ? ' ยังไม่ผ่าน' : '') + '</b></div>');
      if (m.pre) rows.push('<div><span>' + esc(c.th) + ' · ก่อนเรียน</span><b>' + score(m.pre) + '</b></div>');
    });
    var scores = '<section class="card pt-side" id="scores"><h2>คะแนนล่าสุด</h2>' + (rows.length ? '<div class="pt-scores">' + rows.join('') + '</div>' : '<p class="muted" style="margin:0">ยังไม่มีคะแนน เริ่มจากทดสอบก่อนเรียนของหัวข้อแรก</p>') +
      '<div class="pt-links">' + OPEN.map(function (c) { return '<a href="' + esc(c.href) + '#/results" data-course="' + esc(c.id) + '">ผลการเรียนเรื่อง' + esc(c.th) + '</a>'; }).join('') + '</div></section>';
    return '<main class="pt-main gutter">' + head + cont + '<div class="pt-dash"><section class="pt-mine" id="topics-dash"><h2 class="pt-h2">หัวข้อของฉัน</h2>' + mine + others + '</section><aside class="pt-aside">' + todoHtml + scores + '</aside></div></main>';
  }

  /* ---------- เข้าสู่ระบบ / ลงทะเบียน (บัญชีเดียวใช้ได้ทุกหัวข้อ) ---------- */
  var authTab = 'login';
  function viewLogin() {
    var st = S.settings || {};
    var login = '<form class="form" id="loginForm" novalidate>' +
      '<label for="li-id">ชื่อผู้ใช้หรือเลขประจำตัวนักเรียน<input class="field" id="li-id" name="id" autocomplete="username" required></label>' +
      '<label for="li-pw">รหัสผ่าน<input class="field" id="li-pw" name="password" type="password" autocomplete="current-password" required></label>' +
      '<p class="err" id="li-err" role="alert"></p><button class="btn lg" type="submit">เข้าสู่ระบบ</button>' +
      '<p class="muted" style="font-size:.9rem">ลืมรหัสผ่าน แจ้งครูผู้สอนเพื่อตั้งรหัสผ่านใหม่</p></form>';
    var reg = '<form class="form" id="regForm" novalidate>' +
      '<label for="rg-id">เลขประจำตัวนักเรียน<input class="field" id="rg-id" name="id" inputmode="numeric" autocomplete="username" required></label>' +
      '<label for="rg-name">ชื่อ–นามสกุล<input class="field" id="rg-name" name="name" autocomplete="name" required></label>' +
      '<div class="row2"><label for="rg-room">ห้อง <small>เช่น 4/1</small><input class="field" id="rg-room" name="room" required></label>' +
      '<label for="rg-no">เลขที่<input class="field" id="rg-no" name="no" inputmode="numeric"></label></div>' +
      '<div class="row2"><label for="rg-pw">ตั้งรหัสผ่าน <small>อย่างน้อย 4 ตัว</small><input class="field" id="rg-pw" name="password" type="password" autocomplete="new-password" required></label>' +
      '<label for="rg-pw2">ยืนยันรหัสผ่าน<input class="field" id="rg-pw2" name="password2" type="password" autocomplete="new-password" required></label></div>' +
      (st.needClassCode ? '<label for="rg-code">รหัสชั้นเรียน <small>ขอรหัสจากครูผู้สอน</small><input class="field" id="rg-code" name="classCode" autocapitalize="characters" required></label>' : '') +
      '<p class="err" id="rg-err" role="alert"></p><button class="btn lg" type="submit">ลงทะเบียนและเริ่มเรียน</button></form>';
    return '<div class="auth gutter"><div class="pic" style="' + bg('assets/img/quiz-rocks.jpg') + '" role="img" aria-label="ตัวอย่างหินและแร่"></div>' +
      '<div class="card box"><h1>บัญชีผู้เรียน</h1><p class="muted">บัญชีเดียวใช้เรียนได้ทุกหัวข้อ ระบบบันทึกความก้าวหน้าและคะแนนของแต่ละหัวข้อไว้ให้</p>' +
      '<div class="tabbar" role="tablist"><button type="button" role="tab" data-act="authtab" data-t="login" aria-selected="' + (authTab === 'login') + '">เข้าสู่ระบบ</button><button type="button" role="tab" data-act="authtab" data-t="reg" aria-selected="' + (authTab === 'reg') + '">ลงทะเบียนนักเรียน</button></div>' +
      (authTab === 'login' ? login : reg) + '</div></div>';
  }
  function busy(form, on) { $$('button, input', form).forEach(function (el) { el.disabled = on; }); }
  function bindLogin() {
    var lf = $('#loginForm'), rf = $('#regForm');
    if (lf) lf.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(lf), err = $('#li-err');
      if (!fd.get('id') || !fd.get('password')) { err.textContent = 'กรอกชื่อผู้ใช้และรหัสผ่าน'; return; }
      busy(lf, true);
      API.call('login', { id: fd.get('id'), password: fd.get('password') }).then(afterAuth, function (x) { err.textContent = x.message; busy(lf, false); });
    });
    if (rf) rf.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(rf), err = $('#rg-err');
      if (fd.get('password') !== fd.get('password2')) { err.textContent = 'รหัสผ่านทั้งสองช่องไม่ตรงกัน'; return; }
      busy(rf, true);
      API.call('register', { id: fd.get('id'), name: fd.get('name'), room: fd.get('room'), no: fd.get('no'), password: fd.get('password'), classCode: fd.get('classCode') || '' })
        .then(afterAuth, function (x) { err.textContent = x.message; busy(rf, false); });
    });
  }
  function afterAuth(res) {
    API.setSession({ token: res.token, user: res.user });
    S.user = res.user; S.me = {};
    loadMe().then(function () { go(''); });
  }

  /* ---------- วาดหน้า ---------- */
  function render() {
    var app = $('#app'), body;
    if (S.route === 'login' || S.route === 'register') { if (S.route === 'register') authTab = 'reg'; body = S.user ? (isStudent() ? viewDashboard() : viewChooser()) : viewLogin(); }
    else body = isStudent() ? viewDashboard() : viewChooser();
    var foot = '<footer class="foot gutter"><span>ROCK EXPLORER · ห้องเรียนออนไลน์ วิทยาศาสตร์โลก</span><span>ภาพหินและแร่เป็นภาพประกอบการเรียนรู้ · เครดิตโมเดล 3 มิติอยู่ในห้องสำรวจของแต่ละหัวข้อ</span></footer>';
    app.innerHTML = topbar() + '<div class="page pt-page">' + body + foot + '</div>';
    document.title = S.route === 'login' ? 'เข้าสู่ระบบ · ROCK EXPLORER' : 'ROCK EXPLORER · เลือกหัวข้อเรียน';
    if (S.route === 'login' || S.route === 'register') bindLogin();
  }

  document.addEventListener('click', function (e) {
    var menu = $('.acct .menu');
    if (menu && !e.target.closest('.acct')) { menu.hidden = true; var bt = $('.acct > button'); if (bt) bt.setAttribute('aria-expanded', 'false'); }
    var cl = e.target.closest('[data-course]');
    if (cl) lsSet(LAST_KEY, cl.getAttribute('data-course'));
    var a = e.target.closest('[data-act]');
    var link = e.target.closest('a[href^="#/"]');
    if (link && !a && !e.ctrlKey && !e.metaKey) { e.preventDefault(); var tb0 = $('#topbar'); if (tb0) tb0.classList.remove('open'); go(link.getAttribute('href').slice(2)); return; }
    if (!a) return;
    var act = a.getAttribute('data-act');
    switch (act) {
      case 'nav': var tb = $('#topbar'); var open = !tb.classList.contains('open'); tb.classList.toggle('open', open); a.setAttribute('aria-expanded', open); break;
      case 'acct': var m = a.parentNode.querySelector('.menu'); m.hidden = !m.hidden; a.setAttribute('aria-expanded', String(!m.hidden)); break;
      case 'home': e.preventDefault(); go(''); break;
      case 'topics': case 'scores':
        e.preventDefault(); var tb2 = $('#topbar'); if (tb2) tb2.classList.remove('open');
        if (S.route) go('');
        var t = document.getElementById(act === 'topics' ? (isStudent() ? 'topics-dash' : 'topics') : 'scores');
        if (t) t.scrollIntoView({ block: 'start', behavior: 'smooth' });
        break;
      case 'authtab': authTab = a.getAttribute('data-t'); render(); break;
      case 'logout':
        API.call('logout', {}).catch(function () { /* ข้าม */ });
        API.setSession(null); S.user = null; S.me = {}; go(''); break;
      case 'resetdemo':
        if (window.confirm && !window.confirm('ล้างข้อมูลทดลองทั้งหมดในเบราว์เซอร์นี้?')) break;
        API.resetDemo(); S.user = null; S.me = {}; boot(); break;
    }
  });

  /* ---------- เริ่มต้น ---------- */
  function loadMe() {
    if (!S.user) return Promise.resolve();
    if (!isStudent()) return API.call('me', {}, { course: 'rock' }).then(function (d) { S.user = d.user; }, function () { API.setSession(null); S.user = null; });
    return Promise.all(OPEN.map(function (c) {
      return API.call('me', {}, { course: c.course }).then(function (d) {
        // ระบบหลังบ้านรุ่นเก่าไม่รู้จักบทเรียนแร่ จะส่งข้อมูลบทเรียนหินกลับมา: ไม่นำมาแสดง
        if (c.course === 'mineral' && d && !('labTested' in d)) d = null;
        if (c.course !== 'mineral' && d && ('labTested' in d)) d = null;
        S.me[c.course] = d;
        if (d && d.user) S.user = d.user;
      }, function (e) { S.me[c.course] = null; if (/เข้าสู่ระบบ|session|หมดอายุ/i.test(e.message || '')) { API.setSession(null); S.user = null; } });
    }));
  }
  function boot() {
    S.route = hashRoute();
    $('#app').innerHTML = '<div class="loading"><div class="spin"></div></div>';
    var sess = API.session && API.session();
    S.user = sess && sess.user ? sess.user : null;
    Promise.all([
      API.call('publicContent', {}, { course: 'rock' }).then(function (c) { S.settings = c.settings; }, function () { S.settings = {}; }),
      loadMe()
    ]).then(render, render);
  }
  boot();
})();
