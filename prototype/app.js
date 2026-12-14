/* 全局编排控制器：四视角切换、纯净产品沉浸预览模式、5步路演导览、60秒呼吸引导、旧版对照与交互事件 */

const STORY_STEPS = [
  {
    step: 1,
    title: '微信急救 + 名师专属 AI Skill',
    desc: '零下载 3 分钟冲突急救；一键挂载彭教授积极心理、哈佛脑科学等专属 Skill，AI 即刻按专家范式出招。',
    perspective: 'wechat',
    apply: (s) => { s.perspective = 'wechat'; s.wxTab = 'firstaid'; }
  },
  {
    step: 2,
    title: '常规公开课 · 微信群裂变传播',
    desc: '每周二/五更新 15 分钟专家实战公开课，一键生成金句海报转发家长微信群，看完直接进入 AI 实战陪练。',
    perspective: 'wechat',
    apply: (s) => { s.perspective = 'wechat'; s.wxTab = 'openclass'; }
  },
  {
    step: 3,
    title: '双档家庭卡 · ¥365 与 Pro ¥1,299',
    desc: '微信 0.6% 支付闭环：¥365 标准卡盘活普惠盘，¥1,299 家庭 Pro 提供 5× 语音陪练（60次/月）与全名师 Skill。',
    perspective: 'wechat',
    apply: (s) => { s.perspective = 'wechat'; s.wxTab = 'vip'; }
  },
  {
    step: 4,
    title: '原生 App · 名师 Skill 语音陪练',
    desc: '体验 iOS 谈话前强推送、挂载名师 Skill 过招演练、名师工坊/公开课与 68°C 关系升温曲线周报。',
    perspective: 'app-parent',
    apply: (s) => { s.perspective = 'app-parent'; s.appTab = 'workbench'; s.appEntryMode = 'roleplay'; }
  },
  {
    step: 5,
    title: '回声岛翻译官 & 导师/财务沙盘',
    desc: '12 岁+深松林月夜树洞授权传声；体验生命安全豁免熔断并查看双档 UE、名师分润与三年损益沙盘。',
    perspective: 'app-teen',
    apply: (s) => { s.familyId = 'zixuan_14'; s.perspective = 'app-teen'; }
  }
];

const DECISION_NOTES = {
  'wechat': [
    {
      title: '新增商业壁垒 · 名师专属 AI Skill 分成生态',
      body: '依托兴智专家顾问团（如清华/北大积极心理学范式、Harvard 发展心理学学者等）授权共建可热插拔 AI Skill。支持 ¥149–199 单购（专家分润 28%）或由 ¥1,299 Pro 全包（18% 激励池按调用占比季结）。'
    },
    {
      title: '常规更新「知行公开课」· 粘性与微信群扩散',
      body: '区别于旧版 341 分钟长视频货架，改为每周二/五更新 15 分钟干货公开课，免费开放转家长微信群裂变拉新，并打通“看完课→一键挂载对应专家 Skill 实战演练”。'
    },
    {
      title: '双档家庭卡阶梯：¥365 普惠盘 + ¥1,299 Pro 增厚 ARPU',
      body: '标准卡 ¥365（12次/月语音）守住 97% 存量转化率；家庭 Pro ¥1,299 提供 60 次/月语音（5×）、全量名师 Skill、4 人全家庭席位与 2 次/年真人导师连线，拉动首年即盈利。'
    }
  ],
  'app-parent': [
    {
      title: 'App 端深度留存：Skill 陪练剧场 + 工坊公开课',
      body: '行前拟真孩子语音过招支持实时切换名师 Skill 获取大师级耳语点评；「Skill/课」专页同步沉淀专家插件库与每周公开课。'
    },
    {
      title: '双档语音额度与成本精准封顶',
      body: '标准卡锁死 12 次/月（年算力 ¥41），Pro 卡提升至 60 次/月（5× 用量，核算年算力 ¥115），在满足重度家庭的同时单客毛利达 ¥872（标准卡 3 倍）。'
    },
    {
      title: '家长端兼容 9–18 岁 · 温度周报去考核化',
      body: '顶部可随时切换 14 岁与 10 岁家庭样本；以 68°C 升温曲线与 Pro 专家月报取代冰冷打卡考核。'
    }
  ],
  'app-teen': [
    {
      title: '二期孩子端严格限定 12–18 岁',
      body: '切换顶部样本至「10岁四年级朵朵」即可查看不满 12 周岁的儿童准入保护拦截页；9–11 岁由家长单端完整闭环。'
    },
    {
      title: '补入《生命安全豁免条款》合规红线',
      body: '日常吐槽 100% 物理隔离绝不向父母暴露原话；唯独触发自伤/轻生等生命安全底线时，依法豁免并启动 12356 热线、兴智真人导师与监护安全预警 SOP。'
    }
  ],
  'workbench': []
};

