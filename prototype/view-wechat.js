/* 视角一：微信端小程序（轻量化核心体验 + 伴侣共识卡微信裂变 + ¥365 微信支付 0.6% 超低费率闭环） */
window.renderWechatView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const preset = fam.firstAidPresets[s.wxAidChannel];

  let bodyHtml = '';

  if (s.wxTab === 'firstaid') {
    bodyHtml = `
      <!-- 顶部上下文记忆迎宾（取代旧版半屏3D客服数字人与冰冷固定问句） -->
      <div class="p-card soft-forest">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="pill forest">兴智私域零下载直达 · 家庭记忆已连接</span>
          <span style="font-size:11px;color:var(--text-muted);">${fam.childName} · ${fam.childAge}岁${fam.grade}</span>
        </div>
        <div style="font-size:14.5px;font-weight:700;color:var(--text-primary);margin-bottom:4px;">
          ${fam.primaryParent}，刚和${fam.childName}闹僵了别自责，我们先稳住当下。
        </div>
        <div style="font-size:12px;color:var(--text-secondary);margin-bottom:9px;">
          不用先学几百分钟大课。告诉我刚才发生了什么，3 分钟给你今晚就能发出去的止损话术。
        </div>
        <div style="display:flex;gap:7px;align-items:center;">
          <button class="btn-secondary" style="flex:1;background:#FFF;" onclick="window.toggleCalmBreathing()">
            ${s.wxCalmDone ? '🌿 已完成60秒呼吸降温 (心率平稳)' : '🫧 先做 60 秒平心静气呼吸降温'}
          </button>
        </div>
      </div>

      <!-- 三选一低负担回传输入（坚决规避破坏信任的现场偷录） -->
      <div class="p-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:12.5px;font-weight:700;">第一步：低负担还原刚才的冲突</span>
          <span class="pill gold">禁现场偷录 · 护信任</span>
        </div>
        <div class="input-tri-grid">
          <button class="tri-btn ${s.wxAidChannel === 'voice' ? 'selected' : ''}" onclick="window.selectWxChannel('voice')">
            <span class="ico">🎙️</span>
            <span>30秒语音吐槽</span>
            <span class="sub">异步转写极低算力</span>
          </button>
          <button class="tri-btn ${s.wxAidChannel === 'screenshot' ? 'selected' : ''}" onclick="window.selectWxChannel('screenshot')">
            <span class="ico">🖼️</span>
            <span>传聊天截图</span>
            <span class="sub">提取后原图脱敏</span>
          </button>
          <button class="tri-btn ${s.wxAidChannel === 'quick' ? 'selected' : ''}" onclick="window.selectWxChannel('quick')">
            <span class="ico">⚡</span>
            <span>状态三选一</span>
            <span class="sub">气到不想打字时用</span>
          </button>
        </div>

        <div style="margin-top:10px;padding:9px 11px;background:var(--bg-subtle);border-radius:10px;font-size:12px;color:var(--text-primary);">
          <div style="font-size:10.5px;font-weight:700;color:var(--text-muted);margin-bottom:2px;">当前模拟输入内容：</div>
          ${preset.input}
        </div>
      </div>

      <!-- AI 实战教练三步急救输出：先共情 -> 红绿灯话术 -> 微胶囊与伴侣协同 -->
      <div class="p-card" style="border-color:#C9DFD2;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
          <span class="pill forest">🤖 知行实战教练 · 兴智状态机底座</span>
          <button style="font-size:11px;color:var(--brand-amber);font-weight:600;" onclick="window.triggerParentCrisisTest()">
            [测试危机红线熔断]
          </button>
        </div>

        <!-- 1. 先共情接住家长情绪 -->
        <div style="padding:9px 11px;background:var(--brand-amber-soft);border-radius:10px;font-size:12.5px;color:#5E3019;margin-bottom:9px;">
          <strong>💛 先接住你的委屈：</strong>${preset.empathy}
        </div>

        <!-- 2. 红绿灯话术对比 -->
        <div style="font-size:12px;font-weight:700;color:var(--text-primary);">第二步：今晚止损破冰话术（可直接复制发微信）</div>
        <div class="script-compare">
          <div class="script-box bad">${preset.badScript}</div>
          <div class="script-box good">
            ${preset.goodScript}
            <div style="margin-top:6px;display:flex;justify-content:flex-end;">
              <button class="pill forest" style="cursor:pointer;border:1px solid var(--brand-forest);" onclick="window.copyGoodScript()">
                📋 一键复制温和话术
              </button>
            </div>
          </div>
        </div>

        <!-- 3. 微行动约定 -->
        <div style="margin-top:10px;padding:9px 11px;background:var(--bg-panel);border:1px dashed var(--border-strong);border-radius:10px;font-size:12px;">
          <strong>📌 今晚微行动约定（替代机械打卡）：</strong><br>
          ${preset.microAction}
        </div>

        <!-- 4. 按需推送 2分钟微知识胶囊（替代旧版341分钟大课货架） -->
        <div style="margin-top:10px;padding:9px 11px;background:#F6F8F7;border-radius:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <div style="font-size:10.5px;color:var(--brand-sage);font-weight:700;">💊 按需匹配 · 2分钟情境微知识胶囊</div>
            <div style="font-size:12px;font-weight:700;color:var(--text-primary);">${preset.capsuleTitle}</div>
          </div>
          <button class="btn-secondary" style="flex-shrink:0;padding:6px 10px;" onclick="window.openCapsuleModal()">点开看</button>
        </div>

        <!-- 5. 顺滑衔接伴侣共识卡 & 深度陪练 -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:11px;">
          <button class="btn-secondary" onclick="window.switchWxTab('partner')">
            🤝 生成伴侣共识卡
          </button>
          <button class="btn-primary" style="padding:8px 10px;font-size:12.5px;" onclick="window.switchWxTab('vip')">
            ${s.isMember ? '📱 去App语音陪练' : '💎 解锁¥365全年陪伴'}
          </button>
        </div>
      </div>
    `;
  } else if (s.wxTab === 'partner') {
    const c = preset.consensus;
    bodyHtml = `
      <div class="p-card soft-amber">
        <span class="pill amber">决策3落地 · 轻量双亲共育协同</span>
        <h3 style="font-size:15px;margin:6px 0 4px;">拒绝“妈妈温和沟通，爸爸一吼破功”</h3>
        <p style="font-size:12px;color:var(--text-secondary);">
          无需逼伴侣听长篇育儿课。AI 自动将刚才的冲突提炼为一页客观、去指责的《今晚配合要点卡》，一键转发微信即可统一战线。
        </p>
      </div>

      <!-- 伴侣共识卡仿真卡片 -->
      <div class="p-card" style="border:1.5px solid #285440;background:linear-gradient(180deg,#FFFFFF 0%,#F7FAF8 100%);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="pill forest">知行家 · 家庭统一战线简报</span>
          <span style="font-size:11px;color:var(--text-muted);">阅读仅需 15 秒</span>
        </div>
        <h4 style="font-size:14px;font-weight:800;color:var(--brand-forest);margin-bottom:10px;">
          ${c.title}
        </h4>

        <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
          <div style="padding:8px 10px;background:#ECF6F0;border-radius:9px;">
            <strong>🎯 今晚共同守住的 1 条底线：</strong><br>${c.bottomLine}
          </div>
          <div style="padding:8px 10px;background:var(--bg-panel);border-radius:9px;">
            <strong>👩 ${fam.primaryParent}已完成动作：</strong><br>${c.momRole}
          </div>
          <div style="padding:8px 10px;background:#FEF4EC;border-radius:9px;color:#6E3415;">
            <strong>👨 请${fam.partnerParent}配合避开的 1 个雷区：</strong><br>${c.dadDont}
          </div>
        </div>

        <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--border-warm);display:flex;align-items:center;justify-content:space-between;font-size:11.5px;">
          <span style="color:var(--text-muted);">双家长协同状态：</span>
          ${s.consensusAcked
            ? '<span class="pill wx">✓ ' + fam.partnerParent + '已点亮“今晚统一战线”</span>'
            : (s.consensusSent
                ? '<span class="pill gold">已转发微信 · 等待' + fam.partnerParent + '点亮</span>'
                : '<span style="color:var(--text-muted);">待转发给' + fam.partnerParent + '</span>')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;">
        <button class="btn-wx" onclick="window.sendConsensusToPartner()">
          💬 一键转发微信给${fam.partnerParent}（免当面争执）
        </button>
        ${s.consensusSent && !s.consensusAcked ? `
          <button class="btn-secondary" style="width:100%;" onclick="window.simulatePartnerAck()">
            ✨ [模拟伴侣视角] ${fam.partnerParent}在微信点亮“收到，今晚照做”
          </button>
        ` : ''}
      </div>
    `;
  } else if (s.wxTab === 'vip') {
    bodyHtml = `
      <!-- 微信端支付闭环（省去15%-30%苹果税，将渠道费压至0.6%） -->
      <div class="p-card soft-forest">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill wx">微信支付直通 · 0.6%超低渠道费</span>
          <span style="font-size:11px;text-decoration:line-through;color:var(--text-muted);">旧版¥980/年</span>
        </div>
        <h3 style="font-size:16px;margin:6px 0 3px;">1 元 / 天，请一位全年常驻家庭的实战教练</h3>
        <p style="font-size:12px;color:var(--text-secondary);">
          兼容 9–18 岁全周期成长，1 个会员支持<strong>爸妈双账号共享</strong>，开通后自动同步解锁独立原生 App 深度陪练权益。
        </p>
      </div>

      <!-- 价格阶梯锚点对比 -->
      <div style="display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:7px;">
        <button class="p-card" style="text-align:left;padding:10px;border-color:${s.selectedPlan === 'trial99' ? 'var(--brand-forest)' : 'var(--border-warm)'};background:${s.selectedPlan === 'trial99' ? 'var(--brand-forest-soft)' : '#FFF'};" onclick="window.selectVipPlan('trial99')">
          <div style="font-size:11px;color:var(--text-muted);">7天急救卡</div>
          <div style="font-size:17px;font-weight:800;margin:2px 0;">¥9.9</div>
          <div style="font-size:10px;color:var(--text-secondary);">短期破冰体验</div>
        </button>
        <button class="p-card" style="text-align:left;padding:10px;border-color:${s.selectedPlan === 'month45' ? 'var(--brand-forest)' : 'var(--border-warm)'};background:${s.selectedPlan === 'month45' ? 'var(--brand-forest-soft)' : '#FFF'};" onclick="window.selectVipPlan('month45')">
          <div style="font-size:11px;color:var(--text-muted);">连续包月</div>
          <div style="font-size:17px;font-weight:800;margin:2px 0;">¥45<span style="font-size:10px;font-weight:400;">/月</span></div>
          <div style="font-size:10px;color:var(--text-secondary);">折合¥540/年</div>
        </button>
        <button class="p-card" style="text-align:left;padding:10px;position:relative;border:2px solid ${s.selectedPlan === 'year365' ? 'var(--brand-forest)' : 'var(--border-strong)'};background:${s.selectedPlan === 'year365' ? 'var(--brand-forest-soft)' : '#FFF'};" onclick="window.selectVipPlan('year365')">
          <span style="position:absolute;top:-8px;right:6px;background:var(--brand-amber);color:#FFF;font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:99px;">主力推荐 · 1元/天</span>
          <div style="font-size:11px;font-weight:700;color:var(--brand-forest);">年度家庭会员</div>
          <div style="font-size:19px;font-weight:800;color:var(--brand-forest);margin:2px 0;">¥365<span style="font-size:10px;font-weight:600;">/年</span></div>
          <div style="font-size:10px;color:var(--brand-forest);">爸妈双端同享</div>
        </button>
      </div>

      <!-- 权益边界与算力控本锚点明细 -->
      <div class="p-card">
        <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;">年度家庭会员核心权益（告别旧版300轮计次焦虑）</div>
        <div style="display:flex;flex-direction:column;gap:7px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;">
            <span>💬 日常文字咨询 & 30秒异步语音/截图复盘</span>
            <strong style="color:var(--brand-forest);">全年不限次</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span>🎙️ 原生App高拟真语音连麦陪练 (锁死算力红线)</span>
            <strong style="color:var(--brand-amber);">12 次 / 月</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span>👨‍👩‍👦 父母双账号共享家庭画像 & 伴侣共识卡</span>
            <strong style="color:var(--brand-forest);">含 2 位家长</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span>🛡️ 真人专业导师 30 分钟紧急危机干预保障</span>
            <strong style="color:var(--brand-forest);">免费 1 次 / 年</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span>🏝️ 二期 12岁+孩子端独立树洞与授权翻译官</span>
            <strong style="color:var(--brand-forest);">包含权益</strong>
          </div>
        </div>
      </div>

      ${s.isMember ? `
        <div class="p-card" style="background:var(--wechat-green-soft);border-color:#9EE2BE;">
          <div style="font-weight:700;color:#057A3E;margin-bottom:4px;">✅ 已在微信端开通：${s.memberPlanName}</div>
          <div style="font-size:11.5px;color:#185C37;margin-bottom:9px;">
            权益已实时同步至独立原生 App！立即前往体验每月 12 次低延迟 AI 拟真孩子语音对练与晚间谈话强推送提醒。
          </div>
          <button class="btn-primary" onclick="window.switchPerspective('app-parent')">
            🚀 一键打开「知行家」原生 App 深度陪练舱 →
          </button>
        </div>
      ` : `
        <button class="btn-wx" onclick="window.openWechatPayModal()">
          💚 微信支付立即开通 (${s.selectedPlan === 'year365' ? '¥365/年' : (s.selectedPlan === 'month45' ? '¥45/月' : '¥9.9/7天')})
        </button>
      `}
    `;
  }

  return `
    <div class="phone-shell phone-Shell-Wechat">
      <div class="ios-statusbar" style="background:#FAF8F4;">
        <span>20:15</span>
        <div class="dynamic-island"></div>
        <span>5G 96%</span>
      </div>
      <div class="wx-navbar">
        <div class="wx-title">
          <span style="width:8px;height:8px;border-radius:50%;background:var(--wechat-green);"></span>
          <span>知行家 · 亲子实战急救</span>
        </div>
        <div class="wx-capsule">
          <span>•••</span>
          <span class="sep"></span>
          <span>⊙</span>
        </div>
      </div>

      <div class="phone-scroll">
        ${bodyHtml}
      </div>

      <nav class="phone-tabbar">
        <button class="tab-item ${s.wxTab === 'firstaid' ? 'active' : ''}" onclick="window.switchWxTab('firstaid')">
          <span class="tab-ico">⚡</span>
          <span>冲突急救</span>
        </button>
        <button class="tab-item ${s.wxTab === 'partner' ? 'active' : ''}" onclick="window.switchWxTab('partner')">
          <span class="tab-ico">🤝</span>
          <span>伴侣共识卡</span>
        </button>
        <button class="tab-item ${s.wxTab === 'vip' ? 'active' : ''}" onclick="window.switchWxTab('vip')">
          <span class="tab-ico">💎</span>
          <span>${s.isMember ? '会员已通' : '¥365会员'}</span>
        </button>
      </nav>
    </div>
  `;
};
