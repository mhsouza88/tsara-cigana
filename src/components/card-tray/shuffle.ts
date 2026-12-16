export async function animateShuffle(tray: HTMLElement) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const cards = Array.from(tray.querySelectorAll('button'))
  if (motion.matches || typeof cards[0]?.animate !== 'function') return

  const animations = cards.map((card, index) => {
    const center = tray.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2
    const height =
      tray.clientHeight / 2 - card.offsetTop - card.offsetHeight / 2
    const side = index % 2 === 0 ? -1 : 1
    const position = (x: number, y: number, rotation = 0) =>
      `translate(${x}px, ${y + height}px) rotate(${rotation}deg)`
    return card.animate(
      [
        { offset: 0, transform: position(center + index * 1.4, -index * 1.1) },
        {
          offset: 0.27,
          transform: position(
            center + side * card.offsetWidth * 0.56,
            -5,
            side * 9,
          ),
        },
        {
          offset: 0.49 + index * 0.045,
          transform: position(center + index * 1.4, -index * 1.1),
        },
        { offset: 1, transform: getComputedStyle(card).transform },
      ],
      { duration: 950, easing: 'ease-in-out' },
    )
  })
  const cancel = () => animations.forEach((animation) => animation.cancel())
  motion.addEventListener('change', cancel, { once: true })
  try {
    await Promise.allSettled(animations.map((animation) => animation.finished))
  } finally {
    motion.removeEventListener('change', cancel)
  }
}
