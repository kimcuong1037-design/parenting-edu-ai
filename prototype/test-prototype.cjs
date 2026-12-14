// 全链路交互回归测试：验证四视角渲染、9-18岁年龄边界、¥365微信支付闭环、伴侣共识卡、12次/月语音陪练额度锁死、回声岛授权翻译官与生命安全豁免危机接管
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// 构建极简无依赖浏览器 DOM 桩以在 Node 沙盒中 100% 验证所有渲染函数与跨端交互状态机
const elements = {};
function getEl(id) {
  if (!elements[id]) {
    elements[id] = {
      id,
      innerHTML: '',
      textContent: '',
      className: '',
      hidden: id === 'modal-backdrop',
      children: [],
      classList: {
        _set: new Set(),
        add(c) { this._set.add(c); },
        remove(c) { this._set.delete(c); },
        contains(c) { return this._set.has(c); },
        toggle(c, force) {
          if (force === undefined) {
            if (this._set.has(c)) this._set.delete(c); else this._set.add(c);
          } else if (force) {
            this._set.add(c);
          } else {
            this._set.delete(c);
          }
        }
      },
      addEventListener() {},
      appendChild(child) { this.children.push(child); }
    };
  }
  return elements[id];
}

global.window = global;
global.navigator = { clipboard: { writeText: () => Promise.resolve() } };
global.document = {
  getElementById: getEl,
  createElement() { return { className: '', textContent: '', remove() {} }; },
  addEventListener(ev, fn) { if (ev === 'DOMContentLoaded') global._onReady = fn; }
};

const dir = __dirname;
for (const file of ['icons.js', 'state.js', 'view-wechat.js', 'view-app-parent.js', 'view-app-teen.js', 'view-workbench.js', 'app.js']) {
  require(path.join(dir, file));
}

// 1. 初始化渲染测试（含纯净预览模式切换、换一换、避坑提示展开）
global._onReady();
assert.equal(window.STATE.perspective, 'wechat');
assert.ok(getEl('stage-center').innerHTML.includes('今天和子轩相处得怎么样'), '微信端首屏应正常渲染温暖迎宾');
assert.ok(getEl('stage-center').innerHTML.includes('30秒语音吐槽'), '底部低负担语音输入应存在');
assert.ok(getEl('stage-center').innerHTML.includes('assets/coach-avatar.jpg'), '定制松林绿伴侣插画应正确挂载');
window.toggleFocusMode();
assert.equal(window.STATE.focusMode, true);
window.toggleFocusMode();
assert.equal(window.STATE.focusMode, false);
window.cycleQuickPrompts();
assert.equal(window.STATE.wxPromptBatch, 1);
window.toggleWhyNotBad();
assert.equal(window.STATE.wxShowBadScript, true);

// 1.5 名师专属 AI Skill 动态切换与话术变化测试
window.selectExpertSkill('harvard_brain');
assert.equal(window.STATE.activeSkillId, 'harvard_brain');
assert.ok(getEl('stage-center').innerHTML.includes('青春期脑科学视角'), '切换哈佛脑科学 Skill 后应即时切换专家方法论共情框架');
assert.ok(getEl('stage-center').innerHTML.includes('多巴胺'), '切换哈佛脑科学 Skill 后应动态切换对应破冰话术');
window.purchaseSingleSkill('harvard_brain');
assert.ok(window.isSkillUnlocked('harvard_brain'), '单购 Skill 后应立即解锁');

// 1.8 常规更新公开课与微信群裂变分享测试
window.switchWxTab('openclass');
assert.ok(getEl('stage-center').innerHTML.includes('知行公开课'), '微信端应展示常规更新公开课板块');
window.shareOpenClassToWechat('oc_48');
assert.equal(window.STATE.sharedClassCount, 1);
window.closeModal();

