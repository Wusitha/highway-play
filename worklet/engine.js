// Engine voice: one pressure pulse per firing cylinder, shaped by exhaust and body resonances. Electric motors use rotor-order tones.
class Eng extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [['rpm', 800], ['load', 0], ['vol', 0], ['inside', 0]].map(([name, defaultValue]) => ({ name, defaultValue, minValue: 0, maxValue: 20000, automationRate: 'k-rate' })); }
  constructor() { super(); this.c = { cyl: 4, ev: false, turbo: false, ex: .4, red: 6500, big: 0 }; this.ph = 0; this.k = 0; this.e = 0; this.n = 0; this.r = 800; this.l = 0; this.v = 0; this.t = 0; this.tb = 0; this.bq = []; this.wp = 0; this.a = []; this.lp = 0; this.port.onmessage = e => { this.c = e.data; this.tune(); }; this.tune(); }
  tune() { const c = this.c, b = c.big, f = b ? [[68, 2.2, 1.2], [150, 2, .9], [420, 1.6, .5], [1300, 1.2, .18]] : c.cyl === 1 ? [[120, 1.6, 1], [330, 2, .9], [900, 2, .6], [2600, 1.4, .3]] : c.cyl <= 3 ? [[92, 1.8, 1], [240, 2, .8], [620, 1.8, .45], [1900, 1.4, .18]] : c.cyl >= 6 ? [[78, 1.6, 1], [210, 1.8, .95], [560, 1.8, .7], [1700, 1.6, .32]] : [[86, 1.7, 1], [225, 2, .85], [590, 1.8, .55], [1800, 1.5, .24]]; this.bq = f.map(([fr, q, g]) => { const w = 2 * Math.PI * fr / sampleRate, al = Math.sin(w) / (2 * q), a0 = 1 + al; return { b0: al / a0, a1: -2 * Math.cos(w) / a0, a2: (1 - al) / a0, g, x1: 0, x2: 0, y1: 0, y2: 0 }; }); const m = Math.max(1, c.cyl); this.a = Array.from({ length: m }, (_, i) => 1 + (c.cyl === 4 && c.ex > .7 ? [.32, -.22, -.18, .2][i % 4] : c.cyl === 8 ? [.2, -.2, .12, -.1, .16, -.2, .1, -.08][i % 8] : ((i * 37) % 11 - 5) * .02)); }
  process(_, o, P) {
    const out = o[0][0]; if (!out) return true; const c = this.c, sr = sampleRate, R = P.rpm[0], L = P.load[0], V = P.vol[0], I = P.inside[0]; if (V < .0005 && this.v < .0005) { out.fill(0); return true; }
    for (let i = 0; i < out.length; i++) {
      this.r += (R - this.r) * .0016; this.l += (L - this.l) * .0009; this.v += (V - this.v) * .001; const r = this.r, l = this.l; this.t++; const nz = Math.random() * 2 - 1; let y = 0;
      if (c.ev) { this.ph += r / 60 / sr; if (this.ph > 1e4) this.ph -= 1e4; const p = this.ph * 6.28318; const q = Math.min(1, r / 1500); y = (Math.sin(p * 8) * .10 + Math.sin(p * 24) * .045 * (1 + l) + Math.sin(p * 48 + Math.sin(p) * .4) * .02) * q * (.35 + l) + Math.sin(p * 2) * .06 * q; this.lp += (nz - this.lp) * .02; y += this.lp * .05 * q; out[i] = y * this.v; continue; }
      const f = r / 120 * c.cyl; this.ph += f / sr; if (this.ph >= 1) { this.ph -= 1; this.k = (this.k + 1) % this.a.length; this.e = this.a[this.k] * (1 + (Math.random() - .5) * (.10 + .10 * (1 - Math.min(1, r / 2500)))); }
      const ph = this.ph, w = .16 + .1 * (1 - l), pulse = ph < w ? Math.sin(ph / w * 3.14159) : -.28 * Math.exp(-(ph - w) * 7); const g = .22 + .78 * l; this.n += (nz - this.n) * .32; let x = pulse * this.e * g + this.n * (.05 + .16 * l) * (ph < .4 ? 1 : .4);
      for (const b of this.bq) { const z = b.b0 * (x - b.x2) - b.a1 * b.y1 - b.a2 * b.y2; b.x2 = b.x1; b.x1 = x; b.y2 = b.y1; b.y1 = z; y += z * b.g; } const hi = Math.min(1, r / c.red); y = y * 1.5 + x * (.05 + .22 * l * hi) * (c.ex + .3); y = Math.tanh(y * (1.1 + c.ex * 1.5 * l));
      if (c.big) { y += this.n * .05 * (Math.sin(ph * 6.28318) + 1) * .6; } this.wp += r / 60 / sr * (c.big ? 9 : 14); if (this.wp > 1) this.wp -= 1; y += Math.sin(this.wp * 6.28318) * .012 * hi; if (c.turbo) { this.tb += ((l * hi) - this.tb) * .00004; const tw = (3200 + 6500 * this.tb) / sr; this.tp = ((this.tp || 0) + tw) % 1; y += Math.sin(this.tp * 6.28318) * this.tb * .03 + nz * this.tb * .02; }
      this.lp += (y - this.lp) * (1 - .82 * I); out[i] = this.lp * this.v * (.5 + .5 * hi + .3 * l);
    } return true;
  }
}
registerProcessor('eng', Eng);
