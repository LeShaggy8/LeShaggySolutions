// Laptop + celular con una interfaz de ejemplo (decorativo, sin datos reales).
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md md:max-w-none">
      <div className="rounded-t-xl border border-white/15 bg-navy-deep p-2 shadow-2xl shadow-black/40">
        <div className="aspect-[16/10] rounded-md bg-white p-4">
          <div className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full bg-black/15" />
            <i className="h-2 w-2 rounded-full bg-black/15" />
            <i className="h-2 w-2 rounded-full bg-black/15" />
          </div>
          <div className="mt-4 h-3 w-2/3 rounded bg-navy" />
          <div className="mt-2 h-2 w-1/2 rounded bg-black/15" />
          <div className="mt-4 h-6 w-24 rounded bg-turquoise" />
          <div className="mt-5 grid grid-cols-3 gap-2">
            <div className="h-14 rounded bg-mist" />
            <div className="h-14 rounded bg-mist" />
            <div className="h-14 rounded bg-mist" />
          </div>
        </div>
      </div>
      <div className="mx-auto h-2.5 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-white/20" />
      <div className="absolute -bottom-6 right-2 w-24 rounded-2xl border border-white/20 bg-navy-deep p-1.5 shadow-xl shadow-black/50 sm:right-0 sm:w-28">
        <div className="aspect-[9/17] rounded-xl bg-white p-2">
          <div className="mx-auto h-1 w-8 rounded bg-black/20" />
          <div className="mt-3 h-2 w-3/4 rounded bg-navy" />
          <div className="mt-3 space-y-1.5">
            <div className="ml-auto h-4 w-4/5 rounded-lg bg-turquoise" />
            <div className="h-4 w-3/5 rounded-lg bg-mist" />
            <div className="ml-auto h-4 w-2/3 rounded-lg bg-turquoise" />
          </div>
        </div>
      </div>
    </div>
  )
}
