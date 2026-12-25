window.METAPHOR_DATA = window.METAPHOR_DATA || {};

window.METAPHOR_DATA.archetypes = {
  lineages: [
    {
      id: "seeker",
      name: "探求者系谱",
      en: "Seeker",
      follower: "莫尔 (More)",
      role: "均衡全能",
      archetypes: [
        { id: "arch-seeker", name: "探求旅人", en: "Seeker", tier: "初阶", role: "均衡全能", note: "主角初始觉醒职业，兼顾风魔法、斩击、基础回血与支援 Buff。" },
        { id: "arch-magic-seeker", name: "魔法探求者", en: "Magic Seeker", tier: "中阶", role: "均衡全能", note: "强化风属性与群体攻防支援，过渡极其丝滑。" },
        { id: "arch-soul-hacker", name: "灵魂骇客", en: "Soul Hacker", tier: "高阶", role: "全能/续航", note: "高倍率风/万能与 MP 吸取技能，且是尤法【王家召唤师】Lv.20 必备前置！" }
      ]
    },
    {
      id: "mage",
      name: "魔法师系谱",
      en: "Mage",
      follower: "加莉卡 (Gallica)",
      role: "魔法输出",
      archetypes: [
        { id: "arch-mage", name: "术士", en: "Mage", tier: "初阶", role: "魔法输出", note: "掌握火冰雷基础魔法；被动「野外瞬杀回蓝」是全游戏前期迷宫续航神技。" },
        { id: "arch-wizard", name: "巫师", en: "Wizard", tier: "中阶", role: "魔法输出", note: "习得中阶群体元素魔法与回蓝被动，极大提升推图效率。" },
        { id: "arch-elemental-master", name: "元素大师", en: "Elemental Master", tier: "高阶分支A", role: "元素炮台", note: "顶级火冰雷风四系魔法输出；霍肯伯格【王家骑士】Lv.15 必备前置！" },
        { id: "arch-warlock", name: "暗黑法师", en: "Warlock", tier: "高阶分支B", role: "暗属输出", note: "专精高伤暗属性魔法与吸蓝，应对弱暗强敌（如兽人强者）表现亮眼。" }
      ]
    },
    {
      id: "warrior",
      name: "战士系谱",
      en: "Warrior",
      follower: "斯特罗尔 (Strohl)",
      role: "物理输出",
      archetypes: [
        { id: "arch-warrior", name: "剑士", en: "Warrior", tier: "初阶", role: "物理输出", note: "高力量斩击职业，前排开荒稳定输出担当。" },
        { id: "arch-swordmaster", name: "剑术大师", en: "Swordmaster", tier: "中阶", role: "物理输出", note: "强化多段斩击与无视防线合题，中期物理核心。" },
        { id: "arch-samurai", name: "武士", en: "Samurai", tier: "高阶", role: "斩击爆发", note: "拥有顶级群体雷/斩爆发与高额暴击面板；斯特罗尔【王家战士】Lv.20 前置！" }
      ]
    },
    {
      id: "knight",
      name: "骑士系谱",
      en: "Knight",
      follower: "霍肯伯格 (Hulkenberg)",
      role: "坦克守护",
      archetypes: [
        { id: "arch-knight", name: "护卫骑士", en: "Knight", tier: "初阶", role: "坦克守护", note: "嘲讽吸仇恨与突刺攻击，保护脆皮法师与回复位。" },
        { id: "arch-magic-knight", name: "魔法骑士", en: "Magic Knight", tier: "中阶", role: "反击守护", note: "解锁物魔护盾与强力反击架势，高难 Boss 稳阵核心。" },
        { id: "arch-paladin", name: "圣骑士", en: "Paladin", tier: "高阶分支A", role: "极致防御", note: "顶配坦度与全体光系护卫；霍肯伯格【王家骑士】Lv.20 前置！" },
        { id: "arch-dark-knight", name: "暗黑骑士", en: "Dark Knight", tier: "高阶分支B", role: "重装输出", note: "兼具雷/暗与高伤突刺的重甲输出；霍肯伯格【王家骑士】Lv.15 前置！" }
      ]
    },
    {
      id: "brawler",
      name: "格斗家系谱",
      en: "Brawler",
      follower: "凯瑟琳娜 (Catherina)",
      role: "物理输出",
      archetypes: [
        { id: "arch-brawler", name: "格斗家", en: "Brawler", tier: "初阶", role: "物理输出", note: "消耗 HP 施放强力坏属性拳技，零耗蓝破壳/破防利器。" },
        { id: "arch-pugilist", name: "功夫大师", en: "Pugilist", tier: "中阶", role: "物理输出", note: "大幅提高坏属性暴击与自我回血续航。" },
        { id: "arch-martial-artist", name: "拳圣", en: "Martial Artist", tier: "高阶", role: "坏属爆发", note: "极限残血爆发与强力坏属性必杀；巴西利奥【王家狂战士】Lv.20 前置！" }
      ]
    },
    {
      id: "healer",
      name: "施疗师系谱",
      en: "Healer",
      follower: "玛丽亚 (Maria)",
      role: "治疗辅助",
      archetypes: [
        { id: "arch-healer", name: "治愈士", en: "Healer", tier: "初阶", role: "治疗辅助", note: "掌握光魔法、群体回血与解异常，第一章雷加利斯大圣堂 MVP。" },
        { id: "arch-cleric", name: "牧师", en: "Cleric", tier: "中阶", role: "治疗辅助", note: "解锁全体大幅回复、全体驱散异常与强力光属性清场。" },
        { id: "arch-saviour", name: "弥赛亚", en: "Saviour", tier: "高阶", role: "终极治疗", note: "全队满血复活、顶级光魔法与全面异常净化，持久战定海神针。" }
      ]
    },
    {
      id: "gunner",
      name: "射手系谱",
      en: "Gunner",
      follower: "纽拉斯 (Neuras)",
      role: "远程物理",
      archetypes: [
        { id: "arch-gunner", name: "射手", en: "Gunner", tier: "初阶", role: "远程物理", note: "常驻后排即可打出全额突刺与属性弹伤害，安全输出。" },
        { id: "arch-sniper", name: "狙击手", en: "Sniper", tier: "中阶", role: "远程物理", note: "高命中暴击与异常射击，压制飞行及弱突敌人。" },
        { id: "arch-dragoon", name: "龙骑兵", en: "Dragoon", tier: "高阶", role: "重炮输出", note: "大威力属性炮击与合题火力；灰雨【王家盗贼】Lv.15 前置！" }
      ]
    },
    {
      id: "thief",
      name: "盗贼系谱",
      en: "Thief",
      follower: "灰雨 (Heismay)",
      role: "回避战术",
      archetypes: [
        { id: "arch-thief", name: "盗贼", en: "Thief", tier: "初阶", role: "回避战术", note: "超高速度、偷窃稀有装备与暗属性突袭。" },
        { id: "arch-assassin", name: "刺客", en: "Assassin", tier: "中阶", role: "回避战术", note: "强化暗杀即死、高暴击与闪避被动。" },
        { id: "arch-ninja", name: "忍者", en: "Ninja", tier: "高阶", role: "闪避神坦", note: "极限闪避配分身直接吃干 Boss 追击图标；灰雨【王家盗贼】Lv.20 前置！" }
      ]
    },
    {
      id: "faker",
      name: "小丑系谱",
      en: "Faker",
      follower: "阿朗佐 (Alonzo)",
      role: "异常战术",
      archetypes: [
        { id: "arch-faker", name: "小丑", en: "Faker", tier: "初阶", role: "异常战术", note: "专精降防/降攻与随机增减追击图标的奇兵职业。" },
        { id: "arch-trickster", name: "诡计师", en: "Trickster", tier: "高阶", role: "战术减益", note: "强力全体 Debuff 与属性反射盾；朱娜【王家面具舞蹈家】Lv.20 前置！" }
      ]
    },
    {
      id: "commander",
      name: "指挥官系谱",
      en: "Commander",
      follower: "巴登 (Bardon)",
      role: "团队增益",
      archetypes: [
        { id: "arch-commander", name: "指挥官", en: "Commander", tier: "初阶", role: "团队增益", note: "一键调动全队前后排并附带全体加攻/加防。" },
        { id: "arch-general", name: "将军", en: "General", tier: "中阶", role: "团队增益", note: "高覆盖率全体攻防 Buff 与冰火战术打击。" },
        { id: "arch-warlord", name: "军阀", en: "Warlord", tier: "高阶", role: "顶配辅助", note: "一键全队全属性大幅强化（霸王阵）；斯特罗尔【王家战士】Lv.20 前置！" }
      ]
    },
    {
      id: "merchant",
      name: "商人系谱",
      en: "Merchant",
      follower: "布丽吉塔 (Brigitta)",
      role: "万能爆发",
      archetypes: [
        { id: "arch-merchant", name: "小贩", en: "Merchant", tier: "初阶", role: "万能爆发", note: "消耗金币发动高暴击万能属性攻击，同时提升道具疗效与掉钱率。" },
        { id: "arch-tycoon", name: "大亨", en: "Tycoon", tier: "高阶", role: "万能逃课", note: "全游最稳的万能输出体系之一，专克三龙全反机制；灰雨【王家盗贼】Lv.15 前置！" }
      ]
    },
    {
      id: "masked_dancer",
      name: "假面舞者系谱",
      en: "Masked Dancer",
      follower: "朱娜 (Junah)",
      role: "弱点改造",
      archetypes: [
        { id: "arch-masked-dancer", name: "假面舞者", en: "Masked Dancer", tier: "初阶", role: "弱点改造", note: "装备合成面具自由切换技能，核心能力是强行给无弱点/反伤 Boss 贴弱点！" },
        { id: "arch-persona-master", name: "面具大师", en: "Persona Master", tier: "高阶", role: "弱点改造", note: "更强力的弱点赋予与全队蓄力/魔力支援；朱娜【王家面具舞蹈家】Lv.20 前置！" }
      ]
    },
    {
      id: "summoner",
      name: "召唤师系谱",
      en: "Summoner",
      follower: "尤法 (Eupha)",
      role: "魔法输出",
      archetypes: [
        { id: "arch-summoner", name: "唤灵者", en: "Summoner", tier: "初阶", role: "魔法输出", note: "依靠凭依器召唤强力魔灵发动大范围复合属性轰炸。" },
        { id: "arch-devil-summoner", name: "恶魔召唤师", en: "Devil Summoner", tier: "高阶", role: "法术核弹", note: "高阶全屏属性与异常召唤技；尤法【王家召唤师】Lv.20 前置！" }
      ]
    },
    {
      id: "berserker",
      name: "狂战士系谱",
      en: "Berserker",
      follower: "巴西利奥 (Basilio)",
      role: "物理输出",
      archetypes: [
        { id: "arch-berserker", name: "狂战士", en: "Berserker", tier: "初阶", role: "物理输出", note: "超高攻击成长与自贴坏属性弱点连击，专治硬骨头。" },
        { id: "arch-destroyer", name: "破坏者", en: "Destroyer", tier: "高阶", role: "极限破防", note: "掌握【超绝嘶吼】降敌攻防与狂暴蓄力重击；巴西利奥【王家狂战士】Lv.20 前置！" }
      ]
    },
    {
      id: "royal",
      name: "王家阿基态（7 位专属终极原型）",
      en: "Royal Archetypes",
      follower: "9月24日觉醒「君主」后解锁",
      role: "终极专属",
      isRoyalGroup: true,
      archetypes: [
        { id: "arch-prince", name: "君主", en: "Prince", tier: "王家专属", role: "全能顶点", note: "主角专属（9/24 主线自动觉醒）。掌握「王家斩」与「英雄之吼」（直接增加追击图标），全抗性极佳。" },
        { id: "arch-royal-warrior", name: "王家战士", en: "Royal Warrior", tier: "王家专属", role: "物理顶点", note: "斯特罗尔专属（30,000 MAG）。极致物理群攻与斩击核爆，清场与打 Boss 皆为顶配。" },
        { id: "arch-royal-knight", name: "王家骑士", en: "Royal Knight", tier: "王家专属", role: "守护顶点", note: "霍肯伯格专属（30,000 MAG）。全游最强防御抗性、护卫反击与魔法支援集于一身。" },
        { id: "arch-royal-thief", name: "王家盗贼", en: "Royal Thief", tier: "王家专属", role: "回避顶点", note: "灰雨专属（30,000 MAG）。极限闪避直接断掉敌人全部回合，高难三龙与红龙 MVP。" },
        { id: "arch-royal-masked-dancer", name: "王家面具舞蹈家", en: "Royal Masked Dancer", tier: "王家专属", role: "策略顶点", note: "朱娜专属（30,000 MAG）。顶配面板叠加任意弱点覆写与强力全体增伤，百搭任何配队。" },
        { id: "arch-royal-summoner", name: "王家召唤师", en: "Royal Summoner", tier: "王家专属", role: "法术顶点", note: "尤法专属（30,000 MAG）。全游最强魔法轰炸与复活/辅助综合体，合题倍率极其恐怖。" },
        { id: "arch-royal-berserker", name: "王家狂战士", en: "Royal Berserker", tier: "王家专属", role: "单体顶点", note: "巴西利奥专属（30,000 MAG）。极端血量与单次破坏力，配合蓄力一击粉碎终局 Boss。" }
      ]
    }
  ],
  royalPlans: [
    {
      id: "royal-plan-mc",
      character: "主角",
      characterEn: "Protagonist",
      archetypeId: "arch-prince",
      archetypeName: "君主（Prince）",
      magCost: 0,
      unlockTiming: "9月24日主线自动觉醒",
      highlight: "核心技「王家斩」（超高倍率万能/斩爆发）与「英雄之吼」（凭空增加 4 个半格/额外追击图标），全队绝对轴心。",
      prerequisites: [
        { id: "req-mc-story", label: "主线推进至 9月24日 圣地剧情", detail: "自动觉醒「君主」并解锁阿卡德梅全员王家系统" },
        { id: "req-mc-master", label: "将「君主」练至 Lv.20 精通", detail: "解锁高阶终极技能与奖杯《君主的英雄形象》" }
      ]
    },
    {
      id: "royal-plan-strohl",
      character: "斯特罗尔",
      characterEn: "Strohl",
      archetypeId: "arch-royal-warrior",
      archetypeName: "王家战士（Royal Warrior）",
      magCost: 30000,
      unlockTiming: "9/24 后与莫尔对话解锁",
      highlight: "物理群攻与合题爆发天花板，配合蓄力与暴击饰品可一击清场或瞬间压掉 Boss 大半血条。",
      prerequisites: [
        { id: "req-strohl-bond", label: "斯特罗尔支持者 Rank 8（MAX）", detail: "完成全部社群剧情" },
        { id: "req-strohl-samurai", label: "武士（Samurai）Lv.20", detail: "剑士 → 剑术大师 → 武士路线" },
        { id: "req-strohl-warlord", label: "军阀（Warlord）Lv.20", detail: "指挥官 → 将军 → 军阀路线" }
      ]
    },
    {
      id: "royal-plan-hulkenberg",
      character: "霍肯伯格",
      characterEn: "Hulkenberg",
      archetypeId: "arch-royal-knight",
      archetypeName: "王家骑士（Royal Knight）",
      magCost: 30000,
      unlockTiming: "9/24 后与莫尔对话解锁",
      highlight: "前置跨度最广（需要兼修法师系！），强烈建议从第四章维尔加岛前就开始顺手挂「术士 → 巫师 → 元素大师」。",
      prerequisites: [
        { id: "req-hulk-bond", label: "霍肯伯格支持者 Rank 8（MAX）", detail: "⚠️ 多段升级仅限铁甲战车车厢内触发" },
        { id: "req-hulk-paladin", label: "圣骑士（Paladin）Lv.20", detail: "护卫骑士 → 魔法骑士 → 圣骑士" },
        { id: "req-hulk-dark", label: "暗黑骑士（Dark Knight）Lv.15", detail: "骑士系高阶分支 B" },
        { id: "req-hulk-elem", label: "元素大师（Elemental Master）Lv.15", detail: "⚠️ 跨系需求：术士 → 巫师 → 元素大师" }
      ]
    },
    {
      id: "royal-plan-heismay",
      character: "灰雨",
      characterEn: "Heismay",
      archetypeId: "arch-royal-thief",
      archetypeName: "王家盗贼（Royal Thief）",
      magCost: 30000,
      unlockTiming: "9/24 后与莫尔对话解锁",
      highlight: "三龙试炼与二周目默示录红龙的第一神坦！跨系需求最多（盗贼 + 射手 + 商人），需尽早用英雄果实或顺路刷级。",
      prerequisites: [
        { id: "req-heis-bond", label: "灰雨支持者 Rank 8（MAX）", detail: "古城马尔蒂拉入队后推进" },
        { id: "req-heis-ninja", label: "忍者（Ninja）Lv.20", detail: "盗贼 → 刺客 → 忍者" },
        { id: "req-heis-dragoon", label: "龙骑兵（Dragoon）Lv.15", detail: "⚠️ 跨系需求：射手 → 狙击手 → 龙骑兵" },
        { id: "req-heis-tycoon", label: "大亨（Tycoon）Lv.15", detail: "⚠️ 跨系需求：小贩 → 大亨" }
      ]
    },
    {
      id: "royal-plan-junah",
      character: "朱娜",
      characterEn: "Junah",
      archetypeId: "arch-royal-masked-dancer",
      archetypeName: "王家面具舞蹈家（Royal Masked Dancer）",
      magCost: 30000,
      unlockTiming: "9/24 后与莫尔对话解锁",
      highlight: "任意覆写敌人弱点 + 全队强力增伤与 MP 支援，前置路线清晰集中，成型极快。",
      prerequisites: [
        { id: "req-junah-bond", label: "朱娜支持者 Rank 8（MAX）", detail: "歌剧院事件后完成羁绊" },
        { id: "req-junah-persona", label: "面具大师（Persona Master）Lv.20", detail: "假面舞者 → 面具大师" },
        { id: "req-junah-trickster", label: "诡计师（Trickster）Lv.20", detail: "小丑 → 诡计师（需解锁阿朗佐）" }
      ]
    },
    {
      id: "royal-plan-eupha",
      character: "尤法",
      characterEn: "Eupha",
      archetypeId: "arch-royal-summoner",
      archetypeName: "王家召唤师（Royal Summoner）",
      magCost: 30000,
      unlockTiming: "9/24 后与莫尔对话解锁",
      highlight: "全游戏魔法毁灭力与团队续航的最高峰，普通技与合题技均拥有毁天灭地的多属性倍率。",
      prerequisites: [
        { id: "req-eupha-bond", label: "尤法支持者 Rank 8（MAX）", detail: "龙宫神殿后入队推进" },
        { id: "req-eupha-devil", label: "恶魔召唤师（Devil Summoner）Lv.20", detail: "唤灵者 → 恶魔召唤师" },
        { id: "req-eupha-hacker", label: "灵魂骇客（Soul Hacker）Lv.20", detail: "探求旅人 → 魔法探求者 → 灵魂骇客" }
      ]
    },
    {
      id: "royal-plan-basilio",
      character: "巴西利奥",
      characterEn: "Basilio",
      archetypeId: "arch-royal-berserker",
      archetypeName: "王家狂战士（Royal Berserker）",
      magCost: 30000,
      unlockTiming: "9/24 后与莫尔对话解锁",
      highlight: "入队最晚但成长极快！备好中后期攒下的「英雄果实/光叶」可瞬间灌满破坏者与拳圣直冲王家。",
      prerequisites: [
        { id: "req-basi-bond", label: "巴西利奥支持者 Rank 8（MAX）", detail: "9月中旬后入队，最后自由月抓紧拉满" },
        { id: "req-basi-destroyer", label: "破坏者（Destroyer）Lv.20", detail: "狂战士 → 破坏者" },
        { id: "req-basi-martial", label: "拳圣（Martial Artist）Lv.20", detail: "格斗家 → 功夫大师 → 拳圣" }
      ]
    }
  ]
};
