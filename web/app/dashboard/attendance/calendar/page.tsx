"use client";

export default function Calendar() {
  return (
    <div className="bg-background text-foreground min-h-full">
      <div className="flex flex-col gap-4 px-8 pt-10 pb-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="dark:text-foreground text-[36px] leading-[1.1] font-medium tracking-[-0.03em] text-[#052D2B]">
            <span className="sm:hidden">Presença</span>
            <span className="hidden sm:inline">Presença</span>
          </h1>
          <p className="text-muted-foreground mt-2 max-w-160 text-[15px] leading-[1.55]">
            22 de 25 em hoje · 2 de folga
          </p>
        </div>
      </div>
    </div>
  );
}
