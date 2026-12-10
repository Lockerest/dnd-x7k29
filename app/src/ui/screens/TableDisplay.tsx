// The projector view (#table): the live map filling the screen, either fitted or
// at real size for miniatures, centred on the party. A small gear opens the settings;
// the map buttons show the world map or an unlocked region map, and full screen.
import { useEffect, useRef, useState } from 'react'
import type { Sheet } from '../../logic/sheet'
import { grid, liveMapId, onMap, type Maps } from '../../logic/table'
import type { Tables } from '../../state/store'
import { MapView } from '../map/MapView'
import { partyCentre, realSizeBox, turnedDrag, turnedSize, type TvSettings } from '../../logic/projector'
import { unlockedRegions, worldMapId, type MapEntry } from '../../logic/mapTools'

/** The page's full screen switch (the browser's own, passed in for tests). */
export type FullScreen = {
  readonly fullscreenElement: Element | null
  documentElement: { requestFullscreen?: () => Promise<void> }
  exitFullscreen?: () => Promise<void>
  addEventListener: (t: 'fullscreenchange', f: () => void) => void
  removeEventListener: (t: 'fullscreenchange', f: () => void) => void
}

const read = (s: Pick<Storage, 'getItem'>): TvSettings => {
  try {
    return JSON.parse(s.getItem('tv') || '{}') as TvSettings
  } catch {
    return {}
  }
}

