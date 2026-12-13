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

// 2. 伴侣共识卡转发与点亮协同测试 (决策3)
window.switchWxTab('partner');
assert.ok(getEl('stage-center').innerHTML.includes('父母统一战线卡'));
window.sendConsensusToPartner();
assert.equal(window.STATE.consensusSent, true);
window.simulatePartnerAck();
assert.equal(window.STATE.consensusAcked, true);
assert.equal(window.STATE.relationshipTemp, 70);

// 3. 微信端 ¥365 支付闭环测试 (决策1)
window.switchWxTab('vip');
window.openWechatPayModal();
assert.equal(getEl('modal-backdrop').hidden, false);
assert.ok(getEl('modal-card').innerHTML.includes('365.00'));
window.confirmWechatPayment('知行家 · 年度家庭会员 (双家长共享)');
assert.equal(window.STATE.isMember, true);
assert.equal(getEl('modal-backdrop').hidden, true);

// 4. 原生 App 家长端拟真语音连麦月度 12 次额度扣减测试 (决策5)
window.switchPerspective('app-parent');
assert.ok(getEl('stage-center').innerHTML.includes('11 / 12 次'));
window.consumeOneVoiceQuota();
assert.equal(window.STATE.voiceQuotaLeft, 10);
assert.ok(getEl('stage-center').innerHTML.includes('10 / 12 次'));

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
assert.ok(getEl('stage-center').innerHTML.includes('18% CPS 佣金'));

// 7.5 校验三年营收预测动态沙盘与书面报告数值 100% 对齐（7人全资深AI-Native团队首年OPEX ¥480万，种子资金基准 ¥450万）
window.switchWbTab('forecast');
const baseFc = window.computeThreeYearForecast();
assert.equal(baseFc.years[0].nTotal, 16000, '基准Y1付费户数应为16,000');
assert.equal(baseFc.years[0].revTotalWan, 625.5, '基准Y1总营收应为625.5万');
assert.equal(baseFc.years[0].ebitdaWan, -40.2, '基准Y1经营净利应为-40.2万（首年Q3单季打平）');
assert.equal(baseFc.years[1].ebitdaWan, 158.7, '基准Y2经营净利应为+158.7万');
assert.equal(baseFc.years[2].revTotalWan, 2244.3, '基准Y3总营收应为2244.3万');
assert.equal(baseFc.years[2].ebitdaWan, 355.1, '基准Y3经营净利应为+355.1万');
assert.equal(baseFc.sumRev, '4274.0', '基准三年累计总营收应为4274.0万');
assert.equal(baseFc.sumEbitda, '473.6', '基准三年累计经营净利应为+473.6万');

window.applyForecastPreset('cons');
const consFc = window.computeThreeYearForecast();
assert.ok(Number(consFc.sumMotherCash) > 430, '保守情景下反哺母公司三年净现金应超430万');
assert.ok(Number(consFc.sumEbitda) > -450, '保守情景三年累计亏损应在450万种子资金安全覆盖范围内');
assert.ok(Number(consFc.sumEbitda) + Number(consFc.sumMotherCash) > 0, '保守情景集团合并三年仍应保持净盈利');

window.applyForecastPreset('opt');
const optFc = window.computeThreeYearForecast();
assert.ok(Number(optFc.sumRev) > 8000, '乐观情景三年累计营收应超8000万');

window.updateForecastParam('fcPrivConvPct', 8.0);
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
