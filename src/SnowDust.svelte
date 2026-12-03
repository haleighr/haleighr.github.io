<script>
  /** Snow pile on the header that gets brushed away by the mouse and slowly refills. */
  const N = 80
  const MAX = 22
  const base = Array.from({ length: N }, (_, i) =>
    Math.max(6, 13 + 5 * Math.sin(i * 0.35) + 3 * Math.sin(i * 0.9 + 1)),
  )
  let heights = $state([...base])
  let puffs = $state([])
  let id = 0
  let last = 0

  let path = $derived(
    `M0,${MAX} ` + heights.map((h, i) => `L${(i / (N - 1)) * N},${MAX - h}`).join(' ') + ` L${N},${MAX} Z`,
  )

  function dust(e) {
    const now = performance.now()
    if (now - last < 40) return
    last = now
    const width = e.currentTarget.clientWidth
    const x = e.offsetX
    const center = Math.round((x / width) * (N - 1))
    let removed = 0
    for (let i = center - 3; i <= center + 3; i++) {
      if (i < 0 || i >= N) continue
      const take = Math.min(heights[i], 2.5 - Math.abs(i - center) * 0.6)
      if (take > 0) {
        heights[i] -= take
        removed += take
      }
    }
    if (removed < 0.5) return
    const top = 26 - 2 - heights[center]
    for (let i = 0; i < 4; i++) {
      const puff = {
        id: id++,
        x,
        top,
        size: 3 + Math.random() * 4,
        dx: (Math.random() - 0.5) * 60 + e.movementX * 2,
        dy: 30 + Math.random() * 50,
        up: -10 - Math.random() * 15,
      }
      puffs.push(puff)
      setTimeout(() => (puffs = puffs.filter((p) => p.id !== puff.id)), 900)
    }
  }

  $effect(() => {
    const timer = setInterval(() => {
      for (let i = 0; i < N; i++) {
        if (heights[i] < base[i]) heights[i] = Math.min(base[i], heights[i] + 0.15)
      }
    }, 200)
    return () => clearInterval(timer)
  })
</script>

<div class="dust-zone" onpointermove={dust} aria-hidden="true">
  <svg viewBox="0 0 {N} {MAX}" preserveAspectRatio="none">
    <path d={path} />
  </svg>
  {#each puffs as p (p.id)}
    <span style="left:{p.x}px; top:{p.top}px; width:{p.size}px; height:{p.size}px; --dx:{p.dx}px; --dy:{p.dy}px; --up:{p.up}px"></span>
  {/each}
</div>

<style>
  .dust-zone {
    position: absolute;
    top: -16px;
    left: -3px;
    right: -3px;
    height: 26px;
    z-index: 1;
  }
  svg {
    position: absolute;
    bottom: 2px;
    left: 0;
    width: 100%;
    height: 22px;
    pointer-events: none;
    filter: drop-shadow(0 -1px 1px #9bb4d4);
  }
  path {
    fill: #fff;
    stroke: #fff;
    stroke-width: 2;
    stroke-linejoin: round;
  }
  span {
    position: absolute;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 2px #9bb4d4;
    pointer-events: none;
    animation: puff 0.9s ease-in forwards;
  }
  @keyframes puff {
    40% {
      transform: translate(calc(var(--dx) * 0.5), var(--up));
    }
    to {
      transform: translate(var(--dx), var(--dy));
      opacity: 0;
    }
  }
</style>
