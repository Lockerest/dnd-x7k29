// Attack actions for the game store: the action menu's buttons, the hit sequence
// (attack roll, the defender's 3-second dodge/parry prompt, damage, stagger and
// phase swaps), and the defender answering the prompt. The rules are in
// logic/attack.ts; this is the live page's doAct, resolveAttack, applyDmg,
// poiseHit and its prompt handlers, in the same order.
import { dodgeBase, PARRY_BASE, PARRY_COUNTER_BASE } from '../logic/board'
import { fatigueFromDamage } from '../logic/health'
import { climbBonus, climbHurt, climbInfo } from '../logic/climb'
import { heroBoard } from '../logic/trueForm'
import { moveText, reactionWindow } from '../logic/solo'
import { ATTACK_RULES } from '../data/abilityTexts'
import { gearBonus } from '../data/gear'
import { SC } from '../data/rules'
import type { Db } from '../db/client'
import {
  abilityExtra,
  areaAttack,
  attackFor,
  armourSoak,
  BRACE_SOAK,
  canPrompt,
  damageDice,
  damageTotal,
  fxEvent,
  harmlessSkill,
  hitChanges,
  parryable,
  payForAction,
  pushResult,
  readied,
  saveResult,
  skillAttack,
  saveOf,
  throwLanding,
  type Attack,
  type U,
} from '../logic/attack'
import { boardIndex, boardOrDefault, goldenHidden, parryMode, type Board } from '../logic/board'
import { adjacent, effectKind, gap, isHeavy, poiseHit } from '../logic/combat'
import { approvedIds } from '../logic/characters'
import { unitOf } from '../logic/initiative'
import { isMyTurn, type Sheet } from '../logic/sheet'
import { spend } from '../logic/stamina'
import { mod } from '../logic/stats'
import { MARK_HEAL, marked } from '../logic/bloodMark'
import { attackPenalty, condsIn, failClause, hitClause, inflict, type Conds } from '../logic/conditions'
import { grid, occupant, type Maps } from '../logic/table'
import { parseDice } from '../logic/text'
import type { EnemySkill } from '../logic/types'
import { currentMapId } from './sheetActions'
import type { Timers } from './sheetActions'
import type { GameState } from './store'
import { currentTurnKey } from './initiativeActions'
import type { Initiative } from '../logic/initiative'

/** The prompt shown to a defender: who attacks, the total to beat, and whether Parry works. */
/** The defender's prompt. dr: Defier's Rules prices (free first dodge, parry with or without a counter). */
export type Qte = { id: number; tid: string; total: number; melee: boolean; par: boolean; from: string; pre?: 'dodge' | 'parry'; res?: string; sv?: { r: number; t: number }; dr?: boolean }

export type AttackActions = {
  /** The open action menu: attacker and target keys. */
  menu: { a: string; t: string } | null
  openMenu: (a: string, t: string) => void
  closeMenu: () => void
  /** Presses a menu button: k is the action, i the ability index or skill key. */
  act: (k: string, i?: string | number) => Promise<void>
  /** The defender's prompt on this device, while it is up. */
  qte: Qte | null
  /** Checks for a prompt aimed at this player's hero (a readied reaction answers by itself). */
  checkQte: () => Promise<void>
  /** The defender's choice: dodge, parry or none (take it). */
  answerQte: (kind: 'dodge' | 'parry' | 'parryc' | 'none') => Promise<void>
  /** Solo mode: the last monster move and what it does, shown on the GM's screen until closed. */
  moveCard: MoveCard | null
  closeMoveCard: () => void
}

/** A monster move shown in solo mode: who used it, on whom, and its rules text. */
export type MoveCard = { from: string; to: string; n: string; text: string }

type Get = () => GameState
type Set_ = (p: Partial<GameState>) => void
type Save = (f: (d: Db) => Promise<unknown>) => Promise<void>

