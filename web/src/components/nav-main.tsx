"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CaretUpIcon, type Icon } from "@phosphor-icons/react";
import {
  motion,
  MotionConfig,
  type Variants,
  AnimatePresence,
} from "motion/react";

import { cn } from "@/lib/utils";

import {
  useSidebar,
  SidebarMenu,
  SidebarGroup,
  SidebarMenuItem,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";

export interface NavSubItem {
  name: string;
  url: string;
  exact?: boolean;
}

export interface NavItem extends NavSubItem {
  icon: Icon;
  subs?: NavSubItem[];
}

interface NavMainProps {
  overview: NavItem[];
  playground: NavItem[];
}

function isRouteActive(pathname: string, { url, exact }: NavSubItem) {
  if (exact) return pathname === url;
  return pathname === url || pathname.startsWith(`${url}/`);
}

const EASE = [0.22, 1, 0.36, 1] as const;

// Entrada em cascata dos itens principais
const itemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: index * 0.05, duration: 0.3, ease: EASE },
  }),
};

// Abertura e fechamento do submenu
const submenuVariants: Variants = {
  closed: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.2, ease: EASE },
  },
  open: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.28, ease: EASE, staggerChildren: 0.04 },
  },
};

const subItemVariants: Variants = {
  closed: { opacity: 0, y: -4 },
  open: { opacity: 1, y: 0 },
};

export function NavMain({ overview, playground }: NavMainProps) {
  const { open, isMobile, setOpenMobile } = useSidebar();
  const pathname = usePathname();

  // No mobile a sidebar abre como sheet, sempre expandida
  const expanded = isMobile || open;

  const handleNavigate = () => {
    if (isMobile) setOpenMobile(false);
  };

  // Só um bloco de submenus fica aberto por vez (começa no da rota atual)
  const [openKey, setOpenKey] = useState<string | null>(
    () =>
      [...playground, ...overview].find((item) =>
        item.subs?.some((sub) => isRouteActive(pathname, sub)),
      )?.url ?? null,
  );

  const renderItem = (item: NavItem, index: number) => (
    <NavMenuItem
      key={item.url}
      index={index}
      item={item}
      pathname={pathname}
      expanded={expanded}
      onNavigate={handleNavigate}
      isOpen={openKey === item.url}
      onOpenChange={setOpenKey}
    />
  );

  // MotionConfig respeita a preferência de "reduzir movimento" do sistema
  return (
    <MotionConfig reducedMotion="user">
      <SidebarMenu>{playground.map(renderItem)}</SidebarMenu>

      <SidebarGroup>
        {expanded ? (
          <SidebarGroupLabel>OVERVIEW</SidebarGroupLabel>
        ) : (
          <div className="bg-border mb-2 h-px w-full" />
        )}
        <SidebarMenu>
          {overview.map((item, index) =>
            renderItem(item, playground.length + index),
          )}
        </SidebarMenu>
      </SidebarGroup>
    </MotionConfig>
  );
}

interface NavMenuItemProps {
  item: NavItem;
  index: number;
  pathname: string;
  expanded: boolean;
  onNavigate: () => void;
  isOpen: boolean;
  onOpenChange: (key: string | null) => void;
}

function NavMenuItem({
  item,
  index,
  pathname,
  expanded,
  onNavigate,
  isOpen,
  onOpenChange,
}: NavMenuItemProps) {
  const { name, url, icon: ItemIcon, subs = [] } = item;

  // O pai fica ativo na própria rota ou em qualquer sub-rota
  const isActive =
    isRouteActive(pathname, item) ||
    subs.some((sub) => isRouteActive(pathname, sub));

  const router = useRouter();

  const handleToggle = () => {
    // Fora da seção: abre este bloco (fechando o anterior) e navega
    if (!isActive) {
      onOpenChange(url);
      router.push(subs[0].url);
      return;
    }

    // Dentro da seção: apenas abre ou recolhe
    onOpenChange(isOpen ? null : url);
  };

  // Com a sidebar recolhida não há submenu, então o item continua sendo um link
  const isToggle = expanded && subs.length > 0;

  const itemClassName = cn(
    "relative flex h-9 items-center overflow-hidden rounded-[10px] border border-transparent",
    "cursor-pointer transition-all duration-200 ease-out",
    "focus-visible:ring-lime/40 focus-visible:ring-2 focus-visible:outline-none",
    expanded ? "w-full px-3" : "w-10 px-2",
    isActive
      ? "bg-[#b1fe7b]/80 text-[#214d12]"
      : "hover:bg-accent hover:text-foreground text-[#262626]/90",
  );

  const content = (
    <>
      <ItemIcon
        size={20}
        className={cn(
          "shrink-0 transition-all duration-300",
          !expanded && "translate-x-0.5",
        )}
      />
      <span
        className={cn(
          "truncate text-left text-[13px] font-medium transition-[opacity,width,margin] duration-300 ease-in-out",
          expanded ? "ml-3 flex-1 opacity-100" : "ml-0 w-0 opacity-0",
        )}
      >
        {name}
      </span>
      {isToggle && (
        <CaretUpIcon
          size={14}
          className={cn(
            "shrink-0 transition-transform duration-200",
            !isOpen && "-rotate-180",
          )}
        />
      )}
    </>
  );

  return (
    <SidebarMenuItem>
      <motion.div
        custom={index}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
      >
        {isToggle ? (
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={isOpen}
            className={itemClassName}
          >
            {content}
          </button>
        ) : (
          <Link
            href={url}
            onClick={() => {
              onOpenChange(subs.length > 0 ? url : null);
              onNavigate();
            }}
            title={expanded ? undefined : name}
            aria-label={name}
            aria-current={pathname === url ? "page" : undefined}
            className={itemClassName}
          >
            {content}
          </Link>
        )}

        <AnimatePresence initial={false}>
          {isToggle && isOpen && (
            <motion.div
              key="subs"
              variants={submenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="overflow-hidden"
            >
              <ul className="before:bg-border relative flex flex-col gap-px pt-1 pb-1.5 pl-12 before:absolute before:top-1.5 before:bottom-2.5 before:left-5.75 before:w-px">
                {subs.map((sub) => (
                  <motion.li key={sub.url} variants={subItemVariants}>
                    <Link
                      href={sub.url}
                      onClick={onNavigate}
                      aria-current={
                        isRouteActive(pathname, sub) ? "page" : undefined
                      }
                      className={cn(
                        "text-muted-foreground relative flex min-h-8 items-center rounded-[8px] px-2.5 text-[12.5px] font-medium whitespace-nowrap",
                        "hover:bg-accent hover:text-foreground transition-all duration-150",
                        "aria-[current=page]:text-foreground side__sub",
                      )}
                    >
                      {sub.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </SidebarMenuItem>
  );
}
