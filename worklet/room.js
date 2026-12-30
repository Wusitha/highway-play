// Concrete overhead, at toll gates and under bridges, for the web version. Four delay lines feed each other and lose their highs on the way, which is far less work for a phone than
// convolving with a recorded room. It sleeps while nothing comes in, and a value that is not a number empties it instead of staying in it for ever.
class Room extends AudioWorkletProcessor {
  constructor() { super(); const sr = sampleRate; this.N = [.0233, .0297, .0371, .0439].map(t => Math.round(t * sr)); this.d = this.N.map(n => new Float32Array(n)); this.g = this.N.map(n => Math.exp(-7.6 * n / sr)); this.p = [0, 0, 0, 0]; this.z = [0, 0, 0, 0]; this.E = new Float32Array(4096); this.e = 0; this.k = 1 - Math.exp(-2 * Math.PI * 5200 / sr); this.T = [.013, .021, .034, .047, .0161, .0241, .0371, .0501].map(t => Math.round(t * sr)); this.rest = 1e9; }
  clear() { for (const d of this.d) d.fill(0); this.z.fill(0); this.E.fill(0); this.rest = 1e9; }
  process(I, O) {
    const a = I[0][0], b = I[0][1] ?? a, [l, r] = O[0]; if (!l) return true; let live = false; if (a) for (let i = 0; i < a.length; i += 8) if (Math.abs(a[i]) + Math.abs(b[i]) > 1e-6) { live = true; break; } if (live) this.rest = 0; else if ((this.rest += l.length) > sampleRate * 1.6) return true; /* the outputs are silent already */
    const { d, p, z, g, N, E, T, k } = this, M = 4095;
    for (let i = 0; i < l.length; i++) {
      let x = a ? (a[i] + b[i]) * .5 : 0; if (!(Math.abs(x) < 100)) x = 0; const e = this.e = (this.e + 1) & M; E[e] = x; const w = E[(e - T[0]) & M];
      for (let j = 0; j < 4; j++) z[j] += (d[j][p[j]] * g[j] - z[j]) * k; const s = (z[0] + z[1] + z[2] + z[3]) * .5; for (let j = 0; j < 4; j++) { d[j][p[j]] = w + z[j] - s; if (++p[j] === N[j]) p[j] = 0; }
      l[i] = (z[0] - z[2]) * GAIN + (E[(e - T[0]) & M] * .5 - E[(e - T[1]) & M] * .4 + E[(e - T[2]) & M] * .32 + E[(e - T[3]) & M] * .25) * EARLY; r[i] = (z[1] - z[3]) * GAIN + (E[(e - T[4]) & M] * .5 - E[(e - T[5]) & M] * .4 + E[(e - T[6]) & M] * .32 + E[(e - T[7]) & M] * .25) * EARLY;
    }
    if (!Number.isFinite(l[l.length - 1] + r[r.length - 1])) { this.clear(); l.fill(0); r.fill(0); } return true;
  }
}
const GAIN = .36, EARLY = .5;
registerProcessor('room', Room);
