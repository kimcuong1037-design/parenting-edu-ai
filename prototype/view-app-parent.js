/* 视角二：独立原生 App 家长端 — 沉浸式 iOS 产品级界面（强推送 + 拟真语音陪练剧场 + 30秒复盘 + 关系温度曲线周报） */
window.renderAppParentView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const ico = window.ICO;
  const scenarios = fam.roleplayScenarios;
  const safeScenarioIdx = Math.min(s.roleplayIdx, scenarios.length - 1);
  const curScenario = scenarios[safeScenarioIdx];
  const safeOptIdx = Math.min(s.selectedOptionIdx, curScenario.options.length - 1);
  const curOpt = curScenario.options[safeOptIdx];

  const unreadTeenNotes = fam.teenEligible
    ? s.teenTranslatedList.filter(n => !n.readByParent)
    : [];

  let bodyHtml = '';

  if (s.appTab === 'workbench') {
    bodyHtml = `
      <!-- 顶部温暖问候与家庭温度概览卡 -->
      <div class="vip-luxury-card" style="padding:15px 16px;background:linear-gradient(135deg,#1D4B38 0%,#2E654E 65%,#3E7A60 100%);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:9px;">
            <img src="assets/coach-avatar.jpg" alt="知行教练" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,0.45);">
            <div>
              <div style="font-size:14px;font-weight:700;color:#FFFDF8;">${fam.childName}的成长实战舱</div>
              <div style="font-size:11px;color:rgba(246,239,226,0.78);">${fam.childAge}岁${fam.grade} · ${fam.primaryParent} & ${fam.partnerParent}</div>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:18px;font-weight:800;color:var(--brand-gold-light);line-height:1.1;">${s.relationshipTemp}°C</div>
            <div style="font-size:10px;color:rgba(246,239,226,0.75);">关系回暖中 ↗</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px solid rgba(255,255,255,0.12);font-size:11px;color:rgba(246,239,226,0.86);">
          <span style="display:inline-flex;align-items:center;gap:4px;">
            ${ico.svg('crown', 12)} ${s.isMember ? '年度家庭会员已生效' : '体验版 · 微信端可开通年卡'}
          </span>
          <span style="display:inline-flex;align-items:center;gap:4px;">
            ${ico.svg('headphones', 12)} 语音陪练余 ${s.voiceQuotaLeft} / ${s.voiceQuotaTotal} 次
          </span>
        </div>
      </div>

      <!-- 若孩子端有授权翻译过来的温柔传声纸条 -->
      ${fam.teenEligible && s.teenTranslatedList.length > 0 ? `
        <div class="p-card soft-amber" style="padding:12px 14px;cursor:pointer;" onclick="window.openTeenNoteInParent()">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span class="pill amber">${ico.svg('feather', 11)} 来自${fam.childName}的回声纸条</span>
            <span style="font-size:11px;font-weight:700;color:var(--brand-amber);display:inline-flex;align-items:center;gap:2px;">
              ${unreadTeenNotes.length > 0 ? '● 未读心声' : '查看'} ${ico.svg('chevronRight', 13)}
            </span>
          </div>
          <div style="font-size:12px;color:#5E331B;line-height:1.5;">
            “${s.teenTranslatedList[0].insightForParent.slice(0, 44)}……”
          </div>
        </div>
      ` : ''}

      <!-- iOS 分段切换：行前语音陪练 vs 事后 30 秒复盘 -->
      <div class="segmented-control">
        <button class="seg-btn ${s.appEntryMode === 'roleplay' ? 'active' : ''}" onclick="window.setAppEntryMode('roleplay')">
          ${ico.svg('headphones', 14)}
          <span>行前语音陪练</span>
        </button>
        <button class="seg-btn ${s.appEntryMode === 'debrief' ? 'active' : ''}" onclick="window.setAppEntryMode('debrief')">
          ${ico.svg('feather', 14)}
          <span>睡前 30 秒复盘</span>
        </button>
      </div>

      ${s.appEntryMode === 'roleplay' ? `
        <!-- 拟真语音陪练剧场 -->
        <div class="p-card" style="padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:9px;">
            <span style="font-size:13px;font-weight:700;color:var(--text-primary);">拟真对话预演</span>
            <span class="pill forest">本月剩余 ${s.voiceQuotaLeft} / ${s.voiceQuotaTotal} 次</span>
          </div>

          ${scenarios.length > 1 ? `
            <div style="display:flex;gap:7px;margin-bottom:10px;overflow-x:auto;">
              ${scenarios.map((sc, idx) => `
                <button class="quick-chip ${idx === safeScenarioIdx ? 'active' : ''}" onclick="window.selectRoleplayScenario(${idx})">
                  ${sc.id === 'phone_pact' ? '周日晚谈手机约定' : '月考滑坡后破冰'}
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div style="font-size:11.8px;color:var(--text-secondary);margin-bottom:9px;">
            ${curScenario.title}
          </div>

          <div class="roleplay-stage">
            <!-- AI 模拟孩子语音发难 -->
            <div class="chat-bubble kid">
              <div style="font-size:10.5px;font-weight:700;color:var(--brand-amber);margin-bottom:4px;display:flex;align-items:center;gap:4px;">
                <span class="wave-bars"><i></i><i></i><i></i><i></i></span>
                <span>模拟「${fam.childName}」的声音</span>
              </div>
              ${curScenario.kidOpening}
            </div>

            <!-- 家长当前演练的回应 -->
            <div class="chat-bubble parent">
              <div style="font-size:10px;opacity:0.78;margin-bottom:3px;">我的回应 · ${curOpt.type}</div>
              ${curOpt.text}
            </div>

            <!-- 孩子的真实情绪反馈 -->
            <div class="chat-bubble kid" style="background:${curOpt.good ? '#F2F9F5' : '#FDF6F5'};">
              <div style="font-size:10.5px;font-weight:700;color:${curOpt.good ? 'var(--brand-forest)' : '#B8443E'};margin-bottom:3px;">
                ${fam.childName}的反应
              </div>
              ${curOpt.kidReply}
            </div>

            <!-- 教练实时耳语 -->
            <div class="coach-whisper">
              <strong>教练耳语 · ${curOpt.coachScore}</strong><br>
              ${curOpt.coachTip}
            </div>
          </div>

          <!-- 切换不同语气试一试 -->
          <div style="margin-top:11px;">
            <div style="font-size:11.2px;font-weight:600;color:var(--text-muted);margin-bottom:7px;">换一种语气试试看孩子的反应</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${curScenario.options.map((opt, idx) => `
                <button style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:9px 12px;border-radius:12px;font-size:12px;font-weight:600;background:${idx === safeOptIdx ? 'var(--brand-forest-soft)' : 'var(--bg-oat)'};color:${idx === safeOptIdx ? 'var(--brand-forest)' : 'var(--text-primary)'};border:1px solid ${idx === safeOptIdx ? 'rgba(31,77,58,0.22)' : 'transparent'};transition:all 0.15s;" onclick="window.pickRoleplayOption(${idx})">
                  <span style="display:inline-flex;align-items:center;gap:6px;">
                    ${idx === safeOptIdx ? ico.svg('checkCircle', 14) : '<span style="width:14px;height:14px;border-radius:50%;border:1.5px solid #B6C2BC;display:inline-block;"></span>'}
                    <span>${opt.type}</span>
                  </span>
                  <span style="font-size:10.8px;color:${opt.good ? 'var(--brand-forest)' : 'var(--text-muted)'};">${opt.good ? '温和有效' : '易激发对抗'}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <button class="btn-primary" style="margin-top:12px;" onclick="window.consumeOneVoiceQuota()">
            ${ico.svg('mic', 15)}
            <span>开始新一轮实时语音过招</span>
          </button>
        </div>
      ` : `
        <!-- 事后 30 秒极简复盘闭环 -->
        <div class="p-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-size:13.5px;font-weight:700;">昨晚微行动复盘</span>
            <span class="pill forest">全年不限次</span>
          </div>
          <div class="micro-action-strip" style="margin-bottom:12px;">
            <strong>昨晚小约定：</strong>${fam.firstAidPresets.voice.microAction}
          </div>

          <div style="font-size:12.2px;font-weight:600;color:var(--text-primary);margin-bottom:8px;">今晚进展如何？哪怕做砸了也没关系</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:11px;">
            <button class="btn-secondary" style="padding:12px 10px;background:#EEF6F1;color:var(--brand-forest);" onclick="window.submitQuickDebrief(true)">
              ${ico.svg('sun', 15)} 稳住了没吵
            </button>
            <button class="btn-secondary" style="padding:12px 10px;background:#FDF3EE;color:var(--brand-amber);" onclick="window.submitQuickDebrief(false)">
              ${ico.svg('wind', 15)} 没忍住有点崩
            </button>
          </div>

          <button class="btn-primary" onclick="window.submitVoiceDebrief()">
            ${ico.svg('mic', 15)}
            <span>按住 30 秒，随便说说今晚怎么样</span>
          </button>

          <div style="margin-top:12px;padding:11px 13px;background:var(--brand-mist);border-radius:14px;font-size:12px;color:#1D3F2F;line-height:1.55;">
            <div style="font-size:10.5px;font-weight:700;color:var(--brand-sage);margin-bottom:3px;">最近一次复盘记录 · 第 ${s.debriefSubmittedCount} 次</div>
            ${s.lastDebriefStatus}
          </div>
        </div>
      `}
    `;
  } else if (s.appTab === 'family') {
    bodyHtml = `
      <!-- 动态家庭成长画像 -->
      <div class="p-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div>
            <div style="font-size:14.5px;font-weight:800;color:var(--text-primary);">${fam.childName}的成长画像</div>
            <div style="font-size:11.5px;color:var(--text-muted);">${fam.childAge}岁 · ${fam.grade} · 随日常对话自然更新</div>
          </div>
          <span class="pill forest">${ico.svg('sparkles', 11)} 动态记忆</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${fam.coreTags.map(t => `<span class="pill gold">${t}</span>`).join('')}
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
          <div style="padding:10px 12px;background:#FDF5F3;border-radius:13px;color:#6E342D;">
            <div style="font-size:11px;font-weight:700;color:#B5493E;margin-bottom:2px;">容易踩雷的表达</div>
            ${fam.triggers.join(' · ')}
          </div>
          <div style="padding:10px 12px;background:#EEF6F1;border-radius:13px;color:#1F4534;">
            <div style="font-size:11px;font-weight:700;color:var(--brand-forest);margin-bottom:2px;">对他最管用的破冰方式</div>
            ${fam.effectiveAnchors.join(' · ')}
          </div>
        </div>
      </div>

      <!-- 双家长共育协同卡 -->
      <div class="p-card soft-forest">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;">
          <span style="font-size:13.5px;font-weight:700;color:var(--brand-forest);display:inline-flex;align-items:center;gap:6px;">
            ${ico.svg('users', 16)} 父母双亲共育
          </span>
          <span class="pill wx">已绑定双账号</span>
        </div>

        <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:rgba(255,255,255,0.88);border-radius:14px;margin-bottom:9px;">
          <div style="display:flex;align-items:center;gap:6px;flex:1;">
            <span style="width:28px;height:28px;border-radius:50%;background:var(--brand-forest);color:#FFF;display:grid;place-items:center;font-size:11px;font-weight:700;">${fam.primaryParent.slice(0,1)}</span>
            <span style="font-size:12px;font-weight:700;">${fam.primaryParent}</span>
          </div>
          <span style="color:var(--brand-sage);">${ico.svg('heartHand', 15)}</span>
          <div style="display:flex;align-items:center;gap:6px;flex:1;justify-content:flex-end;">
            <span style="font-size:12px;font-weight:700;">${fam.partnerParent}</span>
            <span style="width:28px;height:28px;border-radius:50%;background:#D6E5DC;color:var(--brand-forest);display:grid;place-items:center;font-size:11px;font-weight:700;">${fam.partnerParent.slice(0,1)}</span>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.8px;color:var(--text-secondary);">
          <span>最近一张共识卡</span>
          <strong style="color:var(--brand-forest);">${s.consensusAcked ? fam.partnerParent + '已确认配合' : '可在微信随时生成转发'}</strong>
        </div>
      </div>

      <!-- iOS 分组设置风格：隐私守护与记忆管理 -->
      <div class="p-card" style="padding:6px 16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid var(--hairline);font-size:12.5px;">
          <span style="display:inline-flex;align-items:center;gap:8px;color:var(--text-primary);font-weight:500;">
            <span style="color:var(--brand-forest);">${ico.svg('shield', 16)}</span> 截图提取后自动清除原图
          </span>
          <button class="pill ${s.screenshotAutoClean ? 'wx' : 'gold'}" onclick="window.toggleAutoClean()">
            ${s.screenshotAutoClean ? '已开启' : '已暂停'}
          </button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 0;font-size:12.5px;cursor:pointer;" onclick="window.showToast('已打开家庭记忆明细，支持逐条编辑或一键清空')">
          <span style="display:inline-flex;align-items:center;gap:8px;color:var(--text-primary);font-weight:500;">
            <span style="color:var(--brand-sage);">${ico.svg('lock', 16)}</span> 家庭记忆与数据可控管理
          </span>
          <span style="color:var(--text-muted);">${ico.svg('chevronRight', 15)}</span>
        </div>
      </div>

      <!-- 克制的体系课进阶入口 -->
      <div class="p-card" style="background:var(--bg-oat);padding:13px 15px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:12px;font-weight:700;color:var(--brand-forest);">兴智深度成长进阶</span>
          <span style="font-size:10.5px;color:var(--text-muted);">按需自选</span>
        </div>
        <div style="font-size:11.8px;color:var(--text-secondary);line-height:1.55;">
          最近你们在<strong>“规则交接与夫妻一致性”</strong>上进步明显。若希望系统深造，可按需了解兴智<strong>《传承营》</strong>或预约资深导师 1v1 家庭评估。
        </div>
      </div>
    `;
  } else if (s.appTab === 'report') {
    const t = s.relationshipTemp;
    bodyHtml = `
      <!-- 温暖关系温度计 + 内嵌矢量平滑升温趋势曲线 -->
      <div class="temp-meter">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;">
          <div>
            <div style="font-size:11.5px;opacity:0.82;">本周家庭关系温度</div>
            <div style="display:flex;align-items:baseline;gap:8px;margin-top:2px;">
              <span class="temp-big">${t}°C</span>
              <span style="font-size:11.5px;font-weight:600;background:rgba(255,255,255,0.18);padding:2px 9px;border-radius:999px;">↗ 较上周 +12°</span>
            </div>
          </div>
          <span style="width:40px;height:40px;border-radius:14px;background:rgba(255,255,255,0.14);display:grid;place-items:center;color:var(--brand-gold-light);">
            ${ico.svg('sunFill', 22)}
          </span>
        </div>

        <!-- 平滑回暖曲线 SVG -->
        <svg viewBox="0 0 300 66" style="width:100%;height:62px;display:block;margin:2px 0 6px;" aria-label="四周关系升温曲线">
          <defs>
            <linearGradient id="tempArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EAD19F" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#EAD19F" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          <path d="M 16 50 C 66 47, 88 38, 114 35 C 148 31, 178 26, 206 20 C 234 15, 258 12, 282 10 L 282 60 L 16 60 Z" fill="url(#tempArea)"/>
          <path d="M 16 50 C 66 47, 88 38, 114 35 C 148 31, 178 26, 206 20 C 234 15, 258 12, 282 10" fill="none" stroke="#EAD19F" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="16" cy="50" r="3" fill="#EAD19F" opacity="0.75"/>
          <circle cx="114" cy="35" r="3" fill="#EAD19F" opacity="0.85"/>
          <circle cx="206" cy="20" r="3" fill="#EAD19F" opacity="0.9"/>
          <circle cx="282" cy="10" r="4.5" fill="#FFFDF8" stroke="#EAD19F" stroke-width="2.5"/>
          <text x="16" y="63" font-size="9" fill="rgba(255,255,255,0.68)">四周前 52°</text>
          <text x="102" y="63" font-size="9" fill="rgba(255,255,255,0.68)">两周前 58°</text>
          <text x="195" y="63" font-size="9" fill="rgba(255,255,255,0.68)">上周 62°</text>
          <text x="256" y="63" font-size="9" font-weight="700" fill="#EAD19F">本周 ${t}°</text>
        </svg>

        <div style="font-size:11.8px;opacity:0.9;">家里的火药味明显淡了下来，${fam.childName}开始愿意接话了。</div>
      </div>

      <!-- 三枚轻盈正向数据卡 -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
        <div class="p-card" style="text-align:center;padding:12px 6px;">
          <div style="font-size:20px;font-weight:800;color:var(--brand-forest);">${s.calmCountWeek} 次</div>
          <div style="font-size:10.8px;color:var(--text-muted);margin-top:2px;">稳住没发火</div>
        </div>
        <div class="p-card" style="text-align:center;padding:12px 6px;">
          <div style="font-size:20px;font-weight:800;color:var(--brand-amber);">15 分</div>
          <div style="font-size:10.8px;color:var(--text-muted);margin-top:2px;">平均降温时长</div>
        </div>
        <div class="p-card" style="text-align:center;padding:12px 6px;">
          <div style="font-size:20px;font-weight:800;color:var(--brand-forest);">${s.consensusAcked ? 3 : 2} 次</div>
          <div style="font-size:10.8px;color:var(--text-muted);margin-top:2px;">爸妈同频配合</div>
        </div>
      </div>

      <!-- 本周真实改变高光 -->
      <div class="p-card">
        <div style="font-size:13.5px;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:6px;color:var(--text-primary);">
          <span style="color:var(--brand-forest);">${ico.svg('leaf', 15)}</span> 本周真实改变高光
        </div>
        <div style="display:flex;flex-direction:column;gap:9px;font-size:12px;">
          <div style="padding:11px 12px;background:#EEF6F1;border-radius:14px;line-height:1.52;">
            <div style="font-weight:700;color:var(--brand-forest);margin-bottom:2px;">周三 22:30 · 守住了敲门边界</div>
            <div style="color:var(--text-secondary);">没有硬闯房间抢手机，改用温和微信留台阶，次日早晨${fam.childName}主动按时起床。</div>
          </div>
          <div style="padding:11px 12px;background:var(--bg-oat);border-radius:14px;line-height:1.52;">
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:2px;">周五 20:10 · 完成行前语音预演</div>
            <div style="color:var(--text-secondary);">提前练了“共情 + 明确时间约定”，周末谈话没有发生争吵。</div>
          </div>
        </div>
        <button class="btn-secondary" style="width:100%;margin-top:12px;background:#FFFFFF;border-color:var(--border-warm);" onclick="window.showToast('已生成脱敏版《家庭关系回暖周报长图》，可直接保存或分享给家人')">
          ${ico.svg('send', 14)} 生成《家庭关系回暖周报卡》
        </button>
      </div>
    `;
  }

  return `
    <div class="phone-shell">
      <div class="ios-statusbar">
        <span class="ios-time">20:18</span>
        <div class="dynamic-island"></div>
        ${ico.iosSignals(false)}
      </div>

      <div class="app-navbar">
        <div class="app-nav-title">
          <span>知行家</span>
        </div>
        <span class="app-nav-chip">
          ${ico.svg('leaf', 12)} ${fam.childName} · ${fam.childAge}岁
        </span>
      </div>

      ${s.showPushBanner ? `
        <div class="push-banner" onclick="window.handlePushClick()">
          <div class="push-app-ico">知</div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1px;">
              <span style="font-weight:700;font-size:12px;color:var(--text-primary);">知行家 · 谈话前定心提醒</span>
              <span style="font-size:10px;color:var(--text-muted);">刚刚</span>
            </div>
            <div style="color:var(--text-secondary);line-height:1.42;">距 20:30 与${fam.childName}聊约定还有 12 分钟，花 2 分钟语音预演开场白吧</div>
          </div>
          <button style="color:var(--text-muted);padding:0 2px;font-size:13px;" onclick="event.stopPropagation();window.dismissPush()">✕</button>
        </div>
      ` : ''}

      <div class="phone-scroll">
        ${bodyHtml}
      </div>

      <div class="phone-bottom-wrap">
        <nav class="phone-tabbar">
          <button class="tab-item ${s.appTab === 'workbench' ? 'active' : ''}" onclick="window.switchAppTab('workbench')">
            <span class="tab-ico">${ico.svg('headphones', 19)}</span>
            <span>实战舱</span>
          </button>
          <button class="tab-item ${s.appTab === 'family' ? 'active' : ''}" onclick="window.switchAppTab('family')">
            <span class="tab-ico">${ico.svg(s.appTab === 'family' ? 'usersFill' : 'users', 19)}</span>
            <span>共育档案</span>
          </button>
          <button class="tab-item ${s.appTab === 'report' ? 'active' : ''}" onclick="window.switchAppTab('report')">
            <span class="tab-ico">${ico.svg(s.appTab === 'report' ? 'sunFill' : 'sun', 19)}</span>
            <span>关系周报</span>
          </button>
        </nav>
        <div class="ios-home-indicator"></div>
      </div>
    </div>
  `;
};
