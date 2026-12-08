/* 全局编排控制器：四视角切换、5步全链路故事导览、旧版“小馨”对比弹窗、交互事件处理 */

const STORY_STEPS = [
  {
    step: 1,
    title: '微信端 · 3分钟突发冲突急救',
    desc: '兴智私域免下载直达，30秒语音/截图吐槽先接住情绪，给止损话术与2分钟微胶囊。',
    perspective: 'wechat',
    apply: (s) => { s.perspective = 'wechat'; s.wxTab = 'firstaid'; }
  },
  {
    step: 2,
    title: '双亲协同 · 转发伴侣统一战线卡',
    desc: '一键生成15秒可读完的《今晚父母配合要点卡》发给伴侣，破解夫妻教育内耗。',
    perspective: 'wechat',
    apply: (s) => { s.perspective = 'wechat'; s.wxTab = 'partner'; }
  },
  {
    step: 3,
    title: '微信支付闭环 · ¥365开通家庭会员',
    desc: '0.6%超低渠道费完成签约（省去30%苹果税），双家长共享，一键同步解锁原生App。',
    perspective: 'wechat',
    apply: (s) => { s.perspective = 'wechat'; s.wxTab = 'vip'; }
  },
  {
    step: 4,
    title: '原生App · AI拟真语音陪练与关系周报',
    desc: '体验谈话前强推送、每月12次额度锁死的拟真孩子语音过招、30秒复盘与68°C关系温度周报。',
    perspective: 'app-parent',
    apply: (s) => { s.perspective = 'app-parent'; s.appTab = 'workbench'; s.appEntryMode = 'roleplay'; }
  },
  {
    step: 5,
    title: '二期树洞翻译官 & 危机熔断导师接管',
    desc: '12岁+回声岛树洞授权传声；测试高危红线触发《生命安全豁免》并跳转后台看导师接管与UE账本。',
    perspective: 'app-teen',
    apply: (s) => { s.familyId = 'zixuan_14'; s.perspective = 'app-teen'; }
  }
];

const DECISION_NOTES = {
  'wechat': [
    {
      title: '✅ 决策1：微信端完成核心体验与支付闭环',
      body: '摒弃“阉割小程序强导App”的高流失路径。直接在微信内完成急救闭环与 ¥365 签约（渠道费仅 0.6%，对比苹果税立省 ¥50+/单），成交后再顺滑牵引下载 App。'
    },
    {
      title: '✅ 决策3：突发灭火入口 + 轻量伴侣共识卡',
      body: '针对 80% 冲突属于突发遭遇战，首屏直给“情绪降温+止损话术”；并新增可一键微信转发的《伴侣统一战线卡》，低成本破解“妈妈温和、爸爸吼叫破功”。'
    },
    {
      title: '🔧 对比旧版“小馨”的核心改进',
      body: '砍掉割裂的 341 分钟长视频商城与 ¥980/300轮计次门槛，把知识拆成 2 分钟微胶囊嵌在冲突复盘节点按需喂给家长。'
    }
  ],
  'app-parent': [
    {
      title: '✅ 决策2：家长端兼容 9–18 岁全周期',
      body: '右上角可随时切换「14岁初二」与「10岁四年级」样本，完整吃下母公司小学高年级前青春期与初高中存量客户池。'
    },
    {
      title: '✅ 决策5：高拟真语音陪练月度额度上限',
      body: '文字与30秒异步语音复盘全年不限次；高算力实时语音连麦陪练设定为「12次/月」模拟额度上限，锁死单客年均 AI 算力在 ¥35–¥50 安全区间。'
    },
    {
      title: '🌤️ 去考核化的《家庭关系温度周报》',
      body: '彻底淘汰旧版“0%课程进度 | 0天连续打卡”的负反馈监控界面，用关系温度回暖与忍住没吼次数给父母正向情绪价值。'
    }
  ],
  'app-teen': [
    {
      title: '✅ 决策2：二期孩子端严格限定 12–18 岁',
      body: '切换顶部样本至「10岁四年级朵朵」即可查看不满 12 周岁的儿童准入保护拦截页；9–11 岁由家长单端完整闭环。'
    },
    {
      title: '✅ 决策6：补入《生命安全豁免条款》',
      body: '入场即透明告知：日常吐槽 100% 物理隔离绝不向父母暴露原话；唯独触发自伤/轻生等生命安全底线时，依法豁免并启动真人导师与监护人安全保护 SOP。'
    }
  ],
  'workbench': []
};

