// Getting a character: create one, take over one from another device, and the
// waiting screens while the GM decides.
import { useState } from 'react'
import { CLASSES } from '../../data/classes'
import { defaultName } from '../../data/gear'
import type { ClassId } from '../../logic/types'

export function CreateCharacter({
  onCreate,
  onClaimMode,
}: {
  onCreate: (cls: ClassId, name: string, fem: boolean) => void
  onClaimMode: () => void
}) {
  const [name, setName] = useState('')
  const [fem, setFem] = useState(false)
  return (
    <div className="solo">
      <div className="card">
        <h2>Create your character</h2>
        <label className="field">
          <span>Name (leave empty to use the name under your vocation)</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Character name" />
        </label>
        <h3>Vocation</h3>
        <div className="row" role="radiogroup" aria-label="Fighter">
          <span>Fighter:</span>
          <button role="radio" aria-checked={!fem} onClick={() => setFem(false)}>
            Male (Torvald)
          </button>
          <button role="radio" aria-checked={fem} onClick={() => setFem(true)}>
            Female (Valeria)
          </button>
        </div>
        <div className="cls">
          {(Object.entries(CLASSES) as [ClassId, (typeof CLASSES)[ClassId]][]).map(([k, v]) => (
            <button key={k} onClick={() => onCreate(k, name, fem)}>
              <b>{v.name}</b>
              <span className="lvl">{defaultName(k, fem)}</span>
              <small>{v.description}</small>
            </button>
          ))}
        </div>
        <h3>Played here before, on another device?</h3>
        <button onClick={onClaimMode}>I already have a character</button>
      </div>
    </div>
  )
}

export function ClaimForm({
  characters,
  onSend,
  onBack,
}: {
  characters: { id: string; name: string; cls: string; level: number }[]
  onSend: (who: string, target: string) => void
  onBack: () => void
}) {
  const [who, setWho] = useState('')
  const [target, setTarget] = useState(characters[0]?.id ?? '')
  return (
    <div className="solo">
      <div className="card">
        <h2>Take over your character</h2>
        <label className="field">
          <span>Your name (so the GM knows who is asking)</span>
          <input value={who} onChange={(e) => setWho(e.target.value)} maxLength={30} placeholder="e.g. Sam" />
        </label>
        <h3>Which character is yours?</h3>
        <div className="cls" role="radiogroup" aria-label="Characters">
          {characters.map((c) => (
            <button key={c.id} role="radio" aria-checked={target === c.id} onClick={() => setTarget(c.id)}>
              <b>
                {c.name} <span className="lvl">Lv {c.level}</span>
              </b>
              <small>{c.cls}</small>
            </button>
          ))}
        </div>
        <div className="row">
          <button className="pri" disabled={!characters.length} onClick={() => onSend(who, target)}>
            Ask the GM
          </button>
          <button onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  )
}

export function ClaimWait({ declined, target, onDismiss }: { declined: boolean; target: string; onDismiss: () => void }) {
  return (
    <div className="solo">
      <div className="card">
        <h2>{declined ? 'Request declined' : 'Waiting for the GM'}</h2>
        <p className="muted">
          {declined ? "The GM didn't approve linking this device." : `You asked to take over ${target}. This page updates by itself once the GM allows it.`}
        </p>
        {declined && <button onClick={onDismiss}>Back</button>}
      </div>
    </div>
  )
}

export function WaitApproval({ name, declined }: { name: string; declined: boolean }) {
  return (
    <div className="solo">
      <div className="card">
        <h2>{declined ? 'Request declined' : 'Waiting to be allowed to play'}</h2>
        <p className="muted">
          {declined
            ? "The GM hasn't approved this character. If that's a mistake, ask your GM. This page updates by itself if they allow you."
            : `Your Game Master needs to approve ${name} before you can join the table. This page updates by itself once you're in.`}
        </p>
      </div>
    </div>
  )
}
