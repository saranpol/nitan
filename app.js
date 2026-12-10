// nitan.fa.fan: sample player (muted autoplay, tap for sound), avatar builder, pay buttons.
// Choices stay in this browser (localStorage) and travel to paid.html; nothing is sent anywhere until the parent
// presses "send" there (a mailto). Stripe only gets an ASCII code of the look in client_reference_id.
(function () {
  const PAY = { '199': 'https://buy.stripe.com/7sY9AS5Sq0Mf8GR4Oj4ZG0e', '390': 'https://buy.stripe.com/eVq6oGcgO7aDaOZ3Kf4ZG0f' };   // Stripe Payment Links (FaFan), filled at publish time
  // Orders closed (10 Dec: the cold-parent gate said NO in all 3 rounds; Payment Links deactivated). publish_site.py fills
  // the links only while ~/.config/aitoldyou/clients/nitan/stripe_links.tsv exists; without it the page is a demo.
  const OPEN = /^https:/.test(PAY['390']);
  if (!OPEN) document.documentElement.classList.add('closed');
  const q = new URLSearchParams(location.search);
  const hit = (e) => { try { if (q.has('nc')) return; const k = 'n_' + e; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, 1); fetch('https://abacus.jasoncameron.dev/hit/fafan-nitan/' + e, { keepalive: true }).catch(() => {}); } catch (_) {} };
  hit('open');

  // player
  const v = document.getElementById('vid'), b = document.getElementById('snd');
  b.addEventListener('click', () => { v.muted = false; v.loop = false; v.currentTime = 0; v.controls = true; v.play(); b.style.display = 'none'; hit('sound'); });

  // builder
  const DEF = { name: '', say: '', detail: '', kid: 'girl', hair: 'pigtails', hairColor: 'black', skin: '1', pj: 'sky', pattern: 'stars', glasses: '0', pal: 'elephant', carer: 'แม่', carerOther: '' };
  let st = Object.assign({}, DEF);
  try { st = Object.assign(st, JSON.parse(localStorage.getItem('nitan') || '{}')); } catch (_) {}
  const f = document.getElementById('opts');
  const look = () => ({ skin: +st.skin, hair: st.hair, hairColor: st.hairColor, pj: st.pj, pattern: st.pattern, glasses: st.glasses === '1' });
  const draw = () => {
    document.getElementById('avatar').innerHTML = window.nitanAvatarSVG(look(), st.pal);
    const nm = st.name.trim() || 'ชื่อลูก';
    document.getElementById('pname').textContent = nm;
    document.querySelectorAll('.nm').forEach((e) => { e.textContent = nm; });
    document.querySelectorAll('.chips').forEach((c) => c.querySelectorAll('button').forEach((x) => x.classList.toggle('on', st[c.dataset.k] === x.dataset.v && !(c.dataset.k === 'carer' && st.carerOther))));
    localStorage.setItem('nitan', JSON.stringify(st));
  };
  let touched = false;
  document.querySelectorAll('.chips').forEach((c) => c.addEventListener('click', (e) => {
    const x = e.target.closest('button'); if (!x) return;
    st[c.dataset.k] = x.dataset.v; if (c.dataset.k === 'carer') { st.carerOther = ''; f.carerOther.value = ''; }
    if (!touched) { touched = true; hit('build'); }
    draw();
  }));
  ['name', 'say', 'carerOther', 'detail'].forEach((k) => { f[k].value = st[k] || ''; f[k].addEventListener('input', () => { st[k] = f[k].value; draw(); }); });
  draw();

  // free name preview (gate round 2: parents pay only after hearing their own child's name): a mailto, no payment
  const T = { kid: { girl: 'เด็กผู้หญิง', boy: 'เด็กผู้ชาย', any: 'ไม่ระบุ' }, pal: { elephant: 'ช้าง', rabbit: 'กระต่าย', cat: 'แมว', bear: 'หมี', dog: 'หมา', dino: 'ไดโนเสาร์' } };
  document.getElementById('freepv').addEventListener('click', (e) => {
    e.preventDefault();
    if (!st.name.trim()) { f.name.focus(); f.name.placeholder = 'ใส่ชื่อเล่นของลูกก่อนนะครับ'; return; }
    const carer = (st.carerOther || st.carer || 'แม่').trim();
    const order = { name: st.name.trim(), say: (st.say || '').trim(), kid: st.kid, carer, pal: st.pal, look: look(), detail: (st.detail || '').trim() };
    hit('preview');
    const body = ['ขอคลิปตัวอย่างฟรี 15 วินาที', 'ชื่อเล่น: ' + order.name, order.say ? 'อ่านว่า: ' + order.say : '', 'เป็น: ' + T.kid[st.kid], 'ตุ๊กตา: ' + T.pal[st.pal], 'คนกล่อมนอน: ' + carer, order.detail ? 'เรื่องจริงของบ้าน: ' + order.detail : '', '', '(สำหรับระบบ อย่าลบบรรทัดนี้) PREVIEW ' + JSON.stringify(order)].join('\n');
    location.href = 'mailto:saran.pol@gmail.com?subject=' + encodeURIComponent('ขอตัวอย่างชื่อลูก: ' + order.name) + '&body=' + encodeURIComponent(body);
  });

  // pay
  const CARER = { 'แม่': 'mom', 'พ่อ': 'dad', 'ยาย': 'yai', 'ย่า': 'ya', 'ตา': 'ta', 'ปู่': 'pu' };
  document.querySelectorAll('.pay').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    if (!OPEN) return;
    if (!st.name.trim()) { document.getElementById('build').scrollIntoView({ behavior: 'smooth' }); f.name.focus(); f.name.placeholder = 'ใส่ชื่อเล่นของลูกก่อนนะครับ'; return; }
    st.pkg = a.dataset.p; st.at = new Date().toISOString(); localStorage.setItem('nitan', JSON.stringify(st));
    const code = ['v1', st.kid, st.hair, st.hairColor, 's' + st.skin, st.pj, st.pattern, 'g' + st.glasses, st.pal, st.carerOther ? 'other' : (CARER[st.carer] || 'other'), 'p' + st.pkg].join('_');
    hit('pay' + a.dataset.p);
    location.href = PAY[a.dataset.p] + '?client_reference_id=' + encodeURIComponent(code);
  }));
})();
