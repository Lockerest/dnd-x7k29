// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fakeKit } from '../testing/fakeKit'
import { PictureImport } from './PictureImport'
import { ImagesContext } from './imageKit'

afterEach(cleanup)

const png = (name: string) => new File(['x'], name, { type: 'image/png' })
const enemies = { w: { name: 'Wolf' }, w2: { name: 'Wolf 2' } } as never
const chars = { h: { name: 'Aurelia', cls: 'thief' } } as never

function show(kit = fakeKit, withSaved = true) {
  const setIcon = vi.fn(async () => {})
  const setPortrait = vi.fn(async () => {})
  const setBossArt = vi.fn(async () => {})
  const savePicture = vi.fn(async () => {})
  const onSaved = vi.fn()
  render(
    <ImagesContext.Provider value={kit}>
      <PictureImport enemies={enemies} chars={chars} setIcon={setIcon} setPortrait={setPortrait} setBossArt={setBossArt} savePicture={savePicture} onSaved={withSaved ? onSaved : undefined} />
    </ImagesContext.Provider>,
  )
  return { setIcon, setPortrait, setBossArt, savePicture, onSaved }
}
const pick = async (files: File[] | null) => {
  fireEvent.change(screen.getByLabelText('Picture files'), { target: { files } })
  await act(async () => void (await new Promise((r) => setTimeout(r, 50))))
}

describe('Import pictures', () => {
  it('saves portraits, token icons and boss art for every matching sheet', async () => {
    const { setIcon, setPortrait, setBossArt, savePicture, onSaved } = show()
    expect(screen.getByText(/Name each file/)).toBeInTheDocument()
    const click = vi.spyOn(screen.getByLabelText('Picture files') as HTMLInputElement, 'click')
    fireEvent.click(screen.getByRole('button', { name: 'Import pictures' }))
    expect(click).toHaveBeenCalled()
    await pick([png('Wolf.png'), png('Wolf art.png'), png('Assassin.png'), png('Nope.png')])
    expect(setPortrait).toHaveBeenCalledWith('w', 'data:image/jpeg;720x960')
    expect(setPortrait).toHaveBeenCalledWith('w2', 'data:image/jpeg;720x960')
    expect(setIcon).toHaveBeenCalledWith('e:w', 'data:image/jpeg;96x96')
    expect(setIcon).toHaveBeenCalledWith('c:h', 'data:image/jpeg;96x96')
    expect(setPortrait).toHaveBeenCalledWith('h', 'data:image/jpeg;720x960')
    expect(setBossArt).toHaveBeenCalledTimes(2)
    expect(savePicture).toHaveBeenCalledWith('wolf', 'portrait', 'data:image/jpeg;720x960')
    expect(savePicture).toHaveBeenCalledWith('wolf', 'art', expect.any(String))
    expect(savePicture).toHaveBeenCalledWith('nope', 'icon', 'data:image/jpeg;96x96')
    expect(onSaved).toHaveBeenCalled()
    expect(screen.getByText('4 pictures saved to the library; 3 sheets on the table updated')).toBeInTheDocument()
  })

  it('a picture that cannot be read', async () => {
    const { setPortrait } = show({ ...fakeKit, load: async () => Promise.reject(new Error('bad')) }, false)
    await pick([png('Wolf.png'), png('.png')])
    expect(setPortrait).not.toHaveBeenCalled()
    expect(screen.getByText("0 pictures saved to the library; 0 sheets on the table updated; couldn't read Wolf.png")).toBeInTheDocument()
  })

  it('choosing nothing does nothing', async () => {
    show()
    await pick([])
    await pick(null)
    expect(screen.queryByText(/updated/)).toBeNull()
  })
})
