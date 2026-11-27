import Image from "next/image";

import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="flex w-full  items-center justify-between gap-4 px-4 py-5 sm:px-6 sm:py-7">
      <div className="flex items-center gap-3">
        <span className="flex size-11 aspect-square items-center justify-center">
          <Image
            src="/cloud-sun.svg"
            alt=""
            width={40}
            height={40}
            className="size-full object-contain"
            aria-hidden="true"
          />
        </span>
        <div>
        <h1 className="bg-gradient-to-r from-x to-o bg-clip-text text-xl font-bold tracking-tight text-transparent font-unbounded min-[500px]:text-2xl">
          Cloud & Shine
        </h1>          
          <p className="font-unbounded text-xs min-[500px]:text-sm text-muted-foreground">
            Cloud &amp; sunshine, line up three!
          </p>
        </div>
      </div>
      <ThemeToggle />
    </header>
  );
}
