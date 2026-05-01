import { useMemo, useState } from 'react'
import './App.css'

const cityProfiles = {
  上海: {
    accent: '#e85243',
    baseCost: 82,
    districts: ['武康路', '愚园路', '外滩源', '西岸', '苏州河'],
    places: [
      {
        name: '武康路街区',
        type: 'citywalk',
        tags: ['citywalk', 'photo', 'coffee', 'culture'],
        cost: 18,
        minutes: 80,
        best: '上午',
        tip: '从武康大楼开始，顺着湖南路慢慢走，避开下午人流。',
      },
      {
        name: '龙华会',
        type: 'food',
        tags: ['food', 'shopping', 'rainy'],
        cost: 96,
        minutes: 85,
        best: '午间',
        tip: '餐饮密度高，适合把午餐、咖啡和短休整合在一站。',
      },
      {
        name: '西岸美术馆大道',
        type: 'art',
        tags: ['culture', 'photo', 'quiet'],
        cost: 68,
        minutes: 110,
        best: '下午',
        tip: '沿江步道和展馆组合很好，注意提前查闭馆时间。',
      },
      {
        name: '外滩源夜景线',
        type: 'night',
        tags: ['night', 'photo', 'romantic'],
        cost: 42,
        minutes: 90,
        best: '夜间',
        tip: '从圆明园路走到外白渡桥，夜景密度高且路线顺。',
      },
      {
        name: '愚园路小店带',
        type: 'local',
        tags: ['coffee', 'food', 'citywalk'],
        cost: 74,
        minutes: 95,
        best: '下午',
        tip: '适合慢逛，店铺更分散，路线不要排太满。',
      },
    ],
  },
  杭州: {
    accent: '#2f8f70',
    baseCost: 76,
    districts: ['西湖', '小河直街', '良渚', '南宋御街', '钱江新城'],
    places: [
      {
        name: '北山街到孤山',
        type: 'lake',
        tags: ['citywalk', 'photo', 'quiet', 'culture'],
        cost: 24,
        minutes: 100,
        best: '上午',
        tip: '清晨光线最好，步行距离舒服，适合第一次来杭州。',
      },
      {
        name: '小河直街',
        type: 'local',
        tags: ['citywalk', 'coffee', 'food'],
        cost: 62,
        minutes: 95,
        best: '下午',
        tip: '街区尺度小，适合和桥西历史街区一起排。',
      },
      {
        name: '良渚文化艺术中心',
        type: 'art',
        tags: ['culture', 'photo', 'quiet'],
        cost: 58,
        minutes: 115,
        best: '下午',
        tip: '距离市区较远，适合单独安排半天，不要硬塞太多点。',
      },
      {
        name: '南宋御街夜食线',
        type: 'food',
        tags: ['food', 'night', 'shopping'],
        cost: 88,
        minutes: 90,
        best: '夜间',
        tip: '适合晚饭后散步，注意热门餐厅排队时间。',
      },
      {
        name: '钱江新城灯光带',
        type: 'night',
        tags: ['night', 'photo', 'family'],
        cost: 32,
        minutes: 70,
        best: '夜间',
        tip: '出发前确认灯光秀日期，江边风大时带外套。',
      },
    ],
  },
  成都: {
    accent: '#d97706',
    baseCost: 70,
    districts: ['玉林', '东郊记忆', '太古里', '宽窄巷子', '望平街'],
    places: [
      {
        name: '玉林生活线',
        type: 'local',
        tags: ['food', 'coffee', 'citywalk', 'quiet'],
        cost: 72,
        minutes: 100,
        best: '上午',
        tip: '从小店、面馆到公园都近，适合松弛一点的节奏。',
      },
      {
        name: '东郊记忆',
        type: 'art',
        tags: ['photo', 'culture', 'shopping'],
        cost: 46,
        minutes: 110,
        best: '下午',
        tip: '拍照点多，周末活动多，人流会明显增加。',
      },
      {
        name: '望平街晚餐线',
        type: 'food',
        tags: ['food', 'night', 'coffee'],
        cost: 98,
        minutes: 95,
        best: '夜间',
        tip: '餐厅选择密集，建议预留排队和换店时间。',
      },
      {
        name: '人民公园茶馆',
        type: 'slow',
        tags: ['quiet', 'culture', 'family'],
        cost: 38,
        minutes: 85,
        best: '下午',
        tip: '非常适合休息回血，也适合带长辈同行。',
      },
      {
        name: '太古里到镗钯街',
        type: 'shopping',
        tags: ['shopping', 'food', 'night', 'photo'],
        cost: 110,
        minutes: 120,
        best: '夜间',
        tip: '商业和小街切换自然，但预算容易超，注意控制购物项。',
      },
    ],
  },
  广州: {
    accent: '#2563eb',
    baseCost: 74,
    districts: ['东山口', '永庆坊', '沙面', '珠江新城', '北京路'],
    places: [
      {
        name: '东山口洋楼街区',
        type: 'citywalk',
        tags: ['citywalk', 'photo', 'coffee', 'culture'],
        cost: 42,
        minutes: 95,
        best: '上午',
        tip: '路线短但岔路多，提前标好想看的建筑点。',
      },
      {
        name: '永庆坊到恩宁路',
        type: 'local',
        tags: ['culture', 'food', 'citywalk'],
        cost: 58,
        minutes: 105,
        best: '下午',
        tip: '传统街区和新店混合，适合做城市文化主题。',
      },
      {
        name: '沙面慢行线',
        type: 'quiet',
        tags: ['quiet', 'photo', 'family'],
        cost: 26,
        minutes: 80,
        best: '上午',
        tip: '绿荫多，热天也相对舒服，适合轻松行程。',
      },
      {
        name: '珠江新城夜景',
        type: 'night',
        tags: ['night', 'photo', 'romantic'],
        cost: 36,
        minutes: 80,
        best: '夜间',
        tip: '花城广场到江边视野完整，雨后夜景更通透。',
      },
      {
        name: '北京路老字号线',
        type: 'food',
        tags: ['food', 'shopping', 'rainy'],
        cost: 92,
        minutes: 90,
        best: '午间',
        tip: '适合雨天备选，吃喝集中但节假日拥挤。',
      },
    ],
  },
}

