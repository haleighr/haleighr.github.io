<script>
  /** Falling snowflakes over the whole page. */
  const flakes = Array.from({ length: 50 }, () => ({
    left: Math.random() * 100,
    size: 0.6 + Math.random() * 1,
    duration: 8 + Math.random() * 10,
    delay: -Math.random() * 18,
    drift: (Math.random() - 0.5) * 80,
  }))
</script>

<div class="snow" aria-hidden="true">
  {#each flakes as f}
    <span
      style="left:{f.left}%; font-size:{f.size}rem; animation-duration:{f.duration}s; animation-delay:{f.delay}s; --drift:{f.drift}px"
    >❄</span>
  {/each}
</div>

<style>
  .snow {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 5;
  }
  span {
    position: absolute;
    top: -2rem;
    color: #fff;
    text-shadow: 0 0 2px #7a9cc6;
    animation: fall linear infinite;
  }
  @keyframes fall {
    to {
      transform: translate(var(--drift), 105vh) rotate(360deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .snow {
      display: none;
    }
  }
</style>
