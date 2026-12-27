/* Writing Room: three pretend students for a practice room, run by the teacher's own page so the live list and the playback can be tried on one computer.
   One writes steadily, one keeps leaving the page, one pastes a big chunk. */
(() => {
  const P = [
    { id: 'pretend-penelope', name: 'Penelope (pretend)', plan: 'In the Odyssey, Penelope shows that cunning is not only a quality of heroes at war. For three years she tells the suitors that she will marry when she has finished a shroud for Laertes, and every night she unpicks what she wove that day. The trick keeps the household of Odysseus together while he is away. It also shows how few choices she has, because she cannot simply tell the suitors to leave. Her test of the bed at the end proves that she is as careful as her husband.' },
    { id: 'pretend-paris', name: 'Paris (pretend)', away: [[9, 14, 'tab'], [32, 25, 'win']], plan: 'Paris is often blamed for the Trojan War because he took Helen from Sparta. In the Iliad he avoids Menelaus at first, and Hector tells him off in front of everyone. He then offers to fight Menelaus alone, which could have ended the war. Aphrodite carries him away before he can be killed, so the fighting goes on.' },
    { id: 'pretend-autolycus', name: 'Autolycus (pretend)', paste: 14, chunk: ' Autolycus, the grandfather of Odysseus, was famous among the Greeks for theft and for clever oaths, a gift that Hermes himself had given him.', plan: 'Odysseus comes from a family of tricksters. His grandfather named him after the anger he had caused. This helps to explain why lying comes so easily to him when he gets home to Ithaca.' }
  ];
  // Puts them in the room and lets them write until the clock stops. Returns a way to stop them.
  window.PretendClass = (db, base, S) => {
    let n = 0; const start = S.now(), key = () => String(Math.round(S.now())).padStart(14, '0') + String(n++ % 1000).padStart(3, '0');
    const K = P.map(p => ({ p, words: p.plan.split(/(?<= )/), i: 0, text: '', pend: [], leave: 0, wrote: 0, held: 0, st: { w: 0, a: 0, an: 0, at: 0, pn: 0, pc: 0, ty: 0, d: 0 }, began: 0, pasted: 0 }));
    K.forEach(k => db.set(`${base}/who/${k.p.id}`, { name: k.p.name, email: '', on: true }));
    const send = (k, ev) => { const u = { [`${base}/st/${k.p.id}`]: JSON.stringify(k.st) }; if (k.pend.length) { u[`${base}/text/${k.p.id}`] = k.text; u[`${base}/log/${k.p.id}/${key()}`] = JSON.stringify(k.pend); k.pend = []; } if (ev) u[`${base}/ev/${k.p.id}/${key()}`] = JSON.stringify(ev); db.update(u).catch(() => { }); };
    const step = () => { const c = S.clock(), t = S.now(); if (!c || !c.start || t > c.end) return;
      K.forEach((k, j) => {
        if (!k.began) { k.began = k.wrote = k.sent = t; send(k, { k: 'start', at: t }); }
        const sec = (t - k.began) / 1000, plan = (k.p.away || [])[k.leave];
        if (k.st.a) { if (S.locks && !S.lock(k.p.id) && !k.held) { k.held = 1; db.set(`${base}/lock/${k.p.id}`, Math.round(t)).catch(() => { }); } if (sec >= plan[0] + plan[1]) { const ms = t - k.st.a, at = k.st.a; k.st.a = 0; k.st.an++; k.st.at += ms; k.leave++; k.wrote = t; send(k, { k: 'away', why: plan[2], ms, at }); } return; }
        if (k.held) { if (S.lock(k.p.id)) { if (k.held === 1) k.held = t; return; } if (k.held > 1) k.began += t - k.held; k.held = 0; k.wrote = t; return; }   // waits to be let back in
        if (plan && sec >= plan[0]) { k.st.a = t; send(k); return; }
        if (k.p.paste && !k.pasted && sec >= k.p.paste) { k.pasted = 1; const x = k.p.chunk; k.pend.push([t, k.text.length, 0, x, 'p']); k.text += x + ' '; k.pend.push([t, k.text.length - 1, 0, ' ', '']); k.st.pn++; k.st.pc += x.length; k.st.ty = t; k.st.w = WR.words(k.text); send(k, { k: 'paste', how: 'paste', n: x.length, x, at: t }); }
        const pace = 420 + j * 130; let most = 8;
        while (k.i < k.words.length && k.wrote + pace <= t && most--) { k.wrote += pace; const w = k.words[k.i++]; k.pend.push([k.wrote, k.text.length, 0, w, '']); k.text += w; k.st.ty = t; k.st.w = WR.words(k.text); }
        if (t - k.sent > 1800 && k.pend.length) { k.sent = t; send(k); }
      }); };
    const iv = setInterval(step, 400); return () => clearInterval(iv);
  };
})();
