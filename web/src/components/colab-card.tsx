"use client";

import { PencilIcon } from "@phosphor-icons/react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type Time = "Vespertino" | "Matutino";
type StatsPolicy = "ATIVO" | "FÉRIAS" | "AFASTADO";

interface ColabCardProps {
  name: string;
  position: string;
  stats: StatsPolicy;
  time: Time;
}

export function ColabCard({ name, position, stats, time }: ColabCardProps) {
  return (
    <div className="bg-card border-border divide-border flex flex-col divide-y rounded-lg border">
      <div className="flex items-center justify-between p-4">
        <div className="inline-flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarFallback>AF</AvatarFallback>
          </Avatar>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-[#052D2B]">{name}</span>
            <span className="text-muted-foreground text-[13px]">
              {position}
            </span>
          </div>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-[#B1FE7B]/50 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#052D2B] uppercase">
          {stats}
        </span>
      </div>
      <div className="flex flex-col items-center gap-3 p-4">
        <div className="flex w-full items-center justify-between gap-4 rounded-[8.1px] bg-[#DFFCCB] px-4 py-3 text-[#052D2B]">
          <div className="flex flex-col gap-px">
            <strong className="text-[14px] leading-snug font-medium">
              Turno
            </strong>
            <p className="text-sm leading-snug text-[#052D2B]/80">{time}</p>
          </div>
          <div className="flex flex-col gap-px">
            <strong className="text-right text-sm leading-snug font-medium">
              Horário
            </strong>
            <p className="text-[14px] leading-snug text-[#052D2B]/80">
              14:20 às 23:00
            </p>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-row items-center justify-between p-4">
        <div className="flex flex-col gap-1 text-[#052D2B]">
          <p className="text-sm leading-tight">
            <strong className="font-medium">Setor</strong>
          </p>
          <p className="text-sm leading-tight">
            <strong className="font-medium">Telefone</strong>
          </p>
          <p className="text-sm leading-tight">
            <strong className="font-medium">Folga Fixa</strong>
          </p>
        </div>
        <div className="text-muted-foreground flex flex-col gap-1">
          <p className="text-right text-sm leading-tight">Gerência</p>
          <p className="text-right text-sm leading-tight">(61) 98450-0486</p>
          <p className="text-right text-sm leading-tight">Segunda-Feira</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2">
        <button
          type="button"
          className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border-[0.5px] border-white/25 bg-[#B1FE7B] px-4 text-[14px] font-medium tracking-[-0.01em] text-[#052D2B] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] ring-1 ring-(--btn-ring) transition-all duration-150 [--btn-ring:color-mix(in_oklab,#052D2B_15%,#B1FE7B)] enabled:hover:bg-[#a0f060]"
        >
          Ver escala
        </button>
        <button
          type="button"
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[8.1px] border border-[#052D2B]/12 bg-transparent px-4 text-[13.5px] font-medium tracking-[-0.01em] text-[#052D2B] transition-colors hover:border-[#052D2B]/20 hover:bg-[#052D2B]/3"
        >
          <PencilIcon size={16} />
          Editar dados
        </button>
      </div>
    </div>
  );
}
