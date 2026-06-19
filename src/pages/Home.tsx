import TeaCupScene from '@/components/TeaCupScene'
import TeaSelector from '@/components/TeaSelector'

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden relative">
      <TeaCupScene />
      <TeaSelector />
    </div>
  )
}
