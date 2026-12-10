// nitan.fa.fan live avatar preview. A hand port of KidHead / Kid (arms "hug") / Plush from
// scripts/video/codeanim/src/nitan/avatar.tsx, so the parent sees the same child the film will draw. Keep in step.
(function () {
  const SKIN = ['#F7DCC6', '#EBC39F', '#D29C72', '#A46B47'], SKIN_DK = ['#E9BFA2', '#D7A57E', '#B98056', '#875437'];
  const HAIR = { black: '#2B2433', brown: '#5B3B2C' };
  const PJ = { sky: '#8EC3EC', pink: '#F3A9C2', sun: '#F5CE68', mint: '#93D7BD', lilac: '#BBA8EA' };
  const INK = '#2A2340';
  const PALC = { elephant: ['#A9BBD6', '#8EA2C2'], rabbit: ['#F4E8DC', '#E2CDBB'], cat: ['#F2AE6B', '#DD8E4C'], bear: ['#B98559', '#9C6B43'], dog: ['#E0BD92', '#C59C6C'], dino: ['#8FCF86', '#6DB466'] };
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const ch = (x) => Math.round(Math.max(0, Math.min(255, k < 0 ? x * (1 + k) : x + (255 - x) * k))); return '#' + ((ch(n >> 16) << 16) | (ch((n >> 8) & 255) << 8) | ch(n & 255)).toString(16).padStart(6, '0'); };
  const star5 = (R, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ',' + (Math.sin(a) * rr).toFixed(1); } return d + 'Z'; };

  function head(look) {
    const R = 80, sk = SKIN[look.skin], skd = SKIN_DK[look.skin], hc = HAIR[look.hairColor], hd = shade(hc, 0.18);
    let back = '';
    if (look.hair === 'bob') back = `<path d="M${-R - 8},-10 C${-R - 14},60 ${-R + 6},98 ${-R + 30},96 L${R - 30},96 C${R - 6},98 ${R + 14},60 ${R + 8},-10 Z" fill="${hc}"/>`;
    if (look.hair === 'long') back = `<path d="M${-R - 8},-10 C${-R - 22},90 ${-R - 6},170 ${-R + 26},178 L${R - 26},178 C${R + 6},170 ${R + 22},90 ${R + 8},-10 Z" fill="${hc}"/>`;
    if (look.hair === 'pigtails') back = `<g fill="${hc}"><circle cx="${-R - 22}" cy="26" r="34"/><circle cx="${R + 22}" cy="26" r="34"/><path d="M${-R - 30},60 q-14,40 6,64 q4,-36 18,-54 Z"/><path d="M${R + 30},60 q14,40 -6,64 q-4,-36 -18,-54 Z"/></g>`;
    if (look.hair === 'curly') { back = `<g fill="${hc}">`; [-1, 1].forEach((s) => [0, 1, 2].forEach((i) => { back += `<circle cx="${s * (R + 4 - i * 2)}" cy="${-6 + i * 30}" r="24"/>`; })); back += '</g>'; }
    if (look.hair === 'bun') back = `<g fill="${hc}"><circle cx="0" cy="${-R - 22}" r="34"/><circle cx="0" cy="${-R - 22}" r="34" fill="none" stroke="${hd}" stroke-width="4" opacity=".5"/></g>`;
    const cap = `M${-R - 4},6 C${-R - 6},-70 -40,${-R - 14} 0,${-R - 12} C40,${-R - 14} ${R + 6},-70 ${R + 4},6`;
    let front;
    if (look.hair === 'short') front = `<path d="${cap} C${R - 4},-22 ${R - 22},-40 ${R - 40},-44 C30,-30 10,-50 -6,-36 C-22,-50 -50,-36 -60,-46 C${-R + 12},-40 ${-R + 2},-22 ${-R - 4},6 Z" fill="${hc}"/>`;
    else if (look.hair === 'curly') { front = `<g fill="${hc}"><path d="${cap} Z"/>`; [-60, -30, 0, 30, 60].forEach((x) => { front += `<circle cx="${x}" cy="${-58 + Math.abs(x) * 0.25}" r="24"/>`; }); front += '</g>'; }
    else front = `<path d="${cap} C${R - 6},-26 ${R - 18},-34 ${R - 26},-34 L${-R + 26},-34 C${-R + 18},-34 ${-R + 6},-26 ${-R - 4},6 Z" fill="${hc}"/>`;
    const ties = look.hair === 'pigtails' ? `<g fill="#F25F7A"><circle cx="${-R - 2}" cy="44" r="9"/><circle cx="${R + 2}" cy="44" r="9"/></g>` : '';
    const eye = (x) => `<g><ellipse cx="${x}" cy="10" rx="10.2" ry="12.5" fill="${INK}"/><circle cx="${x + 4}" cy="5" r="4.2" fill="#fff"/><circle cx="${x - 3}" cy="14" r="1.8" fill="#fff" opacity=".8"/></g>`;
    const glasses = look.glasses ? `<g stroke="#4B3F63" stroke-width="5" fill="rgba(255,255,255,.12)"><circle cx="-30" cy="10" r="22"/><circle cx="30" cy="10" r="22"/><path d="M-8,10 q8,-8 16,0" fill="none"/></g>` : '';
    return back + `<circle cx="${-R + 2}" cy="14" r="15" fill="${skd}"/><circle cx="${R - 2}" cy="14" r="15" fill="${skd}"/><ellipse cx="0" cy="4" rx="${R}" ry="${R - 2}" fill="${sk}"/>` +
      `<ellipse cx="-42" cy="34" rx="16" ry="10" fill="#F2848C" opacity=".32"/><ellipse cx="42" cy="34" rx="16" ry="10" fill="#F2848C" opacity=".32"/>` + eye(-30) + eye(30) +
      `<path d="M-3,26 q3,4 6,0" stroke="${skd}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-16,38 q16,16 32,0" stroke="#8A3B4A" stroke-width="5.5" fill="#B5505F" stroke-linecap="round"/>` + front + ties + glasses;
  }

  function plush(kind) {
    const [c, d] = PALC[kind] || PALC.elephant;
    let ear = '';
    if (kind === 'elephant') ear = `<g fill="${d}"><ellipse cx="-62" cy="-4" rx="40" ry="46"/><ellipse cx="62" cy="-4" rx="40" ry="46"/><ellipse cx="-60" cy="-2" rx="26" ry="32" fill="#E7B5C4" opacity=".6"/><ellipse cx="60" cy="-2" rx="26" ry="32" fill="#E7B5C4" opacity=".6"/></g>`;
    if (kind === 'rabbit') ear = `<ellipse cx="-22" cy="-86" rx="16" ry="50" fill="${c}"/><ellipse cx="22" cy="-86" rx="16" ry="50" fill="${c}"/><ellipse cx="-22" cy="-82" rx="8" ry="36" fill="#F3B6C4"/><ellipse cx="22" cy="-82" rx="8" ry="36" fill="#F3B6C4"/>`;
    if (kind === 'cat') ear = `<g fill="${c}"><path d="M-50,-26 L-40,-78 L-10,-46 Z"/><path d="M50,-26 L40,-78 L10,-46 Z"/></g><path d="M-42,-36 L-37,-62 L-22,-46 Z" fill="#F3B6C4"/><path d="M42,-36 L37,-62 L22,-46 Z" fill="#F3B6C4"/>`;
    if (kind === 'bear') ear = `<circle cx="-42" cy="-44" r="22" fill="${c}"/><circle cx="42" cy="-44" r="22" fill="${c}"/><circle cx="-42" cy="-44" r="11" fill="${d}"/><circle cx="42" cy="-44" r="11" fill="${d}"/>`;
    if (kind === 'dog') ear = `<g fill="${d}"><ellipse cx="-54" cy="4" rx="20" ry="40" transform="rotate(16 -54 4)"/><ellipse cx="54" cy="4" rx="20" ry="40" transform="rotate(-16 54 4)"/></g>`;
    if (kind === 'dino') { ear = `<g fill="${d}">`; [-36, -12, 12, 36].forEach((x) => { ear += `<path d="M${x - 12},-46 L${x},${-74 + Math.abs(x) * 0.3} L${x + 12},-46 Z"/>`; }); ear += '</g>'; }
    let face = `<g fill="${INK}"><circle cx="-18" cy="0" r="8"/><circle cx="18" cy="0" r="8"/><circle cx="-15" cy="-3" r="2.6" fill="#fff"/><circle cx="21" cy="-3" r="2.6" fill="#fff"/></g>`;
    if (kind === 'elephant') face += `<path d="M-10,14 C-14,52 6,70 22,62 C10,56 6,40 10,14 Z" fill="${d}"/>`;
    if (kind === 'bear' || kind === 'dog') face += `<ellipse cx="0" cy="20" rx="22" ry="16" fill="#F6E4CF"/><ellipse cx="0" cy="14" rx="8" ry="6" fill="${INK}"/>`;
    if (kind === 'cat' || kind === 'rabbit') face += `<path d="M-5,14 L5,14 L0,20 Z" fill="#E77D93"/><path d="M0,20 q-6,8 -12,4 M0,20 q6,8 12,4" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (kind === 'dino') face += `<circle cx="-8" cy="24" r="3" fill="${INK}"/><circle cx="8" cy="24" r="3" fill="${INK}"/><path d="M-14,32 q14,8 28,0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    return (kind === 'dino' ? `<path d="M40,-40 Q110,-30 96,-4 Q70,-10 40,-12 Z" fill="${c}"/>` : '') +
      `<ellipse cx="0" cy="-46" rx="58" ry="50" fill="${c}"/><ellipse cx="0" cy="-36" rx="34" ry="30" fill="#fff" opacity=".28"/><ellipse cx="-40" cy="-8" rx="22" ry="14" fill="${d}"/><ellipse cx="40" cy="-8" rx="22" ry="14" fill="${d}"/>` +
      `<g transform="translate(0,-120)">${ear}<ellipse cx="0" cy="0" rx="56" ry="52" fill="${c}"/>${face}<ellipse cx="-30" cy="22" rx="10" ry="6" fill="#F2848C" opacity=".45"/><ellipse cx="30" cy="22" rx="10" ry="6" fill="#F2848C" opacity=".45"/></g>`;
  }

  function kid(look, pal) {
    const pj = PJ[look.pj], pjd = shade(pj, -0.16), sk = SKIN[look.skin];
    const body = `M-62,-226 Q0,-238 62,-226 L74,-112 Q0,-100 -74,-112 Z`;
    let pat = '';
    if (look.pattern === 'stars') [[-34, -190], [20, -170], [-10, -130], [40, -120], [-48, -150], [30, -210]].forEach(([x, y]) => { pat += `<path transform="translate(${x},${y}) scale(.5)" d="${star5(12, 5.5)}" fill="#FFF6D8"/>`; });
    if (look.pattern === 'stripes') for (let i = 0; i < 6; i++) pat += `<rect x="-80" y="${-232 + i * 26}" width="160" height="10" fill="#fff"/>`;
    if (look.pattern === 'dots') [[-36, -196], [8, -180], [44, -200], [-20, -150], [26, -140], [-46, -126], [50, -150]].forEach(([x, y]) => { pat += `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`; });
    const arm = (side) => { const sh = [side * 56, -214], a0 = -58, a1 = -128, r1 = a0 * Math.PI / 180, r2 = a1 * Math.PI / 180; const e = [sh[0] + side * Math.sin(r1) * 62, sh[1] + Math.cos(r1) * 62], h = [e[0] + side * Math.sin(r2) * 56, e[1] + Math.cos(r2) * 56]; return `<path d="M${sh[0]},${sh[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}" stroke="${pjd}" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${h[0]}" cy="${h[1]}" r="17" fill="${sk}"/>`; };
    return `<ellipse cx="0" cy="4" rx="86" ry="14" fill="#000" opacity=".16"/>` +
      `<path d="M-26,-120 L-28,-22" stroke="${pjd}" stroke-width="40" stroke-linecap="round"/><path d="M26,-120 L28,-22" stroke="${pjd}" stroke-width="40" stroke-linecap="round"/>` +
      `<ellipse cx="-30" cy="-6" rx="24" ry="13" fill="${sk}"/><ellipse cx="30" cy="-6" rx="24" ry="13" fill="${sk}"/>` +
      `<defs><clipPath id="pjc"><path d="${body}"/></clipPath></defs><path d="${body}" fill="${pj}"/><g clip-path="url(#pjc)" opacity=".5">${pat}</g>` +
      `<path d="M-22,-228 L0,-206 L22,-228" stroke="#fff" stroke-width="6" fill="none" opacity=".7" stroke-linejoin="round"/>` +
      arm(-1) + arm(1) + `<g transform="translate(0,-112) scale(.62)">${plush(pal)}</g>` +
      `<g transform="translate(0,-318)">${head(look)}</g>`;
  }

  // the little star (static) for the preview card
  const littleStar = `<g transform="translate(300,140) scale(.55)"><circle r="150" fill="#FFE9A6" opacity=".35"/><path d="${star5(60, 30)}" fill="#FFD45C" stroke="#E0A93E" stroke-width="5" stroke-linejoin="round"/><path d="M-17,4 q6,-8 12,0 M5,4 q6,-8 12,0" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M-7,15 q7,7 14,0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;

  window.nitanAvatarSVG = function (look, pal) {
    return `<svg viewBox="-200 -440 600 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวการ์ตูนของลูก">` +
      `<g transform="translate(40,0)">${kid(look, pal)}</g>${littleStar}</svg>`;
  };
})();
