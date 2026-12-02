import type { Metadata } from "next";
import { Profile } from "@/components/Profile";
import "./globals.css";

const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400&family=Noto+Serif+SC:wght@400;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap";

// 用脚本插入字体样式表，渲染不等待这个请求。Google Fonts 不可达时，
// 页面立即用字体栈里的系统字体显示。
const FONT_LOADER = `(function(){var link=document.createElement("link");link.rel="stylesheet";link.href="${FONT_STYLESHEET}";document.head.appendChild(link);})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://shan3003.github.io"),
  title: { default: "Shan Xie · Research Notes", template: "%s · Shan Xie" },
  description: "东北大学人工智能专业硕士生，研究多模态大语言模型的跨语言一致性与 Skill 自进化。",
  authors: [{ name: "Shan Xie", url: "https://github.com/ShAn3003" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "Shan Xie · Research Notes",
    title: "Shan Xie · Research Notes",
    description: "东北大学人工智能专业硕士生，研究多模态大语言模型的跨语言一致性与 Skill 自进化。",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: FONT_LOADER }} />
      </head>
      <body>
        <a className="skip-link" href="#main">跳到主要内容</a>
        <div className="frame">
          <Profile />
          <div className="content-col">
            <main id="main" className="content">{children}</main>
            <footer className="site-footer"><span>© 2026 Shan Xie · Research Notes</span></footer>
          </div>
        </div>
      </body>
    </html>
  );
}
