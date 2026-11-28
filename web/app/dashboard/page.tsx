"use client";

export default function Dashboard() {
  return (
    <div className="bg-background text-foreground min-h-full">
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
    </div>
  );
}
