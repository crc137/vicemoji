"use client"

import type React from "react"
import { cn } from "@/lib/utils"
import { type ButtonHTMLAttributes, forwardRef } from "react"

interface KeyboardButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

const KeyboardButton = forwardRef<HTMLButtonElement, KeyboardButtonProps>(({ className, children, ...props }, ref) => {
  const playClickSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 800
    oscillator.type = "sine"

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.1)
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound()
    props.onClick?.(e)
  }

  return (
    <div className="relative inline-block">
      <div className="absolute bottom-[-8px] left-[50%] translate-x-[-50%] w-[110%] h-6 bg-black rounded-[50%] shadow-[0_0_20px_rgba(0,0,0,0.8)]" />

      <button
        ref={ref}
        className={cn(
          "relative px-16 py-10 text-2xl font-mono font-bold text-black uppercase tracking-wider",
          "bg-gradient-to-b from-white via-gray-100 to-gray-300",
          "rounded-[32px]",
          "border-t-4 border-white",
          "transform transition-all duration-150 ease-out",
          "hover:brightness-105",
          "active:translate-y-2",
          "before:absolute before:inset-0 before:rounded-[32px]",
          "before:bg-gradient-to-b before:from-white/40 before:to-transparent before:pointer-events-none",
          "shadow-[0_16px_0_0_rgb(100,90,70),0_18px_0_0_rgb(60,50,30),0_20px_32px_0_rgb(0,0,0,0.7)]",
          "hover:shadow-[0_16px_0_0_rgb(100,90,70),0_18px_0_0_rgb(60,50,30),0_20px_40px_0_rgb(0,0,0,0.8)]",
          "active:shadow-[0_6px_0_0_rgb(100,90,70),0_8px_0_0_rgb(60,50,30),0_10px_20px_0_rgb(0,0,0,0.6)]",
          className,
        )}
        {...props}
        onClick={handleClick}
      >
        <div className="absolute left-[35%] top-0 bottom-0 w-3 bg-gradient-to-b from-white via-gray-100 to-gray-300 rounded-full opacity-80" />
        <div className="absolute left-[42%] top-0 bottom-0 w-3 bg-gradient-to-b from-white via-gray-100 to-gray-300 rounded-full opacity-80" />

        <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">{children}</span>
      </button>
    </div>
  )
})

KeyboardButton.displayName = "KeyboardButton"

export { KeyboardButton }
