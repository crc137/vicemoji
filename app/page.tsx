/*
✨ CoonDev • https://dev.coonlink.com/

 ▄█▄    ████▄ ████▄    ▄   ██▄   ▄███▄      ▄
 █▀ ▀▄  █   █ █   █     █  █  █  █▀   ▀      █
 █   ▀  █   █ █   █ ██   █ █   █ ██▄▄   █     █
 █▄  ▄▀ ▀████ ▀████ █ █  █ █  █  █▄   ▄▀ █    █
 ▀███▀              █  █ █ ███▀  ▀███▀    █  █
                    █   ██                 █▐
                                           ▐
*/

"use client"
import { useCallback, useEffect, useState, type ReactNode } from "react"
const BG = ['#b38ede', '#a584eb', '#b299c3', '#bdb2f1', '#fc9bfc', '#f36da7', '#fca1c2','#fdd069', '#8af9b9', '#d9ebd4', '#94d7e0', '#bde8f1', '#a8b6d7', '#acbce0','#bbb5ae', '#ffffff', '#000000']
type Mode = 'square' | 'circle' | 'cutout' | 'custom' | 'svg' | 'upscale' | 'original'
import { CoonDevIcon } from "coonlink-telegramicons"
import { CDN } from "@/lib/site"

function Download({href, name, id, hidden, children}: {href: string; name: string; id?: string; hidden?: boolean; children: ReactNode}) {return <a id={id}href={href}download={name}hidden={hidden}onClick={(e) => {e.preventDefault(); downloadFile(href, name)}}>{children}</a>}

