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

import type {Metadata, Viewport} from 'next'
import './globals.css'
import {CDN} from '@/lib/site'
const url = CDN
const shareDescription = "the memoji-style contact avatars from GTA VI's in-game phone, in every format: square, circle, cutout, any colour, svg."
const image = {url: `${CDN}/og.png`, width: 1200, height: 630, alt: 'fifteen cartoon contact avatars in coloured circles above the word vicemoji'}
export const viewport: Viewport = {themeColor: '#000000'}

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: 'vicemoji: the contact avatars from the phone, in every format',
  description: "the memoji-style contact avatars from GTA VI's in-game phone. square, circle, transparent cutout, any background colour and svg. free to download.",
  icons: {
    icon: [{url: `${CDN}/favicon.ico`, sizes: '48x48'}, {url: `${CDN}/favicon.png`, type: 'image/png'}],
    apple: `${CDN}/apple-touch-icon.png`,
  },
  openGraph: {type: 'website', title: 'vicemoji', description: shareDescription, url: '/', images: [image]},
  twitter: {card: 'summary_large_image', title: 'vicemoji', description: shareDescription, images: [image]},
}

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {return (<html lang="en"><body className="">{children}</body></html>)}
