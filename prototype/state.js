/* 跨端共享状态引擎：串联微信端、原生App家长端、二期12岁+孩子端与导师工作台 */
window.FAMILIES = {
  zixuan_14: {
    id: 'zixuan_14',
    label: '14岁 · 初二男孩 (青春期深水区)',
    childName: '子轩',
    childAge: 14,
    grade: '初二',
    teenEligible: true,
    primaryParent: '林妈妈',
    partnerParent: '陈爸爸',
    coreTags: ['晚间锁门玩手机', '催作业易炸毛', '渴望被尊重但嘴硬', '爸爸急躁易吼破功'],
    triggers: ['“你怎么又在玩手机”', '“看看人家考多少分”', '不敲门直接推门'],
    effectiveAnchors: ['先给10分钟缓冲台阶', '门缝留温和便签', '谈具体约定不翻旧账'],
    firstAidPresets: {
      voice: {
        input: '“刚才 22:30 我敲门让他交手机睡觉，他隔着门吼‘烦不烦啊别管我！’，我气得手都在抖，差点拿备用钥匙开门进去抢手机……”',
        empathy: '先抱抱你，林妈妈。忙了一整天还要面对隔门怒吼，感到委屈和火大太正常了——你刚才忍住没拿备用钥匙硬闯，其实已经守住了最重要的一条信任底线！',
        badScript: '❌ 本能踩雷：“你什么态度！翅膀硬了是不是？今天不把手机交出来别想睡！”（直接升级为肢体抢夺与彻夜冷战）',
        goodScript: '✅ 今晚止损破冰（微信发给他即可）：“刚妈妈敲门语气急了点。我不进你房间，手机今晚你自己定好闹钟放书桌充上电，早点歇着，明早有你爱吃的生煎。”',
        microAction: '今晚不再二次敲门追问；发完止损微信后自己先去洗漱休息，明早饭桌上绝口不提昨晚冲突。',
        capsuleTitle: '《为什么青春期男孩锁门不是针对你，而是在找“心理皮肤”？》',
        capsuleSource: '拆解自兴智《家庭教育21问》第07讲 · 2分15秒微胶囊',
        capsulePoints: [
          '12-15岁孩子锁门是自我边界觉醒的标志，硬闯等于“心理破门”，会触发本能防御攻击。',
          '晚间 22:00 后前额叶疲劳，讲道理成功率为 0；先降火气、隔天再立《手机公约》才有效。',
          '把“没收管控”切换为“交还自主充电权+观察明早起床结果”，用自然结果代替父母催命。'
        ],
        consensus: {
          title: '今晚关于「子轩锁门与手机」的父母统一战线卡',
          bottomLine: '今晚不再敲门收手机，给彼此空间降温，观察他明早能否自己按时起床。',
          momRole: '林妈妈已发温和微信给台阶，今晚不再进房催促。',
          dadDont: '请陈爸爸晚归后千万别推门训话或追问作业，可在门口小桌放杯温牛奶即可。'
        }
      },
      screenshot: {
        input: '[上传微信聊天截图] 子轩 21:40 发来：“考砸了又怎样？反正你们眼里只有分数没有我，明天我不想去学校了。”（原图已完成端云隐私脱敏）',
        empathy: '看到孩子说“不想去学校”，任何妈妈都会心里一紧。别慌，这句狠话背后其实是月考失利后的羞耻感与求助，他在试探你们会不会因为分数放弃爱他。',
        badScript: '❌ 本能踩雷：“胡说八道什么！不去学校你干嘛去？考砸了还不找原因！”（把羞耻感逼成真拒学）',
        goodScript: '✅ 当下止损回复：“看到这句妈妈挺心疼的，原来你心里憋了这么大委屈。分数翻篇了，今晚咱不聊卷子，你想静静我就陪着你。”',
        microAction: '发完共情回复后放下手机等15分钟，不连环追问明天去不去上学，先让孩子情绪安全落地。',
        capsuleTitle: '《孩子说“不想上学”时，前30分钟绝对不能踩的三个坑》',
        capsuleSource: '拆解自兴智《明心营》厌学预防专题 · 2分40秒微胶囊',
        capsulePoints: [
          '区分“情绪性厌学宣泄”与“持续性停学危机”：考后当晚90%属于羞耻防御。',
          '此刻追问“明天到底去不去”会逼孩子为了面子把狠话坐实。',
          '先接住羞耻感，第二天早晨往往就顺着台阶去上学了。'
        ],
        consensus: {
          title: '今晚关于「子轩月考受挫情绪」的父母统一战线卡',
          bottomLine: '今晚全面禁谈月考排名与明天上学问题，优先保护孩子情绪安全感。',
          momRole: '林妈妈已在微信接住情绪，不再追问试卷细节。',
          dadDont: '请陈爸爸今晚切勿提“别人家孩子”或批评学习态度，见面拍拍肩膀说句“吃饭了”就好。'
        }
      },
      quick: {
        input: '[极简状态点选] 刚吵崩冷战中 · 孩子摔门进屋已 40 分钟',
        empathy: '冷战的这40分钟最熬人。不需要逼自己立刻去敲门道歉或讲和，允许家里安静一会儿，正是关系止损的开始。',
        badScript: '❌ 本能踩雷：端着水果硬挤进房间说“妈妈也是为你好，咱俩好好谈谈”（孩子此刻防御值满格，必二次爆炸）。',
        goodScript: '✅ 零压力破冰便签（塞门缝或发微信）：“刚咱俩都在气头上，我先去冷静下。削好的苹果放餐桌上了，饿了随时拿。”',
        microAction: '把切好的水果放客厅餐桌即转身回主卧，给孩子留出“没人盯着时自己出来拿台阶”的体面。',
        capsuleTitle: '《吵崩后的黄金修复期：如何给青春期孩子留出“体面下台阶”？》',
        capsuleSource: '拆解自兴智《传承营》亲子修复工具箱 · 1分50秒微胶囊',
        capsulePoints: [
          '青春期孩子极度好面子，当面认错比登天还难，“行动接纳（吃掉你放的水果）”就是和解信号。',
          '父母先稳住情绪不冷嘲热讽，家庭平均冷战时长可从 3 天缩短至 2 小时内。'
        ],
        consensus: {
          title: '今晚关于「冷战降温期」的父母统一战线卡',
          bottomLine: '给孩子留体面空间，不搞夫妻混合双打，谁也不翻刚才吵架的旧账。',
          momRole: '林妈妈已在客厅留好水果台阶并主动撤离火线。',
          dadDont: '请陈爸爸不要充当“正义裁判”去要求孩子向妈妈赔礼道歉。'
        }
      }
    },
    roleplayScenarios: [
      {
        id: 'phone_pact',
        title: '场景一：周日晚谈「手机使用约定」，孩子不耐烦反呛',
        kidOpening: '（皱眉低头刷屏幕，语气冲）“又要收手机？我这局排位还没打完呢！再玩最后二十分钟行不行啊，你们烦不烦！”',
        options: [
          {
            type: '强硬施压型',
            text: '“每次都说最后二十分钟！说话不算数，现在立刻给我拿过来，不然下周别想碰！”',
            kidReply: '（猛地站起来把手机摔沙发上，摔门回屋）“不玩就不玩！你们就知道逼我！”',
            coachScore: '情绪张力飙升 ⚠️',
            coachTip: '翻旧账（“每次都…”）+ 威胁剥夺，瞬间激活了子轩的对抗脑。建议用“肯定需求 + 明确边界倒计时”重来一次。',
            good: false
          },
          {
            type: '说教讲理型',
            text: '“子轩，妈妈不是不让你玩，明天周一要早起升旗，睡眠不足影响记忆力，你得有自控力对不对？”',
            kidReply: '（翻白眼戴上耳机）“知道了知道了，大道理我都背下来了，真啰嗦……”',
            coachScore: '有效沟通度偏低 😐',
            coachTip: '孩子激战正酣时听不进生理卫生说教。试试简短接纳“排位打一半不能挂机”的现实，再给确定性选择。',
            good: false
          },
          {
            type: '共情守界型（推荐）',
            text: '“排位中途退确实坑队友。现在 21:42，打完这把到 22:00 够不够？22:00 准时插客厅充电器，不催你第二次，成交？”',
            kidReply: '（愣了一下，语气软下来）“……行吧，这把最多十五分钟，打完我自己拿出来充。”',
            coachScore: '情绪定力 +18 🌟 破冰成功',
            coachTip: '太棒了！第一句懂他的社交荣誉感（不坑队友），第二句给出清晰可执行的数字契约，既守住底线又给了他自主掌控感！',
            good: true
          }
        ]
      },
      {
        id: 'exam_drop',
        title: '场景二：物理月考掉了15分，孩子臭脸说“我就是学不会”',
        kidOpening: '（把卷子往桌上一扔，瘫在椅子上）“别看了，物理才68。力学我天生就是学不会，报什么班都没用！”',
        options: [
          {
            type: '焦虑否定型',
            text: '“什么叫天生学不会？明明就是你平时玩手机不刷题！才初二就放弃，中考怎么办？”',
            kidReply: '（抓起卷子塞回书包拉上拉链）“早知道就不给你看！以后分数别问我！”',
            coachScore: '沟通通道关闭 ⚠️',
            coachTip: '直接归因为“玩手机”会让孩子再也不敢暴露真实学业困难。先接住挫败感，把人与困难分开。',
            good: false
          },
          {
            type: '共情拆解型（推荐）',
            text: '“滑坡15分你自己肯定比我还憋屈。力学刚上手确实是最啃骨头的一章，今晚咱不看错题，先吃点好的歇口气。”',
            kidReply: '（肩膀松下来，小声咕哝）“……主要最后那道浮力大题完全没思路，全班好多人都没做出来。”',
            coachScore: '信任回暖 +20 🌟 孩子主动开口',
            coachTip: '满分回应！当你不盯着分数追责时，孩子自己就开始复盘“浮力大题没思路”的真问题了！',
            good: true
          }
        ]
      }
    ]
  },

  duoduo_10: {
    id: 'duoduo_10',
    label: '10岁 · 四年级女孩 (前青春期自主萌芽)',
    childName: '朵朵',
    childAge: 10,
    grade: '小学四年级',
    teenEligible: false, // < 12岁，验证二期孩子端年龄准入边界
    primaryParent: '周妈妈',
    partnerParent: '吴爸爸',
    coreTags: ['写作业磨蹭到22点', '开始嫌妈妈唠叨顶嘴', '前青春期自我意识萌芽', '渴望自己安排顺序'],
    triggers: ['在旁边盯着指点橡皮擦', '“我数三声快去写”', '替她把桌面全收掉'],
    effectiveAnchors: ['让她自己排作业先后顺序', '番茄钟约定自由支配奖励时间', '少说教多给具体肯定'],
    firstAidPresets: {
      voice: {
        input: '“今晚才两页数学口算和一篇日记，她一会儿削铅笔一会儿喝水磨蹭了快两小时，我忍不住吼了她两句，她直接趴桌上哭着喊‘你别管我！’”',
        empathy: '周妈妈辛苦了，陪写作业真是当代妈妈的渡劫现场。10岁四年级正是“前青春期”自主感萌芽的分水岭，她磨蹭和喊“别管我”，其实是在抗议被全程盯着。',
        badScript: '❌ 本能踩雷：“哭什么哭！两页题写两小时你还有理了？今天写不完不许睡觉！”（眼泪+熬夜双输）',
        goodScript: '✅ 当下止损破冰：“刚妈妈一直在旁边催你，换我我也烦。妈妈现在出房间把门带上，剩下半篇日记你自己定个20分钟闹钟搞定，写完叫我击掌。”',
        microAction: '把小闹钟交给朵朵自己拧，立刻撤出书房不偷看，完成后只肯定“你自己掌控了时间”而不挑字迹毛病。',
        capsuleTitle: '《9-11岁前青春期：如何把“盯作业警察”退位成“脚手架教练”？》',
        capsuleSource: '拆解自兴智《雁涵U+系统课》自主力模块 · 2分10秒微胶囊',
        capsulePoints: [
          '四年级是儿童向少年过渡的“第一反抗期”，父母越盯梢，孩子越用磨蹭夺回控制权。',
          '替代旧版机械打卡的实战法：每晚只问一句“今晚三项作业你打算先消灭哪一个？”'
        ],
        consensus: {
          title: '今晚关于「朵朵写作业撤出盯梢」的父母统一战线卡',
          bottomLine: '父母全面撤出书房陪坐盯梢，把闹钟与作业顺序权交还给10岁的朵朵。',
          momRole: '周妈妈已离开书房降温，等朵朵完成后给予正向击掌。',
          dadDont: '请吴爸爸一会儿检查时只看完成度，千万别一上来挑剔字写得歪而泼冷水。'
        }
      },
      screenshot: {
        input: '[上传手表微聊截图] 朵朵发来语音转文字：“妈妈你偏心！每次都只批评我不说弟弟，我讨厌死你们了！”（原图已完成隐私脱敏）',
        empathy: '二孩家庭里10岁老大的敏感委屈特别需要被单独看见。她说“讨厌”，其实是在呼唤“妈妈只属于我一个人的关注”。',
        badScript: '❌ 本能踩雷：“你是姐姐怎么还跟小弟弟计较？妈妈哪有偏心！”（否定感受只会加深委屈）',
        goodScript: '✅ 当下止损回复：“刚才那件事确实让你受委屈了，当姐姐有时候真挺不容易的。周六下午爸爸带弟弟，妈妈单独陪你去吃你选的甜品好不好？”',
        microAction: '本周兑现一次 60 分钟“大宝专属约会时光”，期间绝不提学习与弟弟。',
        capsuleTitle: '《前青春期手足敏感期：一句共情胜过十句“你要懂事”》',
        capsuleSource: '拆解自兴智《幸福营》家庭系统关系 · 2分20秒微胶囊',
        capsulePoints: [
          '9-12岁大宝自我认同感敏感，最怕“因为你大所以你要让”。',
          '每周固定的“一对一专属小约会”是性价比最高的安全感储蓄。'
        ],
        consensus: {
          title: '本周关于「朵朵专属关注感」的父母统一战线卡',
          bottomLine: '承认姐姐的委屈感受，不要求她“无条件懂事谦让”。',
          momRole: '周妈妈周六下午单独陪朵朵 1 小时专属时光。',
          dadDont: '请吴爸爸周六负责带好弟弟，且平时切勿说“你都十岁了还不如弟弟听话”。'
        }
      },
      quick: {
        input: '[极简状态点选] 早晨起床穿衣磨蹭，差点迟到一路都在吵',
        empathy: '早晨兵荒马乱最消耗一天的心力。送完孩子后先给自己买杯热咖啡缓一缓，今晚放学见面开启全新频道。',
        badScript: '❌ 放学见面翻旧账：“早上你看看你磨蹭成什么样！明天再这样你自己走着去！”',
        goodScript: '✅ 放学破冰重构：“早上咱娘俩都像打仗一样太赶了。今晚睡前咱俩比赛提前把明天衣服选好摆床头，省得明早着急，好不好？”',
        microAction: '睡前与孩子一起花 3 分钟选好次日衣物，把早晨冲突前置化解。',
        capsuleTitle: '《告别早晨鸡飞狗跳：把催促变成前一晚的微惯例》',
        capsuleSource: '拆解自兴智《家庭教育21问》习惯篇 · 1分45秒微胶囊',
        capsulePoints: [
          '早晨催促超 3 次即产生“听觉屏蔽”；前置一晚做选择题比清晨下命令有效五倍。'
        ],
        consensus: {
          title: '今晚关于「清晨出门减压」的父母统一战线卡',
          bottomLine: '放学绝不翻今早迟到旧账，睡前温和引导提前备好明日衣物。',
          momRole: '周妈妈负责放学温和接纳，引导睡前选衣小游戏。',
          dadDont: '请吴爸爸明早切勿在餐桌上连环催“快点吃看几点了”。'
        }
      }
    },
    roleplayScenarios: [
      {
        id: 'homework_order',
        title: '场景一：放学回家先玩了半小时手工，妈妈提醒写作业时顶嘴',
        kidOpening: '（撅着嘴把剪刀一放）“我刚歇一会儿你就催催催！我们班瑶瑶妈妈从来不催她，我自己心里有数！”',
        options: [
          {
            type: '权威压制型',
            text: '“你有数个啥！昨晚磨蹭到十点半忘了？人家瑶瑶考多少分你考多少分，现在立刻去写！”',
            kidReply: '（眼眶一红，把书包踢到一边）“你就会拿我跟别人比，我偏不写！”',
            coachScore: '对抗升级 ⚠️',
            coachTip: '10岁孩子刚说出“我自己心里有数”，这正是培养自主规划的黄金苗头，被一句贬低直接浇灭了。',
            good: false
          },
          {
            type: '赋权约定型（推荐）',
            text: '“听到你说‘自己心里有数’，妈妈特别高兴！那今晚的主理人归你——你打算几点开工、先写哪科？定了时间妈妈绝不催。”',
            kidReply: '（神气了一点，看了一眼钟）“我把这个蝴蝶结贴完，18:00 准时开始，先写语文再做口算！”',
            coachScore: '自主感激活 +19 🌟 顺滑立约',
            coachTip: '漂亮！顺着她“想当小大人”的自尊心把排期权交出去，从“你逼她写”变成了“她守自己的承诺”。',
            good: true
          }
        ]
      }
    ]
  }
};

