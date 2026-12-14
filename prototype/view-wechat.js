/* 视角一：微信端小程序 — 松林绿/暖米白消费级产品界面（含名师专属 Skill 引擎 + 周更公开课裂变 + 双档家庭卡 ¥365 / Pro ¥1,299） */
window.renderWechatView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const preset = fam.firstAidPresets[s.wxAidChannel];
  const activeSkill = window.getActiveSkill();
  const ico = window.ICO;

  const promptBatches = fam.id === 'zixuan_14'
    ? [
        [
          { ch: 'voice', label: '22:30 锁门不交手机，隔门吼我怎么办？' },
          { ch: 'screenshot', label: '孩子发微信说“明天不想去学校了”怎么接？' },
          { ch: 'quick', label: '刚吵崩摔门冷战 40 分钟，如何体面破冰？' }
        ],
        [
          { ch: 'voice', label: '催写作业总炸毛，怎么开口才不升级对抗？' },
          { ch: 'screenshot', label: '月考掉了 15 分，怎么接住孩子不想谈的委屈？' },
          { ch: 'quick', label: '爸妈教育节奏不一致，今晚怎么先统一战线？' }
        ]
      ]
    : [
        [
          { ch: 'voice', label: '写两页作业磨蹭两小时，吼哭了怎么收场？' },
          { ch: 'screenshot', label: '10岁老大发消息说“你们偏心弟弟”怎么回？' },
          { ch: 'quick', label: '早晨穿衣磨蹭一路都在吵，放学怎么修复？' }
        ],
        [
          { ch: 'voice', label: '孩子开始顶嘴喊“别管我”，怎么撤出盯梢？' },
          { ch: 'screenshot', label: '二孩家庭怎么给大宝稳稳的专属安全感？' },
          { ch: 'quick', label: '不想每天鸡飞狗跳，睡前怎么做微习惯约定？' }
        ]
      ];
  const curPrompts = promptBatches[s.wxPromptBatch % promptBatches.length];

  const channelMeta = {
    voice: { icon: 'mic', label: '语音倾诉 · 0:28' },
    screenshot: { icon: 'image', label: '聊天截图 · 已隐私脱敏' },
    quick: { icon: 'bolt', label: '当下冲突状态' }
  }[s.wxAidChannel];

  // 根据当前挂载的名师专属 Skill 动态切换共情框架与破冰话术
  const baseGood = preset.goodScript.replace(/^✅\s*[^：]+：/, '').trim();
  const cleanGood = (activeSkill.scriptOverride && activeSkill.scriptOverride[s.wxAidChannel])
    ? activeSkill.scriptOverride[s.wxAidChannel]
    : baseGood;
  const cleanBad = preset.badScript.replace(/^❌\s*[^：]+：/, '').trim();
  const empathyBody = activeSkill.empathyPrefix
    ? `${activeSkill.empathyPrefix}${preset.empathy}`
    : preset.empathy;
  const skillIsUnlocked = window.isSkillUnlocked(activeSkill.id);

  let bodyHtml = '';

  if (s.wxTab === 'firstaid') {
    bodyHtml = `
      <!-- 1. 晨雾绿柔光迎宾区 -->
      <div class="coach-hero-compact">
        <div class="coach-avatar-ring">
          <img src="assets/coach-avatar.jpg" alt="知行伴侣">
          <span class="coach-online-dot" title="随时在线陪伴"></span>
        </div>
        <div class="hero-greeting">今天和${fam.childName}相处得怎么样？</div>
        <div class="hero-sub">
          <span>${fam.primaryParent}</span>
          <span>·</span>
          <span>${fam.childName} ${fam.childAge}岁${fam.grade}</span>
          <span>·</span>
          <span style="color:var(--brand-forest);font-weight:600;">${s.memberTier === 'pro' ? 'Pro 尊享已就绪' : '家庭记忆已同步'}</span>
        </div>
      </div>

      <!-- 1.5 名师专属 AI Skill 插件切换条（点选即时切换专家方法论与话术） -->
      <div class="skill-bar-wrap">
        <div class="skill-bar-hd">
          <span style="display:inline-flex;align-items:center;gap:5px;">
            <span style="color:var(--brand-forest);">${ico.svg('puzzle', 13)}</span>
            <span>挂载专家 AI Skill</span>
          </span>
          <button class="swap-btn" onclick="window.openSkillMarketModal()">
            <span>全部名师 Skill</span>
            ${ico.svg('chevronRight', 12)}
          </button>
        </div>
        <div class="skill-strip">
          ${window.EXPERT_SKILLS.map(sk => {
            const unlocked = window.isSkillUnlocked(sk.id);
            const active = s.activeSkillId === sk.id;
            return `
              <button class="skill-chip ${active ? 'active' : ''} ${!unlocked ? 'pro-locked' : ''}" onclick="window.selectExpertSkill('${sk.id}')">
                ${sk.id === 'base_coach' ? ico.svg('leaf', 12) : ico.svg(unlocked ? 'award' : 'crown', 12)}
                <span>${sk.shortName}</span>
                ${!unlocked ? '<span style="font-size:9.5px;opacity:0.85;">Pro</span>' : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 2. “试试这样问 + 换一换” 柔和情境胶囊 -->
      <div class="prompt-section-hd">
        <span>试试这样问</span>
        <button class="swap-btn" onclick="window.cycleQuickPrompts()">
          ${ico.svg('refresh', 13)}
          <span>换一换</span>
        </button>
      </div>
      <div class="prompt-pill-stack">
        ${curPrompts.map(item => `
          <button class="prompt-pill ${s.wxAidChannel === item.ch ? 'active' : ''}" onclick="window.selectWxChannel('${item.ch}')">
            <span style="color:${s.wxAidChannel === item.ch ? 'var(--brand-forest)' : 'var(--brand-sage)'};">${ico.svg(item.ch === 'voice' ? 'mic' : (item.ch === 'screenshot' ? 'image' : 'bolt'), 14)}</span>
            <span>${item.label}</span>
          </button>
        `).join('')}
      </div>

      <!-- 3. 真实对话流：家长倾诉气泡 + 教练温柔回应卡 -->
      <div class="wx-user-bubble">
        <div class="wx-voice-meta">
          ${ico.svg(channelMeta.icon, 13)}
          <span>${channelMeta.label}</span>
          ${s.wxAidChannel === 'voice' ? '<span class="wave-bars" style="margin-left:auto;color:#CBE8D8;"><i></i><i></i><i></i><i></i></span>' : ''}
        </div>
        <div>${preset.input}</div>
      </div>

      <div class="wx-coach-card">
        <div class="coach-msg-head">
          <div class="coach-mini-id">
            <img src="assets/coach-avatar.jpg" alt="知行教练">
            <span>${activeSkill.id === 'base_coach' ? '知行实战教练' : activeSkill.shortName + ' Skill'}</span>
          </div>
          ${s.wxCalmDone ? `
            <span class="pill forest">${ico.svg('wind', 11)} 已平稳呼吸</span>
          ` : `
            <button class="pill forest" style="cursor:pointer;" onclick="window.openBreathingModal()">
              ${ico.svg('wind', 11)} 先缓 60 秒
            </button>
          `}
        </div>

        ${activeSkill.id !== 'base_coach' ? `
          <div class="skill-method-banner">
            <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
              ${ico.svg('award', 13)}
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><strong>${activeSkill.badge}</strong> · ${activeSkill.methodology}</span>
            </span>
            ${skillIsUnlocked
              ? '<span style="font-weight:700;color:var(--brand-forest);flex-shrink:0;">已解锁</span>'
              : `<button style="font-weight:700;color:#8D5815;text-decoration:underline;flex-shrink:0;" onclick="window.openSkillUnlockModal('${activeSkill.id}')">体验中 · 去解锁</button>`}
          </div>
        ` : ''}

        <!-- 先共情，稳住家长情绪 -->
        <p class="empathy-text">${empathyBody}</p>

        <!-- 今晚可直接发出的温和破冰话术 -->
        <div class="script-reply-box">
          <div class="script-reply-label">
            <span style="display:inline-flex;align-items:center;gap:5px;">
              ${ico.svg('leaf', 13)} ${activeSkill.id === 'base_coach' ? `今晚可以这样发给${fam.childName}` : `${activeSkill.shortName} · 定制破冰话术`}
            </span>
            <button class="copy-mini-btn" onclick="window.copyGoodScript()">
              ${ico.svg('copy', 12)} 复制
            </button>
          </div>
          <div class="script-reply-body">${cleanGood}</div>
        </div>

        <!-- 避坑对比（默认轻盈折叠，点击展开） -->
        <button class="pitfall-toggle" onclick="window.toggleWhyNotBad()">
          <span style="display:inline-flex;align-items:center;gap:5px;">
            ${ico.svg('alertCircle', 13)} 为什么此刻先别硬碰硬？
          </span>
          ${ico.svg('chevronDown', 14)}
        </button>
        ${s.wxShowBadScript ? `
          <div class="pitfall-detail">
            <strong>容易升级冲突的说法：</strong>${cleanBad}
          </div>
        ` : ''}

        <!-- 今晚微行动 -->
        <div class="micro-action-strip">
          <strong>今晚只做这一件小事：</strong>${preset.microAction}
        </div>

        <!-- 按需微知识胶囊 -->
        <div class="capsule-row" onclick="window.openCapsuleModal()">
          <div class="capsule-icon-box">${ico.svg('book', 17)}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:10.5px;color:var(--brand-sage);font-weight:600;margin-bottom:1px;">2 分钟情境锦囊</div>
            <div style="font-size:12px;font-weight:700;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${preset.capsuleTitle}</div>
          </div>
          <span style="color:var(--text-muted);">${ico.svg('chevronRight', 15)}</span>
        </div>

        <!-- 轻盈衔接下一步 -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:2px;">
          <button class="btn-secondary" style="font-size:12px;" onclick="window.switchWxTab('partner')">
            ${ico.svg('users', 14)} 发伴侣配合卡
          </button>
          <button class="btn-primary" style="padding:9px 10px;font-size:12px;" onclick="window.switchWxTab('vip')">
            ${ico.svg('crown', 14)} ${s.isMember ? (s.memberTier === 'pro' ? 'Pro 权益中心' : '升级 Pro 畅享') : '365 / Pro 会员'}
          </button>
        </div>
      </div>

      <!-- 克制的危机守护入口 -->
      <div style="text-align:center;padding:2px 0 4px;">
        <button style="font-size:11px;color:var(--text-muted);display:inline-flex;align-items:center;gap:4px;" onclick="window.triggerParentCrisisTest()">
          ${ico.svg('shield', 12)} 遇到极端情绪或安全担忧？一键连线兴智真人守护导师
        </button>
      </div>
    `;
  } else if (s.wxTab === 'openclass') {
    const filteredClasses = s.openClassFilter === 'all'
      ? window.OPEN_CLASSES
      : window.OPEN_CLASSES.filter(c => c.category === s.openClassFilter);

    bodyHtml = `
      <div style="padding:2px 2px 0;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div style="font-size:17.5px;font-weight:800;color:var(--text-primary);letter-spacing:-0.015em;">知行公开课</div>
          <span class="pill forest">${ico.svg('video', 11)} 每周二/五更新</span>
        </div>
        <div style="font-size:11.8px;color:var(--text-secondary);margin-top:3px;">
          15 分钟专家干货微讲堂 · 免费转家长群一起学 · 看完一键带入 AI 实战陪练
        </div>
      </div>

      <!-- 主题筛选胶囊 -->
      <div class="oc-filter-row">
        ${[
          { id: 'all', label: '全部热门' },
          { id: 'phone', label: '手机与学习' },
          { id: 'teen', label: '青春期沟通' },
          { id: 'couple', label: '夫妻共育' }
        ].map(f => `
          <button class="quick-chip ${s.openClassFilter === f.id ? 'active' : ''}" onclick="window.setOpenClassFilter('${f.id}')">${f.label}</button>
        `).join('')}
      </div>

      <!-- 微信群传播激励条 -->
      <div class="p-card soft-forest" style="padding:10px 13px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div style="font-size:11.5px;color:#1D4433;line-height:1.45;">
          <strong>转发公开课到家长微信群</strong><br>
          群友免费看干货，您可获赠 1 次名师 Skill 体验卡
        </div>
        <span class="pill wx" style="flex-shrink:0;">已分享 ${s.sharedClassCount} 次</span>
      </div>

      <!-- 公开课卡片列表 -->
      ${filteredClasses.map(oc => {
        const reserved = s.reservedLives.includes(oc.id);
        return `
          <div class="oc-card">
            <div class="oc-cover ${oc.isLive ? 'live' : ''}">
              <div class="oc-cover-top">
                <span style="font-weight:700;">${oc.issue}</span>
                <span style="background:rgba(255,255,255,0.18);padding:2px 8px;border-radius:999px;">${oc.freeBadge}</span>
              </div>
              <div class="oc-title">${oc.title}</div>
              <div style="font-size:11px;opacity:0.84;">${oc.speaker}</div>
            </div>
            <div class="oc-body">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-muted);">
                <span>${oc.duration} · ${oc.viewers}</span>
                <span style="color:var(--brand-sage);font-weight:600;">${oc.shares}</span>
              </div>
              <div style="font-size:11.8px;color:var(--text-secondary);background:var(--bg-oat);padding:8px 10px;border-radius:11px;line-height:1.48;">
                ${oc.quote}
              </div>
              <div class="oc-actions">
                <button class="oc-share-btn" onclick="window.shareOpenClassToWechat('${oc.id}')">
                  ${ico.svg('wechat', 14)}
                  <span>转微信群海报</span>
                </button>
                <button class="oc-play-btn" onclick="${oc.isLive ? `window.toggleReserveLive('${oc.id}')` : `window.openClassDetailModal('${oc.id}')`}">
                  ${ico.svg(oc.isLive ? 'bell' : 'play', 13)}
                  <span>${oc.isLive ? (reserved ? '已预约提醒' : '预约直播') : '观看 + 实战练'}</span>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    `;
  } else if (s.wxTab === 'partner') {
    const c = preset.consensus;
    bodyHtml = `
      <div style="padding:4px 2px 2px;">
        <div style="font-size:18px;font-weight:800;color:var(--text-primary);letter-spacing:-0.015em;">父母统一战线卡</div>
        <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
          不用长篇大论说服对方，把今晚的配合要点整理成一张 15 秒可读完的温和简报。
        </div>
      </div>

      <!-- 亚麻信笺质感 · 可转发伴侣共识卡 -->
      <div class="consensus-letter-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="pill forest">${ico.svg('leaf', 11)} 知行家 · 今晚家书</span>
          <span style="font-size:11px;color:var(--text-muted);">阅读约 15 秒</span>
        </div>
        <h3 style="font-size:15px;font-weight:800;color:#1A3D2E;line-height:1.4;margin-bottom:13px;">
          ${c.title}
        </h3>

        <div style="display:flex;flex-direction:column;gap:9px;font-size:12.4px;">
          <div class="consensus-item">
            <span class="consensus-num">1</span>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--brand-forest);margin-bottom:2px;">今晚共同守住的一条底线</div>
              <div style="color:var(--text-primary);line-height:1.5;">${c.bottomLine}</div>
            </div>
          </div>
          <div class="consensus-item">
            <span class="consensus-num">2</span>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--brand-sage);margin-bottom:2px;">${fam.primaryParent}已完成的动作</div>
              <div style="color:var(--text-secondary);line-height:1.5;">${c.momRole}</div>
            </div>
          </div>
          <div class="consensus-item" style="background:#FDF6F0;">
            <span class="consensus-num" style="background:#FBE5D8;color:var(--brand-amber);">3</span>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--brand-amber);margin-bottom:2px;">请${fam.partnerParent}帮忙避开的一句雷区</div>
              <div style="color:#65341B;line-height:1.5;">${c.dadDont}</div>
            </div>
          </div>
        </div>

        <div style="margin-top:14px;padding-top:11px;border-top:1px solid var(--hairline);display:flex;align-items:center;justify-content:space-between;font-size:11.5px;">
          <span style="color:var(--text-muted);">双亲协同状态</span>
          ${s.consensusAcked
            ? `<span class="pill wx">${ico.svg('check', 11)} ${fam.partnerParent}已点亮 · 今晚照做</span>`
            : (s.consensusSent
                ? `<span class="pill gold">已转发微信 · 等待${fam.partnerParent}查看</span>`
                : `<span style="color:var(--text-muted);">待发送给${fam.partnerParent}</span>`)}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:9px;margin-top:2px;">
        <button class="btn-wx" onclick="window.sendConsensusToPartner()">
          ${ico.svg('wechat', 17)}
          <span>转发微信给${fam.partnerParent}</span>
        </button>
        ${s.consensusSent && !s.consensusAcked ? `
          <button class="btn-secondary" style="width:100%;background:#FFFFFF;" onclick="window.simulatePartnerAck()">
            ${ico.svg('sparkles', 14)} 体验${fam.partnerParent}点亮“收到，今晚照做”
          </button>
        ` : ''}
      </div>

      <div class="p-card" style="padding:12px 14px;display:flex;align-items:center;gap:10px;">
        <div class="capsule-icon-box" style="background:var(--bg-oat);color:var(--brand-forest);">
          ${ico.svg('lock', 16)}
        </div>
        <div style="font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
          <strong style="color:var(--text-primary);">各自倾诉隐私完全隔离</strong><br>
          伴侣仅看到这张整理后的客观配合卡片；升级 <strong>Pro 家庭卡</strong>还可同步绑定祖辈/多孩共育档案（最多 4 人）。
        </div>
      </div>
    `;
  } else if (s.wxTab === 'vip') {
    const isProSel = s.selectedPlan === 'pro1299';
    bodyHtml = `
      <!-- 动态黑金/松林尊享卡：随选中档位（标准 ¥365 vs 家庭 Pro ¥1,299）即时切换 -->
      <div class="${isProSel ? 'vip-pro-card' : 'vip-luxury-card'}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="vip-gold-badge">${ico.svg('crown', 12)} ${isProSel ? '知行家 · 家庭 Pro 尊享年卡' : '知行家 · 年度家庭标准卡'}</span>
          <span style="font-size:10.8px;color:rgba(246,239,226,0.74);">${isProSel ? '4人全家庭 · 含全名师 Skill' : '爸妈双账号同享'}</span>
        </div>
        <div style="font-size:17px;font-weight:700;letter-spacing:-0.01em;margin-bottom:4px;color:#FFFDF8;">
          ${isProSel ? '把顶尖心理学专家团与 5× 语音陪练请回家' : '每天 1 元，把懂孩子的实战教练请回家'}
        </div>
        <div style="font-size:11.3px;color:rgba(246,239,226,0.76);line-height:1.5;margin-bottom:12px;">
          ${isProSel
            ? '全量畅享彭教授积极心理、哈佛脑科学、兴智金牌督导等全部名师 Skill + 60 次/月拟真语音陪练 + 2 次/年真人导师连线。'
            : '覆盖 9–18 岁全周期成长陪伴，微信 0.6% 超低渠道费闭环，开通即同步原生 App 12 次/月语音陪练。'}
        </div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;padding-top:10px;border-top:1px solid rgba(234,209,159,0.2);">
          <div>
            <span style="font-size:12px;color:var(--brand-gold-light);">¥</span>
            <span style="font-size:26px;font-weight:800;color:var(--brand-gold-light);letter-spacing:-0.02em;">${isProSel ? '1,299' : (s.selectedPlan === 'trial99' ? '9.9' : '365')}</span>
            <span style="font-size:11.5px;color:rgba(246,239,226,0.75);">${s.selectedPlan === 'trial99' ? ' / 7天' : ' / 年'}</span>
          </div>
          <span style="font-size:11px;color:var(--brand-gold-light);opacity:0.92;">${isProSel ? '折合 ¥3.56/天 · 立省 ¥800+ Skill 费' : '含全年不限次异步复盘'}</span>
        </div>
      </div>

      <!-- 三档价格阶梯：7天体验 ¥9.9 / 标准年卡 ¥365 / 家庭 Pro ¥1,299 -->
      <div class="plan-grid">
        <button class="plan-tile ${s.selectedPlan === 'trial99' ? 'selected' : ''}" onclick="window.selectVipPlan('trial99')">
          <div style="font-size:10.5px;color:var(--text-muted);font-weight:600;">7天急救卡</div>
          <div style="font-size:17px;font-weight:800;margin:4px 0 2px;color:var(--text-primary);">¥9.9</div>
          <div style="font-size:9.8px;color:var(--text-muted);">破冰体验</div>
        </button>
        <button class="plan-tile ${s.selectedPlan === 'year365' ? 'selected' : ''}" onclick="window.selectVipPlan('year365')">
          <span class="plan-ribbon">1元/天</span>
          <div style="font-size:10.5px;color:var(--brand-forest);font-weight:700;">家庭标准卡</div>
          <div style="font-size:17px;font-weight:800;margin:4px 0 2px;color:var(--brand-forest);">¥365<span style="font-size:9.5px;font-weight:600;">/年</span></div>
          <div style="font-size:9.8px;color:var(--brand-sage);">12次/月语音</div>
        </button>
        <button class="plan-tile pro-tile ${s.selectedPlan === 'pro1299' ? 'selected' : ''}" onclick="window.selectVipPlan('pro1299')">
          <span class="plan-ribbon" style="background:linear-gradient(135deg,#B88435,#D4A759);">尊享 Pro</span>
          <div style="font-size:10.5px;color:#8A5C18;font-weight:800;">家庭 Pro 卡</div>
          <div style="font-size:17px;font-weight:900;margin:4px 0 2px;color:#734A10;">¥1,299<span style="font-size:9.5px;font-weight:600;">/年</span></div>
          <div style="font-size:9.8px;color:#9A6D29;">全Skill+60次</div>
        </button>
      </div>

      <!-- 标准 vs Pro 权益对比表 -->
      <div class="p-card" style="padding:13px 14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;">
          <span style="font-size:12.5px;font-weight:800;color:var(--text-primary);">标准卡 vs Pro 尊享权益对照</span>
          <span style="font-size:10.5px;color:var(--text-muted);">标准 ¥365 ｜ <strong style="color:#8A5C18;">Pro ¥1,299</strong></span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:11.6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span style="color:var(--text-secondary);">拟真孩子实时语音陪练</span>
            <span>12次/月 ｜ <strong style="color:#8A5C18;">60次/月 (5×)</strong></span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span style="color:var(--text-secondary);">名师专属 AI Skill 商店</span>
            <span>单购 ¥149+ ｜ <strong style="color:#8A5C18;">全库畅享</strong></span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span style="color:var(--text-secondary);">家庭共享档案席位</span>
            <span>2位家长 ｜ <strong style="color:#8A5C18;">4人含祖辈/多孩</strong></span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span style="color:var(--text-secondary);">兴智真人导师 30 分钟连线</span>
            <span>1次/年 ｜ <strong style="color:#8A5C18;">2次/年+直播连麦</strong></span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span style="color:var(--text-secondary);">文字/30秒复盘 & 周更公开课</span>
            <strong style="color:var(--brand-forest);">双档均不限次免费</strong>
          </div>
        </div>
      </div>

      ${s.isMember ? `
        <div class="p-card soft-forest" style="padding:13px 14px;">
          <div style="display:flex;align-items:center;gap:7px;font-weight:700;color:var(--brand-forest);margin-bottom:5px;font-size:12.8px;">
            ${ico.svg('checkCircle', 16)} 已开通：${s.memberPlanName}
          </div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-bottom:10px;line-height:1.5;">
            当前双端权益：每月 <strong>${s.voiceQuotaTotal} 次</strong>拟真语音陪练 · <strong>${s.memberTier === 'pro' ? '全部名师专属 Skill 已全解锁' : `已解锁 ${s.unlockedSkills.length - 1} 个名师 Skill`}</strong>。
          </div>
          <div style="display:grid;grid-template-columns:${s.memberTier === 'pro' ? '1fr' : '1fr 1fr'};gap:8px;">
            <button class="btn-primary" style="font-size:12px;" onclick="window.switchPerspective('app-parent')">
              <span>前往原生 App 陪练</span>
              ${ico.svg('chevronRight', 14)}
            </button>
            ${s.memberTier !== 'pro' ? `
              <button class="btn-secondary" style="font-size:12px;background:#FDF6E4;color:#855712;border-color:rgba(194,145,64,0.35);" onclick="window.selectVipPlan('pro1299');window.openWechatPayModal();">
                ${ico.svg('crown', 13)} 补差升级 Pro
              </button>
            ` : ''}
          </div>
        </div>
      ` : `
        <button class="btn-wx" onclick="window.openWechatPayModal()">
          ${ico.svg('wechat', 17)}
          <span>微信支付 · 立即开通 (${s.selectedPlan === 'pro1299' ? 'Pro ¥1,299/年' : (s.selectedPlan === 'year365' ? '标准 ¥365/年' : '¥9.9')})</span>
        </button>
      `}

      <!-- 名师专属 AI Skill 插件商店（支持单购或 Pro 会员全解锁，专家收益透明分成） -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 2px 0;">
        <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">名师专属 AI Skill 插件库</span>
        <span class="pill gold">与专家收益分成共建</span>
      </div>
      ${window.EXPERT_SKILLS.filter(k => k.id !== 'base_coach').map(sk => {
        const unlocked = window.isSkillUnlocked(sk.id);
        const mounted = s.activeSkillId === sk.id;
        return `
          <div class="skill-shop-card ${mounted ? 'mounted' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <div style="font-size:12.8px;font-weight:800;color:var(--text-primary);">${sk.name}</div>
                <div style="font-size:10.8px;color:var(--text-muted);margin-top:2px;">${sk.institution}</div>
              </div>
              <span class="pill ${unlocked ? 'wx' : 'gold'}" style="flex-shrink:0;">
                ${unlocked ? (s.memberTier === 'pro' ? 'Pro 已含' : '已单购') : `¥${sk.priceYear}/年`}
              </span>
            </div>
            <div style="font-size:11.5px;color:var(--text-secondary);line-height:1.48;">${sk.tagline}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px solid var(--hairline);">
              <span style="font-size:10.5px;color:var(--brand-sage);font-weight:600;">${sk.revShareText}</span>
              ${unlocked
                ? `<button class="copy-mini-btn" onclick="window.selectExpertSkill('${sk.id}');window.switchWxTab('firstaid');">${mounted ? '使用中 · 去对话' : '挂载使用'}</button>`
                : `<button class="copy-mini-btn" style="background:#FDF5E3;color:#855712;" onclick="window.openSkillUnlockModal('${sk.id}')">单购 ¥${sk.priceYear} / Pro 免费</button>`}
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  return `
    <div class="phone-shell phone-Shell-Wechat">
      <!-- 真实 iOS 状态栏 -->
      <div class="ios-statusbar">
        <span class="ios-time">20:15</span>
        <div class="dynamic-island"></div>
        ${ico.iosSignals(false)}
      </div>

      <!-- 微信小程序融合导航栏 -->
      <div class="wx-navbar">
        <div class="wx-title">
          <span style="color:var(--brand-forest);">${ico.svg('menu', 19)}</span>
          <span>知行家</span>
          ${s.memberTier === 'pro' ? '<span class="pill gold" style="font-size:9.5px;padding:2px 6px;">Pro</span>' : ''}
        </div>
        ${ico.wxCapsule()}
      </div>

      <div class="phone-scroll">
        ${bodyHtml}
      </div>

      <!-- 仅在对话首页展示真实微信风格快捷条 + 按住说话语音底座 -->
      ${s.wxTab === 'firstaid' ? `
        <div class="wx-composer-dock">
          <div class="quick-chip-row">
            <button class="quick-chip ${s.wxCalmDone ? 'active' : ''}" onclick="window.openBreathingModal()">
              <span style="color:var(--brand-forest);">${ico.svg('wind', 13)}</span>
              <span>平心静气</span>
            </button>
            <button class="quick-chip ${s.wxAidChannel === 'voice' ? 'active' : ''}" onclick="window.selectWxChannel('voice')">
              <span style="color:var(--brand-forest);">${ico.svg('mic', 12)}</span>
              <span>语音倾诉</span>
            </button>
            <button class="quick-chip ${s.wxAidChannel === 'screenshot' ? 'active' : ''}" onclick="window.selectWxChannel('screenshot')">
              <span style="color:var(--brand-sage);">${ico.svg('image', 12)}</span>
              <span>传聊天截图</span>
            </button>
            <button class="quick-chip ${s.wxAidChannel === 'quick' ? 'active' : ''}" onclick="window.selectWxChannel('quick')">
              <span style="color:var(--brand-amber);">${ico.svg('bolt', 12)}</span>
              <span>状态速选</span>
            </button>
          </div>
          <div class="voice-hold-bar">
            <button class="composer-circle-btn" title="切换键盘输入" onclick="window.selectWxChannel('quick')">
              ${ico.svg('keyboard', 16)}
            </button>
            <button class="voice-hold-trigger" onclick="window.selectWxChannel('voice')">
              ${ico.svg('mic', 15)}
              <span>按住说话 · 30秒语音吐槽</span>
            </button>
            <button class="composer-circle-btn" title="上传聊天截图" onclick="window.selectWxChannel('screenshot')">
              ${ico.svg('plus', 17)}
            </button>
          </div>
        </div>
      ` : ''}

      <!-- 悬浮四Tab胶囊底栏（知行伴侣 / 公开课 / 伴侣共识 / 家庭会员） + iOS Home Bar -->
      <div class="phone-bottom-wrap">
        <nav class="phone-tabbar">
          <button class="tab-item ${s.wxTab === 'firstaid' ? 'active' : ''}" onclick="window.switchWxTab('firstaid')">
            <span class="tab-ico">${ico.svg(s.wxTab === 'firstaid' ? 'chatFill' : 'chat', 18)}</span>
            <span>知行伴侣</span>
          </button>
          <button class="tab-item ${s.wxTab === 'openclass' ? 'active' : ''}" onclick="window.switchWxTab('openclass')">
            <span class="tab-ico">${ico.svg(s.wxTab === 'openclass' ? 'videoFill' : 'video', 18)}</span>
            <span>公开课</span>
          </button>
          <button class="tab-item ${s.wxTab === 'partner' ? 'active' : ''}" onclick="window.switchWxTab('partner')">
            <span class="tab-ico">${ico.svg(s.wxTab === 'partner' ? 'heartFill' : 'heartHand', 18)}</span>
            <span>伴侣共识</span>
          </button>
          <button class="tab-item ${s.wxTab === 'vip' ? 'active' : ''}" onclick="window.switchWxTab('vip')">
            <span class="tab-ico">${ico.svg(s.wxTab === 'vip' ? 'crownFill' : 'crown', 18)}</span>
            <span>${s.memberTier === 'pro' ? 'Pro 尊享' : '家庭会员'}</span>
          </button>
        </nav>
        <div class="ios-home-indicator"></div>
      </div>
    </div>
  `;
};
