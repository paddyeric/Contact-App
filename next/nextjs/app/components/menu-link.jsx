"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import style from "./menu-link.module.css";

export default function MenuLink({ children, href, hasSearchParams }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pathnameWithSearchParams = searchParams.toString()
    ? `${pathname}?${searchParams.toString()}`
    : pathname;

  const isActive = (href) => {
    return hasSearchParams
      ? href === pathnameWithSearchParams
      : href === pathname;
  };

  return (
    <li className={style.MenuLink}>
      <Link href={href} data-active={isActive(href)}>
        {children}
      </Link>
    </li>
  );
}