/* 全局响应式运行状态 */
function createInitialState() {
  return {
    perspective: 'wechat',        // 'wechat' | 'app-parent' | 'app-teen' | 'workbench'
    familyId: 'zixuan_14',        // 'zixuan_14' (14岁) | 'duoduo_10' (10岁)
    storyStep: 1,                 // 1..5 路演导览步骤
    focusMode: false,             // 纯净产品沉浸预览模式（隐藏左右路演说明栏）

    // 微信端内部子页与交互状态
    wxTab: 'firstaid',            // 'firstaid' | 'partner' | 'vip'
    wxAidChannel: 'voice',        // 'voice' | 'screenshot' | 'quick'
    wxCalmDone: false,
    wxAidGenerated: true,
    wxShowBadScript: false,       // 避坑对比温和折叠，保持首屏呼吸感
    wxPromptBatch: 0,             // “换一换”快捷情境提问轮换
    selectedPlan: 'year365',      // 'trial99' | 'month45' | 'year365'

    // 商业会员与双端权益状态
    isMember: false,
    memberPlanName: '免费体验态 (剩余1次急救体验)',
    voiceQuotaTotal: 12,          // 决策5：高拟真语音连麦陪练每月合理上限 12 次
    voiceQuotaLeft: 11,
    freeCrisisMentorLeft: 1,      // 决策4：每年1次免费真人导师30分钟危机应急连线

    // 轻量双亲协同状态 (决策3)
    partnerBound: true,
    consensusSent: false,
    consensusAcked: false,

    // 原生App家长端内部子页与演练状态
    appTab: 'workbench',          // 'workbench' | 'family' | 'report'
    appEntryMode: 'roleplay',     // 'roleplay' (行前拟真陪练) | 'debrief' (事后30秒复盘) | 'firstaid' (突发急救)
    showPushBanner: true,
    roleplayIdx: 0,
    selectedOptionIdx: 2,         // 默认展示一次过招效果，可点击任意选项实时重演
    debriefSubmittedCount: 3,
    lastDebriefStatus: '稳住了没吵起来，发了止损微信后他今早主动叫我了',
    relationshipTemp: 68,         // 关系温度 °C
    calmCountWeek: 4,
    screenshotAutoClean: true,

    // 二期12岁+孩子端状态 (决策6)
    teenTab: 'treehole',          // 'treehole' | 'translator'
    teenMood: '被爸妈误解了',
    teenCustomInput: '明明在班群里跟同学核对周末物理实验分组，我爸推门进来问都不问就骂我偷玩游戏，我真的一句话都不想跟他说！',
    teenTranslatedList: [
      {
        id: 'note_init',
        time: '昨晚 21:15 · 经孩子明确授权脱敏传递',
        mood: '委屈但想被理解',
        insightForParent: '孩子表示刚才使用手机是在沟通班级物理实验分工，并非打游戏。他希望被先询问一句“在忙什么”，而不是一推门就被定性批评；今晚一句温和的“刚爸妈看错了”就能快速破冰。',
        readByParent: false
      }
    ],

    // 危机熔断与导师工作台状态 (决策4 & 6)
    crisisActive: false,
    crisisSource: '',
    crisisRawTrigger: '',
    mentorConnected: false,
    wbTab: 'crisis',              // 'crisis' | 'ue' | 'forecast'

    // 三年营收与损益动态测算沙盘参数 (默认对应基准情景 Base Case)
    fcPreset: 'base',             // 'cons' | 'base' | 'opt' | 'custom'
    fcHistPoolWan: 20,            // 母公司可触达历史沉没池 (万户，分Y1 60% / Y2 40%盘活)
    fcFlowAnnualWan: 14.4,        // 母公司常态新增未转化流转池 (万户/年，Y1按2/3年接入计)
    fcPrivConvPct: 6.6,           // 私域加权付费转化率 (%) -> 20*0.6*5.5% + 9.6*7.5% ≈ 13,800户
    fcRenewalPct: 42,             // 首年到期续费率 R1 (%)
    fcCpsConvPct: 4.0,            // 会员年进阶高阶课转化率 (%)
    fcPubScaleFactor: 1.0         // 公域与裂变放量系数 (保守0.35 / 基准1.0 / 乐观1.85)
  };
}

window.STATE = createInitialState();

window.getCurrentFamily = function () {
  return window.FAMILIES[window.STATE.familyId];
};

window.resetPrototypeState = function () {
  const keepFamily = window.STATE.familyId;
  window.STATE = createInitialState();
  window.STATE.familyId = keepFamily;
  window.renderAll();
  window.showToast('已重置全链路演示状态');
};
