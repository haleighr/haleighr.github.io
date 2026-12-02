<script>
  import { LISTENBRAINZ_USER } from './config.js'

  const api = `https://api.listenbrainz.org/1/user/${LISTENBRAINZ_USER}`
  let track = $state(null)

  /** Fetch the current or most recent track from ListenBrainz. */
  async function load() {
    try {
      const now = (await (await fetch(`${api}/playing-now`)).json()).payload.listens[0]
      const last = now ?? (await (await fetch(`${api}/listens?count=1`)).json()).payload.listens[0]
      const t = last.track_metadata
      const release = t.mbid_mapping?.caa_release_mbid
      track = {
        name: t.track_name,
        artist: t.artist_name,
        art: release ? `https://coverartarchive.org/release/${release}/front-250` : null,
        url: `https://listenbrainz.org/user/${LISTENBRAINZ_USER}/`,
        playing: !!now,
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
