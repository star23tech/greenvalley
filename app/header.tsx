"use client";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { assetPath, siteBasePath } from "./site-config";

const navigation = [{ href: "/services/", label: "Services" }, { href: "/about/", label: "About" }, { href: "/projects/", label: "Projects" }];
export function Header() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menuRef.current?.removeAttribute("open");
  const currentPath = pathname.startsWith(siteBasePath) ? pathname.slice(siteBasePath.length) || "/" : pathname;
  return <header className="site-header"><a href={assetPath("/")} className="brand" aria-label="Green Valley Tree Service home"><span className="brand-mark">G</span><span>GREEN VALLEY<small>TREE SERVICE</small></span></a><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(({ href, label }) => <a href={assetPath(href)} className={currentPath === href || currentPath === href.slice(0, -1) ? "active-nav" : undefined} aria-current={currentPath === href || currentPath === href.slice(0, -1) ? "page" : undefined} key={href}>{label}</a>)}<a className="nav-cta" href={assetPath("/#contact")}>Get a quote <span>↗</span></a></nav><div className="mobile-actions"><a className="mobile-cta" href={assetPath("/#contact")} onClick={closeMenu}>Get a quote</a><details className="mobile-menu" ref={menuRef}><summary aria-label="Open navigation"><span></span><span></span></summary><nav>{navigation.map(({ href, label }) => <a href={assetPath(href)} onClick={closeMenu} aria-current={currentPath === href || currentPath === href.slice(0, -1) ? "page" : undefined} key={href}>{label}</a>)}<a href={assetPath("/#contact")} onClick={closeMenu}>Contact</a></nav></details></div></header>;
}
