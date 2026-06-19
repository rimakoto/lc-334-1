import { useTeaStore } from '@/store/useTeaStore'
import { TEA_CONFIGS } from '@/config/teaConfig'
import type { TeaType } from '@/store/useTeaStore'
import { useMemo } from 'react'

const TEA_TYPES: TeaType[] = ['black', 'green', 'floral']

const TEA_ICONS: Record<TeaType, string> = {
  black: '🫖',
  green: '🍃',
  floral: '🌸',
}

export default function TeaSelector() {
  const teaType = useTeaStore((s) => s.teaType)
  const setTeaType = useTeaStore((s) => s.setTeaType)
  const currentConfig = TEA_CONFIGS[teaType]

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <div className="absolute top-8 right-8 text-right">
        <h1
          className="text-3xl tracking-widest opacity-60"
          style={{
            fontFamily: '"Noto Serif SC", "Songti SC", "SimSun", serif',
            color: currentConfig.teaColor,
            transition: 'color 0.8s ease',
          }}
        >
          {currentConfig.name}
        </h1>
        <p
          className="text-sm tracking-wider opacity-30 mt-1"
          style={{
            fontFamily: '"Noto Serif SC", "Songti SC", "SimSun", serif',
            color: currentConfig.teaColor,
            transition: 'color 0.8s ease',
          }}
        >
          {currentConfig.nameEn}
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-auto">
        <div
          className="flex items-center gap-3 px-5 py-3 rounded-full backdrop-blur-xl"
          style={{
            background: 'rgba(30, 22, 16, 0.6)',
            border: '1px solid rgba(255, 240, 220, 0.12)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          {TEA_TYPES.map((type) => {
            const cfg = TEA_CONFIGS[type]
            const isActive = teaType === type
            return (
              <button
                key={type}
                onClick={() => setTeaType(type)}
                className="flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-500"
                style={{
                  background: isActive
                    ? `rgba(${hexToRgbValues(cfg.teaColor)}, 0.25)`
                    : 'transparent',
                  border: isActive
                    ? `1px solid rgba(${hexToRgbValues(cfg.teaColor)}, 0.4)`
                    : '1px solid transparent',
                  color: isActive ? cfg.teaColor : 'rgba(255, 240, 220, 0.45)',
                  boxShadow: isActive
                    ? `0 0 20px rgba(${hexToRgbValues(cfg.teaColor)}, 0.15)`
                    : 'none',
                  fontFamily: '"Noto Serif SC", "Songti SC", "SimSun", serif',
                }}
              >
                <span className="text-base">{TEA_ICONS[type]}</span>
                <span className="text-sm tracking-wider">{cfg.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="absolute bottom-10 left-8">
        <p
          className="text-xs tracking-widest opacity-20"
          style={{
            fontFamily: '"Noto Serif SC", "Songti SC", "SimSun", serif',
            color: '#FFF0DC',
          }}
        >
          拖拽旋转 · 靠近杯口扰动热气
        </p>
      </div>
    </div>
  )
}

function hexToRgbValues(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r}, ${g}, ${b}`
}
