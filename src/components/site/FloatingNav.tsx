import { industryIcon } from "./industryIcons";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { industryLinks, site } from "@/config/site";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { PillLink } from "./Button";
import { SocialRow } from "./SocialIcon";

export function FloatingNav() {
  const [pct, setPct] = useState(0);
  const [inverted, setInverted] = useState(false);
  const [open, setOpen] = useState(false);
  const desktopMenuBtn = useRef<HTMLButtonElement>(null);
  const mobileMenuBtn = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    let raf = 0;
    let darkSections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme="dark"]'));
    const refreshCache = () => {
      darkSections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme="dark"]'));
    };

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0);
      const y = window.innerHeight - 36;
      const dark = darkSections.some((el) => {
        if (!el.isConnected) return false;
        const b = el.getBoundingClientRect();
        return b.top <= y && b.bottom >= y;
      });
      setInverted(dark);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      refreshCache();
      on();
    };
    update();
    // Refresh dark section cache slightly after route transition settles
    const cacheTimer = window.setTimeout(() => {
      refreshCache();
      update();
    }, 120);
    window.addEventListener("incodet:lenis-scroll", on);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(cacheTimer);
      window.removeEventListener("incodet:lenis-scroll", on);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    if (window.matchMedia("(min-width: 768px)").matches) {
      desktopMenuBtn.current?.focus();
    } else {
      mobileMenuBtn.current?.focus();
    }
  }, []);

  return (
    <>
      {/* Desktop floating pill */}
      <div className="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-[9100] hidden justify-center md:flex">
        <div
          className={cn(
            "pointer-events-auto flex h-11 w-[310px] items-center justify-between rounded-full pr-1.5 pl-3.5 shadow-pill transition-colors duration-500",
            inverted ? "bg-background text-ink" : "bg-dark text-on-dark",
          )}
        >
          <Link to="/" aria-label="Incodet home" className="inline-flex items-center rounded-md">
            <Logo variant="favicon" tone={inverted ? "ink" : "white"} />
          </Link>
          <span
            className="text-[13px] font-medium tabular-nums"
            aria-label={`Page scrolled ${pct}%`}
          >
            {pct}%
          </span>
          <div className="flex items-center">
            <span
              aria-hidden
              className={cn("mr-1 h-4 w-px", inverted ? "bg-border" : "bg-on-dark/25")}
            />
            <button
              ref={desktopMenuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              className={cn(
                "flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors",
                inverted ? "hover:bg-bg-soft" : "hover:bg-on-dark/10",
              )}
            >
              Menu <Menu aria-hidden className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile single bottom action bar */}
      <nav
        aria-label="Quick actions"
        className={cn(
          "fixed inset-x-0 bottom-0 z-[9100] border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-colors duration-300 md:hidden",
          inverted
            ? "border-border bg-background/95 text-ink"
            : "border-on-dark/15 bg-dark/95 text-on-dark",
        )}
      >
        <div className="flex h-14 items-center gap-2 px-3">
          <Link
            to="/booking"
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-4 text-[14px] font-medium transition-opacity hover:opacity-90",
              inverted ? "bg-dark text-on-dark" : "bg-background text-ink",
            )}
          >
            Book a call
          </Link>
          <a
            href={site.phoneHref}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3.5 text-[14px] font-medium transition-colors",
              inverted
                ? "border-border text-ink hover:bg-bg-soft"
                : "border-on-dark/25 text-on-dark hover:bg-on-dark/10",
            )}
          >
            <Phone aria-hidden className="size-4" />
            <span>Call</span>
          </a>
          <button
            ref={mobileMenuBtn}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label="Open menu"
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 text-[14px] font-medium transition-colors",
              inverted
                ? "border-border text-ink hover:bg-bg-soft"
                : "border-on-dark/25 text-on-dark hover:bg-on-dark/10",
            )}
          >
            <Menu aria-hidden className="size-4" />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </nav>
      {open && <MenuOverlay onClose={close} />}
    </>
  );
}

