import { create } from 'zustand'

export type TeaType = 'black' | 'green' | 'floral'

interface TeaStore {
  teaType: TeaType
  setTeaType: (type: TeaType) => void
  mousePos3D: [number, number, number]
  setMousePos3D: (pos: [number, number, number]) => void
}

export const useTeaStore = create<TeaStore>((set) => ({
  teaType: 'black',
  setTeaType: (type) => set({ teaType: type }),
  mousePos3D: [0, -10, 0],
  setMousePos3D: (pos) => set({ mousePos3D: pos }),
}))
