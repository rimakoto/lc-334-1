import type { TeaType } from '@/store/useTeaStore'

export interface TeaConfig {
  id: TeaType
  name: string
  nameEn: string
  cupColor: string
  cupRoughness: number
  cupMetalness: number
  cupClearcoat: number
  teaColor: string
  teaOpacity: number
  steamColor: [number, number, number]
  steamSpeed: number
  steamSize: number
  steamDensity: number
  steamSpin: number
  steamSpread: number
}

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  return [r, g, b]
}

export const TEA_CONFIGS: Record<TeaType, TeaConfig> = {
  black: {
    id: 'black',
    name: '红茶',
    nameEn: 'Black Tea',
    cupColor: '#F5F0E8',
    cupRoughness: 0.25,
    cupMetalness: 0.02,
    cupClearcoat: 0.8,
    teaColor: '#C4722A',
    teaOpacity: 0.75,
    steamColor: hexToRgb('#FFE8D0'),
    steamSpeed: 0.35,
    steamSize: 1.0,
    steamDensity: 1.2,
    steamSpin: 0.1,
    steamSpread: 1.0,
  },
  green: {
    id: 'green',
    name: '绿茶',
    nameEn: 'Green Tea',
    cupColor: '#8BAF8B',
    cupRoughness: 0.35,
    cupMetalness: 0.08,
    cupClearcoat: 0.6,
    teaColor: '#7BA05B',
    teaOpacity: 0.55,
    steamColor: hexToRgb('#D8E8C8'),
    steamSpeed: 0.5,
    steamSize: 0.7,
    steamDensity: 0.8,
    steamSpin: 0.05,
    steamSpread: 0.8,
  },
  floral: {
    id: 'floral',
    name: '花茶',
    nameEn: 'Floral Tea',
    cupColor: '#E8BCC5',
    cupRoughness: 0.3,
    cupMetalness: 0.05,
    cupClearcoat: 0.7,
    teaColor: '#C8909B',
    teaOpacity: 0.6,
    steamColor: hexToRgb('#FFD8E4'),
    steamSpeed: 0.42,
    steamSize: 0.85,
    steamDensity: 1.0,
    steamSpin: 0.4,
    steamSpread: 0.9,
  },
}
