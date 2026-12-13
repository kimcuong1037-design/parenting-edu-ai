/* 视角一：微信端小程序 — 松林绿/暖米白消费级产品界面（对标并超越「小馨」审美质感） */
window.renderWechatView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const preset = fam.firstAidPresets[s.wxAidChannel];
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

  const cleanGood = preset.goodScript
    .replace(/^✅\s*[^：]+：/, '')
    .trim();
  const cleanBad = preset.badScript
    .replace(/^❌\s*[^：]+：/, '')
    .trim();

  let bodyHtml = '';

  if (s.wxTab === 'firstaid') {
    bodyHtml = `
      <!-- 1. 晨雾绿柔光迎宾区（定制温暖真人感插画 + 呼吸留白） -->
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
          <span style="color:var(--brand-forest);font-weight:600;">家庭记忆已同步</span>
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
            <span>知行实战教练</span>
          </div>
          ${s.wxCalmDone ? `
            <span class="pill forest">${ico.svg('wind', 11)} 已平稳呼吸</span>
          ` : `
            <button class="pill forest" style="cursor:pointer;" onclick="window.openBreathingModal()">
              ${ico.svg('wind', 11)} 先缓 60 秒
            </button>
          `}
        </div>

        <!-- 先共情，稳住家长情绪 -->
        <p class="empathy-text">${preset.empathy}</p>

        <!-- 今晚可直接发出的温和破冰话术 -->
        <div class="script-reply-box">
          <div class="script-reply-label">
            <span style="display:inline-flex;align-items:center;gap:5px;">
              ${ico.svg('leaf', 13)} 今晚可以这样发给${fam.childName}
            </span>
            <button class="copy-mini-btn" onclick="window.copyGoodScript()">
              ${ico.svg('copy', 12)} 复制
            </button>
          </div>
          <div class="script-reply-body">${cleanGood}</div>
        </div>

        <!-- 避坑对比（默认轻盈折叠，点击展开，保持页面呼吸感） -->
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

        <!-- 按需微知识胶囊（2分钟轻阅读） -->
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
            ${ico.svg('crown', 14)} ${s.isMember ? '打开原生App' : '全年陪伴会员'}
          </button>
        </div>
      </div>

      <!-- 克制的危机守护入口（自然温和，无原型感按钮） -->
      <div style="text-align:center;padding:2px 0 4px;">
        <button style="font-size:11px;color:var(--text-muted);display:inline-flex;align-items:center;gap:4px;" onclick="window.triggerParentCrisisTest()">
          ${ico.svg('shield', 12)} 遇到极端情绪或安全担忧？一键连线兴智真人守护导师
        </button>
      </div>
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
          伴侣仅看到这张整理后的客观配合卡片，看不到你向教练吐槽的委屈原话。
        </div>
      </div>
    `;
  } else if (s.wxTab === 'vip') {
    bodyHtml = `
      <!-- 深松林香槟金 · 年度家庭会员尊享黑金卡 -->
      <div class="vip-luxury-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="vip-gold-badge">${ico.svg('crown', 12)} 知行家 · 年度家庭会员</span>
          <span style="font-size:11px;color:rgba(246,239,226,0.68);">爸妈双账号同享</span>
        </div>
        <div style="font-size:18px;font-weight:700;letter-spacing:-0.01em;margin-bottom:4px;color:#FFFDF8;">
          每天 1 元，把懂孩子的实战教练请回家
        </div>
        <div style="font-size:11.5px;color:rgba(246,239,226,0.74);line-height:1.5;margin-bottom:14px;">
          覆盖 9–18 岁全周期成长陪伴，开通即自动同步「知行家」原生 App 深度语音陪练权限。
        </div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;padding-top:11px;border-top:1px solid rgba(234,209,159,0.18);">
          <div>
            <span style="font-size:12px;color:var(--brand-gold-light);">¥</span>
            <span style="font-size:26px;font-weight:800;color:var(--brand-gold-light);letter-spacing:-0.02em;">365</span>
            <span style="font-size:11.5px;color:rgba(246,239,226,0.75);"> / 年</span>
          </div>
          <span style="font-size:11px;color:var(--brand-gold-light);opacity:0.9;">含全年不限次异步复盘</span>
        </div>
      </div>

      <!-- 价格阶梯选择卡 -->
      <div class="plan-grid">
        <button class="plan-tile ${s.selectedPlan === 'trial99' ? 'selected' : ''}" onclick="window.selectVipPlan('trial99')">
          <div style="font-size:11px;color:var(--text-muted);font-weight:600;">7天体验卡</div>
          <div style="font-size:18px;font-weight:800;margin:4px 0 2px;color:var(--text-primary);">¥9.9</div>
          <div style="font-size:10px;color:var(--text-muted);">短期急救体验</div>
        </button>
        <button class="plan-tile ${s.selectedPlan === 'month45' ? 'selected' : ''}" onclick="window.selectVipPlan('month45')">
          <div style="font-size:11px;color:var(--text-muted);font-weight:600;">连续包月</div>
          <div style="font-size:18px;font-weight:800;margin:4px 0 2px;color:var(--text-primary);">¥45<span style="font-size:10px;font-weight:500;">/月</span></div>
          <div style="font-size:10px;color:var(--text-muted);">随时可取消</div>
        </button>
        <button class="plan-tile ${s.selectedPlan === 'year365' ? 'selected' : ''}" onclick="window.selectVipPlan('year365')">
          <span class="plan-ribbon">1元/天</span>
          <div style="font-size:11px;color:var(--brand-forest);font-weight:700;">年度家庭卡</div>
          <div style="font-size:19px;font-weight:800;margin:4px 0 2px;color:var(--brand-forest);">¥365<span style="font-size:10px;font-weight:600;">/年</span></div>
          <div style="font-size:10px;color:var(--brand-sage);">爸妈双端共享</div>
        </button>
      </div>

      <!-- 权益清单 -->
      <div class="p-card">
        <div style="font-size:12.5px;font-weight:700;color:var(--text-primary);margin-bottom:10px;">家庭会员专享权益</div>
        <div style="display:flex;flex-direction:column;gap:9px;font-size:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="display:inline-flex;align-items:center;gap:7px;color:var(--text-secondary);">
              <span style="color:var(--brand-forest);">${ico.svg('checkCircle', 15)}</span> 文字倾诉与 30 秒语音/截图复盘
            </span>
            <strong style="color:var(--brand-forest);white-space:nowrap;">不限次</strong>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="display:inline-flex;align-items:center;gap:7px;color:var(--text-secondary);">
              <span style="color:var(--brand-forest);">${ico.svg('checkCircle', 15)}</span> App 高拟真孩子语音过招陪练
            </span>
            <strong style="color:var(--brand-amber);white-space:nowrap;">12 次/月</strong>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="display:inline-flex;align-items:center;gap:7px;color:var(--text-secondary);">
              <span style="color:var(--brand-forest);">${ico.svg('checkCircle', 15)}</span> 双家长共享档案与伴侣共识卡
            </span>
            <strong style="color:var(--brand-forest);white-space:nowrap;">2 位家长</strong>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="display:inline-flex;align-items:center;gap:7px;color:var(--text-secondary);">
              <span style="color:var(--brand-forest);">${ico.svg('checkCircle', 15)}</span> 兴智真人导师 30 分钟危机守护
            </span>
            <strong style="color:var(--brand-forest);white-space:nowrap;">免费 1 次/年</strong>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="display:inline-flex;align-items:center;gap:7px;color:var(--text-secondary);">
              <span style="color:var(--brand-forest);">${ico.svg('checkCircle', 15)}</span> 12岁+ 青春期孩子独立回声岛
            </span>
            <strong style="color:var(--brand-forest);white-space:nowrap;">同步包含</strong>
          </div>
        </div>
      </div>

      ${s.isMember ? `
        <div class="p-card soft-forest" style="padding:14px 15px;">
          <div style="display:flex;align-items:center;gap:7px;font-weight:700;color:var(--brand-forest);margin-bottom:5px;font-size:13px;">
            ${ico.svg('checkCircle', 16)} 已开通：${s.memberPlanName}
          </div>
          <div style="font-size:11.8px;color:var(--text-secondary);margin-bottom:11px;line-height:1.5;">
            双端权益已同步，现在可以打开「知行家」原生 App 体验每月 12 次低延迟拟真语音陪练与晚间谈话提醒。
          </div>
          <button class="btn-primary" onclick="window.switchPerspective('app-parent')">
            <span>前往「知行家」App 体验陪练</span>
            ${ico.svg('chevronRight', 15)}
          </button>
        </div>
      ` : `
        <button class="btn-wx" onclick="window.openWechatPayModal()">
          ${ico.svg('wechat', 17)}
          <span>微信支付 · 立即开通 (${s.selectedPlan === 'year365' ? '¥365/年' : (s.selectedPlan === 'month45' ? '¥45/月' : '¥9.9')})</span>
        </button>
      `}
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
        </div>
        ${ico.wxCapsule()}
      </div>

      <div class="phone-scroll">
        ${bodyHtml}
      </div>

      <!-- 仅在对话首页展示真实微信风格快捷条 + 按住说话语音底座（高度对标小馨实机） -->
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

      <!-- 悬浮胶囊底栏 + iOS Home Bar -->
      <div class="phone-bottom-wrap">
        <nav class="phone-tabbar">
          <button class="tab-item ${s.wxTab === 'firstaid' ? 'active' : ''}" onclick="window.switchWxTab('firstaid')">
            <span class="tab-ico">${ico.svg(s.wxTab === 'firstaid' ? 'chatFill' : 'chat', 19)}</span>
            <span>知行伴侣</span>
          </button>
          <button class="tab-item ${s.wxTab === 'partner' ? 'active' : ''}" onclick="window.switchWxTab('partner')">
            <span class="tab-ico">${ico.svg(s.wxTab === 'partner' ? 'heartFill' : 'heartHand', 19)}</span>
            <span>伴侣共识</span>
          </button>
          <button class="tab-item ${s.wxTab === 'vip' ? 'active' : ''}" onclick="window.switchWxTab('vip')">
            <span class="tab-ico">${ico.svg(s.wxTab === 'vip' ? 'crownFill' : 'crown', 19)}</span>
            <span>${s.isMember ? '我的会员' : '家庭会员'}</span>
          </button>
        </nav>
        <div class="ios-home-indicator"></div>
      </div>
    </div>
  `;
};
