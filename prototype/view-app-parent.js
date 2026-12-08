/* 视角二：独立原生 App 家长端（深度留存主场：强推送提醒 + 拟真语音陪练月度额度模拟 + 极简复盘 + 双亲共育档案 + 关系温度周报） */
window.renderAppParentView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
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
      <!-- 家庭上下文状态头 -->
      <div class="p-card" style="padding:11px 13px;background:linear-gradient(135deg,#285440,#396F56);color:#FFF;border:none;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:13.5px;font-weight:800;">${fam.childName}的成长实战舱 (${fam.childAge}岁·${fam.grade})</span>
          <span style="font-size:10.5px;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,0.18);">
            ${s.isMember ? '👑 年度家庭会员' : '体验态 · 建议在微信端开通'}
          </span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:rgba(255,255,255,0.86);">
          <span>👨‍👩‍👦 双家长已绑定：${fam.primaryParent} & ${fam.partnerParent}</span>
          <span>关系温度 <strong>${s.relationshipTemp}°C ↗</strong></span>
        </div>
      </div>

      <!-- 若孩子端有授权翻译过来的新传声纸条，顶部温和提醒 -->
      ${fam.teenEligible && s.teenTranslatedList.length > 0 ? `
        <div class="p-card soft-amber" style="padding:10px 12px;cursor:pointer;" onclick="window.openTeenNoteInParent()">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="pill amber">🕊️ 来自${fam.childName}授权的「回声岛表达翻译官」</span>
            <span style="font-size:11px;font-weight:700;color:var(--brand-amber);">${unreadTeenNotes.length > 0 ? '● 新心声待读' : '查看记录 →'}</span>
          </div>
          <div style="font-size:12px;color:#5E3019;margin-top:5px;">
            “${s.teenTranslatedList[0].insightForParent.slice(0, 48)}……”
          </div>
        </div>
      ` : ''}

      <!-- 双态切换：行前拟真语音陪练 (备战) vs 事后30秒极简复盘 (闭环) -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--bg-subtle);padding:4px;border-radius:11px;">
        <button style="padding:8px;border-radius:8px;font-size:12px;font-weight:700;background:${s.appEntryMode === 'roleplay' ? '#FFF' : 'transparent'};color:${s.appEntryMode === 'roleplay' ? 'var(--brand-forest)' : 'var(--text-secondary)'};box-shadow:${s.appEntryMode === 'roleplay' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'};" onclick="window.setAppEntryMode('roleplay')">
          🎙️ 行前AI拟真陪练
        </button>
        <button style="padding:8px;border-radius:8px;font-size:12px;font-weight:700;background:${s.appEntryMode === 'debrief' ? '#FFF' : 'transparent'};color:${s.appEntryMode === 'debrief' ? 'var(--brand-forest)' : 'var(--text-secondary)'};box-shadow:${s.appEntryMode === 'debrief' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'};" onclick="window.setAppEntryMode('debrief')">
          📝 实战后30秒复盘
        </button>
      </div>

      ${s.appEntryMode === 'roleplay' ? `
        <!-- 高拟真语音连麦陪练舱 (含决策5月度频次合理上限模拟数值) -->
        <div class="p-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
            <span style="font-size:12.5px;font-weight:800;">低延迟语音过招演练</span>
            <span class="pill amber" title="决策5：文字/异步语音不限次，实时连麦设月度合理上限以锁死单客年算力¥35-50">
              🎙️ 本月连麦额度：${s.voiceQuotaLeft} / ${s.voiceQuotaTotal} 次
            </span>
          </div>

          ${scenarios.length > 1 ? `
            <div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto;">
              ${scenarios.map((sc, idx) => `
                <button class="pill ${idx === safeScenarioIdx ? 'forest' : ''}" style="padding:5px 9px;border:1px solid var(--border-warm);white-space:nowrap;" onclick="window.selectRoleplayScenario(${idx})">
                  剧本${idx + 1}：${sc.id === 'phone_pact' ? '谈手机约定' : '月考滑坡破冰'}
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div style="font-size:11.5px;font-weight:700;color:var(--text-secondary);margin-bottom:7px;">
            ${curScenario.title}
          </div>

          <div class="roleplay-stage">
            <!-- AI 模拟自家孩子的语气先发难 -->
            <div class="chat-bubble kid">
              <div style="font-size:10.5px;font-weight:700;color:var(--brand-amber);margin-bottom:3px;display:flex;align-items:center;">
                <span class="wave-bars"><i></i><i></i><i></i><i></i></span>
                <span>AI 模拟「${fam.childAge}岁${fam.childName}」语音发难：</span>
              </div>
              ${curScenario.kidOpening}
            </div>

            <!-- 家长当前选择的回应话术 -->
            <div class="chat-bubble parent">
              <div style="font-size:10px;opacity:0.8;margin-bottom:2px;">你的语音回应 (${curOpt.type})：</div>
              ${curOpt.text}
            </div>

            <!-- AI 孩子的实时情绪反馈 -->
            <div class="chat-bubble kid" style="border-color:${curOpt.good ? '#7FC29B' : '#E6A8A2'};">
              <div style="font-size:10.5px;font-weight:700;color:${curOpt.good ? 'var(--brand-forest)' : '#B9403B'};margin-bottom:2px;">
                AI「${fam.childName}」真实反应：
              </div>
              ${curOpt.kidReply}
            </div>

            <!-- 实战教练即时耳语点评 -->
            <div class="coach-whisper">
              <strong>🎯 教练点评 (${curOpt.coachScore})：</strong>${curOpt.coachTip}
            </div>
          </div>

          <!-- 切换家长回应方式试试看 -->
          <div style="margin-top:10px;">
            <div style="font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">点选不同回应语气，测试孩子的反应差异：</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${curScenario.options.map((opt, idx) => `
                <button class="btn-secondary" style="justify-content:space-between;text-align:left;border-color:${idx === safeOptIdx ? 'var(--brand-forest)' : 'var(--border-warm)'};background:${idx === safeOptIdx ? 'var(--brand-forest-soft)' : 'var(--bg-panel)'};" onclick="window.pickRoleplayOption(${idx})">
                  <span>${idx === safeOptIdx ? '● ' : '○ '}尝试：${opt.type}</span>
                  <span style="font-size:11px;color:${opt.good ? 'var(--brand-forest)' : 'var(--text-muted)'};">${opt.good ? '推荐破冰' : '易踩雷'}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <button class="btn-amber" style="margin-top:10px;" onclick="window.consumeOneVoiceQuota()">
            🎙️ 开启新一轮实时语音连麦演练 (模拟扣减 1 次月度额度)
          </button>
        </div>
      ` : `
        <!-- 事后 30 秒极简复盘闭环（彻底替代旧版形式化打卡按钮） -->
        <div class="p-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
            <span style="font-size:13px;font-weight:800;">昨晚微行动实战复盘</span>
            <span class="pill forest">异步复盘全年不限次</span>
          </div>
          <div style="padding:9px 11px;background:var(--bg-subtle);border-radius:10px;font-size:12px;margin-bottom:10px;">
            <strong>昨日约定：</strong>${fam.firstAidPresets.voice.microAction}
          </div>

          <div style="font-size:12px;font-weight:700;margin-bottom:7px;">今晚实战结果怎么样？（即使做砸了也没关系，我们一起调优）</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
            <button class="btn-secondary" style="padding:10px 8px;" onclick="window.submitQuickDebrief(true)">
              🌟 稳住了没吵起来
            </button>
            <button class="btn-secondary" style="padding:10px 8px;" onclick="window.submitQuickDebrief(false)">
              💥 没忍住又吵崩了
            </button>
          </div>

          <button class="btn-primary" onclick="window.submitVoiceDebrief()">
            🎙️ 按住模拟 30 秒语音口述复盘 (更新关系温度)
          </button>

          <div style="margin-top:10px;padding:9px 11px;background:#ECF6F0;border-radius:10px;font-size:12px;color:#1B3B2B;">
            <strong>最新复盘记录 (#${s.debriefSubmittedCount})：</strong>${s.lastDebriefStatus}
          </div>
        </div>
      `}
    `;
  } else if (s.appTab === 'family') {
    bodyHtml = `
      <!-- 动态家庭画像（对话式自然沉淀 + 9-18岁全覆盖） -->
      <div class="p-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-size:13.5px;font-weight:800;">动态家庭成长画像 (${fam.childAge}岁)</span>
          <span class="pill forest">对话自然沉淀</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">
          ${fam.coreTags.map(t => `<span class="pill gold">${t}</span>`).join('')}
        </div>
        <div style="font-size:12px;display:flex;flex-direction:column;gap:7px;">
          <div style="padding:8px 10px;background:#FEF3F2;border-radius:9px;">
            <strong>🚫 已识别沟通雷区词：</strong>${fam.triggers.join('、')}
          </div>
          <div style="padding:8px 10px;background:#ECF6F0;border-radius:9px;">
            <strong>🔑 已验证有效破冰触点：</strong>${fam.effectiveAnchors.join('、')}
          </div>
        </div>
      </div>

      <!-- 双家长共享档案与协同状态 (决策3) -->
      <div class="p-card soft-forest">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:13px;font-weight:800;">👨‍👩‍👦 父母双亲共育协同</span>
          <span class="pill wx">¥365家庭会员含双账号</span>
        </div>
        <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">
          主账号 <strong>${fam.primaryParent}</strong> 与协同账号 <strong>${fam.partnerParent}</strong> 共享孩子画像，各自独立倾诉记录互不可见，避免伴侣互相指责。
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#FFF;border-radius:9px;font-size:12px;">
          <span>最近一张《伴侣统一战线卡》</span>
          <strong style="color:var(--brand-forest);">${s.consensusAcked ? fam.partnerParent + '已确认配合' : '可随时在微信端转发'}</strong>
        </div>
      </div>

      <!-- 隐私与用户数据主权控制 -->
      <div class="p-card">
        <div style="font-size:12.5px;font-weight:800;margin-bottom:7px;">🔒 家庭隐私与数据可控权</div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;padding:6px 0;border-bottom:1px solid var(--border-warm);">
          <span>聊天截图语义提取后自动销毁原图</span>
          <button class="pill ${s.screenshotAutoClean ? 'wx' : 'amber'}" onclick="window.toggleAutoClean()">
            ${s.screenshotAutoClean ? '✓ 已开启保护' : '已暂停'}
          </button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;padding-top:8px;">
          <span>长期记忆上下文透明管理</span>
          <button style="color:var(--brand-amber);font-weight:700;" onclick="window.showToast('已打开家庭记忆明细列表，支持逐条删除或一键清空')">查看 / 清除记忆</button>
        </div>
      </div>

      <!-- 克制的需求触发式进阶服务（严守反骚扰红线） -->
      <div class="p-card" style="background:var(--bg-panel);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span class="pill gold">兴智体系进阶衔接 · 严禁崩溃期强推</span>
          <span style="font-size:10.5px;color:var(--text-muted);">CPS 协同</span>
        </div>
        <div style="font-size:12px;color:var(--text-secondary);">
          基于近期 3 次复盘，系统识别到你们在<strong>“规则交接与夫妻一致性”</strong>上有进阶成长空间，可按需了解兴智<strong>《传承营》教练型父母专题</strong>或预约真人导师 1v1 深度评估。
        </div>
      </div>
    `;
  } else if (s.appTab === 'report') {
    bodyHtml = `
      <!-- 彻底取代旧版“0%课程进度 / 0天连续打卡”的温暖关系周报 -->
      <div class="temp-meter">
        <div>
          <div style="font-size:11.5px;opacity:0.85;">本周家庭关系温度 (非考核指标)</div>
          <div class="temp-big">${s.relationshipTemp}°C <span style="font-size:13px;font-weight:600;background:rgba(255,255,255,0.2);padding:2px 8px;border-radius:99px;">↗ 较上周 +12°</span></div>
          <div style="font-size:11.5px;opacity:0.9;margin-top:4px;">火药味明显下降，孩子开始愿意接话了</div>
        </div>
        <div style="font-size:36px;">🌤️</div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
        <div class="p-card" style="text-align:center;padding:10px 6px;">
          <div style="font-size:20px;font-weight:800;color:var(--brand-forest);">${s.calmCountWeek} 次</div>
          <div style="font-size:11px;color:var(--text-muted);">忍住没吼稳住情绪</div>
        </div>
        <div class="p-card" style="text-align:center;padding:10px 6px;">
          <div style="font-size:20px;font-weight:800;color:var(--brand-amber);">15 分钟</div>
          <div style="font-size:11px;color:var(--text-muted);">冲突平均降温时长</div>
        </div>
        <div class="p-card" style="text-align:center;padding:10px 6px;">
          <div style="font-size:20px;font-weight:800;color:var(--brand-forest);">${s.consensusAcked ? 3 : 2} 次</div>
          <div style="font-size:11px;color:var(--text-muted);">爸妈统一战线配合</div>
        </div>
      </div>

      <div class="p-card">
        <div style="font-size:13px;font-weight:800;margin-bottom:8px;">🌱 本周真实改变高光时刻</div>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
          <div style="padding:9px 11px;background:#ECF6F0;border-radius:10px;">
            <strong>周三 22:30 · 守住敲门边界</strong><br>
            没有硬闯房间抢手机，改用温和微信留台阶，次日早晨${fam.childName}主动按时起床。
          </div>
          <div style="padding:9px 11px;background:var(--bg-panel);border-radius:10px;">
            <strong>周五 20:10 · 完成行前语音过招演练</strong><br>
            提前演练“共情+数字契约”话术，周末谈话未发生争吵。
          </div>
        </div>
        <button class="btn-secondary" style="width:100%;margin-top:11px;" onclick="window.showToast('已生成脱敏《家庭关系回暖周报长图》，支持分享至微信朋友圈（第二曲线口碑裂变引擎）')">
          📤 生成《家庭关系回暖周报卡》分享微信
        </button>
      </div>
    `;
  }

  return `
    <div class="phone-shell">
      <div class="ios-statusbar">
        <span>20:18</span>
        <div class="dynamic-island"></div>
        <span>5G 95%</span>
      </div>

      ${s.showPushBanner ? `
        <div class="push-banner" onclick="window.handlePushClick()">
          <span style="font-size:16px;">🔔</span>
          <div style="flex:1;">
            <div style="font-weight:700;">知行家 · 晚间谈话前定心锦囊 (原生强推送)</div>
            <div style="opacity:0.88;">距 20:30 与${fam.childName}聊约定还有 12 分钟，点此花 2 分钟语音预演开场白 →</div>
          </div>
          <span style="opacity:0.6;padding:0 4px;" onclick="event.stopPropagation();window.dismissPush()">✕</span>
        </div>
      ` : ''}

      <div class="phone-scroll">
        ${bodyHtml}
      </div>

      <nav class="phone-tabbar">
        <button class="tab-item ${s.appTab === 'workbench' ? 'active' : ''}" onclick="window.switchAppTab('workbench')">
          <span class="tab-ico">🎯</span>
          <span>实战与陪练</span>
        </button>
        <button class="tab-item ${s.appTab === 'family' ? 'active' : ''}" onclick="window.switchAppTab('family')">
          <span class="tab-ico">👨‍👩‍👦</span>
          <span>共育档案</span>
        </button>
        <button class="tab-item ${s.appTab === 'report' ? 'active' : ''}" onclick="window.switchAppTab('report')">
          <span class="tab-ico">🌤️</span>
          <span>关系周报</span>
        </button>
      </nav>
    </div>
  `;
};
