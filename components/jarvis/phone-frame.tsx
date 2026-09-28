import { cn } from '@/lib/utils'

export function PhoneFrame({ dark, children }: { dark: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        'relative mx-auto h-dvh w-full md:h-[860px] md:w-[400px] md:rounded-[3rem] md:bg-[#1f2a44] md:p-2.5 md:shadow-[0_40px_80px_-20px_rgba(31,42,68,0.45)]',
        dark && 'dark',
      )}
    >
      <div className="relative h-full w-full overflow-hidden bg-background text-foreground transition-colors duration-500 md:rounded-[2.5rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-2 z-50 hidden h-6 w-24 -translate-x-1/2 rounded-full bg-[#1f2a44] md:block"
        />
        {children}
      </div>
    </div>
  )
}
