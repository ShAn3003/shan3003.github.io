import type { Metadata } from "next";

export const metadata: Metadata = { title: "关于", description: "Shan Xie 的教育背景、研究经历、项目经历与专业技能。" };

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <h1>你好，我是 Shan Xie。</h1>
        <p>东北大学人工智能专业硕士研究生，在东北大学自然语言处理实验室做研究，方向是 NLP 与 LLM 算法。</p>
      </header>
      <div className="about-sections">
        <section>
          <h2>教育背景</h2>
          <ul className="entry-list">
            <li>
              <div className="entry-head"><strong>东北大学 · 人工智能专业</strong><span>硕士研究生 · 2025.09 – 至今</span></div>
              <p>东北大学自然语言处理实验室</p>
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
              <p>多模态大语言模型面对同一图像与语义等价的跨语言问题时，常常给出不一致的回答。这项工作研究跨语言视觉依赖差异与答案一致性的关系，并通过后训练提升跨语言回答一致性。</p>
              <ul>
                <li>视觉依赖度量：通过注意力敲除干预图像到文本的信息流，用干预前后的候选答案分数变化近似衡量视觉依赖。</li>
                <li>跨语言联合对齐：提出 V-DCO，在 DCO 的基础上联合对齐跨语言的答案偏好与视觉依赖，训练信号来自模型自身的候选答案分数，不需要标准答案标注或额外训练数据。</li>
                <li>实验结果：在覆盖 16 种语言的 KnowRecall 和 MMMB 数据集上，相比相同设置下的强基线，平均 Top-1 答案一致率分别提升 1.59 和 1.77 个百分点，RankC 分别提升 1.19 和 1.23 分。</li>
              </ul>
            </li>
          </ul>
        </section>
        <section>
          <h2>项目经历</h2>
          <ul className="entry-list">
            <li>
              <div className="entry-head"><strong>SkillBranch：基于分支探索的 Skill 自进化框架</strong><span>2026.09 – 2026.11</span></div>
              <p>现有 Skill 优化依赖人工初始化，线性搜索容易陷入局部停滞，固定编辑约束也难以适配不同模型。SkillBranch 构建了包含初始 Skill 生成、任务反馈分析、多分支候选生成与验证选择的自进化框架。</p>
              <ul>
                <li>冷启动与自适应约束：基于目标模型的任务执行轨迹生成初始 Skill，用验证集筛选优化起点，并按初始 Skill 的结构与长度分布动态设置编辑约束，通过插入、替换、删除等原子操作生成候选版本。</li>
                <li>多分支探索：构建 Skill 历史版本图，结合验证集得分、逐题表现互补性与历史扩展次数筛选探索分支，在当前最优版本与历史候选版本之间分配搜索预算。</li>
                <li>测评效果：在 SearchQA、ALFWorld 和 LiveMathematicianBench 上，基于 Qwen3.5-4B 和 9B 的实验相比 SkillOpt 和 SkillOpt-Lite 均取得性能提升；Qwen3.5-4B 在 ALFWorld 上达到 60.4% 任务成功率，较 SkillOpt 提升 5 个百分点。</li>
              </ul>
            </li>
          </ul>
        </section>
        <section>
          <h2>专业技能</h2>
          <dl className="about-facts">
            <div><dt>多模态大语言模型</dt><dd>熟悉 VLM、LLM、SFT 及强化学习训练流程，了解模型训练与推理的基本机制。</dd></div>
            <div><dt>Agent 技术</dt><dd>熟悉 Agent Loop、Planning、Tool Calling、MCP、Memory、Context Engineering。</dd></div>
            <div><dt>编程</dt><dd>熟练使用 Python，掌握 PyTorch，熟悉 Linux、Git 等开发工具。</dd></div>
            <div><dt>英语</dt><dd>通过大学英语四级（CET-4）和六级（CET-6），具备英文文献阅读与技术资料检索能力。</dd></div>
          </dl>
        </section>
        <section><h2>我在这里记录什么</h2><p>论文通常保留最终方法与结果；博客更适合保存形成结论的过程。我会记录失败的实验、协议陷阱、数据与工程细节，以及这些经验如何被整理成可复用的 Skills。</p></section>
        <section><h2>工作原则</h2><p>先看真实文件与输出，再下结论；先确认协议可比，再比较数字；把 smoke、运行中和正式结果严格分开。</p></section>
      </div>
      <p className="contact-line">GitHub · <a href="https://github.com/ShAn3003">@ShAn3003</a></p>
    </>
  );
}