// 2. 伴侣共识卡转发与点亮协同测试 (决策3)
window.switchWxTab('partner');
assert.ok(getEl('stage-center').innerHTML.includes('父母统一战线卡'));
window.sendConsensusToPartner();
assert.equal(window.STATE.consensusSent, true);
window.simulatePartnerAck();
assert.equal(window.STATE.consensusAcked, true);
assert.equal(window.STATE.relationshipTemp, 70);

// 3. 微信端双档家庭卡（¥365 标准卡 + ¥1,299 家庭 Pro）支付闭环测试
window.switchWxTab('vip');
window.selectVipPlan('year365');
window.openWechatPayModal();
assert.equal(getEl('modal-backdrop').hidden, false);
assert.ok(getEl('modal-card').innerHTML.includes('365.00'));
window.confirmWechatPayment('知行家 · 年度家庭标准会员 (双家长共享)', 'year365');
assert.equal(window.STATE.isMember, true);
assert.equal(window.STATE.memberTier, 'standard');
assert.equal(window.STATE.voiceQuotaTotal, 12);

// 体验升级家庭 Pro 尊享卡 (¥1,299/年)：语音升至 60次/月 + 全部名师 Skill 解锁 + 4人家庭席位
window.selectVipPlan('pro1299');
window.openWechatPayModal();
assert.ok(getEl('modal-card').innerHTML.includes('1,299.00'));
window.confirmWechatPayment('知行家 · 家庭 Pro 尊享年卡', 'pro1299');
assert.equal(window.STATE.memberTier, 'pro');
assert.equal(window.STATE.voiceQuotaTotal, 60);
assert.equal(window.STATE.maxFamilyMembers, 4);
assert.ok(window.isSkillUnlocked('peng_pospsych'), '开通家庭 Pro 后应自动解锁全部名师 Skill');
assert.equal(getEl('modal-backdrop').hidden, true);

// 4. 原生 App 家长端拟真语音陪练（Pro 60次/月额度扣减 + 名师 Skill 陪练耳语 + 工坊/公开课页）测试
window.switchPerspective('app-parent');
assert.ok(getEl('stage-center').innerHTML.includes('59 / 60 次'));
assert.ok(getEl('stage-center').innerHTML.includes('积极心理学 Skill 点评'), 'App 陪练耳语应融入当前挂载的名师 Skill 点评');
window.consumeOneVoiceQuota();
assert.equal(window.STATE.voiceQuotaLeft, 58);
assert.ok(getEl('stage-center').innerHTML.includes('58 / 60 次'));
window.switchAppTab('explore');
assert.ok(getEl('stage-center').innerHTML.includes('兴智专家 AI Skill 生态'));
window.setAppExploreSub('openclass');
assert.ok(getEl('stage-center').innerHTML.includes('每周二 / 五常规更新实战公开课'));
window.switchAppTab('workbench');

// 5. 30秒极简复盘与去考核化关系温度周报测试
window.setAppEntryMode('debrief');
window.submitVoiceDebrief();
assert.equal(window.STATE.relationshipTemp, 72);
window.switchAppTab('report');
assert.ok(getEl('stage-center').innerHTML.includes('72°C'));

// 6. 9-18 岁年龄兼容与 10 岁儿童孩子端准入保护边界测试 (决策2)
window.switchFamilySample('duoduo_10');
window.switchPerspective('app-parent');
assert.ok(getEl('stage-center').innerHTML.includes('朵朵'));
window.switchPerspective('app-teen');
assert.ok(getEl('stage-center').innerHTML.includes('暂不开放独立孩子端'), '10岁样本应在二期孩子端触发年龄准入保护提示');

// 7. 切回 14 岁青春期样本：测试授权表达翻译官跨端同步 + 《生命安全豁免条款》危机熔断至导师工作台 (决策4 & 6)
window.switchFamilySample('zixuan_14');
assert.ok(getEl('stage-center').innerHTML.includes('生命安全豁免明示'));
const prevCount = window.STATE.teenTranslatedList.length;
window.authorizeTranslateToParent();
assert.equal(window.STATE.teenTranslatedList.length, prevCount + 1);