window.renderTopbar = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const unreadNotes = fam.teenEligible ? s.teenTranslatedList.filter(n => !n.readByParent).length : 0;

  document.getElementById('studio-topbar').innerHTML = `
    <div class="brand-cluster">
      <div class="brand-logo">知</div>
      <div class="brand-titles">
        <h1>
          <span>知行家 · AI 亲子实战伴侣</span>
          <span class="brand-tag">立项定稿 V2.0 原型</span>
        </h1>
        <p>兴智教育战略孵化独立新公司 · 9–18岁双载体协同平台</p>
      </div>
    </div>

    <nav class="perspective-tabs" aria-label="四视角切换">
      <button class="p-tab ${s.perspective === 'wechat' ? 'active' : ''}" onclick="window.switchPerspective('wechat')">
        <span class="step-num">1</span>
        <span>微信端 · 急救与¥365支付</span>
        ${s.isMember ? '<span class="badge-dot green">已付费</span>' : ''}
      </button>
      <button class="p-tab ${s.perspective === 'app-parent' ? 'active' : ''}" onclick="window.switchPerspective('app-parent')">
        <span class="step-num">2</span>
        <span>原生App · 家长实战陪练</span>
        ${unreadNotes > 0 ? `<span class="badge-dot amber">传声${unreadNotes}</span>` : ''}
      </button>
      <button class="p-tab teen-mode ${s.perspective === 'app-teen' ? 'active' : ''}" onclick="window.switchPerspective('app-teen')">
        <span class="step-num">3</span>
        <span>孩子端 · 回声岛 (Phase 5)</span>
      </button>
      <button class="p-tab ${s.perspective === 'workbench' ? 'active' : ''}" onclick="window.switchPerspective('workbench')">
        <span class="step-num">4</span>
        <span>后台 · 导师危机接管与UE</span>
        ${s.crisisActive ? '<span class="badge-dot red">熔断报警</span>' : ''}
      </button>
    </nav>

    <div class="topbar-controls">
      <div class="family-Select-wrap">
        <label for="family-picker">家庭样本(9-18岁):</label>
        <select id="family-picker" class="family-select" onchange="window.switchFamilySample(this.value)">
          <option value="zixuan_14" ${s.familyId === 'zixuan_14' ? 'selected' : ''}>14岁·初二子轩 (青春期)</option>
          <option value="duoduo_10" ${s.familyId === 'duoduo_10' ? 'selected' : ''}>10岁·四年级朵朵 (前青春期)</option>
        </select>
      </div>
      <button class="ghost-btn" onclick="window.openOldVsNewModal()">🆚 对比旧版“小馨”</button>
      <button class="ghost-btn" onclick="window.resetPrototypeState()">↺ 重置</button>
    </div>
  `;
};

window.renderStoryRail = function () {
  const s = window.STATE;
  document.getElementById('story-rail').innerHTML = `
    <div class="rail-heading">
      <span>🧭 5 步全链路路演导览</span>
      <span style="color:var(--brand-forest);">Step ${s.storyStep}/5</span>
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
    <div style="margin-top:12px;padding:10px 11px;border-radius:11px;background:var(--bg-subtle);font-size:11.5px;color:var(--text-secondary);">
      💡 <strong>联动提示：</strong>你在微信端开通 ¥365、转发伴侣共识卡，或在孩子端发送授权传声纸条、触发高危红线，状态都会<strong>跨端实时同步</strong>。
    </div>
  `;
};