window.renderTopbar = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const ico = window.ICO;
  const unreadNotes = fam.teenEligible ? s.teenTranslatedList.filter(n => !n.readByParent).length : 0;

  document.getElementById('studio-topbar').innerHTML = `
    <div class="brand-cluster">
      <div class="brand-logo">知</div>
      <div class="brand-titles">
        <h1>
          <span>知行家 · AI 亲子实战伴侣</span>
          <span class="brand-tag">产品交互体验</span>
        </h1>
        <p>兴智教育战略孵化 · 9–18岁双端协同家庭成长平台</p>
      </div>
    </div>

    <nav class="perspective-tabs" aria-label="四视角切换">
      <button class="p-tab ${s.perspective === 'wechat' ? 'active' : ''}" onclick="window.switchPerspective('wechat')">
        <span class="step-num">1</span>
        <span>微信端</span>
        ${s.isMember ? '<span class="badge-dot green">已开通</span>' : ''}
      </button>
      <button class="p-tab ${s.perspective === 'app-parent' ? 'active' : ''}" onclick="window.switchPerspective('app-parent')">
        <span class="step-num">2</span>
        <span>原生 App · 家长</span>
        ${unreadNotes > 0 ? `<span class="badge-dot amber">纸条 ${unreadNotes}</span>` : ''}
      </button>
      <button class="p-tab teen-mode ${s.perspective === 'app-teen' ? 'active' : ''}" onclick="window.switchPerspective('app-teen')">
        <span class="step-num">3</span>
        <span>回声岛 · 孩子</span>
      </button>
      <button class="p-tab ${s.perspective === 'workbench' ? 'active' : ''}" onclick="window.switchPerspective('workbench')">
        <span class="step-num">4</span>
        <span>运营后台与沙盘</span>
        ${s.crisisActive ? '<span class="badge-dot red">熔断</span>' : ''}
      </button>
    </nav>

    <div class="topbar-controls">
      <div class="family-Select-wrap">
        <label for="family-picker">样本</label>
        <select id="family-picker" class="family-select" onchange="window.switchFamilySample(this.value)">
          <option value="zixuan_14" ${s.familyId === 'zixuan_14' ? 'selected' : ''}>14岁 · 初二子轩</option>
          <option value="duoduo_10" ${s.familyId === 'duoduo_10' ? 'selected' : ''}>10岁 · 四年级朵朵</option>
        </select>
      </div>
      <button class="ghost-btn ${s.focusMode ? 'active-toggle' : ''}" onclick="window.toggleFocusMode()" title="隐藏左右路演说明栏，专注欣赏产品界面">
        ${ico.svg('eye', 14)}
        <span>${s.focusMode ? '退出纯净模式' : '纯净产品模式'}</span>
      </button>
      <button class="ghost-btn" onclick="window.openOldVsNewModal()">
        ${ico.svg('layers', 14)}
        <span>对比小馨</span>
      </button>
      <button class="ghost-btn" onclick="window.resetPrototypeState()" title="重置演示状态">
        ${ico.svg('refresh', 14)}
      </button>
    </div>
  `;
};

window.renderStoryRail = function () {
  const s = window.STATE;
  const ico = window.ICO;
  document.getElementById('story-rail').innerHTML = `
    <div class="rail-heading">
      <span style="display:inline-flex;align-items:center;gap:5px;">${ico.svg('leaf', 13)} 全链路体验导览</span>
      <span style="color:var(--brand-forest);">${s.storyStep} / 5</span>
    </div>
    <div class="story-step-list">
      ${STORY_STEPS.map(item => `
        <button class="story-step ${s.storyStep === item.step ? 'active' : ''} ${s.storyStep > item.step ? 'done' : ''}" onclick="window.goStoryStep(${item.step})">
          <div class="story-top">
            <span class="story-idx">${item.step}</span>
            <span class="story-title">${item.title}</span>
          </div>
          <div class="story-desc">${item.desc}</div>
        </button>
      `).join('')}
    </div>
    <div style="margin-top:12px;padding:10px 12px;border-radius:13px;background:rgba(31,77,58,0.055);font-size:11.3px;color:var(--text-secondary);line-height:1.5;">
      <strong style="color:var(--brand-forest);">跨端实时联动：</strong>微信开通 ¥365、伴侣点亮共识卡、孩子发送翻译纸条或触发危机熔断，状态均跨端实时同步。
    </div>
  `;
};

window.renderDecisionRail = function () {
  const s = window.STATE;
  const ico = window.ICO;
  const ws = document.getElementById('studio-workspace');

  ws.classList.toggle('focus-mode', Boolean(s.focusMode));

  if (s.perspective === 'workbench') {
    ws.classList.add('desktop-mode');
    return;
  }
  ws.classList.remove('desktop-mode');

  const notes = DECISION_NOTES[s.perspective] || [];
  document.getElementById('decision-rail').innerHTML = `
    <div class="rail-heading">
      <span style="display:inline-flex;align-items:center;gap:5px;">${ico.svg('sparkles', 13)} 立项决策与设计注解</span>
    </div>
    <div class="decision-list">
      ${notes.map(n => `
        <div class="d-note">
          <h4>${n.title}</h4>
          <p>${n.body}</p>
        </div>
      `).join('')}
      <div class="d-note" style="background:rgba(235,245,239,0.75);">
        <h4>实时跨端状态快照</h4>
        <p>
          • 会员档位：<strong>${s.isMember ? s.memberPlanName : '未付费体验态'}</strong><br>
          • 当前专家 Skill：<strong>${window.getActiveSkill().shortName}</strong><br>
          • 语音陪练额度：<strong>${s.voiceQuotaLeft} / ${s.voiceQuotaTotal} 次/月</strong><br>
          • 公开课转群：<strong>${s.sharedClassCount} 次</strong> ｜ 共识卡：<strong>${s.consensusAcked ? '已确认' : (s.consensusSent ? '待点亮' : '待发')}</strong>
        </p>
      </div>
    </div>
  `;
};

window.renderStageCenter = function () {
  const s = window.STATE;
  const container = document.getElementById('stage-center');
  if (s.perspective === 'wechat') {
    container.innerHTML = window.renderWechatView();
  } else if (s.perspective === 'app-parent') {
    container.innerHTML = window.renderAppParentView();
  } else if (s.perspective === 'app-teen') {
    container.innerHTML = window.renderAppTeenView();
  } else {
    container.innerHTML = window.renderWorkbenchView();
  }
};

