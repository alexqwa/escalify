"use client";

import { ProBanner } from "@/components/pro-banner";

const data = [
  {
    title: "Colaboradores ativos",
    value: "48",
    subtitle: "3 em período de férias",
  },
  {
    title: "Em turno agora",
    value: "17",
    subtitle: "Sábado, 16:57",
  },
  {
    title: "Folgas hoje",
    value: "6",
    subtitle: "Próxima segunda: 5",
  },
  {
    title: "Pendências",
    value: "3",
    subtitle: "Precisam de atenção esta semana",
  },
];

export default function Dashboard() {
  return (
    <div className="bg-background text-foreground min-h-full">
      <ProBanner />
      <div className="flex flex-col gap-4 px-8 pt-10 pb-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="dark:text-foreground text-[36px] leading-[1.1] font-medium tracking-[-0.03em] text-[#052D2B]">
            <span className="sm:hidden">Dashboard</span>
            <span className="hidden sm:inline">Dashboard</span>
          </h1>
          <p className="text-muted-foreground mt-2 max-w-160 text-[15px] leading-[1.55]">
            Visão geral de todos seus colaboradores e departamentos.
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="bg-border h-px w-full" />
      <div className="grid grid-cols-1 gap-3 p-8 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((item, i) => {
          return (
            <div
              key={i}
              className="bg-card border-border flex flex-col items-start space-y-1.5 rounded-lg border px-5 py-6"
            >
              <p className="text-muted-foreground text-[15px] font-medium">
                {item.title}
              </p>
              <strong className="text-3xl text-[#052D2B]">{item.value}</strong>
              <p className="text-muted-foreground text-[13px]">
                {item.subtitle}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
