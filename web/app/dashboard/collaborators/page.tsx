"use client";

import { MagnifyingGlassIcon, UserPlusIcon } from "@phosphor-icons/react";

import { ProBanner } from "@/components/pro-banner";
import { ColabCard } from "@/components/colab-card";

import { columns, Colab } from "./columns";
import { DataTable } from "./data-table";

function getData(): Colab[] {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      status: "active",
      name: "Alexandre Ferreira",
      phone: "(61) 98450-0486",
      sector: "Gerência",
      shift: "Matutino",
      timeOff: [0, 3],
    },
    {
      id: "23123cawp",
      status: "active",
      name: "Caio Rufino",
      phone: "(61) 98450-0486",
      sector: "Gerência",
      shift: "Matutino",
      timeOff: [0, 3],
    },
  ];
}
export default function Collaborators() {
  const data = getData();

  return (
    <div className="bg-background text-foreground min-h-full">
      <ProBanner />
      <div className="flex flex-col gap-4 px-8 pt-10 pb-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="dark:text-foreground text-[36px] leading-[1.1] font-medium tracking-[-0.03em] text-[#052D2B]">
            <span className="sm:hidden">Colaboradores</span>
            <span className="hidden sm:inline">Colaboradores</span>
          </h1>
          <p className="text-muted-foreground mt-2 max-w-160 text-[15px] leading-[1.55]">
            Cadastre, organize e acompanhe os colaboradores que fazem parte da
            sua equipe.
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="bg-border h-px w-full" />
      <section className="@container/colab-row px-8 py-8">
        <div className="mb-6 grid grid-cols-1 gap-3 @[640px]/colab-row:grid-cols-[minmax(0,1fr)_200px]">
          <div className="relative flex-1">
            <span className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2">
              <MagnifyingGlassIcon size={18} />
            </span>
            <input
              placeholder="Buscar por nome, cargo ou setor..."
              className="text-foreground placeholder:text-muted-foreground dark:focus-visible:border-border border-border h-11 w-full rounded-lg border bg-transparent px-3.5 pr-11 pl-10 font-sans text-[13px] tracking-[-0.2px] transition-all duration-200 focus-visible:border-[#052D2B]/25 focus-visible:ring-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <button
            type="button"
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg border-[0.5px] border-white/25 bg-[#B1FE7B] px-4 text-[14px] font-medium tracking-[-0.01em] text-[#052D2B] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] ring-1 ring-(--btn-ring) transition-all duration-150 [--btn-ring:color-mix(in_oklab,#052D2B_15%,#B1FE7B)] enabled:hover:bg-[#a0f060]"
          >
            <UserPlusIcon size={20} />
            Novo colaborador
          </button>
        </div>

        <div className="mx-auto mb-6">
          <DataTable columns={columns} data={data} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <ColabCard
              key={i}
              name="Alexandre Ferreira"
              position="Gerente Operacional"
              stats="ATIVO"
              time="Matutino"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
