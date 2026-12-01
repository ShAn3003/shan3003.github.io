import Link from "next/link";
import { formatDate } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="home">
      <section className="home-intro">
        <h1 className="home-lede">研究多模态大模型在不同语言下能否给出一致的回答，也让 Agent 的 Skill 学会自己进化。</h1>
        <p>我是谢山，在东北大学自然语言处理实验室做 NLP 与大模型算法研究。</p>
      </section>

      <section aria-labelledby="work-title">
        <h2 id="work-title">精选工作</h2>
        <article className="work">
          <p className="work-meta">第一作者 · 已投稿 ICASSP 2027</p>
          <h3>Aligning Visual Reliance for Cross-Lingual Consistency in Multimodal Large Language Models</h3>
          <p>提出 V-DCO，在不依赖标注的前提下联合对齐跨语言的答案偏好与视觉依赖。</p>
          <p className="work-result">KnowRecall / MMMB（16 种语言）Top-1 一致率 +1.59 / +1.77</p>
        </article>
        <article className="work">
          <p className="work-meta">2026.09 – 2026.11</p>
          <h3>SkillBranch：基于分支探索的 Skill 自进化框架</h3>
          <p>把 Skill 优化从线性迭代改成多分支搜索，缓解优化停滞。</p>
          <p className="work-result">ALFWorld 任务成功率 60.4%（Qwen3.5-4B），较 SkillOpt +5 个百分点</p>
        </article>
        <article className="work">
          <p className="work-meta">教学工具</p>
          <h3><Link href="/csp-j/">CSP-J 学习工具</Link></h3>
          <p>给信息学竞赛入门的同学做的题目图谱、背诵手册和交互实验室。</p>
        </article>
      </section>

      <section aria-labelledby="posts-title">
        <h2 id="posts-title">文章</h2>
        <ul className="post-list">
          {posts.slice(0, 5).map((post) => (
            <li key={post.slug}>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <Link href={`/posts/${post.slug}/`}>{post.title}</Link>
            </li>
          ))}
        </ul>
        <Link className="more" href="/archive/">全部文章 →</Link>
      </section>
    </div>
  );
}
