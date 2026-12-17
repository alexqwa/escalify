import { BellIcon, QuestionIcon } from "@phosphor-icons/react";

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";

export function NavHeader() {
  const { isMobile } = useSidebar();

  return (
    <div className="border-border bg-background sticky top-0 z-30 h-15 border-b">
      <div className="mx-auto flex h-full items-center justify-between pr-4 pl-3">
        <div className="flex min-w-0 items-center gap-2">
          <SidebarTrigger variant={"outline"} />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Notificações"
            className="dark:text-foreground dark:border-border dark:hover:bg-foreground/5 dark:hover:border-foreground/15 focus-visible:ring-border focus-visible:ring-offset-background dark:disabled:text-foreground/40 dark:disabled:border-border/50 dark:disabled:hover:border-border/50 relative inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[#052D2B]/12 bg-transparent px-3 text-[14px] font-medium text-[#052D2B] transition-colors duration-150 hover:border-[#052D2B]/20 hover:bg-[#052D2B]/4 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:border-[#052D2B]/8 disabled:bg-transparent disabled:text-[#052D2B]/40 disabled:hover:border-[#052D2B]/8 disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
          >
            <BellIcon size={16} />
          </button>
          {!isMobile && (
            <button
              type="button"
              aria-label="Ajuda"
              className="dark:text-foreground dark:border-border dark:hover:bg-foreground/5 dark:hover:border-foreground/15 focus-visible:ring-border focus-visible:ring-offset-background dark:disabled:text-foreground/40 dark:disabled:border-border/50 dark:disabled:hover:border-border/50 relative inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[#052D2B]/12 bg-transparent px-3 text-[14px] font-medium text-[#052D2B] transition-colors duration-150 hover:border-[#052D2B]/20 hover:bg-[#052D2B]/4 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:border-[#052D2B]/8 disabled:bg-transparent disabled:text-[#052D2B]/40 disabled:hover:border-[#052D2B]/8 disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
            >
              <QuestionIcon size={16} />
              <span>Ajuda</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
