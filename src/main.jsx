import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const Arrow = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4l6 6-6 6" /></svg>
const Spark = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.8 7.1L21 11l-7.2 1.9L12 20l-1.8-7.1L3 11l7.2-1.9L12 2Z" /></svg>

const metrics = [
  ['12%', '月度有效引流线索提升'],
  ['60万', '618 直播单场最高 GMV'],
  ['130+', '每周内容矩阵发布量'],
  ['4.3万', '入职第三周成交额'],
]

const experiences = [
  {
    company: '高途', role: '内容运营', time: '2026.04 — 2026.06', tag: '教育新媒体',
    outcome: '两周进入团队线索 Top 10，第三周成交 4.3 万元',
    points: ['运营抖音、小红书、视频号、今日头条共 20 个教育账号，每周发布内容 130+。', '基于爆款趋势、互动偏好与发布时段持续优化选题及分发，改善引流转化。', '沉淀可复用内容结构，优化后有效线索提升 12%，粉丝活跃度提升 9%。']
  },
  {
    company: '海一云商集团', role: '直播运营', time: '2024.04 — 2024.08', tag: '家居直播',
    outcome: '618 参与场次最高 GMV 60 万元',
    points: ['负责顾家、喜临门床垫品牌多账号直播出镜与精细化运维。', '协同搭建复盘体系，围绕货品、话术、投放策略提升流量承接和转化。', '拆解停留、点击、成交数据，优化货品排期与逼单话术；场均观看提升 11%，月度 GMV 上涨 9%。']
  },
  {
    company: '当当网', role: '直播运营', time: '2023.12 — 2024.04', tag: '童书直播',
    outcome: '直播间图书场均销量提升 10%',
    points: ['独立承接每日 3 场童书专场直播，并负责粉丝维护和短视频引流沉淀。', '从货品、话术、互动搭建直播复盘台账，打磨分层讲解与福利逼单话术。', '新增问答抽奖、绘本共读等玩法，粉丝留存率提升 8%；单品 GMV 超 2 万元。']
  },
  {
    company: '郑州菘玥商贸', role: '电商运营', time: '2026.07', tag: '跨境电商',
    outcome: '负责 Listing 与店铺全链路日常运营',
    points: ['负责百货店铺 SKU 上下架、信息校对及页面基础运营维护。', '独立完成沃尔玛 Listing 标题、主图、五点描述、长尾词与图文一致性优化。', '协助买家消息、订单、申诉、活动提报与广告数据复盘，维护流量承接能力。']
  },
]

const skills = [
  ['内容策略', '选题洞察 · 标题表达 · 内容分发'],
  ['直播运营', '话术迭代 · 场控节奏 · 复盘优化'],
  ['数据增长', '线索承接 · GMV 优化 · 数据台账'],
  ['视觉与工具', '剪映 · Photoshop · Excel · ChatGPT'],
]

function App() {
  return <main>
    <nav className="nav shell">
      <a className="brand" href="#top">YIFANG<span>LIU</span></a>
      <div className="nav-links"><a href="#experience">经历</a><a href="#skills">能力</a><a href="#education">教育</a></div>
      <a className="contact-link" href="mailto:1030841728@qq.com">联系我 <Arrow /></a>
    </nav>

    <section className="hero shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><i></i> CONTENT OPERATIONS / 2026</p>
        <h1>让好内容<br/><em>产生增长。</em></h1>
        <p className="intro">刘一方，内容运营。专注教育新媒体、直播与电商场景，用内容洞察和可复用的运营机制，把注意力转化为真实成果。</p>
        <div className="hero-actions">
          <a className="button" href="#experience">查看工作经历 <Arrow /></a>
          <a className="text-link" href="mailto:1030841728@qq.com">1030841728@qq.com <span>↗</span></a>
        </div>
      </div>
      <div className="hero-art" aria-label="刘一方内容运营作品集视觉">
        <div className="orb orb-one"></div><div className="orb orb-two"></div>
        <div className="portrait-card">
          <div className="portrait-line"></div>
          <p>CONTENT<br/>WITH<br/><strong>INTENT</strong></p>
          <div className="portrait-name">刘一方 <span>LIU YIFANG</span></div>
        </div>
        <div className="stamp"><Spark /><span>策略<br/>执行<br/>复盘</span></div>
      </div>
    </section>

    <section className="metrics shell" aria-label="核心成果">
      {metrics.map(([value, label]) => <div className="metric" key={value}><strong>{value}</strong><span>{label}</span></div>)}
    </section>

    <section className="experience shell section" id="experience">
      <div className="section-heading"><p className="eyebrow">01 / EXPERIENCE</p><h2>在真实业务里，<br/>把问题变成结果。</h2></div>
      <div className="timeline">
        {experiences.map((item, index) => <article className="experience-card" key={item.company}>
          <div className="card-index">0{index + 1}</div>
          <div className="card-main"><div className="card-top"><span className="pill">{item.tag}</span><time>{item.time}</time></div><h3>{item.company}<span>·</span>{item.role}</h3><p className="outcome">{item.outcome}</p></div>
          <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
        </article>)}
      </div>
    </section>

    <section className="skills-wrap" id="skills"><div className="shell skills section">
      <div className="section-heading light"><p className="eyebrow">02 / CAPABILITIES</p><h2>从内容到转化，<br/>完整地推进每一步。</h2></div>
      <div className="skill-grid">{skills.map(([name, detail], index) => <div className="skill" key={name}><span>0{index + 1}</span><h3>{name}</h3><p>{detail}</p></div>)}</div>
      <div className="tool-note"><span>TOOLS I USE</span><p>剪映　Photoshop　Word　PowerPoint　Excel　ChatGPT　CET-6</p></div>
    </div></section>

    <section className="education shell section" id="education">
      <div className="section-heading"><p className="eyebrow">03 / EDUCATION</p><h2>持续学习，<br/>也持续创造。</h2></div>
      <div className="education-list">
        <article><span>2024.09 — 2027.06</span><div><h3>河南大学 <em>艺术学 / 硕士</em></h3><p>校级一等奖学金</p></div></article>
        <article><span>2019.09 — 2023.06</span><div><h3>江西师范大学 <em>戏剧影视学 / 本科</em></h3><p>优秀毕业生 · 校级二等奖学金（3 次） · 优秀共青团干部</p></div></article>
      </div>
    </section>

    <footer><div className="shell footer-inner"><div><p className="eyebrow">AVAILABLE FOR OPPORTUNITIES</p><h2>一起做出<br/><em>有结果的内容。</em></h2></div><a className="footer-email" href="mailto:1030841728@qq.com">1030841728@qq.com <Arrow /></a></div><div className="shell footer-bottom"><span>© 2026 LIU YIFANG</span><span>内容运营 · 135 2309 1470</span></div></footer>
  </main>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
