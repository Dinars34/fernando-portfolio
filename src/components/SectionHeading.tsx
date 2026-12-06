export function SectionHeading({ label }: { label: string }) {
  return (
    <div className="sticky top-0 z-30 -mx-6 mb-4 border-b border-[#1E2631]/60 bg-[#0B0F14]/85 px-6 py-3.5 pr-28 backdrop-blur-md lg:static lg:mx-0 lg:mb-6 lg:border-none lg:bg-transparent lg:px-0 lg:py-0 lg:pr-0 lg:backdrop-blur-none">
      <h2 className="font-mono text-xs font-medium tracking-[0.14em] text-[#F59E0B] uppercase">
        {label}
      </h2>
    </div>
  )
}
