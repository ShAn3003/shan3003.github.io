import Link from "next/link";
import { formatDate } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="home">
      <section className="home-intro">
        <h1 className="home-lede">研究多模态大模型在不同语言下能否给出一致的回答，也让 Agent 的 Skill 学会自己进化。</h1>
        <p>我是谢山，东北大学人工智能专业硕士研究生，在自然语言处理实验室做 NLP 与大模型算法研究。这里放着我的研究与项目、阶段性文章，以及一些顺手做的工具。</p>
      </section>

      <section aria-labelledby="work-title">
        <h2 id="work-title">精选工作</h2>
        <article className="work">
          <p className="work-meta">第一作者 · 已投稿 ICASSP 2027</p>
          <h3>Aligning Visual Reliance for Cross-Lingual Consistency in Multimodal Large Language Models</h3>
          <p>提出 V-DCO，用注意力敲除近似衡量模型的视觉依赖，并与跨语言答案偏好联合对齐，不需要标准答案或额外训练数据。</p>
          <p className="work-result">KnowRecall / MMMB（16 种语言）Top-1 一致率 +1.59 / +1.77</p>
        </article>
        <article className="work">
          <p className="work-meta">2026.09 – 2026.11</p>
          <h3>SkillBranch：基于分支探索的 Skill 自进化框架</h3>
          <p>用 Skill 历史版本图组织多分支探索，在当前最优版本与历史候选之间分配搜索预算，缓解线性迭代的停滞。</p>
          <p className="work-result">ALFWorld 任务成功率 60.4%（Qwen3.5-4B），较 SkillOpt +5 个百分点</p>
        </article>
        <article className="work">
          <p className="work-meta">教学工具</p>
          <h3><Link href="/csp-j/">CSP-J 学习工具</Link></h3>
          <p>历年题目图谱、背诵手册、第二轮刷题路线和区间算法交互实验室，给信息学竞赛入门的同学用。</p>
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
