"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import { motion, AnimatePresence } from "framer-motion";

type NavItem = { label: string; href: string };

export default function Header() {
  const pathname = usePathname();

  const navItems: NavItem[] = useMemo(
    () => [
      { label: "Home", href: "/#home" },
      { label: "Tournament", href: "/#tournament" },
      { label: "News", href: "/#news" },
      { label: "Contact", href: "/#contact" },
    ],
    []
  );

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // only change style on scroll (shadow)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href;
  };

  const close = () => setOpen(false);

  return (
    <>
      {/* spacer so layout doesn't jump */}
      <div className={styles.spacer} />

      <motion.header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 42 }}
      >
        <div className={styles.container}>
          <Link href="/#home" className={styles.logo} aria-label="Home" onClick={close}>
            <Image src="/images/logo.svg" width={160} height={70} alt="Unigine home" priority />
          </Link>

          <nav className={styles.navDesktop} aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive(item.href) ? styles.active : ""}`}
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/#contact" className={styles.btn} onClick={close}>
            Join our team
          </Link>

          <button
            className={styles.burger}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
          </button>
        </div>
      </motion.header>

      {/* overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
        )}
      </AnimatePresence>

      {/* top sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.topSheet}
            role="dialog"
            aria-modal="true"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 520, damping: 42 }}
          >
            <div className={styles.topSheetHeader}>
              <span className={styles.drawerTitle}>Menu</span>
              <button className={styles.closeBtn} aria-label="Close menu" onClick={close}>
                ×
              </button>
            </div>

            <nav className={styles.navMobile} aria-label="Mobile">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className={styles.mobileLink} onClick={close}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}