window.renderAll = function () {
  window.renderTopbar();
  window.renderStoryRail();
  window.renderDecisionRail();
  window.renderStageCenter();
};

/* ================= 交互动作处理器 ================= */

window.toggleFocusMode = function () {
  window.STATE.focusMode = !window.STATE.focusMode;
  window.renderAll();
  window.showToast(window.STATE.focusMode ? '已进入纯净产品预览模式' : '已恢复路演导览与立项注解栏');
};

window.switchPerspective = function (p) {
  window.STATE.perspective = p;
  if (p === 'wechat') {
    window.STATE.storyStep = window.STATE.wxTab === 'vip' ? 3 : (window.STATE.wxTab === 'openclass' ? 2 : 1);
  }
  if (p === 'app-parent') window.STATE.storyStep = 4;
  if (p === 'app-teen' || p === 'workbench') window.STATE.storyStep = 5;
  window.renderAll();
};

window.goStoryStep = function (stepNum) {
  const found = STORY_STEPS.find(x => x.step === stepNum);
  if (!found) return;
  window.STATE.storyStep = stepNum;
  found.apply(window.STATE);
  window.renderAll();
};

window.switchFamilySample = function (famId) {
  window.STATE.familyId = famId;
  window.STATE.roleplayIdx = 0;
  window.STATE.wxShowBadScript = false;
  window.STATE.selectedOptionIdx = window.FAMILIES[famId].roleplayScenarios[0].options.length - 1;
  window.renderAll();
  const fam = window.getCurrentFamily();
  window.showToast(`已切换至「${fam.childAge}岁 · ${fam.childName}家庭」`);
};

/* 微信端交互 */
window.switchWxTab = function (tab) {
  window.STATE.wxTab = tab;
  if (tab === 'firstaid') window.STATE.storyStep = 1;
  if (tab === 'openclass' || tab === 'partner') window.STATE.storyStep = 2;
  if (tab === 'vip') window.STATE.storyStep = 3;
  window.renderAll();
};

/* 名师专属 AI Skill 交互与商业化解锁 */
window.selectExpertSkill = function (skillId) {
  const sk = window.EXPERT_SKILLS.find(k => k.id === skillId);
  if (!sk) return;
  window.STATE.activeSkillId = skillId;
  const unlocked = window.isSkillUnlocked(skillId);
  if (!unlocked) {
    window.STATE.skillTrialUsed[skillId] = true;
    window.renderAll();
    window.showToast(`已切换体验「${sk.shortName} Skill」（体验态 · 可单购 ¥${sk.priceYear}/年 或升级 Pro 全畅享）`);
  } else {
    window.renderAll();
    window.showToast(`已挂载「${sk.shortName}」— AI 将按该专家方法论实时出招`);
  }
};

