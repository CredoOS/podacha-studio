const { mkdirSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')

const sampleRate = 24000
const tau = 2 * Math.PI
const frequency = (midi) => 440 * 2 ** ((midi - 69) / 12)
const smooth = (fraction) => {
  const x = Math.max(0, Math.min(1, fraction))
  return x * x * (3 - 2 * x)
}

function add(samples, start, duration, level, voice) {
  const first = Math.round(start * sampleRate)
  const length = Math.min(samples.length - first, Math.round(duration * sampleRate))
  for (let i = 0; i < length; i++) {
    const time = i / sampleRate
    const release = smooth((duration - time) / 0.09)
    samples[first + i] += level * voice(time) * release
  }
}

function pad(pitch) {
  const angular = tau * frequency(pitch)
  return (time) => {
    const phase = angular * time
    const breath = 0.88 + 0.12 * Math.sin(tau * 0.42 * time - 0.8)
    return (
      smooth(time / 0.38) *
      breath *
      (0.54 * Math.sin(phase) +
        0.28 * Math.sin(phase * 1.003) +
        0.12 * Math.sin(phase * 2 - 0.8) +
        0.06 * Math.sin(phase * 3.004))
    )
  }
}

function bell(pitch, decay) {
  const angular = tau * frequency(pitch)
  return (time) => {
    const phase = angular * time
    const body = Math.sin(phase + 0.8 * Math.exp(-time * 4) * Math.sin(phase * 2))
    const shimmer = Math.exp(-time * 5) * Math.sin(phase * 2.73)
    return smooth(time / 0.012) * Math.exp(-time * decay) * (0.78 * body + 0.22 * shimmer)
  }
}

function depth(samples) {
  const chords = [
    [0, 3.35, [45, 52, 60, 67]],
    [2.4, 3.7, [41, 48, 57, 64]],
    [4.6, 2, [45, 52, 59, 64]],
  ]
  for (const [time, duration, chord] of chords) {
    for (const [index, pitch] of chord.entries()) {
      add(samples, time + index * 0.062, duration - index * 0.062, 0.14 - index * 0.022, pad(pitch))
    }
  }
  for (const [time, pitch] of [
    [0.38, 64],
    [1.18, 67],
    [2.06, 71],
    [3.05, 69],
    [4.03, 64],
    [5.06, 64],
  ]) {
    add(samples, time, 1.54, 0.17, bell(pitch, 2.6))
    add(samples, time + 0.23, 1.3, 0.032, bell(pitch, 2.8))
  }
}

function glass(samples) {
  add(samples, 0.16, 5.84, 0.075, pad(52))
  add(samples, 1.28, 4.6, 0.05, pad(59))
  const notes = [
    [0.07, 76],
    [0.39, 83],
    [0.78, 87],
    [1.12, 90],
    [1.62, 85],
    [2.02, 78],
    [2.3, 83],
    [2.69, 92],
    [3.16, 90],
    [3.6, 87],
    [3.86, 85],
    [4.21, 83],
    [4.73, 78],
    [5.07, 83],
    [5.47, 76],
  ]
  for (const [index, [time, pitch]] of notes.entries()) {
    add(samples, time, 1.24, index % 4 === 0 ? 0.35 : 0.26, bell(pitch, 3.3))
    add(samples, time + 0.17, 1.12, 0.065, bell(pitch, 3.4))
    add(samples, time + 0.37, 1, 0.03, bell(pitch, 3.6))
  }
}

function bass(pitch) {
  const angular = tau * frequency(pitch)
  return (time) => {
    const phase = angular * time
    const harmonics = Math.exp(-time * 6) * (0.28 * Math.sin(phase * 2) + 0.12 * Math.sin(phase * 3))
    return smooth(time / 0.018) * Math.exp(-time * 2.8) * (0.64 * Math.sin(phase) + harmonics)
  }
}

function pulse(samples) {
  const beat = 0.375
  let seed = 9375
  let low = 0
  const kick = (time) =>
    smooth(time / 0.006) *
    Math.exp(-time * 12) *
    Math.sin(tau * (52 * time + 2.65 * (1 - Math.exp(-time * 39))))
  const hat = (time) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const noise = seed / 0x80000000 - 1
    low += 0.32 * (noise - low)
    return smooth(time / 0.004) * Math.exp(-time * 24) * (noise - low)
  }
  for (const step of [0, 2, 4, 6, 8, 10, 12, 14]) {
    add(samples, step * beat, 0.34, 0.81, kick)
    add(samples, (step + 1.02) * beat, 0.17, 0.091, hat)
  }
  const riff = [
    [0.35, 48],
    [1.13, 48],
    [2.42, 55],
    [3.45, 51],
    [4.36, 48],
    [5.46, 46],
    [6.45, 55],
    [7.28, 53],
    [8.36, 48],
    [9.58, 60],
    [10.47, 58],
    [11.36, 55],
    [12.42, 48],
    [13.52, 46],
    [14.43, 48],
  ]
  for (const [step, pitch] of riff) {
    add(samples, step * beat, 0.42, 0.43, bass(pitch))
  }
  for (const [step, pitch] of [
    [1.87, 67],
    [3.84, 70],
    [6.23, 72],
    [9.83, 75],
    [11.78, 74],
    [13.91, 67],
  ]) {
    add(samples, step * beat, 0.76, 0.13, bell(pitch, 4.6))
    add(samples, (step + 0.77) * beat, 0.65, 0.056, bell(pitch, 4.6))
  }
}

function wav(duration, arrange) {
  const samples = new Float64Array(Math.round(duration * sampleRate))
  arrange(samples)
  let peak = 0
  let squares = 0
  for (let i = 0; i < samples.length; i++) {
    const time = i / sampleRate
    samples[i] *= smooth(time / 0.009) * smooth((duration - time) / 0.26)
    peak = Math.max(peak, Math.abs(samples[i]))
    squares += samples[i] ** 2
  }
  const rms = Math.sqrt(squares / samples.length)
  const gain = Math.min(0.78 / peak, 0.155 / rms)

  const output = Buffer.alloc(44 + samples.length * 2)
  output.write('RIFF', 0)
  output.writeUInt32LE(output.length - 8, 4)
  output.write('WAVEfmt ', 8)
  output.writeUInt32LE(16, 16)
  output.writeUInt16LE(1, 20)
  output.writeUInt16LE(1, 22)
  output.writeUInt32LE(sampleRate, 24)
  output.writeUInt32LE(sampleRate * 2, 28)
  output.writeUInt16LE(2, 32)
  output.writeUInt16LE(16, 34)
  output.write('data', 36)
  output.writeUInt32LE(samples.length * 2, 40)
  for (let i = 0; i < samples.length; i++) {
    output.writeInt16LE(Math.round(samples[i] * gain * 32767), 44 + i * 2)
  }
  return output
}

const directory = process.argv[2]
if (!directory) throw new Error('Usage: node portfolio/generate-audio.cjs <asset-directory>')
mkdirSync(directory, { recursive: true })
const fragments = [
  [6.6, depth],
  [6.6, glass],
  [6.1, pulse],
]
fragments.forEach(([duration, arrange], i) => {
  writeFileSync(join(directory, 'oberton-' + (i + 1) + '.wav'), wav(duration, arrange))
})
