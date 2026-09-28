export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto h-dvh w-full md:h-[860px] md:w-[400px] md:rounded-[3rem] md:border md:border-primary/30 md:bg-black md:p-3 md:shadow-[0_0_80px_-10px_rgba(47,91,255,0.45)]">
      <div className="relative h-full w-full overflow-hidden bg-background md:rounded-[2.4rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-2 z-50 hidden h-7 w-28 -translate-x-1/2 rounded-full bg-black md:block"
        />
        {children}
      </div>
    </div>
  )
}
