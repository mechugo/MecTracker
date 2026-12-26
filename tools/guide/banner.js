// Gera o banner do topo do README (docs/images/<en|pt>/banner.png): cena desenhada + botão de rastrear com o mouse clicando.
// Uso: node banner.js <logo em alta .png> <pasta docs/images>   (PW_CHANNEL=chrome usa o Chrome do PC)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs'); 
const [logo, outDir] = process.argv.slice(2);
const T = {
  en: { h: 'Make text follow<br>anything.', sub: 'Plugin for <b>Premiere Pro 2026</b>', li: ['Follow an object or stabilize the shot', 'Position, rotation and scale', 'Several clips at once', 'Claude can run it for you (MCP)', 'Free, for Windows and Mac'], tag: 'Follow me', btn: 'Track' },
  pt: { h: 'Faça o texto seguir<br>qualquer coisa.', sub: 'Plugin para <b>Premiere Pro 2026</b>', li: ['Siga um objeto ou estabilize o vídeo', 'Posição, rotação e escala', 'Vários clipes de uma vez', 'O Claude pode usar por você (MCP)', 'Grátis, para Windows e Mac'], tag: 'Me siga', btn: 'Rastrear' },
};
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
// caminho do balão (curva de Bézier) e os keyframes em cima dele
const P = [[84, 452], [170, 290], [300, 440], [474, 226]];
const at = (t) => [0, 1].map((k) => (1 - t) ** 3 * P[0][k] + 3 * (1 - t) ** 2 * t * P[1][k] + 3 * (1 - t) * t * t * P[2][k] + t ** 3 * P[3][k]);
const keys = Array.from({ length: 11 }, (_, i) => at(i / 11)).map(([x, y], i) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" transform="rotate(45 ${x} ${y})" fill="#fff" opacity="${(0.35 + i * 0.06).toFixed(2)}"/>`).join('');
const balloon = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">
  <path d="M-17 44 L-9 66 M17 44 L9 66" stroke="#3a2a3f" stroke-width="2"/><rect x="-11" y="65" width="22" height="15" rx="3" fill="#5a3b32"/>
  <path d="M0 -56 C38 -56 54 -28 50 -2 C46 22 26 36 17 46 L-17 46 C-26 36 -46 22 -50 -2 C-54 -28 -38 -56 0 -56Z" fill="#ff5a4e"/>
  <path d="M0 -56 C20 -52 25 -28 23 -2 C21 20 12 36 8 46 L-8 46 C-12 36 -21 20 -23 -2 C-25 -28 -20 -52 0 -56Z" fill="#ffe9d2"/>
  <path d="M0 -56 C38 -56 54 -28 50 -2 C46 22 26 36 17 46 L9 46 C30 20 38 -20 0 -56Z" fill="#000" opacity=".12"/></g>`;
const sky = [[0, 96, 44], [40, 142, 38], [74, 110, 52], [122, 178, 36], [154, 126, 50], [200, 92, 46], [242, 158, 40], [278, 120, 54], [328, 196, 38], [362, 134, 48], [406, 104, 52], [454, 168, 40], [490, 122, 46], [536, 184, 42], [578, 138, 50], [628, 100, 40], [668, 160, 44], [712, 118, 40]]
  .map(([x, h, w]) => `<rect x="${x}" y="${600 - h}" width="${w + 1}" height="${h}"/>`).join('');
const windows = [[52, 474], [66, 494], [134, 440], [150, 440], [134, 462], [150, 484], [256, 460], [270, 482], [340, 422], [354, 444], [340, 488], [376, 486], [396, 508], [92, 516], [214, 524], [300, 512], [548, 434], [562, 456], [548, 478], [592, 482], [682, 458], [696, 480]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="9" rx="1"/>`).join('');
const [bx, by] = P[3];
const scene = (t) => `<svg viewBox="0 0 746 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a63"/><stop offset=".45" stop-color="#6a5a92"/><stop offset=".75" stop-color="#e58a66"/><stop offset="1" stop-color="#ffc56b"/></linearGradient></defs>
  <rect width="746" height="600" fill="url(#s)"/><circle cx="238" cy="455" r="56" fill="#ffd977"/>
  <g fill="#2a2140">${sky}</g><g fill="#ffd98a" opacity=".55">${windows}</g>
  <path d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".75"/>${keys}
  ${balloon(at(0.42)[0], at(0.42)[1], 0.72, 0.28)}${balloon(bx, by, 1.05, 1)}
  <rect x="${bx - 66}" y="${by - 70}" width="132" height="164" rx="3" fill="#0a84ff" fill-opacity=".10" stroke="#0a84ff" stroke-width="3"/>
  ${[[-66, -70], [66, -70], [-66, 94], [66, 94]].map(([x, y]) => `<circle cx="${bx + x}" cy="${by + y}" r="6" fill="#fff" stroke="#0a84ff" stroke-width="2.5"/>`).join('')}
  <text x="${bx}" y="${by - 102}" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="46" fill="#ffe600" stroke="#1c1300" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${t.tag}</text></svg>`;