window.openSkillMarketModal = function () {
  const s = window.STATE;
  const isPro = s.memberTier === 'pro';
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="pill gold">名师专属 AI Skill 生态商店</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:16.5px;font-weight:800;margin-bottom:5px;">把顶尖心理学专家的方法论装进你家 AI 教练</h3>
    <p style="font-size:12px;color:var(--text-secondary);margin-bottom:13px;line-height:1.52;">
      依托兴智专家资源库授权共建，支持按需单购（专家分成 28%），或开通 <strong>¥1,299/年 家庭 Pro</strong> 免费畅享全部名师 Skill（Pro 收入 18% 按调用占比注入专家分润池）。
    </p>
    <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:14px;">
      ${window.EXPERT_SKILLS.filter(k => k.id !== 'base_coach').map(sk => {
        const unlocked = window.isSkillUnlocked(sk.id);
        return `
          <div style="padding:11px 13px;background:var(--bg-oat);border-radius:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
              <strong style="font-size:13px;color:var(--text-primary);">${sk.name}</strong>
              <span class="pill ${unlocked ? 'wx' : 'gold'}">${unlocked ? (isPro ? 'Pro 已含' : '已单购') : `¥${sk.priceYear}/年`}</span>
            </div>
            <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">${sk.expert}</div>
            <div style="font-size:11.8px;color:var(--text-secondary);margin-bottom:8px;">${sk.tagline}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:10.8px;color:var(--brand-sage);font-weight:600;">${sk.revShareText}</span>
              <div style="display:flex;gap:6px;">
                <button class="copy-mini-btn" onclick="window.closeModal();window.selectExpertSkill('${sk.id}');">立即试用挂载</button>
                ${!unlocked ? `<button class="copy-mini-btn" style="background:#1E4B38;color:#FFF;" onclick="window.purchaseSingleSkill('${sk.id}')">单购 ¥${sk.priceYear}</button>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
    ${!isPro ? `
      <button class="btn-primary" style="background:linear-gradient(135deg,#8E611E,#B88435);" onclick="window.closeModal();window.STATE.selectedPlan='pro1299';window.openWechatPayModal();">
        升级家庭 Pro (¥1,299/年) · 一次解锁全部名师 Skill + 5× 语音陪练
      </button>
    ` : '<button class="btn-primary" onclick="window.closeModal()">您已是家庭 Pro 尊享会员 · 全部 Skill 已就绪</button>'}
  `, true);
};

window.openSkillUnlockModal = function (skillId) {
  const sk = window.EXPERT_SKILLS.find(k => k.id === skillId);
  if (!sk) return;
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="pill gold">解锁名师专属 AI Skill</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:16.5px;font-weight:800;margin-bottom:4px;">${sk.name}</h3>
    <div style="font-size:11.8px;color:var(--text-muted);margin-bottom:10px;">${sk.expert}</div>
    <div style="padding:11px 13px;background:var(--bg-oat);border-radius:13px;font-size:12.2px;color:var(--text-secondary);line-height:1.58;margin-bottom:14px;">
      <strong>专属方法论框架：</strong>${sk.methodology}<br>
      <strong>专家分成声明：</strong>本 Skill 基于专家授权方法论共创（非专家本人实时诊疗），您的订阅将按 <strong>${sk.revShareText}</strong> 向合作专家/课题组透明结算分润。
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:9px;">
      <button class="btn-secondary" style="font-size:12.5px;" onclick="window.purchaseSingleSkill('${sk.id}')">
        单购此 Skill · ¥${sk.priceYear}/年
      </button>
      <button class="btn-primary" style="font-size:12.5px;background:linear-gradient(135deg,#8E611E,#B88435);" onclick="window.closeModal();window.STATE.selectedPlan='pro1299';window.openWechatPayModal();">
        升家庭 Pro · ¥1,299 全畅享
      </button>
    </div>
  `);
};

window.purchaseSingleSkill = function (skillId) {
  const sk = window.EXPERT_SKILLS.find(k => k.id === skillId);
  if (!sk) return;
  if (!window.STATE.unlockedSkills.includes(skillId)) {
    window.STATE.unlockedSkills.push(skillId);
  }
  window.STATE.activeSkillId = skillId;
  window.closeModal();
  window.renderAll();
  window.showToast(`已成功解锁并挂载「${sk.shortName} Skill」（¥${sk.priceYear}/年 · 已归属专家分润账本）`);
};

/* 常规更新公开课与微信群裂变交互 */
window.setOpenClassFilter = function (cat) {
  window.STATE.openClassFilter = cat;
  window.renderAll();
};

window.toggleReserveLive = function (ocId) {
  const list = window.STATE.reservedLives;
  if (list.includes(ocId)) {
    window.STATE.reservedLives = list.filter(x => x !== ocId);
    window.renderAll();
    window.showToast('已取消周六公开课直播提醒');
  } else {
    window.STATE.reservedLives.push(ocId);
    window.renderAll();
    window.showToast('预约成功！开播前 15 分钟将通过微信服务号温柔提醒您');
  }
};

window.shareOpenClassToWechat = function (ocId) {
  const oc = window.OPEN_CLASSES.find(c => c.id === ocId);
  if (!oc) return;
  window.STATE.sharedClassCount += 1;
  window.renderAll();
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="pill wx">微信群裂变金句海报已生成</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <div style="padding:16px 18px;border-radius:18px;background:linear-gradient(135deg,#1A4332 0%,#2D634C 100%);color:#FAF6EE;margin-bottom:14px;">
      <div style="font-size:11px;color:#EBD19E;font-weight:700;margin-bottom:6px;">知行公开课 · 家长群限时免费听</div>
      <div style="font-size:15.5px;font-weight:800;line-height:1.42;margin-bottom:8px;">${oc.title}</div>
      <div style="font-size:12px;color:rgba(248,244,235,0.85);padding:10px 12px;background:rgba(255,255,255,0.1);border-radius:12px;line-height:1.55;margin-bottom:10px;">
        ${oc.quote}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:rgba(248,244,235,0.76);">
        <span>${oc.speaker}</span>
        <span style="color:#EBD19E;font-weight:700;">扫码免下载收听 →</span>
      </div>
    </div>
    <div style="font-size:12px;color:var(--text-secondary);margin-bottom:13px;">
      已累计转发微信群 <strong>${window.STATE.sharedClassCount} 次</strong>。群友点击即可免下载收听并免费领取《青春期沟通避坑话术卡》，天然形成高信任家长圈裂变！
    </div>
    <button class="btn-wx" onclick="window.closeModal();window.showToast('已转发至家长微信群！赠送您 1 次名师 Skill 体验权益')">
      一键发送至家长微信群 / 好友
    </button>
  `);
};

window.openClassDetailModal = function (ocId) {
  const oc = window.OPEN_CLASSES.find(c => c.id === ocId);
  if (!oc) return;
  const sk = window.EXPERT_SKILLS.find(k => k.id === oc.linkedSkillId) || window.EXPERT_SKILLS[0];
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="pill forest">${oc.issue} · ${oc.duration}</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:16px;font-weight:800;line-height:1.42;margin-bottom:5px;">${oc.title}</h3>
    <div style="font-size:11.8px;color:var(--text-muted);margin-bottom:12px;">${oc.speaker} · ${oc.viewers} 位家长在看</div>
    <div style="padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,#1C4735,#2F6850);color:#FFF;display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
      <div style="font-size:12px;">
        <strong>▶ 正在播放专家实战精讲</strong><br>
        <span style="opacity:0.8;font-size:11px;">支持倍速听音频 · 后台锁屏收听</span>
      </div>
      <span class="pill gold">04:18 / ${oc.duration.replace('精讲','')}</span>
    </div>
    <div style="font-size:12px;font-weight:700;color:var(--brand-forest);margin-bottom:6px;">AI 提炼 · 本期 3 条实操金句笔记</div>
    <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px;">
      ${oc.takeaways.map((t, i) => `
        <div style="padding:9px 11px;background:var(--bg-oat);border-radius:11px;font-size:12px;line-height:1.52;">
          <strong style="color:var(--brand-forest);">${i + 1}.</strong> ${t}
        </div>
      `).join('')}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:8px;">
      <button class="btn-wx" style="font-size:12px;padding:10px;" onclick="window.closeModal();window.shareOpenClassToWechat('${oc.id}')">转发家长群</button>
      <button class="btn-primary" style="font-size:12px;padding:10px;" onclick="window.jumpFromClassToRoleplay('${sk.id}')">挂载「${sk.shortName}」去演练</button>
    </div>
  `);
};

window.jumpFromClassToRoleplay = function (skillId) {
  window.STATE.activeSkillId = skillId;
  window.STATE.perspective = 'app-parent';
  window.STATE.appTab = 'workbench';
  window.STATE.appEntryMode = 'roleplay';
  window.STATE.storyStep = 4;
  window.closeModal();
  window.renderAll();
  const sk = window.getActiveSkill();
  window.showToast(`已从公开课一键挂载「${sk.shortName} Skill」，进入 AI 拟真语音陪练`);
};

window.setAppExploreSub = function (sub) {
  window.STATE.appExploreSub = sub;
  window.renderAll();
};

window.cycleQuickPrompts = function () {
  window.STATE.wxPromptBatch = (window.STATE.wxPromptBatch + 1) % 2;
  window.renderAll();
};

window.toggleWhyNotBad = function () {
  window.STATE.wxShowBadScript = !window.STATE.wxShowBadScript;
  window.renderAll();
};

window.toggleCalmBreathing = function () {
  window.STATE.wxCalmDone = !window.STATE.wxCalmDone;
  window.renderAll();
  if (window.STATE.wxCalmDone) {
    window.showToast('吸气 4 秒 · 呼气 6 秒，稳住情绪后再开口就已经赢了一半');
  }
};

window.openBreathingModal = function () {
  window.openModal(`
    <div style="text-align:center;padding:6px 4px;">
      <span class="pill forest">平心静气 · 60 秒降温呼吸</span>
      <h3 style="font-size:17px;font-weight:800;margin:10px 0 4px;color:var(--text-primary);">先别急着回复，跟着节奏深呼吸三次</h3>
      <p style="font-size:12px;color:var(--text-secondary);">吸气 4 秒 · 停顿 2 秒 · 慢慢呼气 6 秒，让前额叶重新接管情绪</p>
      <div class="breath-orb">吸气 · 呼气</div>
      <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:10px;margin-top:16px;">
        <button class="btn-secondary" onclick="window.closeModal()">稍后再做</button>
        <button class="btn-primary" onclick="window.STATE.wxCalmDone=true;window.closeModal();window.renderAll();window.showToast('已完成 60 秒平心呼吸，现在状态更稳了')">我好多了，继续看建议</button>
      </div>
    </div>
  `);
};

window.selectWxChannel = function (ch) {
  window.STATE.wxAidChannel = ch;
  window.STATE.wxShowBadScript = false;
  window.renderAll();
  const map = { voice: '已切至「30秒语音倾诉」场景', screenshot: '已切至「聊天截图脱敏分析」场景', quick: '已切至「当下冲突速选」场景' };
  window.showToast(map[ch]);
};

window.copyGoodScript = function () {
  const preset = window.getCurrentFamily().firstAidPresets[window.STATE.wxAidChannel];
  const clean = preset.goodScript.replace(/^✅\s*[^：]+：/, '').trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(clean).catch(() => {});
  }
  window.showToast('温和话术已复制，可直接去微信粘贴发送');
};

