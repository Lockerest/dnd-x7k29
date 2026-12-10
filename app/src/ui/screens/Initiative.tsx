// The turn order card on the table: everyone's initiative roll, then whose turn it is.
// Same rows and buttons as the live page's initiative panel.
import { allRolled, unitOf, type Initiative } from '../../logic/initiative'
import type { Sheet } from '../../logic/sheet'
import { enemyHidden, grid, shownMapId, type Maps } from '../../logic/table'
import type { GameState, Tables } from '../../state/store'

export type InitiativeProps = {
  tables: Tables
  dm: boolean
  me: string
  gmMap: string | null
  actions: Pick<GameState, 'startInitiative' | 'rollInitiative' | 'rollMonsters' | 'beginCombat' | 'passTurn' | 'endCombat' | 'autoTurn' | 'setBoardSetting' | 'soloStep'>
}

const approved = (c: { ap?: unknown }) => c.ap !== false && c.ap !== 'no'

/** On a monster's turn: the GM can let the computer play it. */
function AutoButton({ tables, ini, onRun }: { tables: Tables; ini: Initiative; onRun: (id: string) => void }) {
  const u = ini.l[ini.t]
  const e = u && u.k[0] === 'e' ? tables.enemies[u.k.slice(2)] : undefined
  if (!e || !((e.hp as number) > 0)) return null
  return (
    <button className="pri" onClick={() => onRun(u!.k.slice(2))}>
      Run {e.name}'s turn
    </button>
  )
}

export function InitiativePanel({ tables, dm, me, gmMap, actions }: InitiativeProps) {
  const ini = tables.ini as Initiative | null
  const chars = tables.chars as Record<string, Sheet>
  if (!ini || !ini.l) {
    if (!dm) return null
    return (
      <div className="card sb">
        <h2>Initiative</h2>
        <div className="row mini">
          <button className="pri" onClick={() => void actions.startInitiative()}>
            Start initiative
          </button>
          <button onClick={() => void actions.setBoardSetting('mb', !tables.mb)}>Combat rules: {tables.mb ? "Defier's Rules" : 'classic'}</button>
          <button onClick={() => void actions.setBoardSetting('solo', !tables.solo)}>Solo mode: {tables.solo ? 'on' : 'off'}</button>
          <button onClick={() => void actions.setBoardSetting('p5', !tables.p5)}>Party: {tables.p5 ? '5 heroes (enemy HP +25%)' : '4 heroes'}</button>
        </div>
        {tables.solo && (
          <p className="note">
            Solo mode: you play every hero from this screen and the computer plays the monsters. Their turns run by themselves, each move shows what it does (bottom left: apply its effects by hand), and every hit on a hero
            asks you to react, with 12 seconds to choose.
          </p>
        )}
        <p className="note">Everyone rolls initiative first. Combat starts once all have rolled.</p>
        {tables.mb && (
          <p className="note">
            Defier's Rules: enemies don't roll; you describe the move and each hero dodges, parries or braces (against 10 + its attack bonus). Dodges cost 5, then 15, 25, 35... stamina until the hero's next turn.
            Parry 20, or 30 with a counter-attack. Brace is free: armour soaks 10 more and the hit can't push or knock them down. Armour soaks (AC - 10) x 5 of every hit. A hero's near miss grazes: miss by 1-2 = half damage, by 3-5 = the stat bonus.
          </p>
        )}
      </div>
    )
  }
  const rolling = ini.ph === 'roll'
  const mine = `c:${me}`
  const g = grid(tables.maps as Maps, shownMapId(tables.maps as Maps, tables.cur, dm, gmMap))
  const seers = Object.values(chars).filter(approved)
  return (
    <div className="card sb" aria-label="Turn order">
      <h2>{rolling ? 'Roll initiative' : `Turn order · Round ${ini.r}`}</h2>
      <ul className="rl">
        {ini.l.map((u, i) => {
          const t = unitOf(chars, tables.enemies, u.k)
          if (!t) return null
          const seen = dm || !t.e || (t.o.mx != null && !enemyHidden(g, seers, t.o))
          const cur = !rolling && i === ini.t
          const showValue = dm || u.k[0] === 'c'
          return (
            <li key={u.k} className={cur ? 'now' : undefined}>
              {cur ? '▶ ' : ''}
              {seen ? t.o.name : 'Unseen enemy'}{' '}
              {rolling ? (
                u.v == null ? (
                  <>
                    <span className="sub">waiting</span>{' '}
                    {(u.k === mine || dm) && (
                      <span className="mini">
                        <button onClick={() => void actions.rollInitiative(i)}>Roll</button>
                      </span>
                    )}
                  </>
                ) : (
                  <span className="sub">{showValue ? `(${u.v})` : '✓'}</span>
                )
              ) : (
                showValue && <span className="sub">({u.v})</span>
              )}
            </li>
          )
        })}
      </ul>
      {dm &&
        (rolling ? (
          <div className="row mini">
            <button onClick={() => void actions.rollMonsters()}>{tables.solo ? 'Roll everyone' : 'Roll enemies'}</button>
            <button className="pri" disabled={!allRolled(ini, chars, tables.enemies)} onClick={() => void actions.beginCombat()}>
              Begin combat
            </button>
            <button onClick={() => void actions.endCombat()}>Cancel</button>
          </div>
        ) : (
          <div className="row mini">
            <AutoButton tables={tables} ini={ini} onRun={(id) => void actions.autoTurn(id)} />
            <button className="pri" onClick={() => void actions.passTurn()}>
              Next turn
            </button>
            <button onClick={() => void actions.startInitiative()}>New initiative</button>
            <button onClick={() => void actions.endCombat()}>End combat</button>
            <button onClick={() => void Promise.resolve(actions.setBoardSetting('solo', !tables.solo)).then(() => actions.soloStep())}>Solo mode: {tables.solo ? 'on' : 'off'}</button>
          </div>
        ))}
    </div>
  )
}