const menuLinks = [
  { to: "/", label: "Home" },
  { to: "/pricing", label: "Pricing" },
  { to: "/custom-software", label: "Custom Software" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/portal", label: "Client Portal" },
  { to: "/booking", label: "Book a Call" },
];
const label = "text-[13px] font-medium tracking-[0.08em] text-muted-foreground uppercase";
const stagger = (i: number) => ({ animationDelay: `${60 + i * 30}ms` });

function MenuOverlay({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(el.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    el.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0]!;
        const last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  let n = 0;
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[9200] overflow-y-auto bg-background pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] animate-in fade-in duration-300"
    >
      <div className="container-site flex min-h-full flex-col py-5">
        <div className="flex h-14 items-center justify-between">
          <Link
            to="/"
            onClick={onClose}
            aria-label="Incodet home"
            className="inline-flex items-center rounded-md"
          >
            <Logo className="h-8 w-auto" />
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            data-autofocus
            className="flex size-12 items-center justify-center rounded-full bg-bg-soft text-ink hover:bg-border"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="mt-8 grid flex-1 gap-10 pb-28 md:mt-10 md:grid-cols-[1.5fr_1fr] md:gap-16">
          <nav aria-label="Menu">
            <ul className="flex flex-col gap-1.5">
              {menuLinks.map((l) => (
                <li key={l.to} className="menu-item" style={stagger(n++)}>
                  <Link
                    to={l.to}
                    onClick={onClose}
                    className="inline-block rounded-md text-[30px] leading-[1.15] font-medium tracking-tight text-ink transition-[transform,color] duration-300 hover:translate-x-2 hover:text-muted-foreground md:text-[40px] motion-reduce:hover:translate-x-0"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={`${label} menu-item mt-8`} style={stagger(n++)}>
              Services
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.id} className="menu-item" style={stagger(n++)}>
                  <Link
                    to={s.to}
                    onClick={onClose}
                    className="inline-block rounded-md text-[17px] font-medium text-ink hover:text-muted-foreground"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  onClick={onClose}
                  className="text-[17px] font-medium text-ink hover:text-muted-foreground"
                >
                  All services
                </Link>
              </li>
            </ul>
            <p className={`${label} menu-item mt-8`} style={stagger(n++)}>
              Industries
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 xl:grid-cols-3">
              {industryLinks.map((l) => {
                const Icon = industryIcon[l.icon];
                return (
                  <li key={l.to} className="menu-item" style={stagger(n++)}>
                    <Link
                      to={l.to}
                      onClick={onClose}
                      className="inline-flex items-center gap-2 rounded-md text-[17px] font-medium text-ink transition-colors hover:text-muted-foreground"
                    >
                      <Icon aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
                      {l.label}
                    </Link>
                  </li>
                );
              })}
              <li className="menu-item" style={stagger(n++)}>
                <Link
                  to="/septic"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-md text-[17px] font-medium text-ink transition-colors hover:text-muted-foreground"
                >
                  Septic (US)
                </Link>
              </li>
            </ul>
          </nav>
          <div className="flex flex-col gap-5 md:border-l md:border-border md:pl-10">
            <dl className="flex flex-col gap-4">
              <div className="menu-item" style={stagger(n++)}>
                <dt className={label}>Email us</dt>
                <dd className="mt-1 text-[18px]">
                  <a
                    href={`mailto:${site.email}`}
                    className="-my-[3px] inline-flex items-center py-[3px] text-ink hover:underline"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="menu-item" style={stagger(n++)}>
                <dt className={label}>WhatsApp</dt>
                <dd className="mt-1 text-[18px]">
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-[3px] inline-flex items-center py-[3px] text-ink hover:underline"
                  >
                    Message us on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div className="menu-item" style={stagger(n++)}>
                <dt className={label}>Phone</dt>
                <dd className="mt-1 text-[18px]">
                  <a
                    href={site.phoneHref}
                    className="-my-[3px] inline-flex items-center py-[3px] text-ink hover:underline"
                  >
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="menu-item" style={stagger(n++)}>
              <SocialRow />
            </div>
            <p className="menu-item type-small text-muted-foreground" style={stagger(n++)}>
              {site.teamsCitiesLabel}
            </p>
            <Link to="/deck" onClick={onClose} className="type-small text-ink hover:underline">
              Company Deck
            </Link>
            <div className="menu-item" style={stagger(n++)}>
              <PillLink to="/booking" onClick={onClose}>
                Book a Free Call
              </PillLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
