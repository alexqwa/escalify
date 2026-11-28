"use client";

import Link from "next/link";

import {
  EyeIcon,
  LockKeyIcon,
  LockKeyOpenIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react";

export default function Home() {
  return (
    <div className="bg-background min-h-screen w-full overflow-hidden">
      <div className="flex min-h-screen">
        <div className="flex-1">
          <div className="flex min-h-screen flex-col">
            <div className="flex flex-1">
              <div className="bg-secondary/70 min-w-0 flex-1">
                <div className="border-border bg-background h-full w-full rounded-br-sm border-r border-b" />
              </div>
              <div className="bg-secondary/70 relative w-full max-w-140 overflow-hidden">
                <div className="border-border bg-background relative h-full w-full overflow-hidden rounded-b-sm border-b" />
              </div>
              <div className="bg-secondary/70 min-w-0 flex-1">
                <div className="border-border bg-background h-full w-full rounded-bl-sm border-b border-l" />
              </div>
            </div>
            <div className="flex">
              <div className="bg-secondary/70 relative min-w-0 flex-1 overflow-hidden">
                <div className="border-border bg-background relative h-full w-full overflow-hidden rounded-r-sm border-r" />
              </div>
              <div className="bg-secondary/70 w-full max-w-140">
                <div className="bg-card relative z-20 flex h-full w-full items-center justify-center overflow-hidden rounded-sm">
                  <div className="w-full">
                    <div className="mx-auto w-full px-6 py-10 sm:px-10 md:py-16">
                      <div className="pb-2">
                        <h1
                          data-qa="auth-title"
                          className="dark:text-foreground font-sans text-[26px] leading-[1.1] font-medium tracking-[-1.2px] text-[#052D2B]"
                        >
                          Entrar no Escalify
                        </h1>
                        <p className="dark:text-muted-foreground font-eudoxus mt-3 text-[15px] leading-relaxed tracking-[-0.3px] text-[#52525A]">
                          Acesse nosso ecossistema de escalas.
                        </p>
                      </div>
                      <form className="mt-5 grid gap-5">
                        <fieldset className="grid gap-4">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="auth-email"
                              className="dark:text-muted-foreground pl-2 font-sans text-[14px] font-medium tracking-[-0.2px] text-[#052D2B]/70"
                            >
                              Email
                            </label>
                            <div className="relative pt-1">
                              <span className="text-muted-foreground/45 pointer-events-none absolute top-[calc(50%+2px)] left-3.5 -translate-y-1/2">
                                <EnvelopeSimpleIcon size={17} />
                              </span>
                              <input
                                id="auth-email"
                                data-qa="auth-email"
                                placeholder="nome@exemplo.com"
                                autoComplete="off"
                                required
                                className="text-foreground placeholder:text-muted-foreground/40 dark:focus-visible:border-border border-border/70 h-11 w-full rounded-[calc(var(--radius))+4px] border bg-transparent px-3.5 pr-11 pl-10 font-sans text-[13px] tracking-[-0.2px] transition-all duration-200 focus-visible:border-[#052D2B]/25 focus-visible:ring-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                type="email"
                              />
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <label
                              htmlFor="auth-password"
                              className="dark:text-muted-foreground pl-2 font-sans text-[14px] font-medium tracking-[-0.2px] text-[#052D2B]/70"
                            >
                              Senha
                            </label>
                            <div className="relative pt-1">
                              <span className="text-muted-foreground/45 pointer-events-none absolute top-[calc(50%+2px)] left-3.5 -translate-y-1/2">
                                <LockKeyIcon size={17} />
                              </span>
                              <input
                                id="auth-password"
                                data-qa="auth-password"
                                placeholder="• • • • • • • •"
                                autoComplete="current-password"
                                required
                                className="text-foreground placeholder:text-muted-foreground/40 dark:focus-visible:border-border border-border/70 h-11 w-full rounded-[calc(var(--radius))+4px] border bg-transparent px-3.5 pr-11 pl-10 font-sans text-[13px] tracking-[-0.2px] transition-all duration-200 focus-visible:border-[#052D2B]/25 focus-visible:ring-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                type="password"
                              />
                              <button
                                type="button"
                                tabIndex={-1}
                                className="text-muted-foreground/40 hover:text-foreground/60 absolute top-[calc(50%+2px)] right-3.5 -translate-y-1/2 cursor-pointer transition-colors"
                              >
                                <EyeIcon size={16} />
                              </button>
                            </div>
                            <div className="flex justify-end pt-1">
                              <button
                                type="button"
                                className="font-eudoxus dark:text-muted-foreground/60 dark:hover:text-foreground cursor-pointer text-[12px] tracking-[-0.2px] text-[#52525A]/60 transition-colors hover:text-[#052D2B] hover:underline"
                              >
                                Esqueci minha senha
                              </button>
                            </div>
                          </div>
                          <Link
                            href="/dashboard/onboarding"
                            data-qa="auth-submit"
                            className="group mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[calc(var(--radius))+4px] border-[0.5px] border-white/25 bg-[#B1FE7B] px-6 font-sans text-[15px] font-semibold tracking-[-0.4px] text-[#052D2B] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] ring-1 ring-(--btn-ring) transition-all duration-300 [--btn-ring:color-mix(in_oklab,#052D2B_15%,#B1FE7B)] enabled:hover:bg-[#a0f060] enabled:active:scale-[0.99] enabled:active:transition-none disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <span>Entrar</span>
                            <span className="inline-flex w-0 overflow-hidden opacity-0 transition-all duration-300 group-enabled:group-hover:w-4 group-enabled:group-hover:opacity-100">
                              <LockKeyOpenIcon
                                size={16}
                                weight="fill"
                                className="shrink-0"
                              />
                            </span>
                          </Link>
                        </fieldset>
                        <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                          <span className="border-border bg-background text-muted-foreground font-eudoxus relative z-10 rounded-full border px-2.5 py-0.5 text-xs font-medium">
                            ou continue com
                          </span>
                        </div>
                        <button
                          type="button"
                          className="dark:text-foreground dark:border-border dark:hover:bg-muted/20 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-[calc(var(--radius))+4px] border border-[#052D2B]/12 bg-transparent px-6 font-sans text-[14px] font-medium tracking-[-0.3px] text-[#052D2B] transition-all duration-200 hover:border-[#052D2B]/20 hover:bg-[#052D2B]/3 focus-visible:ring-2 focus-visible:ring-[#B1FE7B]/50 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            aria-hidden="true"
                            className="shrink-0"
                          >
                            <path
                              d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"
                              fill="#4285F4"
                            ></path>
                            <path
                              d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.85.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
                              fill="#34A853"
                            ></path>
                            <path
                              d="M3.97 10.72A5.41 5.41 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.01-2.33z"
                              fill="#FBBC05"
                            ></path>
                            <path
                              d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
                              fill="#EA4335"
                            ></path>
                          </svg>
                          Continuar com Google
                        </button>
                        <p className="dark:text-muted-foreground font-eudoxus text-center text-[13px] tracking-[-0.2px] text-[#52525A]">
                          Não tem cadastro?&nbsp;
                          <button
                            type="button"
                            className="dark:text-foreground cursor-pointer font-medium text-[#052D2B] underline-offset-2 hover:underline"
                          >
                            Crie uma conta
                          </button>
                        </p>
                        <p className="text-muted-foreground font-eudoxus text-center text-[11px] leading-relaxed">
                          Ao continuar, você concorda com os&nbsp;
                          <Link
                            href="/termos"
                            className="hover:text-foreground underline transition-colors"
                          >
                            Termos
                          </Link>
                          &nbsp; e a&nbsp;
                          <Link
                            href="/privacidade"
                            className="hover:text-foreground underline transition-colors"
                          >
                            Política de Privacidade
                          </Link>
                          .
                        </p>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-secondary/70 relative min-w-0 flex-1 overflow-hidden">
                <div className="border-border bg-background relative h-full w-full overflow-hidden rounded-l-sm border-l" />
              </div>
            </div>
            <div className="flex flex-1">
              <div className="bg-secondary/70 min-w-0 flex-1">
                <div className="border-border bg-background h-full w-full rounded-tr-sm border-t border-r" />
              </div>
              <div className="bg-secondary/70 relative w-full max-w-140 overflow-hidden">
                <div className="border-border bg-background relative h-full w-full overflow-hidden rounded-t-sm border-t" />
              </div>
              <div className="bg-secondary/70 min-w-0 flex-1">
                <div className="border-border bg-background h-full w-full rounded-tl-sm border-t border-l" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