export function attackActions(get: Get, set: Set_, save: Save, db: () => Db | null, now: () => number, rand: () => number, later: Timers): AttackActions {
  const sleep = (ms: number) => new Promise<void>((r) => later(() => r(), ms))
  const d20 = () => 1 + Math.floor(rand() * 20)
  const ent = (k: string) => unitOf(get().tables.chars as Record<string, Sheet>, get().tables.enemies, k) as U | null
  // Plays the attack scene here, and shares it so every other screen plays it too.
  const fx = (f: ReturnType<typeof fxEvent>) => {
    get().effects?.scene(f)
    return save((d) => d.post('rolls', { fx: f, ts: now(), by: get().session?.me ?? '' }))
  }
  const say = (line: string) => get().log(line)
  const upd = (u: U, p: Record<string, unknown>, msg?: string) => (u.e ? get().updateEnemy(u.id, p) : get().updateCharacter(u.id, p, msg))
  let qteSeen: number | null = null

  const board = () => boardOrDefault(get().tables.board as Board | null)
  const taken = (x: number, y: number) => {
    const t = get().tables
    return !!occupant(t.chars as Record<string, Sheet>, t.enemies, currentMapId(t, get()), x, y)
  }

  /** A monster's poise takes a hit; at 0 it is staggered. */
  const poise = async (id: string, dmg: number) => {
    const e = get().tables.enemies[id]
    const p = e && poiseHit(e, dmg)
    if (!p) return
    await get().updateEnemy(id, p)
    if (p.stun) await say(`${e!.name} is staggered!`)
  }

  const applyDamage = async (a: U, t: U, dmg0: number, inf: Attack) => {
    let dmg = dmg0
    // Blood Mark: the Hexblade's hits on her marked enemy deal +1d4 and heal her 20.
    const tb = get().tables
    const bm = !a.e && t.e && marked(a.o as Sheet, t.id, tb.enemies[t.id], tb.ini as Initiative | null)
    if (bm) {
      const [x] = await get().roll([4], 0)
      dmg += x! * SC
      const cc = get().tables.chars[a.id]!
      await get().updateCharacter(a.id, { hp: Math.min((cc.hp as number) + MARK_HEAL, (cc.maxHp as number) ?? Infinity) }, `Blood Mark: healed ${MARK_HEAL}`)
      await say(`Blood Mark: +${x! * SC} damage on ${t.o.name}, ${a.o.name} heals ${MARK_HEAL}`)
    }
    const ts = now()
    const r = hitChanges(a, t, dmg, !!inf.heavy, get().tables.enemies, ts)
    await fx(fxEvent(a, t, inf, 'hit', dmg, !!inf.crit))
    if (t.e) {
      await get().updateEnemy(t.id, r.patch)
      await poise(t.id, (inf.po || 1) * SC)
      if (r.gate === 'swap') later(() => get().switchPhase(t.id, r.full ? null : r.hp), 1700)
      else if (r.gate) await get().updateEnemy(t.id, { gr: r.hp })
    } else {
      await get().updateCharacter(t.id, r.patch, r.msg)
      if (r.knock) await get().updateCharacter(t.id, r.knock[0], r.knock[1])
    }
    await say(r.line)
  }

  const resolve = async (a: U, t: U, inf: Attack) => {
    const an = a.o.name
    const tn = t.o.name
    const pl = !a.e
    const ac = t.o.ac ?? 12
    const par = parryable(inf)
    const scene = (o: string) => fx(fxEvent(a, t, inf, o, 0, false))

    const deal = async (crit: boolean, fac: number, brace = false) => {
      const list = damageDice(inf.dmg, crit, parseDice)
      let dmg: number
      if (pl) {
        const res = await get().roll(list, inf.db)
        dmg = damageTotal(res, inf.db, SC, fac)
      } else
        dmg =
          Math.max(
            1,
            list.reduce((x, d) => x + 1 + Math.floor(rand() * d), 0),
          ) *
          SC *
          fac
      // Defier's Rules: the hero's armour soaks part of every monster hit.
      // Bracing (not dodging or parrying) soaks 10 more and stops the move's pushes and knock-downs.
      if (!pl && !t.e && get().tables.mb) {
        if (brace) await say(`${tn} braces${t.o.exh ? ' (exhausted: 3 light hits or 1 heavy hit still knock them down)' : ': pushes and knock-downs from this move don’t apply'}`)
        dmg = Math.max(0, dmg - armourSoak(t.o.ac as number | undefined) - (brace ? BRACE_SOAK : 0))
        if (!dmg) return say(`${tn}'s armour takes the whole hit`)
      }
      await applyDamage(a, t, dmg, { ...inf, crit })
    }

    const finishSave = async (kind: string, sv0: number | null, total: number, crit: boolean, paid: boolean) => {
      // The target as it was when the attack began, like the page.
      const tt = t.o
      const useD = kind === 'dodge'
      const dr = !!get().tables.mb
      // A counter-attack after a clean parry: always in the classic rules; with Defier's Rules only when paid for.
      const counter = !useD && (!dr || kind === 'parryc')
      if (kind === 'none' || (!useD && !(parryMode(tt) && par))) return deal(crit, 1, true)
      if (!paid) {
        const dodges = Number(tt.dgn) || 0
        const base = useD ? (dr ? dodgeBase(dodges) : 3) : dr ? (kind === 'parryc' ? PARRY_COUNTER_BASE : PARRY_BASE) : 2
        const [pp, mm] = spend(tt as Sheet & { st: number }, base, useD ? 'Dodge' : kind === 'parryc' ? 'Parry and counter' : 'Parry')
        await get().updateCharacter(t.id, useD && dr ? { ...pp, dgn: dodges + 1 } : pp, mm)
      }
      let sv = sv0
      if (sv == null) {
        let r = d20()
        if (!useD && parryMode(tt) === 'd') r = Math.min(r, d20())
        sv = r + saveBonus(tt, kind)
      }
      const res = saveResult(sv, total)
      if (res === 'full') {
        await scene(useD ? 'dodge' : 'parry')
        if (counter) await get().updateCharacter(t.id, { ctr: true })
        return say(`${tn}${useD ? ' dodges ' : ' parries '}${an}'s attack (save ${sv} vs ${total})${counter ? ' and can counter-attack' : ''}`)
      }
      if (res === 'half') {
        await say(`${tn}${useD ? ' only half dodges' : ' only half parries'} (save ${sv} vs ${total}): half damage`)
        return deal(crit, 0.5)
      }
      await say(`${tn}${useD ? ' fails to dodge' : ' fails to parry'} (save ${sv} vs ${total}): full damage`)
      return deal(crit, 1)
    }

    /** The defender's prompt: waits for their choice and save roll (3.5 s, or 18 s once they chose). */
    const waitSave = async (pre: 'dodge' | 'parry' | null, total: number, melee: boolean, crit: boolean) => {
      const qid = now()
      await save((d) => d.put('qte', { id: qid, tid: t.id, total, melee, par, from: an, ...(pre ? { pre } : {}), ...(get().tables.mb ? { dr: true } : {}) }))
      await say(`${an} attacks ${tn}! ${pre ? `${tn} uses a readied ${pre}.` : `${tn} has ${get().tables.solo ? 12 : 3} seconds to react.`}`)
      const t0 = now()
      for (;;) {
        await sleep(350)
        let q: Qte | null = null
        try {
          q = (await db()?.get<Qte>('qte')) ?? null
        } catch {
          // Offline for a moment: keep waiting.
        }
        const mine = !!q && q.id === qid
        if (mine && q!.res && q!.sv) {
          await save((d) => d.del('qte'))
          return finishSave(q!.res, q!.sv.t, total, crit, !!pre)
        }
        const wait = pre || (mine && q!.res) ? 18000 : reactionWindow(get().tables.solo)
        if (now() - t0 > wait) {
          await save((d) => d.del('qte'))
          if (pre) return finishSave(pre, null, total, crit, true)
          if (mine && q!.res) return finishSave(q!.res, null, total, crit, false)
          return deal(crit, 1, true)
        }
      }
    }

    const onHit = async (nat: number, total: number) => {
      const crit = nat === 20
      const melee = inf.rng <= 1
      const tt = t.o
      if (!t.e && (!inf.auto || inf.area)) {
        const ready = readied(tt, inf)
        const canQ = canPrompt(a, t, inf)
        if (ready) {
          await get().updateCharacter(t.id, ready === 'dodge' ? { ddg: false } : { pry: false })
          return canQ ? waitSave(ready, total, melee, crit) : finishSave(ready, null, total, crit, true)
        }
        if (canQ) return waitSave(null, total, melee, crit)
      }
      return deal(crit, 1, true)
    }

    const hpNow = () => Number(get().tables.chars[t.id]!.hp) || 0
    /** The conditions a clause of the move's text gives this hero (still standing), put on their sheet and logged. */
    const afflict = async (clause: string) => {
      const { list, n } = condsIn(clause)
      if (!list.length || hpNow() <= 0) return
      const [p, words] = inflict(get().tables.chars[t.id]!.cd as Conds, list, n)
      await get().updateCharacter(t.id, p, `${inf.label}: ${words}`)
      await say(`${tn} is ${words}${n > 1 ? ` (${n} rounds)` : ''}`)
    }
    if (inf.sv && !t.e) {
      // A save move: no attack roll, the hero rolls the named save against 10 + the monster's attack bonus.
      const st = inf.sv.stat
      const bb = mod(t.o[st] as number | undefined)
      const [r] = await get().roll([20], bb)
      const dc = 10 + inf.tb
      const ok = r! + bb >= dc
      const head = `${an} uses ${inf.label} on ${tn}: ${st.toUpperCase()} save ${r! + bb} vs ${dc}`
      const on = inf.sv.on
      if (!ok) {
        await say(`${head}: fails, full damage${on === 'effect' ? ' and the effect' : ''}`)
        await deal(false, 1, true)
        return afflict(failClause(inf.text!))
      }
      if (on === 'half') {
        await say(`${head}: success, half damage`)
        return deal(false, 0.5)
      }
      if (on === 'effect') {
        await say(`${head}: success, the damage lands but not the effect`)
        return deal(false, 1, true)
      }
      await scene('dodge')
      return say(`${head}: success, no damage`)
    }
    if (inf.rider && !t.e) {
      // The hit lands as usual; then the hero rolls the save the move names for its effect.
      const st = inf.rider.stat
      const out = { ...inf, rider: null, text: '' }
      const hp0 = hpNow()
      await resolve(a, t, out)
      // Missed, dodged or parried: no save needed.
      if (hpNow() >= hp0) return
      const bb = mod(t.o[st] as number | undefined)
      const [r] = await get().roll([20], bb)
      const dc = 10 + inf.tb
      const ok = r! + bb >= dc
      await say(`${tn} ${st.toUpperCase()} save vs ${inf.label}: ${r! + bb} vs ${dc}: ${ok ? 'resists the effect' : 'fails'}`)
      if (!ok) await afflict(failClause(inf.text!))
      return
    }
    if (inf.text && !t.e && hitClause(inf.text)) {
      // A move that inflicts something on a hit (no save): it sticks when the hit lands.
      const hp0 = hpNow()
      await resolve(a, t, { ...inf, text: '' })
      if (hpNow() < hp0) await afflict(hitClause(inf.text))
      return
    }
    if (inf.auto) {
      await say(`${an} uses ${inf.label} on ${tn}${inf.area ? ' (area attack: a readied Dodge Roll can avoid it)' : ' (targeted, no attack roll)'}`)
      return inf.area ? onHit(10, 10 + (inf.tb || 4)) : onHit(0, 0)
    }
    const fin = async (nat: number, m: number) => {
      const total = nat + m
      const hit = nat === 20 || (nat !== 1 && total >= ac)
      // Defier's Rules: a hero's near miss grazes (miss by 1-2: half damage; by 3-5: the stat bonus only).
      const graze = pl && !hit && nat !== 1 && !!get().tables.mb && ac - total <= 5
      if (pl) await say(`${an} rolls ${nat} ${m >= 0 ? `+${m}` : m} = ${total} vs AC ${ac} (${inf.label} on ${tn}): ${nat === 20 ? 'CRITICAL HIT' : hit ? 'HIT' : graze ? 'GRAZE' : 'MISS'}`)
      else if (!hit) await say(`${an} misses ${tn} (${inf.label})`)
      if (graze) return ac - total <= 2 ? deal(false, 0.5) : applyDamage(a, t, Math.max(1, inf.db) * SC, inf)
      return hit ? onHit(nat, total) : scene('miss')
    }
    if (pl) {
      // From on top of a climbed creature, attacks against it have advantage.
      if (a.o.mt === 'climb' && a.o.mon === t.id) {
        const rs = await get().roll([20, 20], inf.tb)
        await say(`${an} strikes from on top of ${tn}: advantage`)
        return fin(Math.max(rs[0]!, rs[1]!), inf.tb)
      }
      // Poisoned, frightened or blinded: disadvantage.
      const bad = attackPenalty(a.o)
      if (bad) {
        const rs = await get().roll([20, 20], inf.tb)
        await say(`${an} attacks at disadvantage (${bad})`)
        return fin(Math.min(rs[0]!, rs[1]!), inf.tb)
      }
      const [r] = await get().roll([20], inf.tb)
      return fin(r!, inf.tb)
    }
    // Defier's Rules: the monster doesn't roll. Its attack lands at 10 + its bonus unless dodged or parried.
    if (get().tables.mb) {
      await say(`${an} attacks ${tn} (${inf.label}): it lands unless dodged or parried (${10 + inf.tb})`)
      return onHit(10, 10 + inf.tb)
    }
    let n = d20()
    const chars = get().tables.chars as Record<string, Sheet>
    if (approvedIds(chars).some((i) => chars[i]!.mon === a.id && chars[i]!.mt)) {
      n = Math.min(n, d20())
      await say(`${an} is struggling with a rider: attacking at disadvantage`)
    }
    return fin(n, inf.tb)
  }

  /** Rolls the defender's save and sends it to the attacker's device. */
  const doSave = async (kind: string, id = get().session?.me ?? '') => {
    const c = get().tables.chars[id]
    if (!c) return
    const dis = (kind === 'parry' || kind === 'parryc') && parryMode(c) === 'd'
    const res = await get().roll(dis ? [20, 20] : [20], saveBonus(c, kind))
    const r = dis ? Math.min(res[0]!, res[1]!) : res[0]!
    await save((d) => d.put('qte/sv', { r, t: r + saveBonus(c, kind) }))
  }

  /** The monster that just acted on its own turn, if any (set by actOnce). */
  let enemyActed: string | null = null
  /** A monster's action on its own turn counts; with both used, its turn ends by itself. */
  const countEnemyAction = async (key: string) => {
    const t = get().tables
    const id = key.slice(2)
    const e = t.enemies[id]
    if (!t.combat || !e || currentTurnKey(t.ini as Initiative | null) !== key) return
    const used = (e.used || 0) + 1
    await get().updateEnemy(id, { used })
    if (used >= MONSTER_ACTIONS) {
      await get().log(`${e.name} has used both actions: next turn`)
      await get().passTurn()
    }
  }

  const actOnce = async (k: string, i?: string | number) => {
    const { menu, dm, session, tables } = get()
    const A = menu && ent(menu.a)
    const T = menu && ent(menu.t)
    if (!A || !T) return set({ menu: null })
    if (!dm && A.id !== session?.me) return
    const c = A.o
    const sk0 = k === 'sk' ? (((c.sk || {}) as Record<string, EnemySkill>)[i as string] ?? null) : null
    if (A.e && !T.e && T.o.mon === A.id && T.o.mt && k !== 'aoe' && k !== 'sp' && !(k === 'sk' && sk0?.t === 'a')) return get().notice('It cannot attack its rider, only use an area attack.')
    const an = c.name
    const tn = T.o.name
    const near = adjacent(A, T)
    const tz = T.e ? T.o.sz || 1 : 1
    const myTurn = isMyTurn(tables.ini, A.key)
    const act = async (cost: number, msg: string, extra?: Record<string, unknown>) => {
      const r = payForAction(A, cost, msg, extra, dm, myTurn)
      if (r.patch) await get().updateCharacter(A.id, r.patch, r.msg)
      return r.status
    }
    const b = heroBoard(board(), A.o)
    const ix = boardIndex(b)
    const charged = new Set(
      Object.values(b)
        .filter((e) => e && e.ch)
        .map((e) => e.n),
    )

    if (k === 'l' || k === 'h' || k === 'ab' || k === 'ctr') {
      const inf = attackFor(A, k === 'ctr' ? 'l' : (k as 'l' | 'h' | 'ab'), i as number, b, goldenHidden(dm, tables.sp))
      if (!inf) return
      if (k === 'ab' && !A.e && charged.has(inf.label) && c.chg !== inf.label) {
        get().notice('')
        if (await act(inf.cost, `${inf.label}: charging (takes the whole round)`, { chg: inf.label, used: 2, ddg: false, pry: false, ...abilityExtra(c, ix.hpCost[inf.label], false) }))
          await say(`${an} gathers power for ${inf.label}! They are wide open until their next turn.`)
        return
      }
      if (gap(A, T) > inf.rng) return get().notice(`Out of range: ${inf.label} reaches ${inf.rng} square${inf.rng > 1 ? 's' : ''}.`)
      get().notice('')
      let go = true
      if (k === 'ctr') await get().updateCharacter(A.id, { ctr: false }, 'Counter-attack!')
      else {
        const isCh = k === 'ab' && charged.has(inf.label)
        go = !!(await act(isCh ? 0 : inf.cost, `${inf.label} on ${tn}`, k === 'ab' ? abilityExtra(c, ix.hpCost[inf.label], isCh) : {}))
      }
      set({ menu: null })
      if (!go) return
      if (A.e) enemyActed = A.key
      // Some abilities roll each hit on its own (Rending Combo) or change the roll (Arrowstorm -2).
      const rule = k === 'ab' ? ATTACK_RULES[inf.label] : undefined
      const one = rule?.tb ? { ...inf, tb: inf.tb + rule.tb } : inf
      if (!rule?.hits) return resolve(A, T, one)
      for (const [n, dice] of rule.hits.entries()) {
        const tgt = ent(T.key)
        if (!tgt || (tgt.o.hp as number) <= 0) break
        await say(`${an}: ${inf.label}, hit ${n + 1} of ${rule.hits.length}`)
        await resolve(A, tgt, { ...one, dmg: dice })
      }
      return
    } else if (k === 'sk' && A.e) {
      const sk = sk0
      if (!sk) return
      const text = moveText(Object.values(c.sk as Record<string, EnemySkill>).map((x) => x.n), sk.n)
      if (dm && tables.solo) set({ moveCard: { from: String(an), to: sk.t === 'a' ? 'everyone in reach' : String(tn), n: sk.n, text } })
      // A move whose text asks for a save: with no attack roll the save decides the damage; after an attack roll it decides the effect.
      const svr = saveOf(text)
      const withRoll = /attack roll/i.test(text) && !/no attack roll/i.test(text)
      const svx = { text, ...(svr ? (withRoll ? { rider: svr } : { sv: svr }) : {}) }
      const r = Number(sk.r) || 1
      if (harmlessSkill(sk)) {
        const chars = get().tables.chars as Record<string, Sheet>
        const tg =
          sk.t === 'a'
            ? approvedIds(chars)
                .map((id) => ent(`c:${id}`)!)
                .filter((tt) => (tt.o.hp as number) > 0 && tt.o.mx != null && gap(A, tt) <= Math.max(1, Number(sk.r) || 2))[0]
            : gap(A, T) <= r
              ? T
              : null
        if (!tg) return get().notice(`Out of range: ${sk.n} reaches ${r} square(s).`)
        enemyActed = A.key
        await say(`${an} uses ${sk.n}${sk.t === 'a' ? '!' : ` on ${tg.o.name}`}.`)
        await fx({ a: A.key, t: tg.key, k: effectKind(sk.n, true, r), o: 'hit', d: 0, c: false, an, tn: tg.o.name, l: sk.n, ha: isHeavy(tg.o) })
        return
      }
      if (sk.t === 'a') {
        enemyActed = A.key
        await say(`${an} uses ${sk.n}!`)
        set({ menu: null })
        for (const id of approvedIds(get().tables.chars)) {
          const tt = ent(`c:${id}`)!
          if ((tt.o.hp as number) <= 0 || tt.o.mx == null) continue
          if (gap(A, tt) <= Math.max(1, Number(sk.r) || 2)) await resolve(A, tt, { ...skillAttack(c, sk, 99, true), area: true, ...svx })
        }
        return
      }
      if (gap(A, T) > r) return get().notice(`Out of range: ${sk.n} reaches ${r} square(s).`)
      set({ menu: null })
      enemyActed = A.key
      await resolve(A, T, { ...skillAttack(c, sk, r, !!sk.a), ...svx })
      return
    } else if (k === 'aoe' && A.e) {
      const inf = areaAttack(c)
      await say(`${an} unleashes an area attack!`)
      set({ menu: null })
      for (const id of approvedIds(get().tables.chars)) {
        const tt = ent(`c:${id}`)!
        if ((tt.o.hp as number) <= 0 || tt.o.mx == null) continue
        if (gap(A, tt) <= Math.max(2, c.er || 1)) await resolve(A, tt, inf)
      }
      return
    } else if (k === 'sp') {
      // The name comes with the button (the page asks for it in a box).
      const nm = String(i ?? '').trim()
      if (nm) await say(`${an} uses ${nm.slice(0, 40)} on ${tn}`)
    } else if (k === 'mount' && near && T.e && !A.e && !c.mt && climbInfo(T.o).ok) {
      if ((await act(2, `Climbed ${tn}`, { mt: 'climb', mon: T.id, mx: T.o.mx, my: T.o.my })) === 1) {
        const { dc } = climbInfo(T.o)
        const bb = climbBonus(c)
        const [r] = await get().roll([20], bb)
        const dice = climbHurt(r! + bb, dc)
        if (!dice) await say(`${an} climbs onto ${tn} (${r! + bb} vs ${dc}): a clean climb`)
        else {
          const dmg = (await get().roll(Array<number>(dice).fill(6), 0)).reduce((x, y) => x + y, 0) * SC
          const cc = get().tables.chars[A.id] as Sheet
          const hp = Math.max(0, (cc.hp as number) - dmg)
          await get().updateCharacter(A.id, { hp, ...fatigueFromDamage(cc, dmg, hp), ...(hp ? {} : { mt: '', mon: null }) }, `Hurt climbing ${tn}: -${dmg} HP`)
          await say(`${an} gets onto ${tn} but misses the climb (${r! + bb} vs ${dc}) and takes ${dmg} damage${hp ? '' : ', and falls'}`)
        }
      }
    } else if (k === 'push' && near && tz === 1) {
      if ((await act(1, `Pushed ${tn}`)) === 1) {
        const t = get().tables
        const r = pushResult(A, T, grid(t.maps as Maps, currentMapId(t, get())), taken)
        if (r.kind === 'moved') {
          await upd(T, { mx: r.x, my: r.y }, `Pushed by ${an}`)
          await say(`${an} pushes ${tn} back (STR contest)`)
        } else if (r.kind === 'wall') {
          if (T.e) await get().updateEnemy(T.id, { stun: true, rec: true })
          else await get().updateCharacter(T.id, { stn: true }, 'Slammed into a wall: STUNNED')
          await say(`${an} slams ${tn} into the wall: stunned!`)
        } else await say(`${an} tries to push ${tn} but something blocks the way`)
      }
    } else if (k === 'pick' && near && T.e && T.o.stun && tz === 1 && !A.e) {
      if ((await act(2, `Picked up ${tn}`)) === 1) {
        await get().updateEnemy(T.id, { hd: A.key, mx: c.mx, my: c.my })
        await say(`${an} picks up the stunned ${tn}`)
      }
    } else if (k === 'throw' && T.e && !A.e) {
      const en = get().tables.enemies
      const hid = Object.keys(en).find((x) => en[x]!.hd === A.key)
      const H = hid ? en[hid] : undefined
      if (H && hid !== T.id && Math.max(Math.abs((T.o.mx as number) - (c.mx as number)), Math.abs((T.o.my as number) - (c.my as number))) <= 5 && (await act(2, `Threw ${H.name}`)) === 1) {
        const t = get().tables
        const land = throwLanding(T, grid(t.maps as Maps, currentMapId(t, get())), taken)
        await get().updateEnemy(hid!, land ? { hd: null, mx: land[0], my: land[1] } : { hd: null })
        await say(`${an} hurls ${H.name} at ${tn}!`)
        await poise(T.id, 3 * SC)
      }
    }
    set({ menu: null })
  }

  return {
    menu: null,
    openMenu: (a, t) => set({ menu: { a, t } }),
    closeMenu: () => set({ menu: null }),

    act: async (k, i) => {
      enemyActed = null
      await actOnce(k, i)
      if (enemyActed) await countEnemyAction(enemyActed)
    },

    qte: null,

    checkQte: async () => {
      const { dm, session, tables } = get()
      if (!session || (dm && !tables.solo)) return
      let q: Qte | null = null
      try {
        q = (await db()?.get<Qte>('qte')) ?? null
      } catch {
        return
      }
      // In solo mode the GM's screen answers for every hero.
      const forMe = (tid: string) => (dm ? !!tables.chars[tid] : tid === session.me)
      if (q && forMe(q.tid) && !q.res) {
        if (qteSeen === q.id) return
        qteSeen = q.id
        if (q.pre) {
          await save((d) => d.put('qte/res', q.pre))
          set({ qte: q })
          later(() => get().qte?.id === q.id && set({ qte: null }), 4000)
          await doSave(q.pre, q.tid)
          return
        }
        set({ qte: q })
        later(() => get().qte?.id === q.id && set({ qte: null }), reactionWindow(tables.solo) - 500)
      } else if (!q || !forMe(q.tid)) set({ qte: null })
    },

    answerQte: async (kind) => {
      const q = get().qte
      set({ qte: null })
      if (kind === 'none') return
      await save((d) => d.put('qte/res', kind))
      await doSave(kind, get().dm && q ? q.tid : undefined)
    },

    moveCard: null,
    closeMoveCard: () => set({ moveCard: null }),
  }
}

/** A monster's actions on its own turn. */
export const MONSTER_ACTIONS = 2

/** A Dodge Roll (DEX) or Parry (STR) save bonus: the stat modifier plus worn rings and amulets. */
export const saveBonus = (c: Record<string, unknown>, kind: string) =>
  kind === 'dodge' ? mod(c.dex as number | undefined) + gearBonus(c, 'ddg') : mod(c.str as number | undefined) + gearBonus(c, 'pry')

/** The 3-second prompt's buttons for this hero: whether they can react, and the prices. */
export function promptButtons(c: Sheet, q: Qte) {
  const can = !c.exh && !c.stn && (c.hp as number) > 0 && !c.chg
  const pm = parryMode(c)
  return { can, parry: !!pm && q.par, disadvantage: pm === 'd' }
}