function PromptButton({text}: {text: string}) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)

  const close = useCallback(() => {
    setClosing(true)
    setTimeout(() => {setOpen(false); setClosing(false)}, 150)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {if (e.key === 'Escape') close()}
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open, close])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {document.body.style.overflow = prev}
  }, [open])

  const q = encodeURIComponent(text)
  const providers = [{name: 'Perplexity', by: 'answer engine', tag: 'P', bg: '#20808d', fg: '#fff', href: `https://www.perplexity.ai/search?q=${q}`},{name: 'Grok', by: 'xAI', tag: 'G', bg: '#ededed', fg: '#000', href: `https://grok.com/?q=${q}`},{name: 'Google AI', by: 'AI Mode', tag: 'G', bg: '#4285f4', fg: '#fff', href: `https://www.google.com/search?udm=50&q=${q}`},{name: 'ChatGPT', by: 'OpenAI', tag: 'GPT', bg: '#10a37f', fg: '#fff', href: `https://chatgpt.com/?q=${q}`}]

  return (
    <>
      <button type="button" className="ml-auto inline-flex items-center gap-1.5 whitespace-nowrap" title="create this avatar with AI" onClick={() => setOpen(true)}><CoonDevIcon.I002453 className="w-4 h-4" />prompt</button>
      {open && (
        <div className={'pmodal' + (closing ? ' closing' : '')} role="dialog" aria-modal="true" aria-label="create this avatar with AI" onClick={(e) => {if (e.target === e.currentTarget) close()}}>
          <div className="pbox">
            <div className="phead">
              <div>
                <h3>create this avatar with AI</h3>
                <p className="pnote">pick a service — it opens with the prompt and starts generating</p>
              </div>
              <button type="button" className="pclose" aria-label="close" onClick={close} autoFocus>×</button>
            </div>
            <div className="pprompt">{text}</div>
            <div className="pgrid">
              {providers.map((p) => (
                <a key={p.name} className="pgo" href={p.href} target="_blank" rel="noopener noreferrer" onClick={close}>
                  
                  <span><b>{p.name}</b><small>{p.by}</small></span>
                  <span className="arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

type Avatar = {
  id: string
  label: string
  bg: string
  generator_ai: string
  upscale_px: number
  svg_kb: number
  svg_cutout_kb: number
  files: {
    original?: string
    square: string
    circle: string
    cutout: string
    svg: string
    svg_cutout: string
    upscale: string
  }
}

type Data = {
  avatars: Avatar[]
  contacts: string[]
}

type Big = {
  src: string
  title: string
  sub?: string
  file?: string
  fill?: string
  round?: boolean
  px?: boolean
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const im = new Image()
    im.crossOrigin = 'anonymous'
    im.onload = () => resolve(im)
    im.onerror = reject
    im.src = src
  })

const saveCanvas = (cv: HTMLCanvasElement, name: string) =>
  cv.toBlob((b) => {
    if (!b) return
    const x = document.createElement('a')
    x.href = URL.createObjectURL(b)
    x.download = name
    document.body.appendChild(x)
    x.click()
    x.remove()
  }, 'image/png')

const downloadFile = (href: string, name: string) => {
  fetch(href).then((r) => r.blob()).then((b) => {
    const url = URL.createObjectURL(b)
    const x = document.createElement('a')
    x.href = url
    x.download = name
    document.body.appendChild(x)
    x.click()
    x.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }).catch(() => window.open(href, '_blank'))
}

async function render(src: string, S: number, name: string, colour?: string, round?: boolean) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = S
  const g = cv.getContext('2d')
  if (!g) return
  g.imageSmoothingQuality = 'high'
  if (round) {
    g.beginPath()
    g.arc(S / 2, S / 2, S / 2, 0, 7)
    g.clip()
  }
  if (colour) {
    g.fillStyle = colour
    g.fillRect(0, 0, S, S)
  }
  g.drawImage(await loadImage(src), 0, 0, S, S)
  saveCanvas(cv, name)
}

function AvatarCard({ avatar, onOpen }: { avatar: Avatar; onOpen: (big: Big) => void }) {
  const [mode, setMode] = useState<Mode>('square')
  const [colour, setColour] = useState(avatar.bg)
  const [round, setRound] = useState(true)
  const p = `${CDN}/avatars/${avatar.id}/`
  const modes: Mode[] = ['square', 'circle', 'cutout', 'custom', 'svg', 'upscale']
  if (avatar.files.original) modes.push('original')
  let src = p + avatar.files.square
  if (mode === 'square' || mode === 'circle' || mode === 'cutout') src = p + `${mode}.png`
  else if (mode === 'svg') src = p + avatar.files.svg
  else if (mode === 'upscale') src = p + avatar.files.upscale
  else if (mode === 'original') src = p + (avatar.files.original ?? avatar.files.square)
  else if (mode === 'custom') src = p + avatar.files.cutout
  const showCustom = mode === 'custom'
  const swatches = Array.from(new Set([avatar.bg, ...BG]))

  const open = () => {
    const sub =mode === 'custom'? 'custom background: use the download button on the card': mode === 'original'? 'the game file, 128 × 128': mode === 'upscale'? `upscale, ${avatar.upscale_px} px`: mode
    onOpen({src,title: avatar.label,sub,px: mode === 'original',file: mode === 'custom' ? '' : `${avatar.id}-${src.split('/').pop()}`,fill: mode === 'custom' ? colour : undefined,round: mode === 'custom' && round})
  }

  return (
    <div className="card">
      <div className="stage"role="button"tabIndex={0}aria-label={`open ${avatar.label} bigger`}onClick={open}onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            open()
        }}}>
        <div className={'fill' + (showCustom && round ? ' round' : '')}style={{ background: showCustom ? colour : 'none' }}/>
        <img src={src} alt={avatar.label} className={mode === 'original' ? 'px' : undefined} loading="lazy" />
      </div>

      <div className="name">{avatar.label}</div>
      <div className="chips">{modes.map((m) => (<button key={m}type="button"className={m === mode ? 'on' : undefined}onClick={() => setMode(m)}>{m === 'custom' ? 'custom bg' : m}</button>))}</div>

      <div className={'custom' + (showCustom ? ' on' : '')}>
        {swatches.map((c) => (<i key={c}style={{ background: c }}title={c}onClick={() => setColour(c)}/>))}
        <input type="color" value={colour} onChange={(e) => setColour(e.target.value)} />
        <label><input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} />circle</label>
      </div>

      <div className="flex items-center justify-between">
      <div className="dl">
        {mode === 'upscale' && (<Download href={p + avatar.files.upscale} name={`${avatar.id}-${avatar.files.upscale}`}>upscale {avatar.upscale_px} px</Download>)}
        {mode === 'original' && avatar.files.original && (<Download href={p + avatar.files.original} name={`${avatar.id}-${avatar.files.original}`}>game file 128 × 128</Download>)}
        {(mode === 'square' || mode === 'circle' || mode === 'cutout') &&[1024, 512, 256].map((s) => (<button key={s}type="button"title={`${s} × ${s} png`}onClick={() => render(p + `${mode}.png`, s, `${avatar.id}-${mode}-${s}.png`)}>{s}</button>))}
        {mode === 'svg' && (
          <>
            <Download href={p + avatar.files.svg} name={`${avatar.id}-${avatar.files.svg}`}>svg with background ({avatar.svg_kb} kb)</Download>
            <Download href={p + avatar.files.svg_cutout} name={`${avatar.id}-${avatar.files.svg_cutout}`}>svg head only ({avatar.svg_cutout_kb} kb)</Download>
          </>
        )}
        {mode === 'custom' && (<button type="button"onClick={() =>render(p + avatar.files.cutout,1024,`${avatar.id}-${colour.slice(1)}-${round ? 'circle' : 'square'}.png`,colour,round)}>download png</button>)}
        {avatar.generator_ai && <PromptButton text={avatar.generator_ai} />}
      </div>
      </div>
    </div>
  )
}

