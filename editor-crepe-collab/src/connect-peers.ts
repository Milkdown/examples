import {
  applyAwarenessUpdate,
  type Awareness,
  encodeAwarenessUpdate,
} from 'y-protocols/awareness'
import { applyUpdate, type Doc, encodeStateAsUpdate } from 'yjs'

interface Peer {
  doc: Doc
  awareness: Awareness
}

interface AwarenessChange {
  added: number[]
  updated: number[]
  removed: number[]
}

const REMOTE = 'remote'

const send = (from: Peer, to: Peer) => {
  applyUpdate(to.doc, encodeStateAsUpdate(from.doc), REMOTE)
  from.doc.on('update', (update: Uint8Array, origin: unknown) => {
    // Do not send an update back to the peer that it came from.
    if (origin !== REMOTE) applyUpdate(to.doc, update, REMOTE)
  })

  const sendAwareness = (clients: number[]) =>
    applyAwarenessUpdate(
      to.awareness,
      encodeAwarenessUpdate(from.awareness, clients),
      REMOTE
    )
  sendAwareness([from.awareness.clientID])
  from.awareness.on(
    'update',
    ({ added, updated, removed }: AwarenessChange, origin: unknown) => {
      if (origin !== REMOTE) sendAwareness([...added, ...updated, ...removed])
    }
  )
}

// Connect two documents on the same page. It does the work of a network
// provider, so the example needs no server.
export const connectPeers = (a: Peer, b: Peer) => {
  send(a, b)
  send(b, a)
}
