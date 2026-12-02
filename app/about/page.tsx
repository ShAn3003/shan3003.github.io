import type { Metadata } from "next";

export const metadata: Metadata = { title: "关于", description: "Shan Xie 的教育背景、研究经历、项目经历与专业技能。" };

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <h1>关于我</h1>
      </header>
      <div className="about-sections">
        <section>
          <h2>教育背景</h2>
          <ul className="entry-list">
            <li>
              <div className="entry-head"><strong>东北大学 · 人工智能专业</strong><span>硕士研究生 · 2025.09 – 至今</span></div>
            </li>
            <li>
              <div className="entry-head"><strong>东北大学 · 人工智能专业</strong><span>本科 · 2021.09 – 2025.07</span></div>
            </li>
          </ul>
        </section>
        <section>
          <h2>研究经历</h2>
          <ul className="entry-list">
            <li>
              <div className="entry-head"><strong>多模态大语言模型跨语言一致性的视觉依赖对齐研究</strong><span>第一作者 · 已投稿 ICASSP 2027（CCF B）</span></div>
              <p className="entry-subtitle">Aligning Visual Reliance for Cross-Lingual Consistency in Multimodal Large Language Models</p>
              <p>针对同一图像下跨语言回答不一致的问题，研究视觉依赖差异与答案一致性的关系，并用后训练提升一致性。</p>
              <ul>
                <li>用注意力敲除干预图像到文本的信息流，以干预前后的候选答案分数变化近似衡量视觉依赖。</li>
                <li>提出 V-DCO，在 DCO 的基础上联合对齐跨语言的答案偏好与视觉依赖，训练信号来自模型自身，不需要标注或额外数据。</li>
                <li>在覆盖 16 种语言的 KnowRecall 和 MMMB 上，相比相同设置的强基线，Top-1 答案一致率平均提升 1.59 和 1.77 个百分点，RankC 提升 1.19 和 1.23 分。</li>
              </ul>
            </li>
          </ul>
        </section>
        <section>
          <h2>项目经历</h2>
          <ul className="entry-list">
            <li>
              <div className="entry-head"><strong>SkillBranch：基于分支探索的 Skill 自进化框架</strong><span>2026.09 – 2026.11</span></div>
              <p>针对 Skill 优化依赖人工初始化、线性搜索容易停滞的问题，构建了包含初始生成、反馈分析、多分支候选与验证选择的自进化框架。</p>
              <ul>
                <li>基于目标模型的执行轨迹生成初始 Skill，按其结构与长度分布动态设置编辑约束，通过插入、替换、删除生成候选版本。</li>
                <li>构建 Skill 历史版本图，按验证集得分、逐题表现互补性和历史扩展次数筛选分支，在当前最优版本与历史候选之间分配搜索预算。</li>
                <li>在 SearchQA、ALFWorld 和 LiveMathematicianBench 上，基于 Qwen3.5-4B 和 9B 的实验均优于 SkillOpt 和 SkillOpt-Lite；Qwen3.5-4B 在 ALFWorld 上任务成功率 60.4%，较 SkillOpt 提升 5 个百分点。</li>
              </ul>
            </li>
          </ul>
        </section>
        <section>
          <h2>专业技能</h2>
          <dl className="about-facts">
            <div><dt>多模态大语言模型</dt><dd>熟悉 VLM、LLM 的 SFT 与强化学习训练流程。</dd></div>
            <div><dt>Agent 技术</dt><dd>熟悉 Agent Loop、Planning、Tool Calling、MCP、Memory、Context Engineering。</dd></div>
            <div><dt>编程</dt><dd>Python、PyTorch、Linux、Git。</dd></div>
          </dl>
        </section>
        <section><h2>工作原则</h2><p>先看真实文件与输出，再下结论；先确认协议可比，再比较数字；把 smoke、运行中和正式结果严格分开。</p></section>
      </div>
    </>
  );
}