function Lightbox({ big, onClose }: { big: Big | null; onClose: () => void }) {
  useEffect(() => {
    if (!big) return
    const onKey = (e: KeyboardEvent) => {if (e.key === 'Escape') onClose()}
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [big, onClose])

  if (!big) return null

  return (
    <div id="lb"onClick={(e) => {if (e.target === e.currentTarget) onClose()}}>
      <div className="box">
        <div className="pic">
          <div className={'fill' + (big.round ? ' round' : '')}style={{ background: big.fill || 'none' }}/>
          <img src={big.src} alt={big.title} className={big.px ? 'px' : undefined} />
        </div>
        <div className="cap">{big.title}</div>
        <div className="sub">{big.sub || ''}</div>
        <div className="row">
          <Download id="lb-dl" href={big.src} name={big.file ?? ''} hidden={!big.file}>download</Download>
          <button id="lb-x" type="button" onClick={onClose}>close</button>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [data, setData] = useState<Data | null>(null)
  const [big, setBig] = useState<Big | null>(null)

  useEffect(() => {
    let alive = true
    fetch(`${CDN}/data.json`).then((r) => r.json()).then((d: Data) => {if (alive) setData(d)}).catch(() => {})
    return () => {alive = false}
  }, [])

  const close = useCallback(() => setBig(null), [])
  const lead = data? `the ${data.avatars.length} memoji-style contact avatars from the in-game phone. the game stores them at only 128 × 128, so every big version is an upscale. each one comes as: square, circle with transparent corners, head cut out, any background colour, svg, the upscale as it was posted, and the original 128 px game file where a copy exists.`: 'the memoji-style contact avatars from the in-game phone.'
  const contacts = data?.contacts ?? []

  return (
    <>
      <main>
        <header>
          <h1><img src={`${CDN}/favicon.png`} alt="" />vicemoji</h1>
          <a className="gh" href="https://github.com/crc137/vicemoji"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" display="inline-block" overflow="visible" style={{marginRight: '.25em'}}><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg>github</a>
        </header>

        <p className="lead" id="lead">{lead}</p>
        <div className="grid" id="grid">{data?.avatars.map((a) => (<AvatarCard key={a.id} avatar={a} onOpen={setBig} />))}</div>

        <footer>
          fan project, not affiliated with Rockstar Games. the avatars and game textures belong to
          their owners. code is Apache-2.0.
        </footer>
      </main>

      <Lightbox big={big} onClose={close} />
    </>
  )
}
