// The last thing before the speakers: a look-ahead limiter. It sees a peak 2.7 ms early and has turned down by the time the peak arrives, so nothing clips and nothing crackles.
// It also guesses the level between samples, which is what a converter really puts out. Left and right move together, so the picture does not swing.
class Limit extends AudioWorkletProcessor {
  constructor(o) { super(); const p = o.processorOptions ?? {}; this.c = p.ceiling ?? .84; const n = this.n = Math.max(16, Math.round((p.look ?? .0027) * sampleRate)); this.x = [new Float32Array(n), new Float32Array(n)]; this.g = new Float32Array(n).fill(1); this.sum = n; this.q = new Float64Array(2 * n + 4); this.qi = new Float64Array(2 * n + 4); this.h = 0; this.t = 0; this.i = 0; this.k = 0; this.rel = 1; this.r = 1 - Math.exp(-1 / ((p.release ?? .11) * sampleRate)); this.o = [[0, 0, 0], [0, 0, 0]]; this.min = 1; this.f = 0; this.bad = 0; }
  process(I, O) {
    const a = I[0][0], b = I[0][1] ?? a, y = O[0], n = this.n, Q = this.q, QI = this.qi, m = Q.length, c = this.c; if (!y[0]) return true; const X = this.x, [oa, ob] = this.o; let no = false;
    for (let j = 0; j < y[0].length; j++) {
      let u = a ? a[j] : 0, v = b ? b[j] : 0; if (!(Math.abs(u) < 1e4 && Math.abs(v) < 1e4)) { u = v = 0; no = true; } let p = Math.max(Math.abs(u), Math.abs(v), Math.abs((9 * (oa[1] + oa[0]) - oa[2] - u) / 16), Math.abs((9 * (ob[1] + ob[0]) - ob[2] - v) / 16)); oa[2] = oa[1]; oa[1] = oa[0]; oa[0] = u; ob[2] = ob[1]; ob[1] = ob[0]; ob[0] = v;
      const want = p > c ? c / p : 1; /* lowest gain needed in the window just ahead */ this.k++; while (this.h !== this.t && Q[(this.t - 1 + m) % m] >= want) this.t = (this.t - 1 + m) % m; Q[this.t] = want; QI[this.t] = this.k; this.t = (this.t + 1) % m; while (QI[this.h] <= this.k - n) this.h = (this.h + 1) % m;
      const lo = Q[this.h]; this.rel = lo < this.rel ? lo : this.rel + (lo - this.rel) * this.r; const i = this.i; this.sum += this.rel - this.g[i]; this.g[i] = this.rel; const g = Math.min(1, this.sum / n); if (g < this.min) this.min = g;
      y[0][j] = X[0][i] * g; if (y[1]) y[1][j] = X[1][i] * g; X[0][i] = u; X[1][i] = v; this.i = i + 1 === n ? 0 : i + 1;
    }
    /* one bad value inside a filter silences it for ever; after a fifth of a second of that the page builds the sound again (src/audio/health.ts) */ this.bad = no ? this.bad + 1 : 0; if (this.bad === 75) this.port.postMessage('bad');
    if (++this.f % 1024 === 0) { this.sum = 0; for (const g of this.g) this.sum += g; this.port.postMessage(this.min); this.min = 1; } return true;
  }
}
registerProcessor('limit', Limit);