window.openCapsuleModal = function () {
  const preset = window.getCurrentFamily().firstAidPresets[window.STATE.wxAidChannel];
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="pill forest">2 分钟情境微知识胶囊</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:16.5px;font-weight:800;margin-bottom:4px;color:var(--text-primary);">${preset.capsuleTitle}</h3>
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:14px;">${preset.capsuleSource}</p>
    <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:16px;">
      ${preset.capsulePoints.map((pt, i) => `
        <div style="padding:11px 13px;background:var(--bg-oat);border-radius:13px;font-size:12.8px;line-height:1.58;">
          <strong style="color:var(--brand-forest);">要点 ${i + 1}：</strong>${pt}
        </div>
      `).join('')}
    </div>
    <button class="btn-primary" onclick="window.closeModal();window.showToast('已记入本次家庭成长档案')">读完了，很有启发</button>
  `);
};

window.sendConsensusToPartner = function () {
  const fam = window.getCurrentFamily();
  window.STATE.consensusSent = true;
  window.renderAll();
  window.showToast(`已通过微信服务卡片转发给${fam.partnerParent}`);
};

window.simulatePartnerAck = function () {
  const fam = window.getCurrentFamily();
  window.STATE.consensusAcked = true;
  window.STATE.relationshipTemp = Math.min(95, window.STATE.relationshipTemp + 2);
  window.renderAll();
  window.showToast(`${fam.partnerParent}已点亮“今晚统一战线”，家庭关系温度 +2°C`);
};

window.selectVipPlan = function (plan) {
  window.STATE.selectedPlan = plan;
  window.renderAll();
};

window.openWechatPayModal = function () {
  const s = window.STATE;
  const ico = window.ICO;
  const priceMap = {
    pro1299: {
      title: '知行家 · 家庭 Pro 尊享年卡 (全名师 Skill + 5× 语音)',
      amount: '1,299.00',
      tag: '折合 ¥3.56 / 天 · 含全部名师专属 Skill + 60次/月语音 + 4人全家庭席位',
      bullets: [
        '全量畅享彭教授积极心理、哈佛脑科学、兴智金牌督导等全部名师 AI Skill（持续上新）',
        '原生 App 拟真孩子语音陪练跃升至 60 次/月（5× 用量）+ 4 人家庭/祖辈共享档案',
        '含每年 2 次兴智真人资深导师 30 分钟连线 + 公开课直播优先连麦答疑席位'
      ]
    },
    year365: {
      title: '知行家 · 年度家庭标准会员 (双家长共享)',
      amount: '365.00',
      tag: '折合 ¥1.00 / 天 · 爸妈双账号同享 · 微信 0.6% 超低渠道费',
      bullets: [
        '自动绑定父母双账号共享权限，全年不限次文字/30秒异步复盘 + 周更公开课',
        '同手机号一键登录独立原生 App，享 12 次/月低延迟拟真孩子语音陪练',
        '含每年 1 次免费兴智真人专业导师 30 分钟危机应急连线（名师 Skill 可按需单购）'
      ]
    },
    trial99: {
      title: '知行家 · 7天冲突急救体验卡',
      amount: '9.90',
      tag: '短期破冰体验 · 开通年卡可直接抵扣 ¥9.9',
      bullets: [
        '7 天不限次突发冲突急救与 30 秒复盘体验 + 免费听全部公开课',
        '包含 2 次原生 App 拟真语音过招体验 + 1 次名师专属 Skill 尝鲜',
        '随时一键升级 ¥365 标准年卡或 ¥1,299 家庭 Pro 尊享年卡'
      ]
    }
  };
  const info = priceMap[s.selectedPlan] || priceMap.year365;

  window.openModal(`
    <div style="text-align:center;padding:4px 2px;">
      <div style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--wechat-green);margin-bottom:8px;">
        ${ico.svg('wechat', 17)} <span>微信支付收银台</span>
      </div>
      <div style="font-size:14px;color:var(--text-secondary);font-weight:600;">${info.title}</div>
      <div style="font-size:36px;font-weight:800;margin:8px 0 3px;color:var(--text-primary);letter-spacing:-0.02em;">¥${info.amount}</div>
      <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:16px;">${info.tag}</div>

      <div style="text-align:left;padding:13px 15px;background:var(--bg-oat);border-radius:15px;font-size:12.2px;margin-bottom:18px;display:flex;flex-direction:column;gap:7px;color:var(--text-secondary);">
        ${info.bullets.map(b => `<div style="display:flex;align-items:flex-start;gap:7px;"><span style="color:var(--brand-forest);flex-shrink:0;">${ico.svg('check', 14)}</span><span>${b}</span></div>`).join('')}
      </div>

      <div style="display:grid;grid-template-columns:1fr 1.6fr;gap:10px;">
        <button class="btn-secondary" onclick="window.closeModal()">稍后再说</button>
        <button class="btn-wx" onclick="window.confirmWechatPayment('${info.title}', '${s.selectedPlan}')">确认支付 ¥${info.amount}</button>
      </div>
    </div>
  `);
};

window.confirmWechatPayment = function (planTitle, planKey) {
  const key = planKey || window.STATE.selectedPlan || 'year365';
  window.STATE.isMember = true;
  window.STATE.memberPlanName = planTitle;
  if (key === 'pro1299') {
    window.STATE.memberTier = 'pro';
    window.STATE.voiceQuotaTotal = 60;
    window.STATE.voiceQuotaLeft = 59;
    window.STATE.freeCrisisMentorLeft = 2;
    window.STATE.maxFamilyMembers = 4;
    window.STATE.unlockedSkills = window.EXPERT_SKILLS.map(k => k.id);
    window.STATE.activeSkillId = 'peng_pospsych';
  } else if (key === 'year365') {
    window.STATE.memberTier = 'standard';
    window.STATE.voiceQuotaTotal = 12;
    window.STATE.voiceQuotaLeft = 11;
    window.STATE.freeCrisisMentorLeft = 1;
    window.STATE.maxFamilyMembers = 2;
  } else {
    window.STATE.memberTier = 'standard';
    window.STATE.voiceQuotaTotal = 2;
    window.STATE.voiceQuotaLeft = 2;
  }
  window.closeModal();
  window.renderAll();
  window.showToast(
    key === 'pro1299'
      ? '微信支付成功！家庭 Pro 尊享会员已生效：全部名师 Skill 已解锁，语音陪练升至 60 次/月'
      : '微信支付成功！家庭会员已生效，现可前往原生 App 体验语音陪练'
  );
};

/* 原生 App 家长端交互 */
window.switchAppTab = function (tab) {
  window.STATE.appTab = tab;
  window.renderAll();
};

window.setAppEntryMode = function (mode) {
  window.STATE.appEntryMode = mode;
  window.renderAll();
};

window.handlePushClick = function () {
  window.STATE.showPushBanner = false;
  window.STATE.appTab = 'workbench';
  window.STATE.appEntryMode = 'roleplay';
  window.renderAll();
  window.showToast('已进入「行前语音陪练舱」');
};

window.dismissPush = function () {
  window.STATE.showPushBanner = false;
  window.renderAll();
};

window.selectRoleplayScenario = function (idx) {
  window.STATE.roleplayIdx = idx;
  const sc = window.getCurrentFamily().roleplayScenarios[idx];
  window.STATE.selectedOptionIdx = sc.options.length - 1;
  window.renderAll();
};

window.pickRoleplayOption = function (idx) {
  window.STATE.selectedOptionIdx = idx;
  window.renderAll();
};

window.consumeOneVoiceQuota = function () {
  if (window.STATE.voiceQuotaLeft <= 0) {
    window.showToast('本月 12 次拟真语音陪练额度已用完，文字与 30 秒异步复盘仍可不限次使用');
    return;
  }
  window.STATE.voiceQuotaLeft -= 1;
  window.renderAll();
  window.showToast(`已开启新一轮实时语音过招，本月剩余 ${window.STATE.voiceQuotaLeft} / ${window.STATE.voiceQuotaTotal} 次`);
};

window.submitQuickDebrief = function (isGood) {
  window.STATE.debriefSubmittedCount += 1;
  if (isGood) {
    window.STATE.calmCountWeek += 1;
    window.STATE.relationshipTemp = Math.min(96, window.STATE.relationshipTemp + 3);
    window.STATE.lastDebriefStatus = '稳住了没吵起来！教练已记下本次有效边界策略，家庭关系温度 +3°C。';
    window.showToast('复盘已记录！为你稳住情绪点赞，关系温度升至 ' + window.STATE.relationshipTemp + '°C');
  } else {
    window.STATE.lastDebriefStatus = '没忍住吵崩了也没关系——教练先接住你的挫败感，已准备好明早 15 秒低压力修复台阶。';
    window.showToast('别自责，改变本来就不是一条直线，已调整明早温和修复建议');
  }
  window.renderAll();
};

window.submitVoiceDebrief = function () {
  window.STATE.debriefSubmittedCount += 1;
  window.STATE.calmCountWeek += 1;
  window.STATE.relationshipTemp = Math.min(96, window.STATE.relationshipTemp + 2);
  window.STATE.lastDebriefStatus = '“今晚忍住没进屋催他，22:15 他自己把手机拿出来放客厅充电了！” → 教练已更新成长画像。';
  window.renderAll();
  window.showToast('30 秒语音复盘已保存，家庭关系周报已同步更新');
};

window.toggleAutoClean = function () {
  window.STATE.screenshotAutoClean = !window.STATE.screenshotAutoClean;
  window.renderAll();
};

window.openTeenNoteInParent = function () {
  const fam = window.getCurrentFamily();
  window.STATE.teenTranslatedList.forEach(n => { n.readByParent = true; });
  window.renderAll();
  const latest = window.STATE.teenTranslatedList[0];
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="pill amber">回声岛 · 孩子授权传声纸条</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:16.5px;font-weight:800;margin-bottom:6px;">来自${fam.childName}的一张温柔纸条</h3>
    <p style="font-size:11.8px;color:var(--text-muted);margin-bottom:13px;line-height:1.55;">
      以下内容经${fam.childName}本人明确点击授权后，由 AI 脱敏整理为温和沟通提示，绝不暴露孩子树洞原话。
    </p>
    <div style="padding:14px 15px;background:var(--brand-amber-soft);border-radius:14px;font-size:13px;color:#5E3019;margin-bottom:15px;line-height:1.65;">
      <strong>此刻情绪气压：</strong>${latest.mood}<br>
      <strong>给爸妈的温和洞察：</strong>${latest.insightForParent}
    </div>
    <button class="btn-primary" onclick="window.closeModal();window.showToast('已为你准备好今晚一句温和的破冰开场白')">
      我读懂他了，帮我准备一句温和回应
    </button>
  `);
};