// 触发自伤高危红线测试
window.triggerTeenCrisisTest();
assert.equal(window.STATE.crisisActive, true);
assert.ok(getEl('stage-center').innerHTML.includes('12356'), '危机熔断后必须置顶展示 12356 全国心理援助热线');

// 跳转至视角4导师工作台接管并核验 UE / CPS 结算看板
window.switchPerspective('workbench');
assert.ok(getEl('stage-center').innerHTML.includes('一级生命安全危机熔断工单'));
assert.ok(getEl('stage-center').innerHTML.includes('¥180/次'));
window.connectMentorNow();
assert.equal(window.STATE.mentorConnected, true);

window.switchWbTab('ue');
assert.ok(getEl('stage-center').innerHTML.includes('¥289.8 (79.4%)'));
assert.ok(getEl('stage-center').innerHTML.includes('¥872.3 (67.2%)'));
assert.ok(getEl('stage-center').innerHTML.includes('名师专属 AI Skill 分成'));

// 7.5 校验双档家庭卡(¥365+Pro¥1299)+名师Skill分润三年财务预测沙盘数值 100% 对齐
window.switchWbTab('forecast');
const baseFc = window.computeThreeYearForecast();
assert.equal(baseFc.years[0].nTotal, 16000, '基准Y1付费户数应为16,000');
assert.equal(baseFc.years[0].revTotalWan, 830.1, '基准Y1总营收应为830.1万');
assert.equal(baseFc.years[0].ebitdaWan, 59.1, '基准Y1引入Pro+Skill后应首年即盈利+59.1万');
assert.equal(baseFc.years[1].ebitdaWan, 515.8, '基准Y2经营净利应为+515.8万');
assert.equal(baseFc.years[2].revTotalWan, 3465.5, '基准Y3总营收应为3465.5万');
assert.equal(baseFc.years[2].ebitdaWan, 1096.4, '基准Y3经营净利应为+1096.4万');
assert.equal(baseFc.sumRev, '6312.6', '基准三年累计总营收应为6312.6万');
assert.equal(baseFc.sumEbitda, '1671.3', '基准三年累计经营净利应为+1671.3万');
assert.equal(baseFc.sumExpertRoyalty, '517.8', '基准三年实发名师Skill分润应为517.8万');
assert.equal(baseFc.groupNet, '3222.9', '基准三年集团合并净收益应为+3222.9万');

window.applyForecastPreset('cons');
const consFc = window.computeThreeYearForecast();
assert.equal(consFc.sumRev, '2293.0', '保守情景三年累计营收应为2293.0万');
assert.ok(Number(consFc.groupNet) > 300, '保守情景下集团合并依然净赚超300万');

window.applyForecastPreset('opt');
const optFc = window.computeThreeYearForecast();
assert.ok(Number(optFc.sumRev) > 14000, '乐观情景三年累计营收应破1.4亿');

window.updateForecastParam('fcProMixPct', 16);
assert.equal(window.STATE.fcPreset, 'custom');

// 8. 校验打包后的离线单文件 HTML 完整性（含插画 Base64 内联）
const bundledPath = path.resolve(dir, '..', '交付', '知行家-AI亲子实战伴侣-全链路交互原型.html');
const bundledHtml = fs.readFileSync(bundledPath, 'utf-8');
assert.ok(!bundledHtml.includes('<script src='), '离线单文件不应残留外部 script 引用');
assert.ok(!bundledHtml.includes('<link rel="stylesheet"'), '离线单文件不应残留外部 css 引用');
assert.ok(!bundledHtml.includes('assets/coach-avatar.jpg'), '离线单文件应已将伴侣插画内联为 Data URI');
assert.ok(bundledHtml.includes('data:image/jpeg;base64,'), '离线单文件应包含内联 Base64 插画');
assert.ok(bundledHtml.includes('生命安全豁免条款'), '离线单文件应包含完整业务逻辑');

console.log('ALL_8_END_TO_END_JOURNEYS_PASSED');
