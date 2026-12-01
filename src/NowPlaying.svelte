<script>
  import { LASTFM_USER, LASTFM_KEY } from './config.js'

  let track = $state(null)

  /** Fetch the most recent track from Last.fm. */
  async function load() {
    try {
      const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_KEY}&format=json&limit=1`
      const data = await (await fetch(url)).json()
      const t = data.recenttracks.track[0]
      track = {
        name: t.name,
        artist: t.artist['#text'],
        art: t.image.at(-1)['#text'],
        url: t.url,
        playing: t['@attr']?.nowplaying === 'true',
      }
    } catch {
      track = null
    }
  }

  $effect(() => {
    load()
    const id = setInterval(load, 30000)
    return () => clearInterval(id)
  })
</script>

<div class="box player">
  <div class="box-title">{track?.playing ? '♫ Now Playing' : '♫ Last Played'}</div>
  {#if track}
    <a class="player-body" href={track.url} target="_blank" rel="noreferrer">
      {#if track.art}<img src={track.art} alt="" />{/if}
      <div class="screen">
        <div class="scroll"><span>{track.artist} – {track.name}</span></div>
        <div class="viz" class:on={track.playing}>
          {#each Array(8) as _, i}<i style="animation-delay: -{i * 0.13}s"></i>{/each}
        </div>
      </div>
    </a>
  {:else}
    <div class="screen">*** no signal ***</div>
  {/if}
</div>
