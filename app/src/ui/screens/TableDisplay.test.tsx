// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { emptyTables, type Tables } from '../../state/store'
import { partyCentre, realSizeBox } from '../../logic/projector'
import { TableDisplay, type FullScreen } from './TableDisplay'

afterEach(cleanup)

const memory = (init: Record<string, string> = {}) => {
  const m = new Map(Object.entries(init))
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
}
const MAP = { name: 'Crypt', w: 500, h: 400, cols: 10 }
const tables = (t: Partial<Tables> = {}): Tables => ({
  ...emptyTables(),
  maps: { m: MAP },
  cur: 'm',
  chars: { a: { name: 'Lyra', hp: 5, mx: 2, my: 2 }, b: { name: 'Bo', hp: 5, mx: 4, my: 2 }, c: { name: 'New', ap: false, mx: 9, my: 9 } },
  ...t,
})

describe('real size', () => {
  it('scales squares to millimetres and centres on the party (or the map), plus the drag', () => {
    expect(realSizeBox({ sq: 25, pw: 1000 }, 1000, 800, 10, 500, 400, partyCentre(10, 8, [{ mx: 2, my: 2 }]), [0, 0])).toEqual({ width: 250, height: 200, left: 1000 / 2 - 2.5 * 25, top: 400 - 2.5 * 25 })
    expect(realSizeBox({}, 1200, 800, 10, 500, 400, partyCentre(10, 8, []), [10, -5])).toEqual({ width: 250, height: 200, left: 600 - 5 * 25 + 10, top: 400 - 4 * 25 - 5 })
  })
})