export function TableDisplay({
  tables,
  mapImages,
  icons,
  markers,
  now,
  storage,
  onLeave,
  size = () => ({ w: window.innerWidth, h: window.innerHeight }),
  doc = document as unknown as FullScreen,
}: {
  tables: Tables
  mapImages: Record<string, string>
  icons: Record<string, string>
  markers: Record<string, string>
  now: () => number
  storage: Pick<Storage, 'getItem' | 'setItem'>
  onLeave: () => void
  size?: () => { w: number; h: number }
  doc?: FullScreen
}) {
  const [tv, setTv] = useState<TvSettings>(() => read(storage))
  const [panel, setPanel] = useState(false)
  // The world or region map on screen instead of the table (null: the table), and the region list.
  const [atlas, setAtlas] = useState<string | null>(null)
  const [regions, setRegions] = useState(false)
  const [full, setFull] = useState(() => !!doc.fullscreenElement)
  useEffect(() => {
    const f = () => setFull(!!doc.fullscreenElement)
    doc.addEventListener('fullscreenchange', f)
    return () => doc.removeEventListener('fullscreenchange', f)
  }, [doc])
  const toggleFull = () => {
    // Blocked or unsupported (some phones): nothing happens.
    const p = full ? doc.exitFullscreen?.() : doc.documentElement.requestFullscreen?.()
    p?.catch(() => undefined)
  }
  const [pan, setPan] = useState<[number, number]>([0, 0])
  const drag = useRef<[number, number] | null>(null)
  const save = (t: TvSettings) => {
    setTv(t)
    try {
      storage.setItem('tv', JSON.stringify(t))
    } catch {
      // Storage blocked: the setting lasts until the page closes.
    }
  }
  useEffect(() => {
    const up = () => (drag.current = null)
    window.addEventListener('pointerup', up)
    return () => window.removeEventListener('pointerup', up)
  }, [])
  const id = liveMapId(tables.maps as Maps, tables.cur)
  const g = grid(tables.maps as Maps, id)
  const image = id ? mapImages[id] : undefined
  const chars = tables.chars as Record<string, Sheet>
  const all = tables.maps as Record<string, MapEntry>
  const world = worldMapId(all)
  const open = unlockedRegions(all)
  // A map that was locked again or unmarked goes back to the table.
  const atlasId = atlas && (atlas === world || open.includes(atlas)) ? atlas : null
  const showAtlas = (k: string) => {
    setAtlas(k)
    setRegions(false)
  }
  const rot = tv.rot || 0
  const screen = size()
  const area = turnedSize(rot, screen.w, screen.h)
  // The turned area: a quarter turn lays the picture along the other side of the table.
  const turn: React.CSSProperties = {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: `${area.w}px`,
    height: `${area.h}px`,
    transform: `translate(-50%, -50%) rotate(${rot}deg)`,
    overflow: 'hidden',
  }
  // Real size: the view centres on the party once, then stays still, so the map never slides under the
  // miniatures. "Center on party" (or another map) centres it again.
  const party = g ? (Object.values(chars).filter((c) => c.ap !== false && c.ap !== 'no' && c.mx != null && onMap(c, id)) as { mx: number; my: number }[]) : []
  const centre = g ? partyCentre(g.cols, g.rows, party) : null
  const [anchor, setAnchor] = useState<{ id: string; c: [number, number] } | null>(null)
  const fresh = !!id && party.length > 0 && anchor?.id !== id
  // React's way to adjust state from what's on screen: set during render, it re-renders at once.
  if (fresh) setAnchor({ id: id!, c: centre! })
  let style: React.CSSProperties = { width: '100%', height: '100%', left: 0, top: 0 }
  if (g && tv.mode === 'real') {
    const c = anchor?.id === id ? anchor.c : centre!
    const b = realSizeBox(tv, area.w, area.h, g.cols, g.m.w as number, g.m.h as number, c, pan, screen.w)
    style = { width: `${b.width}px`, height: `${b.height}px`, left: `${b.left}px`, top: `${b.top}px` }
  }
  return (
    <>
      <div
        className="tv"
        id="tv"
        onPointerDown={(e) => tv.mode === 'real' && (drag.current = [e.clientX, e.clientY])}
        onPointerMove={(e) => {
          if (!drag.current) return
          const [x, y] = drag.current
          drag.current = [e.clientX, e.clientY]
          const [dx, dy] = turnedDrag(rot, e.clientX - x, e.clientY - y)
          setPan(([a, b]) => [a + dx, b + dy])
        }}
      >
        {atlasId ? (
          <div style={turn}>
            {mapImages[atlasId] ? (
              <img id="tva" src={mapImages[atlasId]} alt={`Map: ${String(all[atlasId]!.name ?? '')}`} />
            ) : (
              <p style={{ color: '#bbb', padding: 24 }}>Loading the map…</p>
            )}
          </div>
        ) : g && image ? (
          <div style={turn}>
            <MapView
              g={g}
              image={image}
              chars={chars}
              enemies={tables.enemies}
              dm={false}
              selected="c:"
              combat={tables.combat}
              icons={icons}
              markers={markers}
              now={now()}
              style={style}
              minis={!!tv.bk}
            />
          </div>
        ) : (
          <p style={{ color: '#bbb', padding: 24 }}>Waiting for the GM to show a map…</p>
        )}
      </div>
      <div id="tvb">
        {atlasId && <button onClick={() => setAtlas(null)}>Back to the table</button>}
        {world && atlasId !== world && <button onClick={() => showAtlas(world)}>World map</button>}
        {open.length > 0 && (
          <button aria-expanded={regions} onClick={() => (open.length === 1 ? showAtlas(open[0]!) : setRegions(!regions))}>
            Region map
          </button>
        )}
        <button onClick={toggleFull}>{full ? 'Leave full screen' : 'Full screen'}</button>
        {regions && (
          <div id="tvr" aria-label="Region maps">
            {open.map((k) => (
              <button key={k} className={k === atlasId ? 'pri' : ''} onClick={() => showAtlas(k)}>
                {String(all[k]!.name ?? k)}
              </button>
            ))}
          </div>
        )}
      </div>
      <button id="tvg" title="Table settings" aria-label="Table settings" onClick={() => setPanel(!panel)}>
        ⚙
      </button>
      {panel && (
        <div id="tvp">
          <b>Table view</b>
          <div className="row">
            <label className="sub">
              <input type="radio" name="tvm" checked={tv.mode !== 'real'} onChange={() => save({ ...tv, mode: 'fit' })} style={{ width: 'auto' }} /> Fit the map to the screen
            </label>
          </div>
          <div className="row">
            <label className="sub">
              <input type="radio" name="tvm" checked={tv.mode === 'real'} onChange={() => save({ ...tv, mode: 'real' })} style={{ width: 'auto' }} /> Real size (for miniatures)
            </label>
          </div>
          <div className="row">
            <label className="sub">
              Square size (mm) <input type="number" value={tv.sq || 25} onChange={(e) => save({ ...tv, sq: Number(e.target.value) || 25 })} style={{ width: 80 }} />
            </label>
            <label className="sub">
              Projected width (mm) <input type="number" value={tv.pw || 1200} onChange={(e) => save({ ...tv, pw: Number(e.target.value) || 1200 })} style={{ width: 90 }} />
            </label>
          </div>
          <p className="note">Measure the width of the projected picture on the table, in millimetres. In real size the view centres on the party once and then stays still, so the map never slides under the miniatures. Drag it to move it, or press Center on party.</p>
          <div className="row">
            <label className="sub">
              <input type="checkbox" checked={!!tv.bk} onChange={(e) => save({ ...tv, bk: e.target.checked })} style={{ width: 'auto' }} /> Miniatures on the table: every token is a black square, so
              no light lands on the painted minis
            </label>
          </div>
          <div className="row">
            <label className="sub">
              Turn the picture{' '}
              <select aria-label="Turn the picture" value={rot} onChange={(e) => save({ ...tv, rot: Number(e.target.value) as TvSettings['rot'] })}>
                <option value={0}>Not turned</option>
                <option value={90}>A quarter turn right (90°)</option>
                <option value={180}>Upside down (180°)</option>
                <option value={270}>A quarter turn left (270°)</option>
              </select>
            </label>
          </div>
          <p className="note">Turn it a quarter when the projector's long side runs along the table's length, so the map reads the right way from your seat.</p>
          <div className="row">
            <button
              onClick={() => {
                setPan([0, 0])
                setAnchor(null)
              }}
            >
              Center on party
            </button>
            <button onClick={() => setPanel(false)}>Close</button>
            <button onClick={onLeave}>Leave table view</button>
          </div>
        </div>
      )}
    </>
  )
}
