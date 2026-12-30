{
/* 설정. 화면 글(L)과 내용(D)은 data.js(국문), data.en.js(영문), data.es.js(스페인어)에서 가져온다 */
const DEALER = 'https://rainbow-robotics.com/%ea%b3%a0%ea%b0%9d%ec%a7%80%ec%9b%90/%eb%8c%80%eb%a6%ac%ec%a0%90-%ec%b0%be%ea%b8%b0/'; // 대리점 조회 주소. 마지막 단계의 "대리점 조회하기" 버튼이 이 주소를 새 창으로 엽니다
const SITE = location.pathname.replace(/\/faq_helper\/.*$/, ''); // 매뉴얼 링크의 기준 주소 (/rb_cobot_docs)

const img = k => k.startsWith('d_') ? `img/${k}.svg` : `img/${(D.E || []).includes(k) ? 'en/' : ''}${k}.webp`; // D.E: 영문 화면 그림이 따로 있는 이름

const EM = (() => { try { return window.frameElement; } catch (e) { return null; } })(); // FAQ 페이지에 넣은 창. 따로 열면 null
const OUT = EM ? parent : window, HASH = location.hash || (EM ? parent.location.hash : '');
const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich = s => esc(s).replace(/\[\[(\w+)\|(.+?)\]\]/g, '<button type="button" class="lk" data-guide="$1">$2</button>');
const sym = id => D.S.find(s => s.id === id);
const RANGE = D.C.findIndex(g => g[1].includes('A20')); // 관절마다 방향이 달라 정확한 코드를 더 묻는 묶음

/* chain: 지나온 단계 [{at, a}], cur: 지금 단계
   at 형식: start | 증상/질문 | 증상/질문/답번호 | group/번호 | which/번호 | code/A53 | ok | fin | ticket | ask(검색에서 바로 문의) */
let st = {chain: [], cur: 'start'};
const NEXT_CODE = 'no-activation/q3';
const codeOf = c => { const i = D.C.findIndex(g => g[1].includes(c)); return D.CG[c] || (i >= 0 && typeof D.C[i][3] === 'string' ? D.C[i][3].slice(3) : 'code/' + c); };
const view = at => {
  const [a, b, c] = at.split('/');
  if (a === 'fin') return {k: 'fin'};
  if (a === 'ask') return {k: 'ticket', c: L.ask};
  if (a === 'start' || a === 'ok' || a === 'ticket') return {k: a};
  if (a === 'which') return {k: 'which', g: D.C[b]};
  if (a === 'group') return {...D.C[b][3]};
  if (a === 'code') {
    const g = D.C.find(g => g[1].includes(b)), t = D.T[b], f = D.CF[b] || (g && g[3]);
    const head = {code: [b, t[0], t[1]]};
    if (f) return {...f, ...head};
    return b[0] === 'A' ? {k: 'fix', ...head, c: t[0] || b, st: [[L.code1, null], [L.code2, 'off4'], [L.code3, 'ui_control']], nx: NEXT_CODE}
      : {k: 'fix', ...head, c: b + L.msg, st: [[L.code4, null]], nx: 'call'};
  }
  const s = sym(a), q = s.q[b];
  return c === undefined ? {k: q.code ? 'codes' : 'q', ...q} : {...q.a[c].t};
};
const to = (at, t) => { const a = at.split('/')[0]; return ['fin', 'start'].includes(t) ? t : t === 'call' ? 'ticket' : t.startsWith('go:') ? t.slice(3) : t.includes('/') ? t : (sym(a) ? a : 'no-activation') + '/' + t; };
const title = v => v.k === 'fin' ? L.fin : v.k === 'ok' ? L.ok : v.k === 'ticket' ? v.c || L.still : v.k === 'start' ? L.start : v.k === 'which' ? L.which : v.q || v.c;

/* 조각 */
const pic = k => `<figure class="pic" style="width:${D.W[k]}px"><img src="${img(k)}" alt="${esc(D.P[k])}"><figcaption>${esc(D.P[k])}</figcaption></figure>`;
const todo = s => `<ol class="todo">${s.map(([t, p]) => `<li><div>${rich(t)}</div>${p ? pic(p) : ''}</li>`).join('')}</ol>`;
const warn = w => w ? `<p class="warn"><b>${L.warn}</b>${esc(w)}</p>` : '';
const links = l => l && l.length ? `<p class="links">${l.map(([t, u]) => `<a href="${SITE + u}" target="_blank" rel="noopener">${L.manual}${esc(t)}</a>`).join('')}</p>` : '';
const opt = (t, label, o = {}) => `<button type="button" class="opt ${o.cls || ''}${o.p ? ' card' : ''}" data-to="${esc(t)}" data-a="${esc(o.a || label)}">${o.p ? `<img src="${img(o.p)}" alt="">` : ''}<span>${esc(label)}${o.sm ? `<small>${esc(o.sm)}</small>` : ''}</span></button>`;
const opts = (list, skip, at) => `<div class="opts${list.some(x => x.includes('<img')) ? ' cards' : ''}">${list.join('')}${skip ? opt(to(at, skip), L.unsure, {cls: 'dim'}) : ''}</div>`;

const body = (v, at) => {
  const h = `<h2 tabindex="-1">${esc(title(v))}</h2>`;
  if (v.k === 'start') {
    return `<form class="find" id="ff" role="search"><div><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="m10.5 10.5 3.6 3.6"/></svg><input id="fi" type="search" maxlength="200" autocomplete="off" enterkeyhint="search" aria-label="${L.find}" placeholder="${L.find}" value="${esc(typed)}"></div><p>${L.intro}</p></form><p class="sr" id="fs" role="status"></p><div id="found"></div>
      <section class="pick"><h2 tabindex="-1">${L.pick}</h2><p class="hint">${L.pick2}</p>${opts(D.S.map(s => opt(s.id + '/' + Object.keys(s.q)[0], s.n, {p: s.p})))}</section>`;
  }
  if (v.k === 'q' || v.k === 'codes') {
    const top = h + (v.h ? `<p class="hint">${rich(v.h)}</p>` : '') + (v.p.length ? `<div class="pics">${v.p.map(pic).join('')}</div>` : '');
    if (v.k === 'q') return top + opts(v.a.map((a, i) => opt(typeof a.t === 'string' ? to(at, a.t) : at + '/' + i, a.l, {p: a.p})), v.skip, at);
    return top + `<form id="cf"><input id="ci" autocomplete="off" autocapitalize="characters" placeholder="${v.only ? L.eg2 : L.eg1}" aria-label="${L.code}"><button type="submit">${L.enter}</button></form><p class="err" id="ce" role="alert"></p>` + (v.only ? '' : `<p class="ask">${L.or}</p>` + opts(D.C.map((g, i) => opt(typeof g[3] === 'string' ? g[3].slice(3) : i === RANGE ? 'which/' + i : 'group/' + i, g[0], {sm: g[2]})), v.skip, at));
  }
  if (v.k === 'which') return h + opts(v.g[1].map(c => opt('code/' + c, c, {sm: (D.T[c][1].match(L.joint) || [''])[0]})));
  if (v.k === 'fix') return `<p class="kind">${L.fix}</p>${h}${v.code ? `<p class="code"><b>${esc(v.code[0])}</b> ${esc(v.code[2])}</p>` : ''}${warn(v.w)}${todo(v.st)}${links(v.l)}
      <p class="ask">${L.solved}</p>` + opts([opt('ok', L.yes, {cls: 'ok'}), opt(to(at, v.nx), L.no)]);
  if (v.k === 'info') return `<p class="kind">${L.info}</p>${h}${warn(v.w)}${todo(v.st)}${links(v.l)}<p class="ask">${L.next}</p>` + opts(v.b.map(([l, x], i) => opt(to(at, x), l, {cls: x === 'fin' ? 'ok' : ''})));
  const home = `<div class="opts"><button type="button" class="opt" data-home>${L.home}</button></div>`;
  if (v.k === 'ok' || v.k === 'fin') return h + `<p class="hint">${L.other}</p>` + home;
  const btn = `<a class="go" href="${esc(DEALER)}" target="_blank" rel="noopener" title="${L.tab}">${L.dealer}</a>`;
  return `${h}<p class="hint">${v.k === 'call' ? L.call + esc(v.n) : L.attach}</p>
    <p class="links"><button type="button" class="lk" data-guide="log">${L.log}</button><button type="button" class="lk" data-guide="plate">${L.plate}</button></p>
    <div class="copy"><h3>${L.copy1}</h3><p class="hint">${L.copy2}</p>
    <div class="acts"><button type="button" class="go" data-copy>${L.copy}</button>${btn}</div><p class="copied" id="copied" role="status"></p><p class="after">${L.after}</p><pre id="talk" tabindex="0" aria-label="${L.copy3}">${esc(talk())}</pre></div>` + home;
};

/* 증상 검색: 미리 써 둔 표현(D.F.e)과 겹치는 정도로 가까운 단계를 찾는다. 국문은 두 글자씩, 영문은 단어로 비교한다 */
let typed = '';
const F = D.F, rx = s => new RegExp(s, 'g'), SYN = F.s.map(([a, b]) => [rx(a), b]), CUT = rx(F.c), STOP = rx(F.t);
const KO = L.lang === 'ko', END = L.lang === 'es' ? w => w.replace(/(?:es|s|o|a)$/, '').slice(0, 6) : L.lang === 'de' ? w => w.replace(/(?:en|er|es|em|e|n|s)$/, '').slice(0, 7) : w => w.replace(/(?:ing|ed|es|s|e)$/, '').replace(/([bdgmnprt])\1$/, '$1'); // 단어 끝 맞추기. 스페인어는 끝이 많이 바뀌어 앞 여섯 글자만, 독일어는 앞 일곱 글자만 본다
const flat = !KO ? q => { // 영문·스페인어·독일어: 단어를 띄어 두고, 흔한 말은 빼고, 끝은 맞춘다. 스페인어·독일어는 á, ñ, ü 같은 부호도 떼고 ß는 ss로 본다
  const t = q.normalize(/es|de/.test(L.lang) ? 'NFKD' : 'NFKC').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/c\+\+/g, 'cpp').replace(CUT, ' ').replace(/['’]/g, '').replace(/[^0-9a-z]+/g, ' ');
  return SYN.reduce((t, [a, b]) => t.replace(a, b), ` ${t} `).replace(STOP, ' ').trim().split(/ +/).map(w => w.length > 3 ? END(w) : w).join(' ');
} : q => SYN.reduce((t, [a, b]) => t.replace(a, b), q.normalize('NFC').toLowerCase().replace(/c\+\+/g, 'cpp').replace(CUT, ' ').replace(/[^0-9a-z가-힣]+/g, '')).replace(STOP, '');
const bits = (t, n) => { const s = new Set(); for (let i = 0; i + n <= t.length; i++) s.add(t.slice(i, i + n)); return s; };
const index = gram => {
  const ex = F.e.map(e => e[3].map(x => gram(flat(x)))), n = ex.length, df = new Map();
  const doc = ex.map(xs => { const c = new Map(); xs.forEach(x => x.forEach(g => c.set(g, (c.get(g) || 0) + 1))); c.forEach((_, g) => df.set(g, (df.get(g) || 0) + 1)); return c; });
  const len = doc.map(c => [...c.values()].reduce((a, b) => a + b, 0)), avg = len.reduce((a, b) => a + b, 0) / n;
  const w = new Map([...df].map(([g, k]) => [g, Math.log(1 + (n - k + .5) / (k + .5))])), sum = l => l.reduce((a, g) => a + w.get(g), 0);
  const full = ex.map(xs => xs.map(x => sum([...x]) || 1)), most = Math.max(...w.values());
  return t => { const all = gram(t), q = [...all].filter(g => w.has(g)), has = new Set(q), whole = sum(q) + (all.size - q.length) * most || 1;
    return doc.map((c, i) => {
      const s = q.reduce((a, g) => { const f = c.get(g); return f ? a + w.get(g) * f * 1.9 / (f + .45 + .45 * len[i] / avg) : a; }, 0);
      const hit = s ? ex[i].map(x => sum([...x].filter(g => has.has(g)))) : [0];
      const m = Math.max(...hit.map((h, j) => h / full[i][j])), v = Math.max(...hit.map((h, j) => h / Math.min(full[i][j], whole))); // 가장 가까운 표현과 겹친 정도: m은 표현 기준, v는 짧은 쪽 기준
      return {e: F.e[i], s: s * (1 + m * m), m, v};
    }).sort((a, b) => b.s - a.s); };
};
const near = index(t => !KO ? new Set(t.split(' ').filter(Boolean)) : bits(t, 2)), loose = index(t => bits(t.normalize('NFD'), 3)); // loose: 오타가 있을 때 자음과 모음(영문은 글자)으로 풀어 다시 비교
const box = to => { const [a, b] = to.split('/'), i = a === 'code' ? D.C.findIndex(g => g[1].includes(b)) : -1; return a !== 'code' ? a : i < 0 ? to : 'g' + i; };
const card = e => ({to: e[0], n: e[1] || sym(e[0].split('/')[0]).n, p: e[2]});
const find = q => {
  const t = flat(q), C = [...new Set([...q.toUpperCase().matchAll(L.codeIn)].map(m => m[1] + m[2]))].filter(c => D.T[c]).slice(0, 2)
    .map(c => { const to = codeOf(c), e = F.e.find(e => box(e[0]) === box(to)); return {to, n: L.err(c), sm: D.T[c][0] || (D.T[c][1].match(/^.*?\.(?=\s|$)/) || [D.T[c][1]])[0].slice(0, 60), p: e ? e[2] : 'terminal'}; });
  let r = near(t), rough = false; if (r[0].m < .3 && r[0].v < .4) { const l = loose(t); if (l[0].v >= .45) { r = l; rough = true; } }
  const top = r[0], got = new Set(C.map(c => box(c.to))), off = top.s && top.e[0] === 'none'; // off: 도우미가 다루지 않는 주제에 가장 가깝다
  const [m, s] = off ? [.35, .4] : C.length ? [.4, .2] : [.2, .2];
  r = r.filter(x => x.s && x.e[0] !== 'none' && x.m >= m && x.s >= top.s * s && !got.has(box(x.e[0]))).map(x => card(x.e));
  const all = [...C, ...r].slice(0, 3);
  return {k: !all.length ? 'none' : C.length || !off && top.v >= (rough ? .6 : .4) ? 'ok' : 'weak', r: all};
};
const show = (f, q) => { // 고른 결과와 함께 고객이 쓴 문장도 대화 내용에 남긴다
  const say = `"${q}" (${L.typed}) → `;
  const h = f.k === 'none' ? L.none : f.k === 'weak' ? L.weak : L.this;
  const m = f.k === 'none' ? `<p class="hint">${L.more(SITE)}</p>` : '';
  $('#found').innerHTML = `<h3 tabindex="-1">${h}</h3>${m}` + opts([...f.r.map(x => opt(x.to, x.n, {p: x.p, sm: x.sm, a: say + x.n})), opt('ask', L.toTicket, {cls: 'dim', a: say + L.noMatch})]);
  $('#fs').textContent = f.r.length ? L.found(f.r.length) : h; fit();
};
const look = send => {
  const q = $('#fi').value.trim(); typed = q;
  if (flat(q).length < 2 && !/[AM]\d/i.test(q)) { $('#found').innerHTML = send && q ? `<p class="err">${L.detail}</p>` : ''; $('#fs').textContent = send && q ? L.detail : ''; return fit(); }
  show(find(q), q);
  if (send && $('#found h3')) $('#found h3').focus();
};

/* 대리점에 전달할 대화 내용 */
const plain = s => String(s || '').replace(/\[\[\w+\|(.+?)\]\]/g, '$1');
const talk = () => {
  const out = [L.talk, L.date + new Date().toLocaleString(L.locale, {dateStyle: 'medium', timeStyle: 'short'}), ''];
  const one = (v, a) => {
    if (v.k === 'fix' || v.k === 'info') {
      if (v.code) out.push(`[${L.code}] ${v.code[0]}: ${v.code[2]}`);
      out.push(`${v.k === 'fix' ? L.tFix : L.tInfo} ${plain(v.c)}`, ...v.st.map(([s], i) => `  ${i + 1}. ${plain(s)}`));
    } else if (v.k === 'call') { if (v.code) out.push(`[${L.code}] ${v.code[0]}: ${v.code[2]}`); out.push(L.tCause + plain(v.c)); }
    else out.push('Q. ' + title(v));
    if (a) out.push((v.k === 'fix' ? L.tRes : v.k === 'info' ? '→ ' : 'A. ') + a);
    out.push('');
  };
  for (const x of st.chain) one(view(x.at), x.a);
  const last = view(st.cur); if (last.k === 'call') one(last);
  out.push(...L.tInfoList);
  return out.join('\n');
};
const copyTalk = async () => {
  const text = $('#talk').textContent; let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {}
  if (!ok) { // http 주소에서는 위 방법을 쓸 수 없어 예전 방식으로 복사한다
    const x = document.createElement('textarea'); x.value = text; x.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(x); x.select();
    try { ok = document.execCommand('copy'); } catch (e) {} x.remove();
  }
  if (!ok) { const g = document.createRange(); g.selectNodeContents($('#talk')); getSelection().removeAllRanges(); getSelection().addRange(g); }
  $('#copied').style.color = ok ? '' : 'var(--red)';
  $('#copied').textContent = ok ? L.copied : L.notCopied;
};

/* 진행 표시: 지나온 단계를 위쪽에 고정해 보여 준다. FAQ 페이지에 넣었을 때는 바깥 페이지의 #faq-steps에 그린다 */
const BAR = EM && parent.document.getElementById('faq-steps') || $('#steps');
// 색은 사이트 값(--vp-c-…)을 쓰고, 따로 열었을 때만 뒤의 값을 쓴다
const BAR_CSS = `<style>
.fs{display:flex;align-items:center;gap:12px;height:50px;border-bottom:1px solid var(--vp-c-divider,#dce1e6);background:var(--vp-c-bg,#fff);font-size:14px;line-height:20px;color:var(--vp-c-text-1,#3c3c43)}
.fs-n{flex:none;font-weight:700}.fs-l{flex:1;min-width:0;display:flex;align-items:center;gap:4px;overflow-x:auto;scrollbar-width:none;height:100%;padding:0 3px}.fs-l::-webkit-scrollbar{display:none}
.fs button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.fs-s{flex:0 1 auto;min-width:34px;display:flex;align-items:center;gap:7px;min-height:40px;padding:0 6px;border-radius:6px;white-space:nowrap}.fs-s span{min-width:0;max-width:190px;overflow:hidden;text-overflow:ellipsis}
.fs-s b{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;line-height:1;background:var(--vp-c-default-soft,#e9ecef);color:inherit}
.fs button.fs-s:hover{background:var(--vp-c-brand-soft,#fdeae8)}.fs button.fs-s:hover span{text-decoration:underline;text-underline-offset:3px}
.fs-s.on{font-weight:700;flex-shrink:.5;min-width:96px}.fs-s.on b{background:var(--vp-c-brand-1,#e43c2f);color:#fff}.fs-s.on span{max-width:300px}
.fs-l i{flex:none;width:6px;height:6px;border:solid #8b8b93;border-width:0 1.5px 1.5px 0;transform:rotate(-45deg)}
.fs .fs-r{flex:none;min-height:36px;padding:0 12px;border:1px solid var(--vp-c-border,#c3cad1);border-radius:6px;font-weight:600}.fs .fs-r:hover{border-color:currentColor}
.fs :focus-visible{outline:3px solid #2467d6;outline-offset:-2px}
.fs-s.sh{flex-shrink:0}.many .fs-n{display:none}.many .fs-s{padding:0 4px;gap:6px}.many .fs-s.on span{max-width:150px}
@media(max-width:640px){.fs{gap:8px}.many .fs-s.on{min-width:32px}.many .fs-s.on span{display:none}.fs-n,.fs button.fs-s span{display:none}.fs-l{gap:1px}.fs-s{min-width:32px;padding:0 5px}.fs-l i{width:5px;height:5px}}
</style>`;
const steps = v => {
  const n = st.chain.length; if (!n) return BAR.innerHTML = '';
  BAR.innerHTML = BAR_CSS + `<nav class="fs${n > 3 ? ' many' : ''}" aria-label="${L.steps}"><span class="fs-n">${L.step(n + 1)}</span><div class="fs-l">` + st.chain.map((x, i) => { const q = title(view(x.at)), a = x.a.split(' → ').pop(); return `<button type="button" class="fs-s${a.length < 5 ? ' sh' : ''}" data-re="${i}" title="${esc(q + '\n→ ' + x.a + '\n\n' + L.back)}" aria-label="${L.step(i + 1)} ${esc(q)}, ${L.answer}: ${esc(x.a)} ${L.back}"><b>${i + 1}</b><span>${esc(a)}</span></button><i></i>`; }).join('')
    + `<span class="fs-s on" aria-current="step" title="${esc(title(v))}"><b>${n + 1}</b><span>${esc(plain(title(v)))}</span></span></div><button type="button" class="fs-r" data-home>${L.restart}</button></nav>`;
  const l = BAR.querySelector('.fs-l'); l.scrollLeft = l.scrollWidth;
};
const under = () => (parseFloat(getComputedStyle(BAR).top) || 0) + BAR.offsetHeight; // 위쪽에 고정된 부분이 끝나는 자리

/* 그리기: 지나온 단계는 한 줄로 접고, 다음 질문을 그 아래에 잇는다 */
const draw = move => {
  const v = view(st.cur), cls = v.k === 'ok' || v.k === 'fin' ? 'end' : v.k === 'call' || v.k === 'ticket' ? 'tk' : 'cur';
  app.innerHTML = st.chain.map((x, i) => `<section class="node old"><p class="q">${esc(title(view(x.at)))}</p><div class="sel"><span>${esc(x.a)}</span><button type="button" data-re="${i}" aria-label="${esc(title(view(x.at)))} ${L.back}">${L.back}</button></div></section>`).join('')
    + `<section class="node ${cls}${v.k === 'start' ? ' start' : ''}" id="now">${st.chain.length ? `<button type="button" class="back" data-re="${st.chain.length - 1}"><span aria-hidden="true">←</span>${L.prev}</button>` : ''}${body(v, st.cur)}</section>`;
  steps(v);
  if (v.k === 'start') { let w; $('#ff').onsubmit = e => { e.preventDefault(); look(true); }; $('#fi').oninput = () => { clearTimeout(w); w = setTimeout(look, 160); }; if (typed) look(); }
  if (v.k === 'codes') $('#cf').onsubmit = e => {
    e.preventDefault(); let c = $('#ci').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (/^\d+$/.test(c)) c = 'A' + c; if (c.startsWith('HCT')) c = 'HCT'; c = c.replace(/^([AM])0+(?=\d)/, '$1');
    if (D.T[c]) go(codeOf(c), c); else $('#ce').textContent = L.noCode;
  };
  if (!move) return fit();
  $('#now h2').focus({preventScroll: true});
  rise(st.chain.length ? $('#now') : null);
};
const rise = el => { // 그 자리가 화면 위쪽에 오게 한다. FAQ 페이지에 넣었을 때는 바깥 페이지를 움직인다(위쪽에 고정된 메뉴와 진행 표시만큼 띄운다)
  fit(); const y = el ? el.getBoundingClientRect().top + scrollY : 0;
  OUT.scrollTo({top: EM ? EM.getBoundingClientRect().top + OUT.scrollY + y - under() - 18 : y - under() - 18, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
};
const fit = () => { if (EM) EM.style.height = Math.ceil(document.body.getBoundingClientRect().height) + 'px'; };
const save = push => { try { history[push ? 'pushState' : 'replaceState'](st, '', location.pathname + location.search + (st.cur === 'start' ? '' : st.chain[1] || !sym(st.cur.split('/')[0]) ? location.hash : '#' + st.cur.split('/')[0])); } catch (e) {} };
const go = (cur, a) => { st = {chain: [...st.chain, {at: st.cur, a}], cur}; save(true); draw(true); };
const rewind = i => { st = {chain: st.chain.slice(0, i), cur: st.chain[i].at}; save(true); draw(true); };

const openDlg = (t, html) => { dlg.innerHTML = `<div class="dh"><span id="dt">${esc(t)}</span><button type="button" data-close>${L.close}</button></div><div class="db">${html}</div>`; const y = EM && EM.getBoundingClientRect().top, m = EM && Math.max(10, under() + 10 - y); if (EM) { dlg.style.margin = m + 'px auto auto'; dlg.style.maxHeight = Math.max(360, OUT.innerHeight - y - m - 16) + 'px'; } if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; if (EM) EM.style.minHeight = m + dlg.offsetHeight + 16 + 'px'; }; // 넣은 창에서는 지금 보이는 자리에 열고, 창이 짧으면 그동안만 늘린다
dlg.onclose = () => { if (EM) EM.style.minHeight = ''; };
const hit = e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('home' in d) { typed = ''; return rewind(0); }
  if ('close' in d) return dlg.close();
  if ('copy' in d) return copyTalk();
  if (d.guide) { const g = D.U[d.guide]; return openDlg(g.t, warn(g.w) + todo(g.s) + (g.n ? `<p class="hint">${esc(g.n)}</p>` : '')); }
  if (d.re) return rewind(+d.re);
  if (d.to === 'start') return rewind(0);
  if (d.to) return go(d.to, d.a);
};
document.addEventListener('click', hit); if (BAR.ownerDocument !== document) BAR.onclick = hit;
onpopstate = e => { if (e.state && e.state.cur) { st = e.state; if (dlg.open) dlg.close(); draw(true); } };

if (EM) { // 사이트의 글꼴과 다크 모드를 따라감
  const site = parent.document, root = document.documentElement, dark = () => root.classList.toggle('dark', site.documentElement.classList.contains('dark'));
  dark(); new MutationObserver(dark).observe(site.documentElement, {attributes: true, attributeFilter: ['class']});
  const faces = []; for (const s of site.styleSheets) try { for (const r of s.cssRules) if (r.type === 5 && /Pretendard/.test(r.cssText)) faces.push(r.cssText.replace(/url\("([^"]+)"\)/g, (_, u) => `url("${new URL(u, s.href || parent.location.href)}")`)); } catch (e) {}
  document.head.append(Object.assign(document.createElement('style'), {textContent: faces.join('\n')}));
}
if (EM) { document.documentElement.classList.add('em'); new ResizeObserver(fit).observe(document.body); document.addEventListener('load', fit, true); }
const open = h => { // 주소 끝에 #io-signal, #no-boot-hdmi, #code-a132 처럼 붙이면 그 단계부터 시작
  const slug = x => x.toLowerCase().replace(/[^a-z0-9]+/g, '-'), k = slug(h.slice(1)), c = (k.match(/^code-(\w+)$/) || [''])[1]?.toUpperCase();
  if (c && D.T[c]) return {a: L.err(c), cur: codeOf(c)};
  for (const s of D.S) for (const [i, q] of Object.keys(s.q).entries()) {
    if (!i && k === s.id) return {a: s.n, cur: s.id + '/' + q};
    if (k === slug(s.id + '/' + q)) return {a: s.n + (i ? ' > ' + title(s.q[q]) : ''), cur: s.id + '/' + q};
  }
};
const s0 = open(HASH);
const jump = h => { const s = open(h); if (s || h.length < 2) { typed = ''; st = s ? {chain: [{at: 'start', a: s.a}], cur: s.cur} : {chain: [], cur: 'start'}; save(true); draw(false); } };
if (EM) { const hop = () => jump(OUT.location.hash); OUT.addEventListener('hashchange', hop); addEventListener('pagehide', () => { OUT.removeEventListener('hashchange', hop); BAR.innerHTML = ''; }); } // 같은 페이지에서 주소만 바뀔 때
if (history.state && history.state.cur) st = history.state;
else { if (s0) st = {chain: [{at: 'start', a: s0.a}], cur: s0.cur}; save(false); }
draw(false);
window.__flow = {D, codeOf, find, flat, near, open: jump, get st() { return st; }, set st(v) { st = v; draw(false); }};
}