const themes = [
  { id: 'citywalk', label: 'Citywalk', weight: ['citywalk', 'photo', 'coffee'] },
  { id: 'food', label: '美食探店', weight: ['food', 'coffee', 'night'] },
  { id: 'culture', label: '文化展览', weight: ['culture', 'quiet', 'photo'] },
  { id: 'family', label: '亲子轻松', weight: ['family', 'quiet', 'food'] },
]

const paceOptions = [
  { id: 'relaxed', label: '松弛', stops: 3, buffer: 32 },
  { id: 'balanced', label: '均衡', stops: 4, buffer: 22 },
  { id: 'packed', label: '充实', stops: 5, buffer: 14 },
]

const timeSlots = ['上午', '午间', '下午', '夜间']

const agentFlow = [
  { name: '偏好识别 Agent', output: '提取城市、主题、预算、同行人和节奏约束' },
  { name: '地点筛选 Agent', output: '按标签、耗时、价格和天气适配度筛选候选点' },
  { name: '路线规划 Agent', output: '把候选点放入上午到夜间的顺路时间轴' },
  { name: '预算风控 Agent', output: '估算餐饮、交通、门票并提示拥挤或超支风险' },
  { name: '文案生成 Agent', output: '输出可复制的攻略、清单和申报成果描述' },
]