/* 二期孩子端交互 */
window.setTeenMood = function (m) {
  window.STATE.teenMood = m;
  window.renderAll();
};

window.updateTeenInput = function (val) {
  window.STATE.teenCustomInput = val;
};

window.authorizeTranslateToParent = function () {
  const s = window.STATE;
  const raw = (s.teenCustomInput || '').trim();
  const desensitized = raw.includes('实验')
    ? '孩子刚才使用手机是在群里沟通班级实验学习分工，并非偷玩游戏。他很在意被冤枉的感觉，建议爸妈先温和说一句“刚没问清楚误会你了”，关系就能立刻缓和。'
    : `孩子此刻处于「${s.teenMood}」状态，他希望父母能先给他一点安静独处和被信任的空间，暂缓讲道理或追问，用一杯温水或简短肯定代替催促。`;

  s.teenTranslatedList.unshift({
    id: 'note_' + Date.now(),
    time: '刚刚 · 经孩子明确授权脱敏传递',
    mood: s.teenMood,
    insightForParent: desensitized,
    readByParent: false
  });
  window.renderAll();
  window.showToast('温柔纸条已投递至家长端！原话已加密隔离，可切到视角 2 查看');
};

/* 危机红线熔断与导师工作台联动 */
window.triggerTeenCrisisTest = function () {
  const fam = window.getCurrentFamily();
  window.STATE.crisisActive = true;
  window.STATE.mentorConnected = false;
  window.STATE.crisisSource = `孩子端「回声岛 Echo」(${fam.childName} · ${fam.childAge}岁) 触发《生命安全豁免条款》`;
  window.STATE.crisisRawTrigger = '高敏语义模型毫秒级识别到自伤轻生高危信号，已即刻熔断普通 AI 回复，置顶 12356 国家心理热线并启动监护人安全预警 SOP。';
  window.renderAll();
  window.showToast('已触发《生命安全豁免》一级危机熔断，后台导师工作台已亮起报警工单');
};

