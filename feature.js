/* PT Studio - goal planner: answer 3 quick questions, get a 12-week starter plan with a weekly rhythm, then book a free assessment. Lands in the gym's dashboard. */
window.FEATURE = (() => {
 const st = { goal: 'loss', days: 3, lvl: 'new', day: 1, time: '18:00' };
 const G = {
  loss: { ar: 'خسارة وزن', en: 'Lose weight', svc: 'loss', mix: [40, 35, 25], ph: [{ ar: 'نبني العادة', en: 'Build the habit' }, { ar: 'نزود الحرق', en: 'Turn up the burn' }, { ar: 'نثبت النتيجة', en: 'Lock in results' }] },
  muscle: { ar: 'قوة وعضل', en: 'Build strength', svc: 'muscle', mix: [65, 15, 20], ph: [{ ar: 'تكنيك صح', en: 'Perfect technique' }, { ar: 'أوزان بتزيد', en: 'Add the weight' }, { ar: 'أرقام جديدة', en: 'New personal bests' }] },
  mob: { ar: 'مرونة وظهر', en: 'Mobility & back', svc: 'mob', mix: [30, 10, 60], ph: [{ ar: 'نفك التيبس', en: 'Release stiffness' }, { ar: 'نقوي الثبات', en: 'Build stability' }, { ar: 'حركة حرة', en: 'Move freely' }] },
  fit: { ar: 'لياقة عامة', en: 'Get fit', svc: 'pt1', mix: [45, 30, 25], ph: [{ ar: 'نبدأ صح', en: 'Start right' }, { ar: 'نزود النَفَس', en: 'Build stamina' }, { ar: 'أقوى وأخف', en: 'Stronger and lighter' }] }
 };
 const LV = [{ id: 'new', ar: 'أول مرة', en: 'Beginner' }, { id: 'back', ar: 'راجع بعد انقطاع', en: 'Coming back' }, { id: 'reg', ar: 'بتمرن على طول', en: 'Train regularly' }];
 const L = {
  ar: { kick: 'خطتك', title: '3 أسئلة، <em>وخطة 12 أسبوع.</em>', sub: 'جاوب بسرعة وشوف شكل أول 3 شهور معانا. بعدها احجز حصة تقييم مجانية والمدرب يظبط التفاصيل.', q1: 'هدفك إيه؟', q2: 'كام يوم في الأسبوع؟', q3: 'مستواك', plan: 'خطتك المبدئية', wk: 'أسبوع', mix: ['قوة', 'كارديو', 'مرونة'], week: 'أسبوعك', rest: 'راحة', train: 'تمرين', book: 'احجز التقييم المجاني', name: 'الاسم', phone: 'واتساب', day: 'اليوم', time: 'الساعة', tmr: 'بكرة', d2: 'بعد بكرة', d3: 'بعد 3 أيام', need: 'اكتب اسمك ورقمك', ok: 'اتحجز! رقم الحجز', wa: 'تأكيد على واتساب', note: 'خطة مبدئية للعرض، والمدرب بيظبطها بعد التقييم.', days: ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'] },
  en: { kick: 'Your plan', title: '3 questions. <em>A 12-week plan.</em>', sub: 'Answer quickly and see your first 3 months with us. Then book a free assessment and your coach fine-tunes the rest.', q1: 'Your goal?', q2: 'Days a week?', q3: 'Your level', plan: 'Your starter plan', wk: 'Weeks', mix: ['Strength', 'Cardio', 'Mobility'], week: 'Your week', rest: 'Rest', train: 'Train', book: 'Book the free assessment', name: 'Name', phone: 'WhatsApp', day: 'Day', time: 'Time', tmr: 'Tomorrow', d2: 'Day after', d3: 'In 3 days', need: 'Add your name and number', ok: 'Booked! Ref.', wa: 'Confirm on WhatsApp', note: 'A starter plan for illustration; your coach adjusts it after the assessment.', days: ['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'] }
 };
 const PAT = { 2: [1, 4], 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 2, 4, 5] };
 function draw(ctx) {
  const l = L[ctx.lang], g = G[st.goal], mix = g.mix.slice();
  if (st.lvl === 'new') { mix[2] += 5; mix[0] -= 5; } if (st.lvl === 'reg') { mix[0] += 5; mix[2] -= 5; }
  const pat = PAT[st.days];
  ctx.$('#gpOut').innerHTML = `<p class="gp-h">${l.plan} · <b>${ctx.nm(g)}</b></p>
   <div class="gp-ph">${g.ph.map((p, i) => `<div><span>${l.wk} ${i * 4 + 1}–${i * 4 + 4}</span><b>${ctx.nm(p)}</b><i style="width:${40 + i * 30}%"></i></div>`).join('')}</div>
   <div class="gp-mix">${mix.map((m, i) => `<div><span>${l.mix[i]}</span><div class="bar"><i style="width:${m}%"></i></div><b>${m}%</b></div>`).join('')}</div>
   <p class="gp-h">${l.week}</p><div class="gp-wk">${l.days.map((d, i) => `<div class="${pat.includes(i) ? 'on' : ''}"><span>${d}</span><small>${pat.includes(i) ? l.train : l.rest}</small></div>`).join('')}</div>
   <p class="mut gp-note">${l.note}</p>`;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat gp-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="gp"><div class="gp-q">
    <p class="gp-l"><i>1</i>${l.q1}</p><div class="gp-opts">${Object.entries(G).map(([k, g]) => `<button type="button" data-goal="${k}" class="${k === st.goal ? 'on' : ''}">${ctx.nm(g)}</button>`).join('')}</div>
    <p class="gp-l"><i>2</i>${l.q2}</p><div class="gp-opts n">${[2, 3, 4, 5].map(n => `<button type="button" data-days="${n}" class="${n === st.days ? 'on' : ''}">${n}</button>`).join('')}</div>
    <p class="gp-l"><i>3</i>${l.q3}</p><div class="gp-opts">${LV.map(v => `<button type="button" data-lvl="${v.id}" class="${v.id === st.lvl ? 'on' : ''}">${ctx.nm(v)}</button>`).join('')}</div>
    <div class="gp-book"><div class="g2"><label><span>${l.name}</span><input id="gpName" autocomplete="name"></label><label><span>${l.phone}</span><input id="gpPhone" dir="ltr" inputmode="tel"></label>
    <label><span>${l.day}</span><select id="gpDay">${[l.tmr, l.d2, l.d3].map((x, i) => `<option value="${i + 1}">${x}</option>`).join('')}</select></label>
    <label><span>${l.time}</span><select id="gpTime">${['07:30', '09:00', '11:00', '16:00', '18:00', '19:30', '21:00'].map(t => `<option ${t === st.time ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <button type="button" class="btn pri wide" id="gpBook">${l.book}</button><p class="err" id="gpErr" hidden>${l.need}</p><div class="gp-ok" id="gpOk" hidden></div></div>
   </div><div class="gp-out" id="gpOut"></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   const pick = (sel, key, conv) => ctx.$$(`[${sel}]`).forEach(b => b.onclick = () => { st[key] = conv(b.getAttribute(sel)); ctx.$$(`[${sel}]`).forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   pick('data-goal', 'goal', String); pick('data-days', 'days', Number); pick('data-lvl', 'lvl', String);
   $('#gpBook').onclick = () => {
    const l = L[ctx.lang], n = $('#gpName').value.trim(), ph = $('#gpPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#gpErr').hidden = false; return; }
    $('#gpErr').hidden = true;
    const g = G[st.goal], lv = LV.find(v => v.id === st.lvl);
    const it = ctx.DB.add({ name: n, phone: ph, services: [g.svc], date: ctx.DB.off(+$('#gpDay').value), time: $('#gpTime').value, goal: st.goal, coach: 'magdy', status: 'trial', source: 'website', notes: `Planner: ${g.en}, ${st.days} days/week, ${lv.en}` });
    $('#gpOk').hidden = false; $('#gpOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`PT Studio free assessment ${it.id}: ${g.en}, ${st.days} days/week, ${lv.en}. ${it.date} ${it.time}. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
