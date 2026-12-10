"use client";

import { ProBanner } from "@/components/pro-banner";

export default function Calendar() {
  return (
    <div className="bg-background text-foreground min-h-full">
      <ProBanner />
      <div className="flex flex-col gap-4 px-8 pt-10 pb-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="dark:text-foreground text-[36px] leading-[1.1] font-medium tracking-[-0.03em] text-[#052D2B]">
            <span className="sm:hidden">Calendário</span>
            <span className="hidden sm:inline">Calendário</span>
          </h1>
          <p className="text-muted-foreground mt-2 max-w-160 text-[15px] leading-[1.55]">
            Tenha uma visão completa dos horários e atividades programadas para
            sua equipe.
          </p>
        </div>
      </div>
    </div>
  );
}
