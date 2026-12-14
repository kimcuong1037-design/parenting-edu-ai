/* 视角四：企业端客户运营与真人导师协同工作台（危机熔断接管 + 双档UE/名师Skill分润账本 + 三年营收预测动态沙盘） */

window.computeThreeYearForecast = function () {
  const s = window.STATE;
  const priceStd = 365.0;
  const pricePro = 1299.0;
  const priceSkill = 180.0;
  const aov = 3600.0;
  const cpsShare = 0.18;
  const privCac = 20.0; // ¥18 补贴母公司 + ¥2 触达
  const refCac = 25.0;
  const proRoyRate = 0.18;    // Pro 会员净收划拨 18% 进入名师 Skill 激励池（按调用占比季结）
  const skillRoyRate = 0.28;  // 单购名师 Skill 净收向合作专家分成 28%

  const histTotal = s.fcHistPoolWan * 10000;
  const histLeads = [Math.round(histTotal * 0.6), Math.round(histTotal * 0.4), 0];
  const flowAnnual = s.fcFlowAnnualWan * 10000;
  const flowLeads = [
    Math.round(flowAnnual * (2 / 3)),
    Math.round(flowAnnual),
    Math.round(flowAnnual * 1.041667)
  ];

  const histConv = Math.max(0.015, (s.fcPrivConvPct - 1.1) / 100);
  const flowConv = Math.max(0.02, (s.fcPrivConvPct + 0.9) / 100);

  const scale = s.fcPubScaleFactor;
  const pubPaidBase = [1500, 10000, 20000];
  const refBase = [700, 4000, 10000];
  const pubCacArr = s.fcPreset === 'cons' ? [250, 230, 210] : (s.fcPreset === 'opt' ? [220, 195, 180] : [240, 215, 195]);

  const vcStd = s.fcPreset === 'cons' ? 82.0 : (s.fcPreset === 'opt' ? 70.0 : 75.2);
  const vcPro = s.fcPreset === 'cons' ? 440.0 : (s.fcPreset === 'opt' ? 412.0 : 426.7);
  const crStd = s.fcPreset === 'cons' ? 15.0 : (s.fcPreset === 'opt' ? 13.0 : 14.0);
  const crPro = s.fcPreset === 'cons' ? 34.0 : (s.fcPreset === 'opt' ? 30.0 : 32.4);

  // 7人全资深 AI-Native 精锐团队（含产品总负责 GM ¥115万，首年 OPEX ¥510万）
  let opexArr = [5100000, 7500000, 10500000];
  if (scale <= 0.5) opexArr = [4500000, 5300000, 6100000];
  else if (scale >= 1.5) opexArr = [5500000, 8900000, 14100000];

  const p0 = Math.max(0, Math.min(0.45, (s.fcProMixPct || 12) / 100));
  const proStep = s.fcPreset === 'cons' ? 0.02 : (s.fcPreset === 'opt' ? 0.06 : 0.04);
  const proMixArr = [p0, Math.min(0.45, p0 + proStep), Math.min(0.50, p0 + proStep * 2)];
  const skillAttachArr = s.fcPreset === 'cons'
    ? [0.06, 0.08, 0.10]
    : (s.fcPreset === 'opt' ? [0.15, 0.20, 0.25] : [0.10, 0.14, 0.18]);

  const r1 = s.fcRenewalPct / 100;
  const r2 = Math.min(0.75, r1 + 0.16);
  const cpsConv = s.fcCpsConvPct / 100;

  const cohorts = [];
  const years = [];

  for (let i = 0; i < 3; i++) {
    const nHist = Math.round(histLeads[i] * histConv);
    const nFlow = Math.round(flowLeads[i] * flowConv);
    const nPriv = nHist + nFlow;
    const nPub = Math.round(pubPaidBase[i] * scale);
    const nRef = Math.round(refBase[i] * scale);
    const nNew = nPriv + nPub + nRef;

    let nRenew = 0;
    if (i === 1) {
      nRenew = Math.round(cohorts[0] * r1);
      cohorts[0] = nRenew;
    } else if (i === 2) {
      const fromY1 = Math.round(cohorts[0] * r2);
      const fromY2 = Math.round(cohorts[1] * r1);
      nRenew = fromY1 + fromY2;
      cohorts[0] = fromY1;
      cohorts[1] = fromY2;
    }
    cohorts.push(nNew);

    const nTotal = nNew + nRenew;
    const nPro = Math.round(nTotal * proMixArr[i]);
    const nStd = nTotal - nPro;
    const nSkillBuyers = Math.round(nStd * skillAttachArr[i]);

    const revStd = nStd * priceStd;
    const revPro = nPro * pricePro;
    const revSkill = nSkillBuyers * priceSkill;
    const upsellOrders = Math.round(nTotal * cpsConv);
    const motherGmv = upsellOrders * aov;
    const revCps = Math.round(motherGmv * cpsShare);
    const revTotal = revStd + revPro + revSkill + revCps;

    const expertRoyalty = Math.round(revPro * proRoyRate + revSkill * skillRoyRate);
    const vcTotal = Math.round(nStd * vcStd + nPro * vcPro + nSkillBuyers * (priceSkill * skillRoyRate + 5.6));
    const gp = revTotal - vcTotal;
    const gmPct = revTotal > 0 ? (gp / revTotal * 100) : 0;

    const cacTotal = nPriv * privCac + nPub * pubCacArr[i] + nRef * refCac;
    const contrib = gp - cacTotal;
    const opex = opexArr[i];
    const ebitda = contrib - opex;
    const ebitdaPct = revTotal > 0 ? (ebitda / revTotal * 100) : 0;

    const motherNetCourse = motherGmv - revCps;
    const motherSubsidy = nPriv * 18.0;
    const motherMentorFee = Math.round(nStd * crStd + nPro * crPro);
    const motherCashIn = motherNetCourse + motherSubsidy + motherMentorFee;
    const blendedArpu = nTotal > 0 ? Math.round((revStd + revPro + revSkill) / nTotal) : 365;

    years.push({
      label: `第 ${i + 1} 年 (Y${i + 1})`,
      nPriv,
      nPubRef: nPub + nRef,
      nNew,
      nRenew,
      nTotal,
      nStd,
      nPro,
      proPct: Math.round(proMixArr[i] * 100),
      nSkillBuyers,
      blendedArpu,
      upsellOrders,
      revSubWan: ((revStd + revPro + revSkill) / 10000).toFixed(1),
      revCpsWan: (revCps / 10000).toFixed(1),
      revTotalWan: +(revTotal / 10000).toFixed(1),
      expertRoyaltyWan: +(expertRoyalty / 10000).toFixed(1),
      vcWan: (vcTotal / 10000).toFixed(1),
      gpWan: (gp / 10000).toFixed(1),
      gmPct: gmPct.toFixed(1),
      cacWan: (cacTotal / 10000).toFixed(1),
      opexWan: (opex / 10000).toFixed(1),
      ebitdaWan: +(ebitda / 10000).toFixed(1),
      ebitdaPct: ebitdaPct.toFixed(1),
      motherGmvWan: +(motherGmv / 10000).toFixed(1),
      motherCashWan: +(motherCashIn / 10000).toFixed(1)
    });
  }

  const sumRev = years.reduce((a, b) => a + b.revTotalWan, 0).toFixed(1);
  const sumEbitda = years.reduce((a, b) => a + b.ebitdaWan, 0).toFixed(1);
  const sumMotherCash = years.reduce((a, b) => a + b.motherCashWan, 0).toFixed(1);
  const sumMotherGmv = years.reduce((a, b) => a + b.motherGmvWan, 0).toFixed(1);
  const sumExpertRoyalty = years.reduce((a, b) => a + b.expertRoyaltyWan, 0).toFixed(1);
  const groupNet = (Number(sumEbitda) + Number(sumMotherCash)).toFixed(1);

  // 首年盈亏平衡付费家庭门槛（基于首年综合 ARPU 与毛利贡献）
  const y1UnitContrib = years[0].nTotal > 0
    ? ((Number(years[0].gpWan) - Number(years[0].cacWan)) * 10000) / years[0].nTotal
    : 350;
  const breakevenUsers = Math.max(5000, Math.round(opexArr[0] / Math.max(180, y1UnitContrib)));

  return {
    years,
    sumRev,
    sumEbitda,
    sumMotherCash,
    sumMotherGmv,
    sumExpertRoyalty,
    groupNet,
    breakevenUsers
  };
};