(async () => {
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
  for (const lang of ['en', 'pt']) {
    const t = T[lang], q = await b.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2 });
    await q.setContent(`<!DOCTYPE html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}
      body{width:1280px;height:640px;overflow:hidden;position:relative;font-family:Inter,Arial;color:#f5f5f7;background:radial-gradient(900px 620px at 78% 30%,#0b2350 0,#0a1226 45%,#08090d 100%)}
      .txt{position:absolute;left:64px;top:0;height:640px;width:470px;display:flex;flex-direction:column;justify-content:center}
      .brand{display:flex;align-items:center;gap:20px;margin-bottom:36px} .pr{width:92px;height:92px;flex:none;border-radius:20px;background:#00005b;box-shadow:0 0 0 1px rgba(153,153,255,.35),0 12px 34px rgba(60,60,255,.35);color:#99f;font-weight:700;font-size:50px;letter-spacing:-1.5px;display:flex;align-items:center;justify-content:center} .logo{width:262px;display:block;margin:0 0 9px -4px} .sub{font-size:21px;color:#c3c8d4} .sub b{color:#fff;font-weight:600} h1{font-size:${lang === 'pt' ? 48 : 54}px;line-height:1.08;letter-spacing:-1.6px;font-weight:700;margin-bottom:26px;white-space:nowrap} ul{list-style:none;padding:0} li{font-size:21.5px;line-height:1.25;color:#d5d9e2;margin-bottom:13px;display:flex;align-items:center;gap:13px;white-space:nowrap} li svg{flex:none}
      .scene{position:absolute;left:560px;top:56px;width:656px;height:528px;border-radius:16px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.55)} .scene svg{width:100%;height:100%;display:block}
      .btn{position:absolute;left:816px;top:462px;width:336px;padding-right:44px;height:88px;border-radius:22px;background:linear-gradient(#2b97ff,#0a7cf5);color:#fff;font-weight:700;font-size:37px;letter-spacing:-.4px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 7px rgba(10,132,255,.28),0 20px 50px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.35)}
      .cur{position:absolute;left:1068px;top:486px;width:150px;height:150px;overflow:visible}</style>
      <div class="txt"><div class="brand"><div class="pr">Pr</div><div><img class="logo" src="${b64(logo)}"><div class="sub">${t.sub}</div></div></div><h1>${t.h}</h1><ul>${t.li.map((x) => `<li><svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#0a84ff"/><path d="M7 12.4l3.4 3.4L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>${x}</li>`).join('')}</ul></div>
      <div class="scene">${scene(t)}</div><div class="btn">${t.btn}</div>
      <svg class="cur" viewBox="0 0 150 150"><circle cx="40" cy="36" r="27" fill="#fff" opacity=".22"/><circle cx="40" cy="36" r="40" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/>
      <path d="M40 34 L40 113 L58 96 L71 126 L87 119 L74 90 L99 90 Z" fill="#fff" stroke="#10131a" stroke-width="5" stroke-linejoin="round" style="filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))"/></svg>`);
    await q.waitForTimeout(300);
    await q.screenshot({ path: path.join(outDir, lang, 'banner.png') }); console.log('ok', lang);
    await q.close();
  }
  await b.close();
})();