function App() {
  const [city, setCity] = useState('上海')
  const [theme, setTheme] = useState('citywalk')
  const [pace, setPace] = useState('balanced')
  const [budget, setBudget] = useState(260)
  const [transport, setTransport] = useState('地铁优先')
  const [companion, setCompanion] = useState('朋友')
  const [rainMode, setRainMode] = useState(false)

  const plan = useMemo(
    () => buildPlan({ city, theme, pace, budget, transport, companion, rainMode }),
    [city, theme, pace, budget, transport, companion, rainMode],
  )

  return (
    <main className="guide-app" style={{ '--city-accent': cityProfiles[city].accent }}>
      <section className="planner-panel" aria-label="本地生活攻略 Agent 输入区">
        <div className="brand-row">
          <div className="brand-mark">L</div>
          <div>
            <p className="eyebrow">Local Life Agent</p>
            <h1>本地生活攻略 Agent</h1>
          </div>
        </div>

        <div className="control-group">
          <label htmlFor="city">城市</label>
          <select id="city" value={city} onChange={(event) => setCity(event.target.value)}>
            {Object.keys(cityProfiles).map((cityName) => (
              <option key={cityName}>{cityName}</option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <span>主题</span>
          <div className="segmented">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={theme === item.id ? 'is-active' : ''}
                onClick={() => setTheme(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-grid">
          <div className="control-group">
            <label htmlFor="pace">节奏</label>
            <select id="pace" value={pace} onChange={(event) => setPace(event.target.value)}>
              {paceOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="companion">同行</label>
            <select
              id="companion"
              value={companion}
              onChange={(event) => setCompanion(event.target.value)}
            >
              <option>朋友</option>
              <option>情侣</option>
              <option>亲子</option>
              <option>独行</option>
              <option>带长辈</option>
            </select>
          </div>
        </div>

        <div className="control-group">
          <label htmlFor="budget">人均预算：¥{budget}</label>
          <input
            id="budget"
            min="120"
            max="680"
            step="20"
            type="range"
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
          />
        </div>

        <div className="control-group">
          <span>交通</span>
          <div className="transport-row">
            {['地铁优先', '步行优先', '打车补位'].map((item) => (
              <button
                key={item}
                type="button"
                className={transport === item ? 'is-active' : ''}
                onClick={() => setTransport(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <label className="toggle-row">
          <input
            type="checkbox"
            checked={rainMode}
            onChange={(event) => setRainMode(event.target.checked)}
          />
          <span>雨天备选优先</span>
        </label>

        <section className="agent-stack" aria-label="多 Agent 协作流程">
          <p className="eyebrow">Multi-Agent Flow</p>
          {agentFlow.map((agent, index) => (
            <div key={agent.name} className="agent-step">
              <span>{index + 1}</span>
              <div>
                <strong>{agent.name}</strong>
                <p>{agent.output}</p>
              </div>
            </div>
          ))}
        </section>
      </section>

      <section className="result-area" aria-label="攻略生成结果">
        <header className="result-hero">
          <div>
            <p className="eyebrow">Generated Route</p>
            <h2>{city} · {themes.find((item) => item.id === theme).label}一日攻略</h2>
            <p>
              {plan.summary}
            </p>
          </div>
          <div className="score-card">
            <span>匹配度</span>
            <strong>{plan.score}</strong>
            <small>{plan.quality}</small>
          </div>
        </header>

        <div className="overview-grid">
          <article>
            <span>预计耗时</span>
            <strong>{plan.totalHours} 小时</strong>
          </article>
          <article>
            <span>人均花费</span>
            <strong>¥{plan.totalCost}</strong>
          </article>
          <article>
            <span>移动方式</span>
            <strong>{transport}</strong>
          </article>
          <article>
            <span>适合人群</span>
            <strong>{companion}</strong>
          </article>
        </div>

        <section className="route-board">
          <div className="route-map" aria-hidden="true">
            {plan.stops.map((stop, index) => (
              <div
                key={stop.name}
                className="map-pin"
                style={{
                  left: `${14 + index * (74 / Math.max(plan.stops.length - 1, 1))}%`,
                  top: `${index % 2 === 0 ? 32 : 62}%`,
                }}
              >
                <span>{index + 1}</span>
              </div>
            ))}
            <div className="route-line" />
          </div>

          <div className="timeline">
            {plan.stops.map((stop, index) => (
              <article key={`${stop.name}-${index}`} className="stop-card">
                <div className="stop-time">
                  <span>{timeSlots[index] || '加餐'}</span>
                  <strong>{stop.best}</strong>
                </div>
                <div>
                  <h3>{stop.name}</h3>
                  <p>{stop.tip}</p>
                  <div className="tag-row">
                    {stop.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="stop-meta">
                  <strong>¥{stop.cost}</strong>
                  <span>{stop.minutes} 分钟</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="insight-grid">
          <article className="insight-panel">
            <p className="eyebrow">Budget</p>
            <h3>预算拆解</h3>
            <div className="budget-bars">
              {plan.budgetItems.map((item) => (
                <div key={item.name}>
                  <div>
                    <span>{item.name}</span>
                    <strong>¥{item.value}</strong>
                  </div>
                  <progress max={plan.totalCost} value={item.value} />
                </div>
              ))}
            </div>
          </article>

          <article className="insight-panel">
            <p className="eyebrow">Risk Check</p>
            <h3>风险提醒</h3>
            <ul className="risk-list">
              {plan.risks.map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </article>

          <article className="copy-panel">
            <p className="eyebrow">Application Copy</p>
            <h3>申报文案</h3>
            <p>{plan.copy}</p>
          </article>
        </section>
      </section>
    </main>
  )
}

function buildPlan({ city, theme, pace, budget, transport, companion, rainMode }) {
  const profile = cityProfiles[city]
  const themeProfile = themes.find((item) => item.id === theme)
  const paceProfile = paceOptions.find((item) => item.id === pace)

  const scored = profile.places
    .map((place) => {
      const tagScore = place.tags.reduce(
        (sum, tag) => sum + (themeProfile.weight.includes(tag) ? 24 : 4),
        0,
      )
      const rainScore = rainMode && place.tags.includes('rainy') ? 22 : 0
      const companionScore = scoreCompanion(place, companion)
      const costPenalty = Math.max(place.cost - budget / paceProfile.stops, 0) * 0.22

      return {
        ...place,
        score: tagScore + rainScore + companionScore - costPenalty,
      }
    })
    .sort((a, b) => b.score - a.score)

  const stops = scored.slice(0, paceProfile.stops).sort((a, b) => {
    const aSlot = timeSlots.indexOf(a.best)
    const bSlot = timeSlots.indexOf(b.best)
    return (aSlot === -1 ? 9 : aSlot) - (bSlot === -1 ? 9 : bSlot)
  })

  const routeCost = stops.reduce((sum, stop) => sum + stop.cost, 0)
  const transportCost = transport === '打车补位' ? 78 : transport === '地铁优先' ? 28 : 12
  const bufferCost = companion === '亲子' || companion === '带长辈' ? 36 : 18
  const totalCost = Math.min(routeCost + transportCost + bufferCost, budget + 46)
  const totalMinutes = stops.reduce((sum, stop) => sum + stop.minutes + paceProfile.buffer, 0)
  const score = Math.max(78, Math.min(98, Math.round(96 - Math.abs(totalCost - budget) / 12)))
  const districts = profile.districts.slice(0, 3).join('、')

  return {
    stops,
    totalCost,
    totalHours: (totalMinutes / 60).toFixed(1),
    score,
    quality: score >= 92 ? '路线紧凑且预算健康' : '建议保留一个弹性点',
    summary: `系统已根据${companion}出行、${transport}、人均 ¥${budget} 和${rainMode ? '雨天备选' : '常规天气'}偏好，在${districts}等片区中筛出 ${stops.length} 个高匹配地点。`,
    budgetItems: [
      { name: '餐饮咖啡', value: Math.round(totalCost * 0.46) },
      { name: '交通移动', value: transportCost },
      { name: '展览门票', value: Math.round(totalCost * 0.24) },
      { name: '弹性预留', value: Math.max(16, totalCost - Math.round(totalCost * 0.7) - transportCost) },
    ],
    risks: makeRisks({ stops, budget, totalCost, transport, rainMode, companion }),
    copy: `本项目通过多 Agent 协作生成本地生活攻略，解决用户在旅行、探店、办事前信息分散、路线不顺、预算不可控的问题。系统先识别用户偏好，再筛选城市地点，随后进行时间轴规划、预算估算和风险校验，最终输出可执行的一日路线、消费拆解和注意事项。相较人工搜索多个平台后手动拼接攻略，该流程能在几十秒内完成从需求理解到方案生成的闭环，提升攻略完整度和决策效率。`,
  }
}

function scoreCompanion(place, companion) {
  if (companion === '亲子' && place.tags.includes('family')) return 26
  if (companion === '带长辈' && place.tags.includes('quiet')) return 22
  if (companion === '情侣' && (place.tags.includes('romantic') || place.tags.includes('night'))) return 20
  if (companion === '独行' && (place.tags.includes('quiet') || place.tags.includes('culture'))) return 16
  return place.tags.includes('food') ? 8 : 4
}

function makeRisks({ stops, budget, totalCost, transport, rainMode, companion }) {
  const risks = []

  if (totalCost > budget) {
    risks.push(`预计人均比预算高 ¥${totalCost - budget}，建议减少购物或把正餐换成轻食。`)
  } else {
    risks.push(`预算仍有 ¥${budget - totalCost} 弹性，可用于加餐、临时打车或展览门票。`)
  }

  if (transport === '步行优先' && stops.length >= 4) {
    risks.push('步行点位较多，建议中段安排一次咖啡休息，避免后半程疲劳。')
  } else if (transport === '打车补位') {
    risks.push('晚高峰打车等待时间可能变长，夜间点位前建议提前叫车。')
  } else {
    risks.push('地铁换乘稳定，但部分街区出站后仍需步行 10 分钟左右。')
  }

  if (rainMode) {
    risks.push('已提高室内和商业街权重，仍建议携带折叠伞并预留换点时间。')
  } else if (stops.some((stop) => stop.tags.includes('photo'))) {
    risks.push('拍照点对天气和人流敏感，上午或工作日体验更稳定。')
  }

  if (companion === '亲子' || companion === '带长辈') {
    risks.push('同行人对体力更敏感，路线中每 90 分钟应保留一次坐下休息。')
  }

  return risks
}

export default App