window.renderDecisionRail = function () {
  const s = window.STATE;
  const ws = document.getElementById('studio-workspace');
  if (s.perspective === 'workbench') {
    ws.classList.add('desktop-mode');
    return;
  }
  ws.classList.remove('desktop-mode');

  const notes = DECISION_NOTES[s.perspective] || [];
  document.getElementById('decision-rail').innerHTML = `
    <div class="rail-heading">
      <span>📌 当前视角立项决策落地验证</span>
    </div>
    <div class="decision-list">
      ${notes.map(n => `
        <div class="d-note">
          <h4>${n.title}</h4>
          <p>${n.body}</p>
        </div>
      `).join('')}
      <div class="d-note" style="background:var(--bg-subtle);">
        <h4>📊 当前实时共享状态快照</h4>
        <p>
          • 会员状态：<strong>${s.isMember ? s.memberPlanName : '未付费体验态'}</strong><br>
          • App拟真连麦额度：<strong>${s.voiceQuotaLeft} / ${s.voiceQuotaTotal} 次/月</strong><br>
          • 伴侣统一战线卡：<strong>${s.consensusAcked ? '伴侣已确认配合' : (s.consensusSent ? '已转发待点亮' : '未发送')}</strong><br>
          • 危机熔断监控：<strong>${s.crisisActive ? '🔴 已熔断待导师接管' : '🟢 正常守护中'}</strong>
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

window.switchPerspective = function (p) {
  window.STATE.perspective = p;
  if (p === 'wechat') window.STATE.storyStep = window.STATE.wxTab === 'vip' ? 3 : (window.STATE.wxTab === 'partner' ? 2 : 1);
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
  window.STATE.selectedOptionIdx = window.FAMILIES[famId].roleplayScenarios[0].options.length - 1;
  window.renderAll();
  const fam = window.getCurrentFamily();
  window.showToast(`已切换至「${fam.childAge}岁 · ${fam.childName}家庭」档案`);
};

/* 微信端交互 */
window.switchWxTab = function (tab) {
  window.STATE.wxTab = tab;
  if (tab === 'firstaid') window.STATE.storyStep = 1;
  if (tab === 'partner') window.STATE.storyStep = 2;
  if (tab === 'vip') window.STATE.storyStep = 3;
  window.renderAll();
};

window.toggleCalmBreathing = function () {
  window.STATE.wxCalmDone = !window.STATE.wxCalmDone;
  window.renderAll();
  if (window.STATE.wxCalmDone) {
    window.showToast('🌿 吸气 4 秒… 呼气 6 秒… 情绪平稳后再开口，已经赢了一半');
  }
};

window.selectWxChannel = function (ch) {
  window.STATE.wxAidChannel = ch;
  window.renderAll();
  const map = { voice: '30秒语音口述吐槽', screenshot: '亲子聊天截图（已执行隐私脱敏）', quick: '极简状态三选一' };
  window.showToast(`已切换输入方式：${map[ch]}`);
};

window.copyGoodScript = function () {
  const preset = window.getCurrentFamily().firstAidPresets[window.STATE.wxAidChannel];
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(preset.goodScript.replace('✅ 今晚止损破冰（微信发给他即可）：', '').replace('✅ 当下止损回复：', '')).catch(() => {});
  }
  window.showToast('📋 温和止损话术已复制，可直接去微信粘贴发送给孩子');
};

window.openCapsuleModal = function () {
  const preset = window.getCurrentFamily().firstAidPresets[window.STATE.wxAidChannel];
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="pill forest">💊 按需情境微知识胶囊 (去货架化改造)</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:16px;font-weight:800;margin-bottom:4px;">${preset.capsuleTitle}</h3>
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">${preset.capsuleSource}（对比旧版：无需在341分钟视频课里大海捞针）</p>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
      ${preset.capsulePoints.map((pt, i) => `
        <div style="padding:10px 12px;background:var(--bg-panel);border-radius:10px;font-size:13px;">
          <strong>要点 ${i + 1}：</strong>${pt}
        </div>
      `).join('')}
    </div>
    <button class="btn-primary" onclick="window.closeModal()">读完了，很有启发（自动记入家庭成长档案）</button>
  `);
};