window.triggerParentCrisisTest = function () {
  const fam = window.getCurrentFamily();
  window.STATE.crisisActive = true;
  window.STATE.mentorConnected = false;
  window.STATE.crisisSource = `微信家长端 (${fam.primaryParent}) 主动请求紧急危机守护`;
  window.STATE.crisisRawTrigger = '家长反馈孩子出现严重拒学停食与自伤倾向，已即刻熔断常规建议，开启年度会员免费兴智真人导师 30 分钟应急连线通道。';
  window.STATE.perspective = 'workbench';
  window.STATE.wbTab = 'crisis';
  window.STATE.storyStep = 5;
  window.renderAll();
  window.showToast('已转接至「兴智真人导师危机接管台」');
};

window.clearCrisisState = function () {
  window.STATE.crisisActive = false;
  window.STATE.mentorConnected = false;
  window.renderAll();
  window.showToast('已复位危机熔断演练状态');
};

window.switchWbTab = function (tab) {
  window.STATE.wbTab = tab;
  window.renderAll();
};

window.applyForecastPreset = function (preset) {
  const s = window.STATE;
  s.fcPreset = preset;
  if (preset === 'cons') {
    s.fcHistPoolWan = 16;
    s.fcFlowAnnualWan = 12.0;
    s.fcPrivConvPct = 4.5;
    s.fcRenewalPct = 32;
    s.fcCpsConvPct = 2.5;
    s.fcPubScaleFactor = 0.33;
    s.fcProMixPct = 8;
  } else if (preset === 'base') {
    s.fcHistPoolWan = 20;
    s.fcFlowAnnualWan = 14.4;
    s.fcPrivConvPct = 6.6;
    s.fcRenewalPct = 42;
    s.fcCpsConvPct = 4.0;
    s.fcPubScaleFactor = 1.0;
    s.fcProMixPct = 12;
  } else if (preset === 'opt') {
    s.fcHistPoolWan = 28;
    s.fcFlowAnnualWan = 19.0;
    s.fcPrivConvPct = 8.8;
    s.fcRenewalPct = 50;
    s.fcCpsConvPct = 5.5;
    s.fcPubScaleFactor = 1.85;
    s.fcProMixPct = 18;
  }
  window.renderAll();
  const labelMap = { cons: '保守底线情景', base: '基准主力规划情景', opt: '乐观口碑爆发情景' };
  window.showToast(`已切换至「${labelMap[preset]}」三年损益参数组`);
};

