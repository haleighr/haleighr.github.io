<script>
  import { initializeApp } from 'firebase/app'
  import { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp } from 'firebase/firestore'
  import { firebaseConfig } from './config.js'

  const db = getFirestore(initializeApp(firebaseConfig))
  const entries = collection(db, 'guestbook')

  let list = $state([])
  let name = $state('')
  let message = $state('')
  let trap = $state('')
  let sent = $state(false)

  $effect(() => onSnapshot(query(entries, orderBy('createdAt', 'desc'), limit(25)), (snap) => {
    list = snap.docs.map((d) => d.data())
  }))

  /** Add a guestbook entry, ignoring bots that fill the hidden field. */
  async function sign(e) {
    e.preventDefault()
    if (trap || !name.trim() || !message.trim()) return
    await addDoc(entries, { name: name.trim(), message: message.trim(), createdAt: serverTimestamp() })
    name = ''
    message = ''
    sent = true
  }
</script>

<div class="box guestbook">
  <div class="box-title">Guestbook</div>
  <div class="entries">
    {#each list as g}
      <p><b>{g.name}:</b> {g.message}</p>
    {:else}
      <p>Be the first to sign!</p>
    {/each}
  </div>
  <form onsubmit={sign}>
    <input bind:value={name} placeholder="name" maxlength="30" />
    <textarea bind:value={message} placeholder="say hi :)" maxlength="200" rows="2"></textarea>
    <input class="trap" bind:value={trap} tabindex="-1" autocomplete="off" aria-hidden="true" />
    <button class="theme-toggle" type="submit">{sent ? 'Thanks!' : 'Sign'}</button>
  </form>
</div>
