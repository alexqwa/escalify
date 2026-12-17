"use client";

import {
  ClockIcon,
  UsersIcon,
  TargetIcon,
  ListChecksIcon,
} from "@phosphor-icons/react";

export default function Dashboard() {
  return (
    <div className="bg-background text-foreground min-h-full">
      <div className="flex flex-col gap-4 px-8 pt-10 pb-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="dark:text-foreground text-[36px] leading-[1.1] font-medium tracking-[-0.03em] text-[#052D2B]">
            <span className="sm:hidden">Boa tarde, Alexandre</span>
            <span className="hidden sm:inline">Boa tarde, Alexandre</span>
          </h1>
          <p className="mt-2 max-w-160 text-[14px] leading-[1.55] text-[#6a6a62]">
            Quarta-feira, 16 de dezembro · acompanhando 17 pessoas agora · todas
            as equipes
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 px-8 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-card border-border flex flex-row items-start gap-3.5 rounded-[14px] border p-4">
          <div className="border-border flex size-11 items-center justify-center rounded-full border text-[#171714]">
            <ClockIcon size={20} />
          </div>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="overflow-hidden text-[12.5px] font-medium text-ellipsis whitespace-nowrap text-[#6a6a62]">
              Total de horas registradas
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-2.5">
              <span className="text-[26px] leading-tight font-semibold whitespace-nowrap">
                3,126h
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#B1FE7B]/50 px-1.75 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#052D2B]">
                ↑ 9.7%
              </span>
            </span>
            <small className="mt-1 text-[12px] text-[#6a6a62]">
              em relação aos últimos 30 dias
            </small>
          </span>
        </div>
        <div className="bg-card border-border flex flex-row items-start gap-3.5 rounded-[14px] border p-4">
          <div className="border-border flex size-11 items-center justify-center rounded-full border text-[#171714]">
            <UsersIcon size={20} />
          </div>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="overflow-hidden text-[12.5px] font-medium text-ellipsis whitespace-nowrap text-[#6a6a62]">
              Funcionários ativos
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-2.5">
              <span className="text-[26px] leading-tight font-semibold whitespace-nowrap">
                230
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#B1FE7B]/50 px-1.75 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#052D2B]">
                ↑ 5.1%
              </span>
            </span>
            <small className="mt-1 text-[12px] text-[#6a6a62]">
              de um total de 300 funcionários
            </small>
          </span>
        </div>
        <div className="bg-card border-border flex flex-row items-start gap-3.5 rounded-[14px] border p-4">
          <div className="border-border flex size-11 items-center justify-center rounded-full border text-[#171714]">
            <ListChecksIcon size={20} />
          </div>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="overflow-hidden text-[12.5px] font-medium text-ellipsis whitespace-nowrap text-[#6a6a62]">
              Escalas concluídas
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-2.5">
              <span className="text-[26px] leading-tight font-semibold whitespace-nowrap">
                15
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#fbe4e1] px-1.75 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#b3261e]">
                ↓ 5.7%
              </span>
            </span>
            <small className="mt-1 text-[12px] text-[#6a6a62]">
              de um total de 24 escalas
            </small>
          </span>
        </div>
        <div className="bg-card border-border flex flex-row items-start gap-3.5 rounded-[14px] border p-4">
          <div className="border-border flex size-11 items-center justify-center rounded-full border text-[#171714]">
            <TargetIcon size={20} />
          </div>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="overflow-hidden text-[12.5px] font-medium text-ellipsis whitespace-nowrap text-[#6a6a62]">
              Folgando hoje
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-2.5">
              <span className="text-[26px] leading-tight font-semibold whitespace-nowrap">
                23
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#B1FE7B]/50 px-1.75 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#052D2B]">
                ↑ 12.7%
              </span>
            </span>
            <small className="mt-1 text-[12px] text-[#6a6a62]">
              em relação aos últimos 7 dias
            </small>
          </span>
        </div>
      </div>
    </div>
  );
}
