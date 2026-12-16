let context: AudioContext | undefined
let music: AudioBufferSourceNode | undefined
let buffer: AudioBuffer | undefined
let generation = 0
async function audioContext() {
  context ??= new AudioContext()
  await context.resume()
  return context
}
export function stopMusic() {
  generation++
  music?.stop()
  music = undefined
}
export async function playMusic() {
  const id = ++generation
  const audio = await audioContext()
  if (!buffer) {
    const response = await fetch(
      import.meta.env.BASE_URL + 'art/luar-de-veludo.wav',
    )
    if (!response.ok) throw Error('Music unavailable')
    buffer = await audio.decodeAudioData(await response.arrayBuffer())
  }
  if (id !== generation) return
  music = audio.createBufferSource()
  music.buffer = buffer
  music.loop = true
  const gain = audio.createGain()
  gain.gain.setValueAtTime(0, audio.currentTime)
  gain.gain.linearRampToValueAtTime(0.29, audio.currentTime + 0.55)
  music.connect(gain).connect(audio.destination)
  music.start()
}
export async function rustle() {
  const audio = await audioContext()
  const start = audio.currentTime
  for (let i = 0; i < 14; i++) {
    const time = start + i * 0.036 + (i > 6 ? 0.076 : 0)
    const length = 0.04 + Math.random() * 0.035
    const noise = audio.createBuffer(
      1,
      Math.floor(audio.sampleRate * length),
      audio.sampleRate,
    )
    const samples = noise.getChannelData(0)
    for (let n = 0; n < samples.length; n++) samples[n] = Math.random() * 2 - 1
    const source = audio.createBufferSource()
    source.buffer = noise
    const filter = audio.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1150 + Math.random() * 1800
    filter.Q.value = 0.8
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(0.075, time + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + length)
    source.connect(filter).connect(gain).connect(audio.destination)
    source.start(time)
  }
}