window.renderWorkbenchView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const ico = window.ICO;
  const fc = window.computeThreeYearForecast();
  const maxBarVal = Math.max(3600, ...fc.years.map(y => y.revTotalWan));

  return `
    <div class="workbench-shell">
      <div class="wb-header">
        <div>
          <div style="display:flex;align-items:center;gap:9px;">
            <h2 style="font-size:17px;font-weight:800;letter-spacing:-0.01em;">知行家 · 企业客户运营、名师 Skill 分润与财务沙盘中台</h2>
            <span class="vip-gold-badge">NewCo 独立核算</span>
          </div>
          <p style="font-size:12px;color:rgba(247,244,237,0.72);margin-top:3px;">
            前台 AI + 名师专属 Skill 承接高频陪伴 · 公开课微信群裂变拉新 · 后台导师接管危机与高阶转化 · 双档 UE 与三年损益推演
          </p>
        </div>
        <div class="wb-subnav">
          <button class="wb-tab ${s.wbTab === 'crisis' ? 'active' : ''}" onclick="window.switchWbTab('crisis')">
            ${ico.svg('shield', 14)}
            <span>导师危机接管台 ${s.crisisActive ? '● 紧急' : ''}</span>
          </button>
          <button class="wb-tab ${s.wbTab === 'ue' ? 'active' : ''}" onclick="window.switchWbTab('ue')">
            ${ico.svg('layers', 14)}
            <span>双档 UE 与四方分润账本</span>
          </button>
          <button class="wb-tab ${s.wbTab === 'forecast' ? 'active' : ''}" onclick="window.switchWbTab('forecast')">
            ${ico.svg('chart', 14)}
            <span>三年营收预测沙盘</span>
          </button>
        </div>
      </div>

      <div class="wb-body">
        ${s.wbTab === 'crisis' ? `
          <div class="wb-grid-2">
            <!-- 左侧：危机熔断实时工单详情 -->
            <div class="p-card ${s.crisisActive ? 'crisis-card' : ''}" style="padding:18px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="pill red">
                    ${s.crisisActive ? '🔴 实时触发 · 一级生命安全危机熔断工单' : '🟠 演练工单样本 · 高敏厌学/自伤预警 SOP'}
                  </span>
                  <span style="font-size:12px;color:var(--text-muted);">工单号 #XZ-20261214-09</span>
                </div>
                ${!s.crisisActive ? `
                  <button class="btn-secondary" style="font-size:11.5px;padding:5px 10px;" onclick="window.triggerTeenCrisisTest()">
                    ⚡ 模拟实时触发一级熔断报警
                  </button>
                ` : ''}
              </div>

              <h3 style="font-size:16px;font-weight:800;margin-bottom:8px;">
                家庭档案：${fam.primaryParent} / ${fam.partnerParent} 家庭（孩子：${fam.childName} · ${fam.childAge}岁${fam.grade}）
              </h3>

              <div style="padding:10px 12px;background:#FFF;border:1px solid var(--border-warm);border-radius:10px;font-size:12px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div>
                  <strong>🛡️ 危机救援权益核验：</strong>已启用家庭会员<strong>「免费真人导师 30 分钟危机应急稳态连线」</strong>（标准卡 1次/年 · Pro 2次/年 · 严禁危机期弹卖课）
                </div>
                <span class="pill gold">内部结算：NewCo → 兴智导师部 ¥180/次</span>
              </div>

              <div style="padding:12px 14px;background:#FFF;border:1px solid var(--border-warm);border-radius:11px;margin-bottom:12px;font-size:12.5px;">
                <div style="font-weight:700;color:var(--crisis-red);margin-bottom:5px;">
                  🚨 熔断触发源与风险识别摘要：
                </div>
                <p style="margin-bottom:8px;color:var(--text-primary);">
                  ${s.crisisActive
                    ? `来源：<strong>${s.crisisSource}</strong><br>风险触发记录：${s.crisisRawTrigger}`
                    : '来源：孩子端/家长端高敏语义实时拦截引擎（识别到极端自我否定与轻生高危信号，普通 AI 对话已毫秒级熔断并同步展示 12356 公益心理热线）。'}
                </p>
                <div style="padding:8px 10px;background:var(--bg-subtle);border-radius:8px;font-size:11.5px;color:var(--text-secondary);">
                  🔒 <strong>隐私防火墙审计日志：</strong>仅因触发《生命安全豁免条款》向导师解锁本次危机上下文与家庭结构化画像；青少年历史非危机日常树洞原话仍处于加密物理隔离状态，不可调阅。
                </div>
              </div>

              <div style="padding:12px 14px;background:var(--bg-panel);border-radius:11px;font-size:12.5px;margin-bottom:14px;">
                <div style="font-weight:700;color:var(--brand-forest);margin-bottom:6px;">
                  📋 AI 自动提炼 · 家庭近期冲突脉络摘要（免导师重复盘问 20 分钟背景）
                </div>
                <ul style="padding-left:18px;display:flex;flex-direction:column;gap:4px;color:var(--text-secondary);">
                  <li><strong>核心高频冲突：</strong>${fam.coreTags.join('、')}</li>
                  <li><strong>常用专家 Skill：</strong>${window.getActiveSkill().name}</li>
                  <li><strong>近期积极进展：</strong>母亲已完成 ${s.debriefSubmittedCount} 次实战复盘，本周稳住情绪 ${s.calmCountWeek} 次，双亲共识卡${s.consensusAcked ? '已确认配合' : '待伴侣确认'}</li>
                </ul>
              </div>

              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn-primary" style="flex:1;background:${s.mentorConnected ? 'var(--brand-forest)' : 'var(--crisis-red)'};" onclick="window.connectMentorNow()">
                  ${s.mentorConnected
                    ? '✅ 兴智资深导师（国家二级心理师）已接入应急连线 & 监护人安全预警已送达'
                    : '📞 导师立即接入 30 分钟免费应急连线 + 发送监护人安全守护指引'}
                </button>
              </div>
            </div>

            <!-- 右侧：人机协同 SOP 与非危机进阶派单队列 -->
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="p-card">
                <h4 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">🧭 危机强制接管四步标准 SOP</h4>
                <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
                  <div style="padding:8px 10px;background:#ECF6F0;border-radius:8px;">
                    <strong>1. 毫秒级熔断说教：</strong>停止大模型与名师 Skill 自由生成，置顶 12356 全国心理援助热线与温暖安抚文案。
                  </div>
                  <div style="padding:8px 10px;background:#ECF6F0;border-radius:8px;">
                    <strong>2. 法定监护人安全预警：</strong>依据《生命安全豁免条款》，向绑定父母发送去指责化的《24小时物理陪伴与安全守护清单》。
                  </div>
                  <div style="padding:8px 10px;background:#ECF6F0;border-radius:8px;">
                    <strong>3. 导师 30 分钟稳态介入：</strong>优先稳定父母恐慌情绪，评估是否需转介专科医疗机构（严守非医疗诊断边界）。
                  </div>
                  <div style="padding:8px 10px;background:var(--bg-panel);border-radius:8px;">
                    <strong>4. 后续跟进分流：</strong>危机解除后回归日常温度陪伴；若需长期深度辅导，经用户主动申请转入高阶个案服务。
                  </div>
                </div>
              </div>

              <div class="p-card soft-forest">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <h4 style="font-size:13.5px;font-weight:800;">📈 温和进阶协同队列（严禁崩溃期推课）</h4>
                  <span class="pill forest">CPS 分成 18%</span>
                </div>
                <p style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">
                  仅筛选<strong>连续完成 ≥3 次复盘、情绪平稳且主动点击了解体系课</strong>的高意向家庭推送母公司原归属顾问：
                </p>
                <div style="font-size:12px;padding:9px 10px;background:#FFF;border-radius:9px;border:1px solid var(--border-warm);">
                  <div><strong>赵妈妈（13岁初一 · 家庭 Pro 会员第 42 天）</strong> · 连续复盘 9 次</div>
                  <div style="color:var(--text-secondary);margin-top:2px;">匹配方向：兴智《传承营》教练型父母进阶 · 预计成交 ¥3,980（NewCo CPS 归因 ¥716）</div>
                </div>
              </div>
            </div>
          </div>
        ` : (s.wbTab === 'ue' ? `
          <!-- 子页2：双档家庭卡 UE 与四方透明分润账本 -->
          <div class="wb-kpi-row">
            <div class="kpi-card">
              <div class="k-label">标准家庭年卡 (¥365) 毛利</div>
              <div class="k-val">¥289.8 <span style="font-size:13px;color:var(--brand-forest);">(79.4%)</span></div>
              <div class="k-sub">12次/月语音 · 微信0.6%闭环省苹果税</div>
            </div>
            <div class="kpi-card" style="background:#FDF8EA;border-color:rgba(194,145,64,0.35);">
              <div class="k-label" style="color:#7A5114;">家庭 Pro 尊享卡 (¥1,299) 毛利</div>
              <div class="k-val" style="color:#7A5114;">¥872.3 <span style="font-size:13px;">(67.2%)</span></div>
              <div class="k-sub" style="color:#8C6324;">已扣 18% 名师分润池 · 单客毛利额 = 标准卡 3.0×</div>
            </div>
            <div class="kpi-card">
              <div class="k-label">单购名师 Skill (均价 ¥180)</div>
              <div class="k-val">¥124.0 <span style="font-size:13px;color:var(--brand-forest);">(68.9%)</span></div>
              <div class="k-sub">28% 实时归属合作专家（¥50.4/单）</div>
            </div>
            <div class="kpi-card">
              <div class="k-label">基准大盘综合 ARPU (Y1→Y3)</div>
              <div class="k-val">¥493 → ¥578</div>
              <div class="k-sub">较单一 ¥365 模型客单价提升 +35%~58%</div>
            </div>
          </div>

          <div class="wb-grid-2">
            <div class="p-card">
              <h4 style="font-size:14px;font-weight:800;margin-bottom:10px;">💰 双档家庭卡 + 单购名师 Skill 实盘 UE 对照表</h4>
              <table class="ue-table">
                <thead>
                  <tr>
                    <th>单家庭首年核算科目</th>
                    <th>标准年卡 (¥365)</th>
                    <th>家庭 Pro (¥1,299)</th>
                    <th>单购 Skill (¥180)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>年度实收现金 (Billings)</strong></td>
                    <td><strong>¥365.0</strong></td>
                    <td><strong style="color:#855712;">¥1,299.0</strong></td>
                    <td><strong>¥180.0</strong></td>
                  </tr>
                  <tr>
                    <td>├─ AI 算力与实时语音成本</td>
                    <td>¥41.0 (12次/月)</td>
                    <td>¥115.0 (60次/月)</td>
                    <td>¥4.5 (增量路由)</td>
                  </tr>
                  <tr>
                    <td>├─ <strong>名师专属 Skill 分润池</strong></td>
                    <td>—</td>
                    <td><strong style="color:#855712;">¥233.8 (18%池)</strong></td>
                    <td><strong style="color:#855712;">¥50.4 (28%)</strong></td>
                  </tr>
                  <tr>
                    <td>├─ 支付综合渠道费 (微信主力)</td>
                    <td>¥4.2 (1.1%)</td>
                    <td>¥19.5 (1.5%)</td>
                    <td>¥1.1 (0.6%)</td>
                  </tr>
                  <tr>
                    <td>├─ 危机真人导师兜底准备金</td>
                    <td>¥14.0 (1次/年)</td>
                    <td>¥32.4 (2次/年)</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>└─ 云存储、长记忆与公开课 CDN</td>
                    <td>¥16.0</td>
                    <td>¥26.0</td>
                    <td>—</td>
                  </tr>
                  <tr style="background:var(--brand-forest-soft);">
                    <td><strong>获客前服务净毛利 (毛利率)</strong></td>
                    <td><strong style="color:var(--brand-forest);">¥289.8 (79.4%)</strong></td>
                    <td><strong style="color:#7A5114;">¥872.3 (67.2%)</strong></td>
                    <td><strong style="color:var(--brand-forest);">¥124.0 (68.9%)</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="p-card">
              <h4 style="font-size:14px;font-weight:800;margin-bottom:10px;">🤝 四方透明结算账本（兴智母体 ↔ NewCo ↔ 合作专家）</h4>
              <div style="display:flex;flex-direction:column;gap:9px;font-size:12px;">
                <div style="padding:9px 12px;background:var(--bg-panel);border-radius:10px;border-left:3px solid var(--brand-forest);">
                  <strong>1. 存量流量激活补贴（NewCo → 兴智私域 ¥18/单）</strong>
                  <p style="color:var(--text-secondary);margin-top:2px;">
                    体验课后满 14–30 天未成交高阶课线索自动划入激活池；成交标准卡或 Pro 卡均补贴原私域 <strong>¥18/单</strong>，后续高阶进阶优先派回原顾问。
                  </p>
                </div>
                <div style="padding:9px 12px;background:var(--bg-panel);border-radius:10px;border-left:3px solid var(--brand-amber);">
                  <strong>2. 高阶营课与真人个案 CPS（兴智交付 → NewCo 18%）</strong>
                  <p style="color:var(--text-secondary);margin-top:2px;">
                    年均 3%–5% 活跃会员自然进阶《明心营》《传承营》《幸福营》，按净收结算 <strong>18% CPS 佣金</strong>，母体零新增买量净得 82% 课收。
                  </p>
                </div>
                <div style="padding:9px 12px;background:#FDF8EA;border-radius:10px;border-left:3px solid #C29140;">
                  <strong>3. 名师专属 AI Skill 分成（NewCo → 合作心理学专家）</strong>
                  <p style="color:#654819;margin-top:2px;">
                    单购 Skill 向对应专家/课题组分成 <strong>25%–28%</strong>；Pro 会员实收划拨 <strong>18% 设立名师激励池</strong>，按季度依据各 Skill 有效调用占比透明结算，把顶尖学者变成长期合伙人。
                  </p>
                </div>
                <div style="padding:9px 12px;background:var(--bg-panel);border-radius:10px;border-left:3px solid var(--crisis-red);">
                  <strong>4. 危机真人导师兜底工时（NewCo → 兴智导师部 ¥180/次）</strong>
                  <p style="color:var(--text-secondary);margin-top:2px;">
                    标准卡 1 次/年、Pro 卡 2 次/年免费 30 分钟导师应急连线，按 ¥180/次内部价月结，严守生命安全合规红线。
                  </p>
                </div>
              </div>
            </div>
          </div>
        ` : `
          <!-- 子页3：三年营收与损益动态测算沙盘（双档家庭卡 + 名师 Skill 生态升级版） -->
          <div class="wb-kpi-row">
            <div class="kpi-card">
              <div class="k-label">三年 NewCo 累计签约总营收</div>
              <div class="k-val" style="color:var(--brand-forest);">¥${fc.sumRev} 万</div>
              <div class="k-sub">Y1 ¥${fc.years[0].revTotalWan}万 → Y3 ¥${fc.years[2].revTotalWan}万 · ARPU ¥${fc.years[0].blendedArpu}→¥${fc.years[2].blendedArpu}</div>
            </div>
            <div class="kpi-card">
              <div class="k-label">三年 NewCo 累计经营净利润</div>
              <div class="k-val" style="color:${Number(fc.sumEbitda) >= 0 ? 'var(--brand-forest)' : 'var(--crisis-red)'};">${Number(fc.sumEbitda) >= 0 ? '+' : ''}¥${fc.sumEbitda} 万</div>
              <div class="k-sub">首年OPEX ¥510万（含GM ¥115万）· 种子启动金基准 ¥500万</div>
            </div>
            <div class="kpi-card" style="background:#FDF8EA;border-color:rgba(194,145,64,0.35);">
              <div class="k-label" style="color:#7A5114;">三年实发名师 Skill 分润池</div>
              <div class="k-val" style="color:#855712;">¥${fc.sumExpertRoyalty} 万</div>
              <div class="k-sub" style="color:#8C6324;">单购 28% + Pro 池 18% 按调用透明归属合作专家</div>
            </div>
            <div class="kpi-card" style="background:var(--brand-amber-soft);border-color:#F2D2C2;">
              <div class="k-label" style="color:#7C3A16;">集团合并三年净收益 (含反哺母体)</div>
              <div class="k-val" style="color:var(--brand-amber);">${Number(fc.groupNet) >= 0 ? '+' : ''}¥${fc.groupNet} 万</div>
              <div class="k-sub" style="color:#7C3A16;">反哺母体净现金 +¥${fc.sumMotherCash}万（GMV ¥${fc.sumMotherGmv}万）</div>
            </div>
          </div>

          <div class="wb-grid-2" style="grid-template-columns: 0.85fr 1.15fr;">
            <!-- 左侧：情景一键切换 + 6项核心商业假设滑块 -->
            <div class="p-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
                <h4 style="font-size:14px;font-weight:800;">🎛️ 核心增长与 Pro/Skill 商业沙盘</h4>
                <div style="display:flex;gap:5px;">
                  <button class="pill ${s.fcPreset === 'cons' ? 'forest' : ''}" style="border:1px solid var(--border-warm);padding:4px 9px;" onclick="window.applyForecastPreset('cons')">保守底线</button>
                  <button class="pill ${s.fcPreset === 'base' ? 'forest' : ''}" style="border:1px solid var(--border-warm);padding:4px 9px;" onclick="window.applyForecastPreset('base')">基准规划</button>
                  <button class="pill ${s.fcPreset === 'opt' ? 'forest' : ''}" style="border:1px solid var(--border-warm);padding:4px 9px;" onclick="window.applyForecastPreset('opt')">乐观爆发</button>
                </div>
              </div>

              <div style="display:flex;flex-direction:column;gap:10px;font-size:12px;">
                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
                    <span>1. 母公司历史可触达沉没池 (分两年盘活)</span>
                    <strong style="color:var(--brand-forest);">${s.fcHistPoolWan} 万户</strong>
                  </div>
                  <input type="range" min="8" max="40" step="2" value="${s.fcHistPoolWan}" style="width:100%;accent-color:var(--brand-forest);" oninput="window.updateForecastParam('fcHistPoolWan', this.value)">
                </div>

                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
                    <span>2. 母公司月新增未转化流转池 (年化规模)</span>
                    <strong style="color:var(--brand-forest);">${s.fcFlowAnnualWan} 万户/年</strong>
                  </div>
                  <input type="range" min="6" max="30" step="1.2" value="${s.fcFlowAnnualWan}" style="width:100%;accent-color:var(--brand-forest);" oninput="window.updateForecastParam('fcFlowAnnualWan', this.value)">
                </div>

                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
                    <span>3. 私域微信端加权付费转化率</span>
                    <strong style="color:var(--brand-forest);">${s.fcPrivConvPct}%</strong>
                  </div>
                  <input type="range" min="3.0" max="11.0" step="0.2" value="${s.fcPrivConvPct}" style="width:100%;accent-color:var(--brand-forest);" oninput="window.updateForecastParam('fcPrivConvPct', this.value)">
                </div>

                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
                    <span>4. 首年家庭 Pro (¥1,299) 渗透率 (逐年爬坡)</span>
                    <strong style="color:#855712;">${s.fcProMixPct}% → ${fc.years[2].proPct}%</strong>
                  </div>
                  <input type="range" min="0" max="30" step="2" value="${s.fcProMixPct}" style="width:100%;accent-color:#C29140;" oninput="window.updateForecastParam('fcProMixPct', this.value)">
                </div>

                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
                    <span>5. 首年到期会员续费率 (公开课+Skill强粘性)</span>
                    <strong style="color:var(--brand-forest);">${s.fcRenewalPct}%</strong>
                  </div>
                  <input type="range" min="25" max="60" step="1" value="${s.fcRenewalPct}" style="width:100%;accent-color:var(--brand-forest);" oninput="window.updateForecastParam('fcRenewalPct', this.value)">
                </div>

                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
                    <span>6. 高阶课年进阶率 (AOV ¥3600 · CPS 18%)</span>
                    <strong style="color:var(--brand-amber);">${s.fcCpsConvPct}%</strong>
                  </div>
                  <input type="range" min="1.5" max="7.5" step="0.5" value="${s.fcCpsConvPct}" style="width:100%;accent-color:var(--brand-amber);" oninput="window.updateForecastParam('fcCpsConvPct', this.value)">
                </div>
              </div>

              <div style="margin-top:11px;padding:9px 11px;background:var(--bg-subtle);border-radius:10px;font-size:11.4px;color:var(--text-secondary);line-height:1.52;">
                💡 <strong>双档 Pro + 名师 Skill 商业跃升：</strong>仅需 12%→20% 家庭选配 ¥1,299 Pro 卡，基准情景<strong>首年即全年盈利 +¥59.1 万</strong>（Y1-Q3转正），三年集团合并净赚 <strong>+¥3,223 万（6.45x ROI）</strong>；即使最保守底线，集团合并仍稳赚 <strong>+¥304 万</strong>！
              </div>
            </div>

            <!-- 右侧：三年可视化柱状对比 + 动态损益表 -->
            <div class="p-card">
              <h4 style="font-size:14px;font-weight:800;margin-bottom:10px;">📊 三年签约营收、经营净利与反哺母公司收益推演 (单位：万元)</h4>

              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:12px 14px;background:var(--bg-panel);border-radius:12px;margin-bottom:12px;">
                ${fc.years.map(y => {
                  const revH = Math.max(8, Math.round((y.revTotalWan / maxBarVal) * 108));
                  const profH = Math.max(5, Math.round((Math.abs(y.ebitdaWan) / maxBarVal) * 108));
                  const mCashH = Math.max(6, Math.round((y.motherCashWan / maxBarVal) * 108));
                  return `
                    <div style="display:flex;flex-direction:column;align-items:center;">
                      <div style="height:120px;display:flex;align-items:flex-end;gap:8px;padding-bottom:6px;border-bottom:1px solid var(--border-strong);width:100%;justify-content:center;">
                        <div style="display:flex;flex-direction:column;align-items:center;">
                          <span style="font-size:10px;font-weight:700;color:var(--brand-forest);">${y.revTotalWan}</span>
                          <div style="width:22px;height:${revH}px;background:var(--brand-forest);border-radius:5px 5px 0 0;" title="NewCo总营收"></div>
                        </div>
                        <div style="display:flex;flex-direction:column;align-items:center;">
                          <span style="font-size:10px;font-weight:700;color:${y.ebitdaWan >= 0 ? '#059649' : 'var(--crisis-red)'};">${y.ebitdaWan >= 0 ? '+' : ''}${y.ebitdaWan}</span>
                          <div style="width:22px;height:${profH}px;background:${y.ebitdaWan >= 0 ? '#10B981' : 'var(--crisis-red)'};border-radius:5px 5px 0 0;" title="NewCo经营净利"></div>
                        </div>
                        <div style="display:flex;flex-direction:column;align-items:center;">
                          <span style="font-size:10px;font-weight:700;color:var(--brand-amber);">${y.motherCashWan}</span>
                          <div style="width:22px;height:${mCashH}px;background:var(--brand-amber);border-radius:5px 5px 0 0;" title="反哺母公司净现金"></div>
                        </div>
                      </div>
                      <div style="font-size:12px;font-weight:700;margin-top:6px;">${y.label}</div>
                      <div style="font-size:10.5px;color:var(--text-muted);">${y.nTotal.toLocaleString()}户 (Pro ${y.proPct}%)</div>
                    </div>
                  `;
                }).join('')}
              </div>

              <div style="display:flex;justify-content:center;gap:16px;font-size:11px;color:var(--text-secondary);margin-bottom:11px;">
                <span><i style="display:inline-block;width:10px;height:10px;background:var(--brand-forest);border-radius:2px;margin-right:4px;"></i>NewCo总营收</span>
                <span><i style="display:inline-block;width:10px;height:10px;background:#10B981;border-radius:2px;margin-right:4px;"></i>NewCo经营净利</span>
                <span><i style="display:inline-block;width:10px;height:10px;background:var(--brand-amber);border-radius:2px;margin-right:4px;"></i>反哺母体净现金</span>
              </div>

              <table class="ue-table" style="font-size:11.3px;">
                <thead>
                  <tr>
                    <th>核心损益科目</th>
                    <th>第 1 年 (Y1)</th>
                    <th>第 2 年 (Y2)</th>
                    <th>第 3 年 (Y3)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>付费家庭数</strong> (Pro 户 / ARPU)</td>
                    <td><strong>${fc.years[0].nTotal.toLocaleString()}</strong> (${fc.years[0].nPro.toLocaleString()} / ¥${fc.years[0].blendedArpu})</td>
                    <td><strong>${fc.years[1].nTotal.toLocaleString()}</strong> (${fc.years[1].nPro.toLocaleString()} / ¥${fc.years[1].blendedArpu})</td>
                    <td><strong>${fc.years[2].nTotal.toLocaleString()}</strong> (${fc.years[2].nPro.toLocaleString()} / ¥${fc.years[2].blendedArpu})</td>
                  </tr>
                  <tr>
                    <td><strong>NewCo 签约总营收</strong> (双档+Skill+CPS)</td>
                    <td><strong>¥${fc.years[0].revTotalWan} 万</strong></td>
                    <td><strong>¥${fc.years[1].revTotalWan} 万</strong></td>
                    <td><strong>¥${fc.years[2].revTotalWan} 万</strong></td>
                  </tr>
                  <tr>
                    <td>├─ 实发合作专家 Skill 分润池</td>
                    <td>¥${fc.years[0].expertRoyaltyWan} 万</td>
                    <td>¥${fc.years[1].expertRoyaltyWan} 万</td>
                    <td>¥${fc.years[2].expertRoyaltyWan} 万</td>
                  </tr>
                  <tr>
                    <td>├─ 扣分润与算力后综合毛利</td>
                    <td>¥${fc.years[0].gpWan}万 (${fc.years[0].gmPct}%)</td>
                    <td>¥${fc.years[1].gpWan}万 (${fc.years[1].gmPct}%)</td>
                    <td>¥${fc.years[2].gpWan}万 (${fc.years[2].gmPct}%)</td>
                  </tr>
                  <tr>
                    <td>├─ 获客费 + 全资深团队 OPEX</td>
                    <td>¥${fc.years[0].cacWan}万 + ¥${fc.years[0].opexWan}万</td>
                    <td>¥${fc.years[1].cacWan}万 + ¥${fc.years[1].opexWan}万</td>
                    <td>¥${fc.years[2].cacWan}万 + ¥${fc.years[2].opexWan}万</td>
                  </tr>
                  <tr style="background:var(--brand-forest-soft);">
                    <td><strong>NewCo 经营净利润 (EBITDA)</strong></td>
                    <td><strong style="color:${fc.years[0].ebitdaWan >= 0 ? 'var(--brand-forest)' : 'var(--crisis-red)'};">${fc.years[0].ebitdaWan >= 0 ? '+' : ''}¥${fc.years[0].ebitdaWan} 万 (${fc.years[0].ebitdaPct}%)</strong></td>
                    <td><strong style="color:${fc.years[1].ebitdaWan >= 0 ? 'var(--brand-forest)' : 'var(--crisis-red)'};">${fc.years[1].ebitdaWan >= 0 ? '+' : ''}¥${fc.years[1].ebitdaWan} 万 (${fc.years[1].ebitdaPct}%)</strong></td>
                    <td><strong style="color:${fc.years[2].ebitdaWan >= 0 ? 'var(--brand-forest)' : 'var(--crisis-red)'};">${fc.years[2].ebitdaWan >= 0 ? '+' : ''}¥${fc.years[2].ebitdaWan} 万 (${fc.years[2].ebitdaPct}%)</strong></td>
                  </tr>
                  <tr style="background:var(--brand-amber-soft);">
                    <td><strong>反哺兴智母体净现金回流</strong></td>
                    <td><strong style="color:var(--brand-amber);">+¥${fc.years[0].motherCashWan} 万</strong></td>
                    <td><strong style="color:var(--brand-amber);">+¥${fc.years[1].motherCashWan} 万</strong></td>
                    <td><strong style="color:var(--brand-amber);">+¥${fc.years[2].motherCashWan} 万</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        `)}
      </div>
    </div>
  `;
};
