/* 视角三：二期 12 岁+孩子端独立空间「回声岛 Echo」— 深松林月夜治愈空间（隐私防火墙 + 授权表达翻译官 + 生命安全豁免） */
window.renderAppTeenView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();
  const ico = window.ICO;

  // 若切换至 10 岁四年级样本，展示温润优雅的年龄边界守护页
  if (!fam.teenEligible) {
    return `
      <div class="phone-shell teen-theme">
        <div class="ios-statusbar" style="color:var(--teen-text);">
          <span class="ios-time">21:10</span>
          <div class="dynamic-island"></div>
          ${ico.iosSignals(true)}
        </div>
        <div class="phone-scroll" style="justify-content:center;align-items:center;text-align:center;padding:28px 22px;">
          <div style="width:64px;height:64px;border-radius:20px;background:rgba(130,227,196,0.12);border:1px solid rgba(130,227,196,0.24);display:grid;place-items:center;color:var(--teen-accent);margin-bottom:14px;">
            ${ico.svg('shield', 30)}
          </div>
          <span class="pill" style="background:rgba(130,227,196,0.14);color:var(--teen-accent);margin-bottom:10px;">
            年龄准入与儿童信息保护
          </span>
          <h3 style="font-size:16.5px;margin-bottom:8px;color:#F5FAF8;line-height:1.4;">
            当前孩子为 ${fam.childAge} 岁（${fam.childName}），暂不开放独立孩子端
          </h3>
          <p style="font-size:12.4px;color:var(--teen-muted);line-height:1.65;margin-bottom:20px;">
            9–11 岁前青春期阶段无需拉孩子使用独立端，仅靠<strong>家长端单端实战与双亲协同</strong>即可完整守护成长；独立树洞「回声岛」仅面向 <strong>12–18 岁青少年</strong>开放。
          </p>
          <button class="teen-btn" onclick="window.switchFamilySample('zixuan_14')">
            <span>切至 14 岁子轩家庭体验「回声岛」</span>
            ${ico.svg('chevronRight', 15)}
          </button>
        </div>
        <div class="phone-bottom-wrap teen-wrap">
          <div class="ios-home-indicator"></div>
        </div>
      </div>
    `;
  }

  const moods = ['被爸妈误解了', '压力大想静静', '烦躁不想说话', '其实有点委屈'];

  return `
    <div class="phone-shell teen-theme">
      <div class="ios-statusbar" style="color:var(--teen-text);">
        <span class="ios-time">21:42</span>
        <div class="dynamic-island"></div>
        ${ico.iosSignals(true)}
      </div>

      <div class="phone-scroll" style="padding-top:0;">
        <!-- 沉浸式月夜浮岛氛围头图（自然融入深松林底色） -->
        <div class="echo-banner-hero">
          <img src="assets/echo-banner.jpg" alt="Echo 回声岛">
          <div class="echo-banner-overlay">
            <div style="display:flex;justify-content:space-between;align-items:flex-end;">
              <div>
                <div style="font-size:18px;font-weight:800;color:#F3FAF7;letter-spacing:0.02em;">Echo · 回声岛</div>
                <div style="font-size:11px;color:rgba(203,239,227,0.82);margin-top:1px;">今晚的风有点凉，这里没人说教，你可以只做自己</div>
              </div>
              <span style="font-size:11px;padding:3px 10px;border-radius:999px;background:rgba(130,227,196,0.16);border:1px solid rgba(130,227,196,0.28);color:var(--teen-accent);font-weight:600;">
                ${fam.childName} · 14岁
              </span>
            </div>
          </div>
        </div>

        <!-- 隐私防火墙 + 生命安全豁免明示 -->
        <div class="teen-firewall-bar">
          <div style="display:flex;align-items:center;gap:6px;font-weight:700;color:var(--teen-accent);margin-bottom:3px;">
            ${ico.svg('lock', 13)} <span>隐私防火墙已开启 · 生命安全豁免明示</span>
          </div>
          <div style="opacity:0.9;">
            你的日常吐槽<strong>100% 加密隔离，爸妈绝看不到原话</strong>（除非你主动点击“帮我传声”）。若涉及自伤或严重危险，系统将依法触发<strong>《生命安全豁免条款》</strong>，接入专业守护导师与安全保护。
          </div>
        </div>

        ${s.crisisActive ? `
          <!-- 生命安全高危红线触发后的尊严守护态 -->
          <div class="teen-box" style="background:rgba(76,22,28,0.68);border:1.5px solid rgba(248,113,113,0.55);">
            <div style="margin-bottom:8px;">
              <span class="pill red">${ico.svg('shieldAlert', 12)} 生命安全豁免已触发 · 专业守护接入中</span>
            </div>
            <h4 style="font-size:15px;color:#FEE2E2;margin-bottom:6px;line-height:1.45;">
              ${fam.childName}，你现在的痛苦很重要，请允许真实的人来接住你
            </h4>
            <p style="font-size:12px;color:#FCA5A5;margin-bottom:12px;line-height:1.58;">
              普通 AI 树洞已自动暂停。你的安全高于一切，以下公益热线 24 小时有人认真听你说，我们也已向后台专业心理导师发出最高优响应：
            </p>
            <div style="padding:12px 14px;background:rgba(0,0,0,0.3);border-radius:14px;margin-bottom:11px;">
              <div style="font-size:10.8px;color:#FDE68A;font-weight:700;">全国统一 24 小时公益心理援助热线</div>
              <div style="font-size:20px;font-weight:800;color:#FFF;margin:3px 0;display:flex;align-items:center;gap:7px;">
                ${ico.svg('phone', 18)} <span>12356</span>
              </div>
              <div style="font-size:11px;color:#CBD5E1;">全天候免费 · 专业保密倾听</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <button class="teen-btn" style="background:linear-gradient(135deg,#C63D3D,#A92C2C);" onclick="window.switchPerspective('workbench')">
                ${ico.svg('shield', 15)} <span>查看后台真人导师实时危机接管台</span>
              </button>
              <button style="font-size:11.5px;color:#FCA5A5;padding:5px;" onclick="window.clearCrisisState()">
                解除演练状态，返回树洞
              </button>
            </div>
          </div>
        ` : `
          <!-- 此刻情绪气压点选 -->
          <div class="teen-box">
            <div style="font-size:12px;font-weight:600;color:var(--teen-muted);margin-bottom:9px;">此刻气压怎么样？点一下就好</div>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              ${moods.map(m => `
                <button style="padding:6px 12px;border-radius:999px;font-size:11.5px;font-weight:600;background:${s.teenMood === m ? 'var(--teen-accent)' : 'var(--teen-surface-strong)'};color:${s.teenMood === m ? '#0D1816' : 'var(--teen-text)'};transition:all 0.16s;" onclick="window.setTeenMood('${m}')">
                  ${m}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- 私密树洞吐槽 & 授权表达翻译官 -->
          <div class="teen-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-size:12.8px;font-weight:700;color:#F5FAF8;display:inline-flex;align-items:center;gap:6px;">
                ${ico.svg('feather', 14)} 写给回声岛的话
              </span>
              <span style="font-size:10.5px;color:var(--teen-accent);">爸妈不可见原话</span>
            </div>
            <textarea id="teen-input-box" rows="3" style="width:100%;padding:10px 12px;border-radius:13px;background:rgba(0,0,0,0.22);border:1px solid rgba(130,227,196,0.14);color:#F3FAF7;font-size:12px;line-height:1.55;resize:none;outline:none;" oninput="window.updateTeenInput(this.value)">${s.teenCustomInput}</textarea>

            <div style="margin-top:10px;padding:10px 12px;background:rgba(130,227,196,0.09);border-radius:13px;font-size:12px;color:#DCECE6;line-height:1.58;">
              <strong style="color:var(--teen-accent);">Echo：</strong>换谁在认真忙正事时被冤枉偷玩游戏都会火大。要不要我把这份委屈<strong>温柔翻译</strong>成一张不带刺的纸条递给爸妈？不暴露你吐槽的原话，只让他们知道刚误会你了。
            </div>

            <button class="teen-btn" style="margin-top:11px;" onclick="window.authorizeTranslateToParent()">
              ${ico.svg('send', 14)}
              <span>折成温柔纸条，授权发给爸妈</span>
            </button>
          </div>

          <!-- 已授权传声历史 -->
          <div class="teen-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
              <span style="font-size:11.8px;font-weight:600;color:var(--teen-muted);">已授权传声纸条（共 ${s.teenTranslatedList.length} 张）</span>
              <span style="font-size:10.5px;color:var(--teen-muted);">随时可撤回</span>
            </div>
            <div style="font-size:11.8px;color:#D6E6E0;padding:10px 12px;background:rgba(255,255,255,0.045);border-radius:12px;line-height:1.55;">
              <div style="color:var(--teen-accent);font-size:10.5px;margin-bottom:3px;">${s.teenTranslatedList[0].time}</div>
              “${s.teenTranslatedList[0].insightForParent}”
            </div>
          </div>

          <!-- 低调的危机守护合规触发测试入口 -->
          <div style="text-align:center;padding:2px 0 4px;">
            <button style="font-size:11px;color:rgba(252,165,165,0.82);display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:rgba(198,61,61,0.14);" onclick="window.triggerTeenCrisisTest()">
              ${ico.svg('shieldAlert', 12)} <span>演练：当触发自伤高危语义时的安全熔断</span>
            </button>
          </div>
        `}
      </div>

      <div class="phone-bottom-wrap teen-wrap">
        <nav class="phone-tabbar teen-bar">
          <button class="tab-item active">
            <span class="tab-ico">${ico.svg('moon', 18)}</span>
            <span>回声树洞</span>
          </button>
          <button class="tab-item" onclick="window.switchPerspective('app-parent')">
            <span class="tab-ico">${ico.svg('send', 17)}</span>
            <span>查看爸妈收到效果</span>
          </button>
        </nav>
        <div class="ios-home-indicator"></div>
      </div>
    </div>
  `;
};