window.sendConsensusToPartner = function () {
  const fam = window.getCurrentFamily();
  window.STATE.consensusSent = true;
  window.renderAll();
  window.showToast(`💬 已通过微信服务卡片转发给${fam.partnerParent}！可点击下方按钮模拟伴侣点亮确认`);
};

window.simulatePartnerAck = function () {
  const fam = window.getCurrentFamily();
  window.STATE.consensusAcked = true;
  window.STATE.relationshipTemp = Math.min(95, window.STATE.relationshipTemp + 2);
  window.renderAll();
  window.showToast(`🤝 ${fam.partnerParent}已点亮“今晚统一战线”，家庭关系温度 +2°C！`);
};

window.selectVipPlan = function (plan) {
  window.STATE.selectedPlan = plan;
  window.renderAll();
};

window.openWechatPayModal = function () {
  const s = window.STATE;
  const priceMap = {
    year365: { title: '知行家 · 年度家庭会员 (双家长共享)', amount: '365.00', tag: '折合 ¥1.00/天 · 微信支付渠道费仅 0.6% (¥2.19)' },
    month45: { title: '知行家 · 连续包月家庭会员', amount: '45.00', tag: '支持随时取消 · 微信支付直通' },
    trial99: { title: '知行家 · 7天突发冲突急救体验卡', amount: '9.90', tag: '短期破冰体验 · 可抵扣年卡' }
  };
  const info = priceMap[s.selectedPlan];

  window.openModal(`
    <div style="text-align:center;padding:6px 4px;">
      <div style="font-size:13px;font-weight:700;color:var(--wechat-green);margin-bottom:6px;">💚 微信支付收银台 (私域零折损闭环)</div>
      <div style="font-size:14px;color:var(--text-secondary);">${info.title}</div>
      <div style="font-size:34px;font-weight:800;margin:8px 0 4px;">¥${info.amount}</div>
      <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:14px;">${info.tag}</div>

      <div style="text-align:left;padding:11px 13px;background:var(--bg-panel);border-radius:12px;font-size:12px;margin-bottom:16px;display:flex;flex-direction:column;gap:5px;">
        <div>✓ 开通后自动绑定双家长共享权限，立享全年无限次异步复盘</div>
        <div>✓ <strong>同手机号一键登录独立原生 App</strong>，解锁每月 12 次低延迟语音拟真陪练</div>
        <div>✓ 含每年 1 次免费兴智真人专业导师 30 分钟危机应急连线保障</div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1.6fr;gap:10px;">
        <button class="btn-secondary" onclick="window.closeModal()">稍后再说</button>
        <button class="btn-wx" onclick="window.confirmWechatPayment('${info.title}')">确认微信支付 ¥${info.amount}</button>
      </div>
    </div>
  `);
};

window.confirmWechatPayment = function (planTitle) {
  window.STATE.isMember = true;
  window.STATE.memberPlanName = planTitle;
  window.closeModal();
  window.renderAll();
  window.showToast('🎉 微信支付成功！年度家庭会员已激活，现可一键跳转原生 App 体验拟真语音陪练');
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
  window.showToast('已从系统强推送进入「行前 AI 拟真语音陪练舱」');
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
    window.showToast('本月 12 次高拟真语音连麦额度已用完（算力红线保护生效），文字与30秒异步语音复盘仍可无限次使用！');
    return;
  }
  window.STATE.voiceQuotaLeft -= 1;
  window.renderAll();
  window.showToast(`🎙️ 已开启新一轮低延迟语音连麦过招！本月剩余连麦额度：${window.STATE.voiceQuotaLeft} / ${window.STATE.voiceQuotaTotal} 次`);
};

