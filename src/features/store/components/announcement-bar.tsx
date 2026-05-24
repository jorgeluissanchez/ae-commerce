import { ArrowRight } from 'lucide-react'

export function AnnouncementBar() {
  return (
    <div className="bg-[#F0F0EB] py-2 px-4 flex items-center justify-between gap-2">
      <span className="font-medium text-[#FF0000] text-[11px] uppercase tracking-wide">
        COMPRA EN LÍNEA Y RECOGE GRATIS EN TIENDA CON CLICK &amp; COLLECT
      </span>
      <ArrowRight className="size-3.5 shrink-0" />
    </div>
  )
}
