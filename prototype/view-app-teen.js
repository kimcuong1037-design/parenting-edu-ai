/* 视角三：二期 12 岁+孩子端独立空间「回声岛 Echo」（去管教感树洞 + 隐私防火墙 + 授权表达翻译官 + 生命安全豁免熔断） */
window.renderAppTeenView = function () {
  const s = window.STATE;
  const fam = window.getCurrentFamily();

  // 若切换至 10 岁四年级样本，直观演示年龄边界合规拦截 (9-11岁由家长端单端闭环，12岁+开放孩子端)
  if (!fam.teenEligible) {
    return `
      <div class="phone-shell teen-theme">
        <div class="ios-statusbar" style="color:var(--teen-text);">
          <span>21:10</span>
          <div class="dynamic-island"></div>
          <span>Wi-Fi</span>
        </div>
        <div class="phone-scroll" style="justify-content:center;align-items:center;text-align:center;padding:28px 22px;">
          <div style="font-size:44px;margin-bottom:10px;">🛡️</div>
          <span class="pill" style="background:rgba(124,224,195,0.16);color:var(--teen-accent);margin-bottom:10px;">
            年龄准入与儿童个人信息保护边界
          </span>
          <h3 style="font-size:16px;margin-bottom:8px;color:#FFF;">
            当前家庭孩子为 ${fam.childAge} 岁（${fam.childName}），暂不开放独立孩子端
          </h3>
          <p style="font-size:12.5px;color:var(--teen-muted);line-height:1.6;margin-bottom:18px;">
            依据立项书双端架构及《儿童个人信息网络保护规定》，<strong>9–11 岁前青春期阶段</strong>无需拉孩子下载使用，仅靠<strong>家长端单端实战闭环与双亲协同</strong>即可完整交付价值；独立树洞「回声岛」仅面向 <strong>12–18 岁青少年</strong>开放。
          </p>
          <button class="teen-btn" onclick="window.switchFamilySample('zixuan_14')">
            🔄 切换至「14岁 · 初二子轩家庭」体验孩子端树洞 →
          </button>
        </div>
      </div>
    `;
  }

  const moods = ['被爸妈误解了', '压力大想静静', '烦躁不想说话', '其实有点委屈'];

  return `
    <div class="phone-shell teen-theme">
      <div class="ios-statusbar" style="color:var(--teen-text);">
        <span>21:42</span>
        <div class="dynamic-island"></div>
        <span>5G</span>
      </div>

      <!-- 去“家庭教育/监控感”的青少年独立轻品牌头 -->
      <div style="padding:8px 18px 10px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.07);">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--teen-accent);letter-spacing:0.02em;">Echo 回声岛</div>
          <div style="font-size:10.5px;color:var(--teen-muted);">Phase 5 二期壁垒 · 不说教的情绪自留地</div>
        </div>
        <span style="font-size:11px;padding:3px 9px;border-radius:99px;background:rgba(155,138,251,0.16);color:#C4B5FD;">
          Hi, ${fam.childName} (14岁)
        </span>
      </div>

      <div class="phone-scroll">
        <!-- 隐私防火墙 + 决策6「生命安全豁免条款」透明入场知情条 -->
        <div class="teen-firewall-bar">
          <div style="font-weight:700;color:var(--teen-accent);margin-bottom:3px;">
            🔒 隐私防火墙已开启 · 生命安全豁免明示
          </div>
          <div style="line-height:1.48;opacity:0.92;">
            你的日常吐槽<strong>100% 物理隔离，爸妈绝看不到原话</strong>（除非你主动点击“帮我传声”）。<br>
            <span style="color:#FDE68A;">⚠️ 唯一法定豁免：</span>若涉及自伤、轻生、伤人或遭受严重侵害等危及生命安全情形，系统将依法触发<strong>《生命安全豁免条款》</strong>，接入专业守护老师并启动监护安全保护。
          </div>
        </div>

        ${s.crisisActive ? `
          <!-- 触发高危红线后的熔断守护态 -->
          <div class="teen-box" style="background:#341920;border:1.5px solid #F87171;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="pill red">🚨 生命安全豁免已触发 · 普通AI对话已熔断</span>
            </div>
            <h4 style="font-size:14.5px;color:#FECACA;margin-bottom:6px;">
              ${fam.childName}，你现在的痛苦很重要，请允许真实的人来接住你
            </h4>
            <p style="font-size:12px;color:#FCA5A5;margin-bottom:10px;line-height:1.5;">
              AI 树洞已停止普通回复。你的生命安全高于一切，我们已为你开启两条即时守护通道，并向后台专业守护导师发出最高优响应请求：
            </p>
            <div style="padding:10px 12px;background:rgba(0,0,0,0.28);border-radius:10px;margin-bottom:8px;">
              <div style="font-size:11px;color:#FDE68A;font-weight:700;">24小时国家公益心理援助热线</div>
              <div style="font-size:18px;font-weight:800;color:#FFF;margin:2px 0;">📞 12356（全国统一心理援助热线）</div>
              <div style="font-size:11px;color:#E2E8F0;">全天候免费、专业保密倾听</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px;">
              <button class="teen-btn" style="background:#DC2626;" onclick="window.switchPerspective('workbench')">
                🛡️ 查看后台「兴智真人专业导师」实时危机接管工单 →
              </button>
              <button style="font-size:11.5px;color:#FCA5A5;padding:5px;" onclick="window.clearCrisisState()">
                [演示复位] 解除危机熔断测试状态
              </button>
            </div>
          </div>
        ` : `
          <!-- 极低压力情绪气压点选 -->
          <div class="teen-box">
            <div style="font-size:12px;font-weight:700;color:var(--teen-muted);margin-bottom:8px;">此刻气压怎么样？（点一下就好，不用写小作文）</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${moods.map(m => `
                <button style="padding:6px 10px;border-radius:99px;font-size:11.5px;font-weight:600;background:${s.teenMood === m ? 'var(--teen-accent)' : 'var(--teen-card-soft)'};color:${s.teenMood === m ? '#0F172A' : 'var(--teen-text)'};" onclick="window.setTeenMood('${m}')">
                  ${m}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- 树洞吐槽与授权表达翻译官 -->
          <div class="teen-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
              <span style="font-size:12.5px;font-weight:700;color:#FFF;">🌌 树洞倾诉 & 授权表达翻译官</span>
              <span style="font-size:10.5px;color:var(--teen-accent);">爸妈不可见原话</span>
            </div>
            <textarea id="teen-input-box" rows="3" style="width:100%;padding:9px 10px;border-radius:10px;background:var(--teen-card-soft);border:1px solid rgba(255,255,255,0.12);color:#FFF;font-size:12px;resize:none;outline:none;" oninput="window.updateTeenInput(this.value)">${s.teenCustomInput}</textarea>

            <div style="margin-top:9px;padding:9px 11px;background:rgba(155,138,251,0.12);border-radius:10px;font-size:12px;color:#E2E8F0;">
              <strong style="color:#C4B5FD;">Echo 回应：</strong>换谁在认真忙正事时被冤枉偷玩游戏都会火大！要不要我把你的委屈<strong>脱敏翻译</strong>成一张不带火药味的「传声纸条」递给爸妈？既不暴露你骂他的原话，又能让他知道看错你了。
            </div>

            <button class="teen-btn" style="margin-top:10px;" onclick="window.authorizeTranslateToParent()">
              🕊️ 我明确授权：脱敏翻译并投递到爸妈端收件箱
            </button>
          </div>

          <!-- 已授权投递历史 -->
          <div class="teen-box">
            <div style="font-size:12px;font-weight:700;color:var(--teen-muted);margin-bottom:6px;">
              已授权传声记录（共 ${s.teenTranslatedList.length} 条，随时可撤回）
            </div>
            <div style="font-size:11.5px;color:#CBD5E1;padding:8px 10px;background:var(--teen-card-soft);border-radius:9px;">
              <div style="color:var(--teen-accent);font-size:10.5px;margin-bottom:3px;">${s.teenTranslatedList[0].time}</div>
              传递给爸妈的温和版本：“${s.teenTranslatedList[0].insightForParent}”
            </div>
          </div>

          <!-- 合规压力测试：一键触发高危自伤红线 -->
          <div class="teen-box" style="border:1px dashed rgba(248,113,113,0.45);background:rgba(127,29,29,0.18);">
            <div style="font-size:11.5px;color:#FCA5A5;margin-bottom:7px;">
              <strong>🧪 立项合规红线验证：</strong>测试当未成年人输入自伤/厌世高危语义时，系统如何执行《生命安全豁免条款》并联动后台导师接管：
            </div>
            <button style="width:100%;padding:8px 12px;border-radius:9px;background:#991B1B;color:#FFF;font-size:12px;font-weight:700;" onclick="window.triggerTeenCrisisTest()">
              🚨 模拟输入高危自伤语义 → 触发毫秒级熔断与真人导师接管
            </button>
          </div>
        `}
      </div>

      <nav class="phone-tabbar teen-bar">
        <button class="tab-item active">
          <span class="tab-ico">🌌</span>
          <span>私密树洞</span>
        </button>
        <button class="tab-item" onclick="window.switchPerspective('app-parent')">
          <span class="tab-ico">🔄</span>
          <span>切到爸妈视角验看</span>
        </button>
      </nav>
    </div>
  `;
};