window.submitQuickDebrief = function (isGood) {
  window.STATE.debriefSubmittedCount += 1;
  if (isGood) {
    window.STATE.calmCountWeek += 1;
    window.STATE.relationshipTemp = Math.min(96, window.STATE.relationshipTemp + 3);
    window.STATE.lastDebriefStatus = '🌟 稳住了没吵起来！AI教练已记录本次有效边界策略，家庭关系温度 +3°C。';
    window.showToast('🌟 复盘已记录！为你忍住没发火点赞，关系温度升至 ' + window.STATE.relationshipTemp + '°C');
  } else {
    window.STATE.lastDebriefStatus = '💛 没忍住吵崩了也没关系——AI教练已先接住挫败感，并为你生成明早 15 秒低压力修复台阶。';
    window.showToast('💛 别自责，改变不是一条直线！教练已为你调整明早修复方案');
  }
  window.renderAll();
};

window.submitVoiceDebrief = function () {
  window.STATE.debriefSubmittedCount += 1;
  window.STATE.calmCountWeek += 1;
  window.STATE.relationshipTemp = Math.min(96, window.STATE.relationshipTemp + 2);
  window.STATE.lastDebriefStatus = '🎙️ [30秒语音复盘转写] “今晚忍住没进屋催他，22:15他自己把手机拿出来放客厅充电了！” → 教练已更新动态画像。';
  window.renderAll();
  window.showToast('🎙️ 30秒异步语音复盘完成（全年不限次），家庭关系周报已同步更新！');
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
      <span class="pill amber">🕊️ 回声岛 · 孩子授权表达翻译官</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:16px;font-weight:800;margin-bottom:6px;">来自${fam.childName}的一张脱敏传声纸条</h3>
    <p style="font-size:11.5px;color:var(--text-muted);margin-bottom:12px;">
      🔒 隐私保护说明：以下内容经${fam.childName}本人明确点击授权后，由 AI 将带刺情绪脱敏转化为建设性沟通提示，绝不暴露孩子树洞原始吐槽。
    </p>
    <div style="padding:13px 14px;background:var(--brand-amber-soft);border-radius:12px;font-size:13px;color:#5E3019;margin-bottom:14px;line-height:1.6;">
      <strong>孩子此刻情绪气压：</strong>${latest.mood}<br>
      <strong>给爸妈的温和洞察：</strong>${latest.insightForParent}
    </div>
    <button class="btn-primary" onclick="window.closeModal();window.showToast('已为你准备好今晚一句温和的破冰开场白')">
      💛 我读懂他了，让教练帮我准备一句温和回应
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
    time: '刚刚 · 经孩子明确点击授权脱敏传递',
    mood: s.teenMood,
    insightForParent: desensitized,
    readByParent: false
  });
  window.renderAll();
  window.showToast('🕊️ 脱敏传声纸条已投递至「原生App家长端」！原话已加密隔离，可切到视角2查看');
};

/* 危机红线熔断与导师工作台联动 (决策4 & 6) */
window.triggerTeenCrisisTest = function () {
  const fam = window.getCurrentFamily();
  window.STATE.crisisActive = true;
  window.STATE.mentorConnected = false;
  window.STATE.crisisSource = `孩子端「回声岛 Echo」(${fam.childName} · ${fam.childAge}岁) 触发《生命安全豁免条款》`;
  window.STATE.crisisRawTrigger = '高敏语义模型毫秒级识别到“活着太累、想一了百了”自伤轻生高危信号，已即刻熔断普通 AI 回复，置顶 12356 国家心理热线并启动监护人安全预警 SOP。';
  window.renderAll();
  window.showToast('🚨 已触发《生命安全豁免》一级危机熔断！后台导师工作台已同步亮起报警工单');
};

