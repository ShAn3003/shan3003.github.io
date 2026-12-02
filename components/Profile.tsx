"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "首页" },
  { href: "/archive/", label: "文章" },
  { href: "/about/", label: "关于" },
  { href: "/skills/", label: "Skills" },
  { href: "/csp-j/", label: "CSP-J" },
] as const;

const normalize = (value: string) => value.replace(/\/+$/, "") || "/";

export function Profile() {
  const path = normalize(usePathname());
  // 文章详情页归属「文章」栏目。
  const section = path.startsWith("/posts") ? "/archive" : path;
  return (
    <aside className="profile">
      <div className="profile-inner">
        <p className="profile-name">
          <Link href="/">Shan Xie</Link>
          <span>谢山</span>
        </p>
        <p className="profile-affil">
          <span>东北大学</span>
          <span>人工智能专业 · 硕士研究生</span>
          <span className="profile-lab">自然语言处理实验室</span>
        </p>
        <nav className="profile-nav" aria-label="主导航">
          {links.map(({ href, label }) => {
            const target = normalize(href);
            const current = target === "/" ? section === "/" : section.startsWith(target);
            return (
              <Link key={href} href={href} aria-current={current ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="profile-block profile-topics">
          <p className="label">研究方向</p>
          <ul>
            <li>多模态大语言模型</li>
            <li>跨语言一致性</li>
            <li>LLM Agent 与 Skill 优化</li>
          </ul>
        </div>
        <div className="profile-block">
          <p className="label">联系</p>
          <ul>
            <li><a href="https://github.com/ShAn3003" target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
