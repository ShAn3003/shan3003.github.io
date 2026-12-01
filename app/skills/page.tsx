import type { Metadata } from "next";
import { SkillCard } from "@/components/SkillCard";
import { skills, skillsByOwnership, type SkillOwnership } from "@/lib/skills";

export const metadata: Metadata = { title: "Skills", description: "个人 Codex Skills 的公开能力目录与维护记录。" };

const sections: Array<[SkillOwnership, string]> = [
  ["original", "原创 Skills"],
  ["maintained", "参与维护"],
  ["adopted", "采用的社区 Skill"],
];

export default function SkillsPage() {
  return (
    <>
      <header className="page-hero">
        <h1>Skills 是压缩后的经验</h1>
        <p>每个 Skill 都来自真实任务中的重复摩擦：协议漂移、证据不足、续训失真或交付不可复现。</p>
        <p className="catalog-date">目录审阅于 2026-08-21 · {skills.length} 个条目</p>
      </header>

      {sections.map(([ownership, title]) => {
        const entries = skillsByOwnership(ownership);
        return (
          <section className="skill-section" key={ownership}>
            <div className="section-heading"><h2>{title}</h2><span>{entries.length}</span></div>
            <div className="skill-grid">{entries.map((skill) => <SkillCard key={skill.name} skill={skill} />)}</div>
          </section>
        );
      })}

    </>
  );
}