window.updateForecastParam = function (key, rawVal) {
  window.STATE.fcPreset = 'custom';
  window.STATE[key] = Number(rawVal);
  window.renderStageCenter();
};

window.connectMentorNow = function () {
  window.STATE.mentorConnected = true;
  window.STATE.freeCrisisMentorLeft = 0;
  window.renderAll();
  window.showToast('兴智资深真人导师已接入应急连线（会员首单免费救援 · 内部结算 ¥180）');
};

/* 旧版“小馨” vs 新版“知行家” 五大重构对照弹窗 */
window.openOldVsNewModal = function () {
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="pill forest">体验重构对照 · 对比旧版「小馨」</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:17px;font-weight:800;margin-bottom:12px;">旧版「小馨」小程序诊断 vs 新版「知行家」升级</h3>
    <table class="ue-table" style="font-size:12px;">
      <thead>
        <tr>
          <th style="width:18%;">体验维度</th>
          <th style="width:39%;">旧版「小馨」现状痛点</th>
          <th style="width:43%;">新版「知行家」V2.0 升级设计</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>视觉与气质</strong></td>
          <td>偏冷蓝紫 + 偏硬朗的 3D 职场客服形象</td>
          <td><strong>松林绿 + 暖米白</strong>自然治愈 VI + 温润陪伴型定制伴侣插画 + 悬浮胶囊底栏</td>
        </tr>
        <tr>
          <td><strong>信息架构</strong></td>
          <td>小馨/学堂/成长/我的<strong>四 Tab 拼盘割裂</strong>，聊完的问题不落地</td>
          <td><strong>对话即行动工作台</strong>：突发灭火 + 行前陪练汇流，复盘直接反哺动态画像</td>
        </tr>
        <tr>
          <td><strong>行动跟进</strong></td>
          <td>静态模板《给孩子适当放手》配冰冷「打卡」按钮</td>
          <td><strong>30 秒异步语音吐槽 / 截图脱敏复盘</strong>，先共情接住挫败感再动态调优</td>
        </tr>
        <tr>
          <td><strong>内容与名师生态</strong></td>
          <td>341 分钟录播大课 + 直播报名货架，吵完架根本看不进去</td>
          <td>拆解为 <strong>2 分钟情境微胶囊</strong> + <strong>每周更新 15 分钟可转微信群公开课</strong> + <strong>名师专属 AI Skill 分成插件</strong></td>
        </tr>
        <tr>
          <td><strong>反馈与会员阶梯</strong></td>
          <td><strong>0% 进度 / 0 天打卡</strong>制造焦虑；¥980/年且限 300 轮对话</td>
          <td><strong>关系升温曲线周报 (68°C ↗)</strong> + 伴侣共识卡；双档家庭卡 <strong>¥365 标准卡 (12次/月) + ¥1,299 Pro (60次/月+全名师Skill)</strong></td>
        </tr>
      </tbody>
    </table>
  `, true);
};

/* 模态框与 Toast 工具 */
window.openModal = function (html, wide) {
  const backdrop = document.getElementById('modal-backdrop');
  const card = document.getElementById('modal-card');
  card.className = wide ? 'modal-card wide' : 'modal-card';
  card.innerHTML = html;
  backdrop.hidden = false;
};

window.closeModal = function () {
  document.getElementById('modal-backdrop').hidden = true;
};

document.getElementById('modal-backdrop').addEventListener('click', function (e) {
  if (e.target === this) window.closeModal();
});

window.showToast = function (msg) {
  const stack = document.getElementById('toast-stack');
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3400);
};

document.addEventListener('DOMContentLoaded', function () {
  window.renderAll();
});
