'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'

interface Option {
  value: string
  label: string
}

interface CustomSelectProps {
  options: Option[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  /** ghost = transparent trigger for hero search bar; light = bordered for forms */
  variant?: 'ghost' | 'light'
  className?: string
  id?: string
}

export default function CustomSelect({
  options,
  value,
  onChange,
  placeholder = 'Select…',
  variant = 'light',
  className = '',
  id,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false)
  const [panelStyle, setPanelStyle] = useState<React.CSSProperties>({})
  const triggerRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const selectedLabel = options.find((o) => o.value === value)?.label ?? ''
  const isGhost = variant === 'ghost'

  const close = useCallback(() => setOpen(false), [])

  // Compute panel position from trigger's bounding rect
  const openPanel = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setPanelStyle({
        position: 'fixed',
        top: rect.bottom + 8,
        left: rect.left,
        minWidth: Math.max(rect.width, isGhost ? 180 : rect.width),
        zIndex: 9999,
      })
    }
    setOpen((v) => !v)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    function onOutside(e: MouseEvent) {
      const target = e.target as Node
      const inTrigger = containerRef.current?.contains(target)
      const inPanel = panelRef.current?.contains(target)
      if (!inTrigger && !inPanel) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onOutside)
    }
  }, [close])

  const panel = (
    <div
      ref={panelRef}
      role="listbox"
      style={panelStyle}
      className={[
        'rounded-xl overflow-hidden',
        'shadow-[0_8px_32px_rgba(0,0,0,0.22)] border',
        isGhost
          ? 'bg-[#0D1A3E] border-white/10'
          : 'bg-white border-[#E2E8F0]',
        'animate-dropdown',
      ].join(' ')}
    >
      {options.map((opt, i) => {
        const isSelected = opt.value === value
        return (
          <button
            key={opt.value}
            role="option"
            aria-selected={isSelected}
            type="button"
            onClick={() => { onChange(opt.value); close() }}
            className={[
              'flex items-center w-full text-left px-4 py-2.5 text-sm transition-all duration-150 cursor-pointer relative',
              i !== options.length - 1
                ? isGhost ? 'border-b border-white/5' : 'border-b border-[#F1F5F9]'
                : '',
              isSelected
                ? isGhost
                  ? 'bg-[#CC1111]/10 text-white font-semibold'
                  : 'bg-[#FEF2F2] text-[#CC1111] font-semibold'
                : isGhost
                  ? 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
                  : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#1E293B]',
            ].join(' ')}
          >
            {isSelected && (
              <span className="absolute left-0 top-0 bottom-0 w-0.5 rounded-r bg-[#CC1111]" />
            )}
            <span className="pl-1">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )

  return (
    <div ref={containerRef} className={`relative ${className}`} id={id}>
      <button
        ref={triggerRef}
        type="button"
        onClick={openPanel}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={[
          'flex items-center justify-between gap-2 w-full cursor-pointer transition-all duration-200 group',
          isGhost
            ? 'bg-transparent text-[#64748B] hover:text-[#1E293B] text-sm py-0'
            : 'bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm text-[#1E293B] hover:border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#CC1111]/30 focus:border-[#CC1111]',
        ].join(' ')}
      >
        <span className={value ? 'text-[#1E293B]' : 'text-[#94A3B8]'}>
          {selectedLabel || placeholder}
        </span>
        <svg
          className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''} ${isGhost ? 'text-[#94A3B8] group-hover:text-[#64748B]' : 'text-[#94A3B8]'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {open && mounted && createPortal(panel, document.body)}
    </div>
  )
}