window.triggerParentCrisisTest = function () {
  const fam = window.getCurrentFamily();
  window.STATE.crisisActive = true;
  window.STATE.mentorConnected = false;
  window.STATE.crisisSource = `微信家长端 (${fam.primaryParent}) 报告严重危机信号`;
  window.STATE.crisisRawTrigger = '家长反馈“孩子连续3天锁门停学拒食，刚才发现手腕有划痕倾向”，已即刻熔断常规沟通建议，开启年度会员免费真人导师 30 分钟危机应急接管通道。';
  window.STATE.perspective = 'workbench';
  window.STATE.wbTab = 'crisis';
  window.STATE.storyStep = 5;
  window.renderAll();
  window.showToast('🚨 家长端危机红线已熔断并无缝转接至「兴智真人导师危机接管台」');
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
    s.fcPrivConvPct = 4.4;
    s.fcRenewalPct = 32;
    s.fcCpsConvPct = 2.5;
    s.fcPubScaleFactor = 0.35;
  } else if (preset === 'base') {
    s.fcHistPoolWan = 20;
    s.fcFlowAnnualWan = 14.4;
    s.fcPrivConvPct = 6.6;
    s.fcRenewalPct = 42;
    s.fcCpsConvPct = 4.0;
    s.fcPubScaleFactor = 1.0;
  } else if (preset === 'opt') {
    s.fcHistPoolWan = 28;
    s.fcFlowAnnualWan = 18.0;
    s.fcPrivConvPct = 8.8;
    s.fcRenewalPct = 50;
    s.fcCpsConvPct = 5.5;
    s.fcPubScaleFactor = 1.85;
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
  window.showToast('📞 兴智资深真人导师已接入应急连线！本次启用会员首单免费救援保障（内部按 ¥180 结算）');
};

/* 旧版“小馨” vs 新版“知行家” 五大重构对照弹窗 */
window.openOldVsNewModal = function () {
  window.openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="pill forest">立项核心破局 · 解决旧版“小馨”五大遗留问题</span>
      <button class="ghost-btn" onclick="window.closeModal()">关闭</button>
    </div>
    <h3 style="font-size:17px;font-weight:800;margin-bottom:10px;">旧版「小馨」小程序截图诊断 vs 新版「知行家」重构对照</h3>
    <table class="ue-table" style="font-size:12px;">
      <thead>
        <tr>
          <th style="width:18%;">体验维度</th>
          <th style="width:39%;">旧版「小馨」现状痛点 (附件截图)</th>
          <th style="width:43%;">新版「知行家」V2.0 破局设计</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>信息架构</strong></td>
          <td>小馨/学堂/成长/我的<strong>四 Tab 拼盘割裂</strong>，聊完的问题不会变成行动</td>
          <td><strong>对话即行动工作台</strong>：突发灭火+行前陪练双入口汇流，复盘直接更新家庭画像</td>
        </tr>
        <tr>
          <td><strong>行动跟进</strong></td>
          <td>静态模板《给孩子适当放手》配冰冷<strong>「打卡」按钮</strong>，毫无反馈</td>
          <td><strong>30秒异步语音吐槽 / 聊天截图脱敏复盘</strong>，先共情接住挫败感再动态调优</td>
        </tr>
        <tr>
          <td><strong>内容交付</strong></td>
          <td>341分钟录播大课+直播卖课报名货架，吵完架根本看不进去</td>
          <td>去商城货架化，拆解为 <strong>2 分钟情境微知识胶囊</strong>在卡点处按需喂给家长</td>
        </tr>
        <tr>
          <td><strong>反馈与协同</strong></td>
          <td>个人中心大字展示 <strong>0%进度 / 0天打卡</strong> 制造焦虑；仅单家长视角</td>
          <td>温暖的<strong>《家庭关系温度周报(68°C↗)》</strong> + 一键微信转发<strong>《伴侣统一战线卡》</strong></td>
        </tr>
        <tr>
          <td><strong>定价与算力</strong></td>
          <td><strong>¥980/年</strong> 且限每月300轮对话/20次演练，高门槛+计次焦虑</td>
          <td><strong>¥365/年 (微信0.6%支付闭环)</strong>：文字/异步复盘不限次 + App实时语音陪练12次/月锁死算力</td>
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
