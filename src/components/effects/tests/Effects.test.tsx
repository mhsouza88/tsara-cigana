import { fireEvent, screen, waitFor } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { renderApp, button, closeDialog } from '@/app/tests/renderApp'

it('persists optional effects and keeps shuffling usable without audio support', async () => {
  await renderApp()
  fireEvent.load(screen.getByAltText(/Aurora at/))
  fireEvent.click(button(/Effects/))
  fireEvent.click(screen.getByLabelText('Star cursor'))
  expect(
    screen.getByLabelText('Reduce animations (system setting)'),
  ).toHaveProperty('disabled', true)
  expect(localStorage.getItem('tsara.sound')).toBe('true')
  expect(document.body.classList.contains('starry')).toBe(true)
  await closeDialog()
  await waitFor(() =>
    expect(button('Shuffle').hasAttribute('disabled')).toBe(false),
  )
  fireEvent.click(button('Shuffle'))
  await waitFor(() =>
    expect(button('Reveal card 1').hasAttribute('disabled')).toBe(false),
  )
  fireEvent.click(button(/Effects/))
  expect(await screen.findByRole('alert')).toBeTruthy()
})

it('starts silent, handles failed downloads, retries and stops on page hide', async () => {
  const start = vi.fn()
  const stop = vi.fn()
  const source = { start, stop, connect: (gain: GainNode) => gain, loop: false }
  const gain = {
    connect: vi.fn(),
    gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
  }
  vi.stubGlobal(
    'AudioContext',
    class {
      currentTime = 0
      resume = vi.fn()
      createBufferSource = () => source
      createGain = () => gain
      decodeAudioData = vi.fn().mockResolvedValue({})
    },
  )
  const fetchMusic = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 404 }))
    .mockResolvedValue(new Response('audio'))
  vi.stubGlobal('fetch', fetchMusic)
  await renderApp('/study')
  fireEvent.click(button(/Effects/))
  const music = screen.getByLabelText('Background music') as HTMLInputElement
  expect(music.checked).toBe(false)
  expect(fetchMusic).not.toHaveBeenCalled()
  fireEvent.click(music)
  expect(await screen.findByRole('alert')).toBeTruthy()
  expect(music.checked).toBe(false)
  fireEvent.click(music)
  await waitFor(() => expect(start).toHaveBeenCalledOnce())
  expect(screen.queryByRole('alert')).toBeNull()
  expect(source.loop).toBe(true)
  fireEvent.click(music)
  expect(stop).toHaveBeenCalledOnce()
  fireEvent.click(music)
  await waitFor(() => expect(start).toHaveBeenCalledTimes(2))
  expect(fetchMusic).toHaveBeenCalledTimes(2)
  fireEvent(window, new Event('pagehide'))
  expect(stop).toHaveBeenCalledTimes(2)
  expect(music.checked).toBe(false)
})

it('enables motion and shuffle sound by default and saves independent choices', async () => {
  await renderApp('/study', false)
  fireEvent.click(button(/Effects/))
  const motion = screen.getByLabelText('Reduce animations')
  const sound = screen.getByLabelText('Shuffle sound')
  expect(motion).toHaveProperty('checked', false)
  expect(sound).toHaveProperty('checked', true)
  expect(screen.getByLabelText('Star cursor')).toHaveProperty('checked', false)
  expect(screen.getByLabelText('Background music')).toHaveProperty(
    'checked',
    false,
  )
  fireEvent.click(motion)
  expect(document.body.classList.contains('reduced-motion')).toBe(true)
  expect(sound).toHaveProperty('checked', true)
  fireEvent.click(sound)
  expect(localStorage.getItem('tsara.sound')).toBe('false')
  expect(localStorage.getItem('tsara.reduceMotion')).toBe('true')
})