describe('<TableDisplay />', () => {
  const show = (t: Tables, storage = memory(), onLeave = vi.fn()) => {
    render(<TableDisplay tables={t} mapImages={{ m: 'data:m' }} icons={{}} markers={{}} now={() => 1} storage={storage} onLeave={onLeave} size={() => ({ w: 1000, h: 800 })} />)
    return { storage, onLeave }
  }

  it('waits for a map, then fills the screen with it', () => {
    show(tables({ maps: {} }))
    expect(screen.getByText('Waiting for the GM to show a map…')).toBeInTheDocument()
    cleanup()
    show(tables())
    expect(screen.getByRole('img', { name: 'Map: Crypt' }).style.width).toBe('100%')
  })

  it('settings: real size, square size, projected width (remembered), drag and centre, close, leave', () => {
    const { storage, onLeave } = show(tables())
    fireEvent.click(screen.getByRole('button', { name: 'Table settings' }))
    fireEvent.click(screen.getByLabelText(/Real size/))
    fireEvent.change(screen.getByLabelText(/Square size/), { target: { value: '20' } })
    fireEvent.change(screen.getByLabelText(/Projected width/), { target: { value: '' } })
    expect(JSON.parse(storage.m.get('tv')!)).toEqual({ mode: 'real', sq: 20, pw: 1200 })
    const map = screen.getByRole('img', { name: 'Map: Crypt' })
    const left = parseFloat(map.style.left)
    const tv = document.getElementById('tv')!
    fireEvent.pointerMove(tv, { clientX: 5, clientY: 5 }) // not dragging yet
    fireEvent.pointerDown(tv, { clientX: 100, clientY: 100 })
    fireEvent.pointerMove(tv, { clientX: 130, clientY: 90 })
    expect(parseFloat(map.style.left)).toBe(left + 30)
    fireEvent.pointerUp(window)
    fireEvent.pointerMove(tv, { clientX: 300, clientY: 300 })
    expect(parseFloat(map.style.left)).toBe(left + 30)
    fireEvent.click(screen.getByRole('button', { name: 'Center on party' }))
    expect(parseFloat(map.style.left)).toBe(left)
    fireEvent.change(screen.getByLabelText(/Square size/), { target: { value: 'x' } })
    fireEvent.click(screen.getByLabelText(/Fit the map/))
    expect(map.style.width).toBe('100%')
    fireEvent.pointerDown(tv, { clientX: 1, clientY: 1 }) // no dragging in fit mode
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByText('Table view')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Table settings' }))
    fireEvent.click(screen.getByRole('button', { name: 'Leave table view' }))
    expect(onLeave).toHaveBeenCalled()
  })

  it('real size stays still while the party walks; Center on party (or a new map) centres it again', () => {
    const storage = memory({ tv: '{"mode":"real"}' })
    const view = (t: Tables) => <TableDisplay tables={t} mapImages={{ m: 'data:m', n: 'data:n' }} icons={{}} markers={{}} now={() => 1} storage={storage} onLeave={vi.fn()} size={() => ({ w: 1000, h: 800 })} />
    const { rerender } = render(view(tables({ chars: {} })))
    const map = () => screen.getByRole('img', { name: /Map:/ })
    const empty = parseFloat(map().style.left)
    rerender(view(tables()))
    const start = parseFloat(map().style.left)
    expect(start).not.toBe(empty)
    rerender(view(tables({ chars: { a: { name: 'Lyra', hp: 5, mx: 8, my: 7 } } })))
    expect(parseFloat(map().style.left)).toBe(start)
    fireEvent.click(screen.getByRole('button', { name: 'Table settings' }))
    fireEvent.click(screen.getByRole('button', { name: 'Center on party' }))
    expect(parseFloat(map().style.left)).toBeLessThan(start)
    const moved = parseFloat(map().style.left)
    rerender(view(tables({ maps: { m: MAP, n: { ...MAP, name: 'Hall' } }, cur: 'n', chars: { a: { name: 'Lyra', hp: 5, mx: 1, my: 1, mp: 'n' } } })))
    expect(parseFloat(map().style.left)).toBeGreaterThan(moved)
  })

  it('miniatures: tokens become black squares; the picture turns, and drags follow the turn', () => {
    const { storage } = show(tables({ enemies: { w: { name: 'Wolf', hp: 3, mx: 6, my: 1, sz: 2 } } }))
    fireEvent.click(screen.getByRole('button', { name: 'Table settings' }))
    fireEvent.click(screen.getByLabelText(/Miniatures on the table/))
    const map = screen.getByRole('img', { name: 'Map: Crypt' })
    expect(map.innerHTML).toContain('<rect x="300" y="50" width="100" height="100" style="fill:#000"></rect>')
    expect(map.innerHTML).not.toContain('<circle')
    const turn = map.parentElement!
    expect(turn.style.transform).toBe('translate(-50%, -50%) rotate(0deg)')
    fireEvent.change(screen.getByLabelText('Turn the picture'), { target: { value: '90' } })
    expect(turn.style.transform).toBe('translate(-50%, -50%) rotate(90deg)')
    expect([turn.style.width, turn.style.height]).toEqual(['800px', '1000px'])
    expect(JSON.parse(storage.m.get('tv')!)).toEqual({ bk: true, rot: 90 })
    fireEvent.click(screen.getByLabelText(/Real size/))
    const left = parseFloat(map.style.left)
    const top = parseFloat(map.style.top)
    const tv = document.getElementById('tv')!
    fireEvent.pointerDown(tv, { clientX: 100, clientY: 100 })
    fireEvent.pointerMove(tv, { clientX: 130, clientY: 100 })
    expect([parseFloat(map.style.left), parseFloat(map.style.top)]).toEqual([left, top - 30])
  })

  it('a broken or blocked setting store is ignored', () => {
    show(tables({ chars: {} }), memory({ tv: '{bad' }))
    expect(screen.getByRole('img', { name: 'Map: Crypt' }).style.width).toBe('100%')
    cleanup()
    const blocked = {
      getItem: () => '{"mode":"real"}',
      setItem: () => {
        throw new Error('blocked')
      },
    }
    render(<TableDisplay tables={tables()} mapImages={{ m: 'data:m' }} icons={{}} markers={{}} now={() => 1} storage={blocked} onLeave={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Table settings' }))
    fireEvent.click(screen.getByLabelText(/Fit the map/))
    expect(screen.getByRole('img', { name: 'Map: Crypt' }).style.width).toBe('100%')
  })

  it('map buttons: the world map, unlocked region maps (one opens straight away), back to the table', () => {
    const maps = {
      m: MAP,
      w: { name: 'Solaris', w: 800, h: 600, ak: 'world' },
      r1: { name: 'Niflheim', w: 800, h: 600, ak: 'region', ul: true },
      r2: { w: 800, h: 600, ak: 'region', ul: true },
      r4: { name: 'Svartalfheim', w: 800, h: 600, ak: 'region', ul: true },
      r3: { name: 'Vanaheim', w: 800, h: 600, ak: 'region' },
    }
    const pics = { m: 'data:m', w: 'data:w', r1: 'data:r1', r2: 'data:r2' }
    const { rerender } = render(<TableDisplay tables={tables({ maps })} mapImages={pics} icons={{}} markers={{}} now={() => 1} storage={memory()} onLeave={() => {}} size={() => ({ w: 1000, h: 800 })} />)
    const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
    expect(screen.queryByRole('button', { name: 'Back to the table' })).toBeNull()
    click('World map')
    expect(screen.getByRole('img', { name: 'Map: Solaris' })).toHaveAttribute('src', 'data:w')
    expect(screen.queryByRole('button', { name: 'World map' })).toBeNull()
    click('Region map')
    expect(screen.getByRole('button', { name: 'Region map' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByLabelText('Region maps').textContent).toBe('Niflheimr2Svartalfheim')
    click('r2')
    expect(screen.getByRole('img', { name: 'Map:' })).toHaveAttribute('src', 'data:r2')
    click('Region map')
    click('Svartalfheim')
    expect(screen.getByText('Loading the map…')).toBeInTheDocument()
    expect(screen.queryByLabelText('Region maps')).toBeNull()
    click('Region map')
    click('Region map') // closes the list again
    expect(screen.queryByLabelText('Region maps')).toBeNull()
    click('Back to the table')
    expect(screen.getByRole('img', { name: 'Map: Crypt' })).toBeInTheDocument()
    // One unlocked region opens straight away; locking it again goes back to the table.
    const one = { m: MAP, r1: maps.r1 }
    const view = (mp: Tables["maps"]) => rerender(<TableDisplay tables={tables({ maps: mp })} mapImages={pics} icons={{}} markers={{}} now={() => 1} storage={memory()} onLeave={() => {}} size={() => ({ w: 1000, h: 800 })} />)
    view(one)
    expect(screen.queryByRole('button', { name: 'World map' })).toBeNull()
    click('Region map')
    expect(screen.getByRole('img', { name: 'Map: Niflheim' })).toBeInTheDocument()
    view({ m: MAP, r1: { ...maps.r1, ul: false } })
    expect(screen.queryByRole('button', { name: 'Region map' })).toBeNull()
    expect(screen.getByRole('img', { name: 'Map: Crypt' })).toBeInTheDocument()
  })

  it('full screen: on and off, following the browser; blocked or missing does nothing', async () => {
    let el: Element | null = null
    const fns: (() => void)[] = []
    const doc: FullScreen = {
      get fullscreenElement() {
        return el
      },
      documentElement: { requestFullscreen: vi.fn(async () => {}) },
      exitFullscreen: vi.fn(async () => {}),
      addEventListener: (_t, f) => void fns.push(f),
      removeEventListener: vi.fn(),
    }
    const { unmount } = render(<TableDisplay tables={tables()} mapImages={{ m: 'data:m' }} icons={{}} markers={{}} now={() => 1} storage={memory()} onLeave={() => {}} doc={doc} />)
    fireEvent.click(screen.getByRole('button', { name: 'Full screen' }))
    expect(doc.documentElement.requestFullscreen).toHaveBeenCalled()
    el = document.body
    act(() => fns.forEach((f) => f()))
    fireEvent.click(screen.getByRole('button', { name: 'Leave full screen' }))
    expect(doc.exitFullscreen).toHaveBeenCalled()
    unmount()
    expect(doc.removeEventListener).toHaveBeenCalled()
    const blocked: FullScreen = { ...doc, fullscreenElement: null, documentElement: { requestFullscreen: () => Promise.reject(new Error('no')) } }
    render(<TableDisplay tables={tables()} mapImages={{ m: 'data:m' }} icons={{}} markers={{}} now={() => 1} storage={memory()} onLeave={() => {}} doc={blocked} />)
    fireEvent.click(screen.getByRole('button', { name: 'Full screen' }))
    await Promise.resolve()
    cleanup()
    render(<TableDisplay tables={tables()} mapImages={{ m: 'data:m' }} icons={{}} markers={{}} now={() => 1} storage={memory()} onLeave={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Full screen' })) // jsdom has no full screen
    expect(screen.getByRole('button', { name: 'Full screen' })).toBeInTheDocument()
  })
})
