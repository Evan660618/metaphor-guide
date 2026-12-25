window.METAPHOR_DATA = window.METAPHOR_DATA || {};

window.METAPHOR_DATA.followers = [
  {
    id: "fol-more",
    name: "莫尔",
    en: "More",
    identity: "阿卡德梅神秘学者",
    lineage: "探求者（Seeker）",
    unlock: "6月5日深夜，首次进入阿卡德梅剧情自动解锁",
    virtueGate: "按阶段完成「莫尔的课题」（非五维硬门槛）",
    warning: "每次解锁新课题请尽早完成，否则后续创思收益与技能继承格会卡进度；9月24日后与其对话解锁全员王家阿基态。",
    perks: [
      "Rank 2 解锁「莫尔的魔导器」（主菜单随时看阿基态树）与 2 格继承",
      "Rank 7 满 4 格继承并解锁【灵魂骇客】",
      "Rank 8「阿基态传教士」：装备所有阿基态全能力 +3"
    ],
    ranks: [
      { rank: 1, unlockNote: "6月5日深夜剧情自动解锁", rewards: [
        { name: "探求者的原型", effect: "队伍可研习【探求旅人】" },
        { name: "纯粹的研习", effect: "可自由更换已研习的阿基态" }
      ]},
      { rank: 2, unlockNote: "完成课题·序章（治愈士 Lv.10）", rewards: [
        { name: "探求者的风范", effect: "减少研习探求者系阿基态所需 MAG" },
        { name: "继承的艺术", effect: "探求者系技能继承格增至 2 格" },
        { name: "莫尔的魔导器", effect: "可随时从主菜单直接进入阿基态树", highlight: true }
      ]},
      { rank: 3, unlockNote: "完成课题·研习进阶", rewards: [
        { name: "探求者的原型·高阶", effect: "队伍可研习【魔法探求者】" }
      ]},
      { rank: 4, unlockNote: "完成莫尔课题", rewards: [
        { name: "支持预测", effect: "可在菜单「FOLLOWER」中提前查看所有支持者尚未获得的能力", highlight: true }
      ]},
      { rank: 5, unlockNote: "完成莫尔课题", rewards: [
        { name: "继承的真谛", effect: "探求者系技能继承格增至 3 格" }
      ]},
      { rank: 6, unlockNote: "完成莫尔课题", rewards: [
        { name: "探求者的品格", effect: "大幅减少研习探求者系阿基态所需 MAG" }
      ]},
      { rank: 7, unlockNote: "完成高阶阿基态课题", rewards: [
        { name: "探求者的原型·最高阶", effect: "队伍可研习【灵魂骇客】（尤法王家前置）", highlight: true },
        { name: "继承的精髓", effect: "探求者系技能继承格增至 4 格" }
      ]},
      { rank: 8, unlockNote: "完成最终课题", rewards: [
        { name: "阿基态传教士", effect: "主角装备任意阿基态时，全能力值永久加成 +3！", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-gallica",
    name: "加莉卡",
    en: "Gallica",
    identity: "随行妖精向导",
    lineage: "魔法师（Mage）",
    unlock: "6月6日诺德废弃矿山剧情自动解锁",
    virtueGate: "无五维要求（随主线关键节点自动升级）",
    warning: "完全不消耗自由行动时间，跟随主线自然升满 Rank 8。",
    perks: [
      "Rank 3 解锁【巫师】与「分析敌情」（指令战斗细查敌人情报）",
      "Rank 4「援军的气息」强化迷宫妖精眼情报显示",
      "Rank 8 解锁【元素大师 / 暗黑法师】与概率白嫖追击图标"
    ],
    ranks: [
      { rank: 1, unlockNote: "6月6日主线自动解锁", rewards: [
        { name: "魔法师的原型", effect: "队伍可研习【术士】（野外瞬杀回蓝神技）", highlight: true }
      ]},
      { rank: 2, unlockNote: "随主线自动升级", rewards: [
        { name: "魔法师的风范", effect: "减少研习魔法师系阿基态所需 MAG" },
        { name: "支持者的声音", effect: "即使相隔遥远也能感应支持者的升级契机" }
      ]},
      { rank: 3, unlockNote: "随主线自动升级", rewards: [
        { name: "魔法师的原型·高阶", effect: "队伍可研习【巫师】" },
        { name: "分析敌情", effect: "指令战斗中可详细分析敌人弱点与技能情报", highlight: true }
      ]},
      { rank: 4, unlockNote: "随主线自动升级", rewards: [
        { name: "继承的艺术", effect: "魔法师系技能继承格增至 2 格" },
        { name: "援军的气息", effect: "在迷宫中使用妖精眼时显示更详尽的威胁情报" }
      ]},
      { rank: 5, unlockNote: "随主线自动升级", rewards: [
        { name: "魔法师的品格", effect: "大幅减少研习魔法师系阿基态所需 MAG" }
      ]},
      { rank: 6, unlockNote: "随主线自动升级", rewards: [
        { name: "继承的真谛", effect: "魔法师系技能继承格增至 3 格" }
      ]},
      { rank: 7, unlockNote: "随主线自动升级", rewards: [
        { name: "继承的精髓", effect: "魔法师系技能继承格增至 4 格" }
      ]},
      { rank: 8, unlockNote: "随主线后期自动满级", rewards: [
        { name: "魔法师的原型·最高阶", effect: "队伍可研习【元素大师】与【暗黑法师】", highlight: true },
        { name: "胜利的决心", effect: "指令战斗中，有一定概率凭空增加我方追击图标！", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-strohl",
    name: "斯特罗尔",
    en: "Strohl",
    identity: "克雷玛尔族前贵族青年",
    lineage: "战士（Warrior）",
    unlock: "6月6日诺德废弃矿山主线加入解锁",
    virtueGate: "中后期需一定【创思/勇气】与旅途对话",
    warning: "⚠️ 部分 Rank 对话需在铁甲战车旅途车厢内触发，赶路时留意握手图标。",
    perks: [
      "Rank 6「一心同体」：待机也能拿 100% 全部经验",
      "Rank 7 解锁【武士】（王家战士 Lv.20 必备前置）",
      "Rank 8「人类杀手」对人类怪暴击率大幅提升 + 觉醒王家资格"
    ],
    ranks: [
      { rank: 1, unlockNote: "6月6日主线自动解锁", rewards: [
        { name: "战士的原型", effect: "队伍可研习【剑士】" }
      ]},
      { rank: 2, unlockNote: "大圣堂推进后对话", rewards: [
        { name: "战士的风范", effect: "减少研习战士系阿基态所需 MAG" },
        { name: "决心一击", effect: "攻击「人类」怪物时，暴击率提升" }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "战士的原型·高阶", effect: "队伍可研习【剑术大师】" }
      ]},
      { rank: 4, unlockNote: "对话推进", rewards: [
        { name: "继承的艺术", effect: "战士系技能继承格增至 2 格" }
      ]},
      { rank: 5, unlockNote: "战车旅途/城镇对话", rewards: [
        { name: "战士的品格", effect: "大幅减少研习战士系阿基态所需 MAG" },
        { name: "战斗的共鸣", effect: "斯特罗尔处于待机状态时，战斗结束后获得的经验值增加" }
      ]},
      { rank: 6, unlockNote: "战车旅途/城镇对话", rewards: [
        { name: "继承的真谛", effect: "战士系技能继承格增至 3 格" },
        { name: "一心同体", effect: "即使处于待机状态，战斗结束也能获得 100% 全部经验值", highlight: true }
      ]},
      { rank: 7, unlockNote: "完成家族故地相关支线", rewards: [
        { name: "战士的原型·最高阶", effect: "队伍可研习【武士】（王家战士前置）", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "继承的精髓", effect: "战士系技能继承格增至 4 格" },
        { name: "人类杀手", effect: "攻击「人类」怪物时，暴击率大幅提升", highlight: true },
        { name: "宏大的幻想", effect: "具备觉醒专属【王家战士】的觉悟", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-hulkenberg",
    name: "霍肯伯格",
    en: "Hulkenberg",
    identity: "卢桑特族前近卫女骑士",
    lineage: "骑士（Knight）",
    unlock: "6月10日王都陵墓剧情加入解锁",
    virtueGate: "Rank 7 需【见识】Lv.4",
    warning: "🚨【高度注意】多段 Rank 升级必须在「铁甲战车车厢内」进行！车上行程有限，看到她有握手标志务必优先处理。",
    perks: [
      "Rank 2/8「守卫的记忆/决心」：高概率替主角挡下会被打弱点加回合的攻击",
      "Rank 6「一心同体」：待机享 100% 经验",
      "Rank 7 解锁【圣骑士 / 暗黑骑士】（王家骑士双重前置）"
    ],
    ranks: [
      { rank: 1, unlockNote: "6月10日主线自动解锁", rewards: [
        { name: "骑士的原型", effect: "队伍可研习【护卫骑士】" }
      ]},
      { rank: 2, unlockNote: "铁甲战车车厢内对话", rewards: [
        { name: "骑士的风范", effect: "减少研习骑士系阿基态所需 MAG" },
        { name: "守卫的记忆", effect: "主角受到会使敌人增加行动次数的攻击时，有一定概率上前掩护", highlight: true }
      ]},
      { rank: 3, unlockNote: "铁甲战车车厢内对话", rewards: [
        { name: "骑士的原型·高阶", effect: "队伍可研习【魔法骑士】" }
      ]},
      { rank: 4, unlockNote: "战车旅途对话", rewards: [
        { name: "继承的艺术", effect: "骑士系技能继承格增至 2 格" }
      ]},
      { rank: 5, unlockNote: "战车旅途对话", rewards: [
        { name: "骑士的品格", effect: "大幅减少研习骑士系阿基态所需 MAG" },
        { name: "战斗的共鸣", effect: "霍肯伯格待机时，战斗结束后获得的经验值增加" }
      ]},
      { rank: 6, unlockNote: "战车旅途对话", rewards: [
        { name: "继承的真谛", effect: "骑士系技能继承格增至 3 格" },
        { name: "一心同体", effect: "即使处于待机状态，战斗结束也能获得 100% 全部经验值", highlight: true }
      ]},
      { rank: 7, unlockNote: "需【见识】Lv.4 对话解锁", rewards: [
        { name: "骑士的原型·最高阶", effect: "队伍可研习【圣骑士】与【暗黑骑士】", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "继承的精髓", effect: "骑士系技能继承格增至 4 格" },
        { name: "守卫的决心", effect: "主角受到会被打弱点的攻击时，有高概率挺身掩护", highlight: true },
        { name: "宏大的幻想", effect: "具备觉醒专属【王家骑士】的觉悟", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-heismay",
    name: "灰雨",
    en: "Heismay",
    identity: "罗格族（蝙蝠族）前骑士",
    lineage: "盗贼（Thief）",
    unlock: "7月4日马尔蒂拉旅馆剧情自动解锁",
    virtueGate: "Rank 2 需【口才】Lv.2；Rank 7 需【创思】Lv.4",
    warning: "包含夜晚及战车旅途对话，入队后优先拉满以便尽早解锁神坦「忍者」与王家盗贼。",
    perks: [
      "Rank 2「顺风耳」：迷宫地图直接标出所有强敌位置",
      "Rank 7 解锁【忍者】（高难三龙与红龙断回合神职）",
      "Rank 8「秒杀」先手晕眩爆发大幅提升 + 觉醒王家资格"
    ],
    ranks: [
      { rank: 1, unlockNote: "7月4日剧情自动解锁", rewards: [
        { name: "盗贼的原型", effect: "队伍可研习【盗贼】" }
      ]},
      { rank: 2, unlockNote: "需【口才】Lv.2 夜晚对话", rewards: [
        { name: "盗贼的风范", effect: "减少研习盗贼系阿基态所需 MAG" },
        { name: "顺风耳", effect: "迷宫小地图自动标示「强敌」的位置信息", highlight: true }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "盗贼的原型·高阶", effect: "队伍可研习【刺客】" }
      ]},
      { rank: 4, unlockNote: "对话推进", rewards: [
        { name: "继承的艺术", effect: "盗贼系技能继承格增至 2 格" }
      ]},
      { rank: 5, unlockNote: "旅途/夜晚对话", rewards: [
        { name: "盗贼的品格", effect: "大幅减少研习盗贼系阿基态所需 MAG" },
        { name: "战斗的共鸣", effect: "灰雨待机时，战斗结束后获得的经验值增加" }
      ]},
      { rank: 6, unlockNote: "旅途/夜晚对话", rewards: [
        { name: "继承的真谛", effect: "盗贼系技能继承格增至 3 格" },
        { name: "一心同体", effect: "即使处于待机状态，战斗结束也能获得 100% 全部经验值", highlight: true }
      ]},
      { rank: 7, unlockNote: "需【创思】Lv.4 对话解锁", rewards: [
        { name: "盗贼的原型·最高阶", effect: "队伍可研习【忍者】（终盘核心闪避坦）", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "继承的精髓", effect: "盗贼系技能继承格增至 4 格" },
        { name: "秒杀", effect: "敌人昏厥时，灰雨的先手攻击伤害大幅提升", highlight: true },
        { name: "宏大的幻想", effect: "具备觉醒专属【王家盗贼】的觉悟", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-maria",
    name: "玛丽亚",
    en: "Maria",
    identity: "蜜蜂耳语亭的善良少女",
    lineage: "施疗师（Healer）",
    unlock: "6月10日王都蜜蜂耳语亭剧情自动解锁",
    virtueGate: "Rank 2 需【气量/宽容】Lv.2；Rank 7 需【气量/宽容】Lv.4",
    warning: "⭐【全游最高优先级支持者】尽快冲到 Rank 4 解锁「快速烹饪」免耗时间！且 9月22日前夜晚别忘帮法比耶娜触发玛丽亚成就。",
    perks: [
      "⭐ Rank 4「快速烹饪的诀窍」做饭 0 耗时 + 「助威」全队加经验",
      "⭐ Rank 7「灵魂助威」大幅加经验 + 「烹饪的窍门」每次多产 1 道菜",
      "Rank 8 解锁终极治疗【弥赛亚】与 4 格继承"
    ],
    ranks: [
      { rank: 1, unlockNote: "6月10日剧情自动解锁", rewards: [
        { name: "施疗师的原型", effect: "队伍可研习【治愈士】" }
      ]},
      { rank: 2, unlockNote: "气量 Lv.2 后与法比耶娜对话", rewards: [
        { name: "施疗师的风范", effect: "减少研习施疗师系阿基态所需 MAG" }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "施疗师的原型·高阶", effect: "队伍可研习【牧师】" },
        { name: "继承的艺术", effect: "施疗师系技能继承格增至 2 格" }
      ]},
      { rank: 4, unlockNote: "对话推进（前期最高优先目标！）", rewards: [
        { name: "助威", effect: "提升战斗结算时全队获得的经验值", highlight: true },
        { name: "快速烹饪的诀窍", effect: "在铁甲战车烹饪台做饭不再消耗半天行动时间！", highlight: true }
      ]},
      { rank: 5, unlockNote: "对话推进", rewards: [
        { name: "施疗师的品格", effect: "大幅减少研习施疗师系阿基态所需 MAG" }
      ]},
      { rank: 6, unlockNote: "对话推进", rewards: [
        { name: "继承的真谛", effect: "施疗师系技能继承格增至 3 格" }
      ]},
      { rank: 7, unlockNote: "气量 Lv.4 后对话解锁", rewards: [
        { name: "灵魂助威", effect: "大幅提升战斗结算时全队获得的经验值！", highlight: true },
        { name: "烹饪的窍门", effect: "在烹饪台做饭时，每次额外多产出 1 道菜肴（翻倍做至高一匙！）", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "施疗师的原型·最高阶", effect: "队伍可研习【弥赛亚】", highlight: true },
        { name: "继承的精髓", effect: "施疗师系技能继承格增至 4 格" }
      ]}
    ]
  },
  {
    id: "fol-brigitta",
    name: "布丽吉塔",
    en: "Brigitta",
    identity: "王都尼迪亚族魔导器大商",
    lineage: "商人（Merchant）",
    unlock: "第一章见识 Lv.2 接取并完成支线《打倒运输通道上的怪物》（贝雷加回廊）",
    virtueGate: "开启需【见识】Lv.2；Rank 5 需【勇气】Lv.3；Rank 7 需【勇气】Lv.4",
    warning: "建议 6月13日左右尽早解锁，早期拿到「小贩」与魔导器店会员资格对开荒经济助力极大。",
    perks: [
      "Rank 5「商会的优惠」武器/防具/魔导器店全面打折",
      "Rank 6/7 MAG 变卖率大涨 + 解锁贵重魔导器 + 每日偶送赞助金",
      "Rank 8 解锁万能逃课神职【大亨】与 4 格继承"
    ],
    ranks: [
      { rank: 1, unlockNote: "完成支线《打倒运输通道上的怪物》", rewards: [
        { name: "商人的原型", effect: "队伍可研习【小贩】（万能爆发与刷钱利器）", highlight: true },
        { name: "会员证", effect: "获准在王都「莱肯魔导商会」购买魔导器" }
      ]},
      { rank: 2, unlockNote: "对话推进", rewards: [
        { name: "商人的风范", effect: "减少研习商人系阿基态所需 MAG" }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "继承的艺术", effect: "商人系技能继承格增至 2 格" },
        { name: "商人的变卖术", effect: "在 MAG 变卖所兑换资金的汇率提升" }
      ]},
      { rank: 4, unlockNote: "对话推进", rewards: [
        { name: "继承的真谛", effect: "商人系技能继承格增至 3 格" },
        { name: "一应俱全", effect: "扩充「莱肯魔导商会」的在售商品种类" }
      ]},
      { rank: 5, unlockNote: "需【勇气】Lv.3 对话解锁", rewards: [
        { name: "商会的优惠", effect: "在武器店、防具店与魔导器店消费时享全场折扣！", highlight: true }
      ]},
      { rank: 6, unlockNote: "对话推进", rewards: [
        { name: "商人的品格", effect: "大幅减少研习商人系阿基态所需 MAG" },
        { name: "商人的变卖术·极", effect: "MAG 变卖所兑换资金的汇率大幅提升" }
      ]},
      { rank: 7, unlockNote: "需【勇气】Lv.4 对话解锁", rewards: [
        { name: "魔导器盛典", effect: "魔导器店上架顶级贵重商品与稀有饰品", highlight: true },
        { name: "上等木箱", effect: "推进至新一天时，偶尔收到装有大额赞助金的木箱" }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "商人的原型·最高阶", effect: "队伍可研习【大亨】（灰雨王家前置+三龙逃课神职）", highlight: true },
        { name: "继承的精髓", effect: "商人系技能继承格增至 4 格" }
      ]}
    ]
  },
  {
    id: "fol-bardon",
    name: "巴登",
    en: "Bardon",
    identity: "古城马尔蒂拉自卫团长",
    lineage: "指挥官（Commander）",
    unlock: "完成第二章主线《抓捕真拐骗犯行动》（克里安特城）后在古城对话解锁",
    virtueGate: "Rank 5 需【口才】Lv.3；Rank 7 需完成古城防卫支线；Rank 8 需 9月26日后",
    warning: "Rank 6「快速换人术」让战斗换人只消耗半格图标，高难战战术灵活性翻倍！",
    perks: [
      "Rank 4「防卫队列术」全员后排加防 + 每日偶寄乡村补给包裹",
      "⭐ Rank 6「快速换人术」战斗中换待机成员仅耗半格追击图标",
      "Rank 7「完美避难术」必定逃跑成功；Rank 8 解锁【军阀】"
    ],
    ranks: [
      { rank: 1, unlockNote: "完成克里安特城主线后对话解锁", rewards: [
        { name: "军师的原型", effect: "队伍可研习【指挥官】" }
      ]},
      { rank: 2, unlockNote: "对话推进", rewards: [
        { name: "军师的风范", effect: "减少研习指挥官系阿基态所需 MAG" }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "军师的原型·高阶", effect: "队伍可研习【将军】" },
        { name: "继承的艺术", effect: "指挥官系技能继承格增至 2 格" }
      ]},
      { rank: 4, unlockNote: "对话推进", rewards: [
        { name: "防卫队列术", effect: "全队均处于后排时，全体防御力额外提升" },
        { name: "乡村包裹", effect: "进入第二天时，偶尔寄来装有实用道具的补给包裹" }
      ]},
      { rank: 5, unlockNote: "需【口才】Lv.3 对话解锁", rewards: [
        { name: "继承的真谛", effect: "指挥官系技能继承格增至 3 格" },
        { name: "避难术", effect: "提升指令战斗中「逃跑」的成功率" }
      ]},
      { rank: 6, unlockNote: "对话推进", rewards: [
        { name: "军师的品格", effect: "大幅减少研习指挥官系阿基态所需 MAG" },
        { name: "快速换人术", effect: "指令战斗中与待机队友换人时，消耗的追击图标减半！", highlight: true }
      ]},
      { rank: 7, unlockNote: "完成支线《打倒逼近马尔蒂拉的威胁》", rewards: [
        { name: "完美避难术", effect: "除特定剧情战外，指令战斗中「逃跑」100% 必定成功", highlight: true }
      ]},
      { rank: 8, unlockNote: "9月26日后最终对话解锁", rewards: [
        { name: "军师的原型·最高阶", effect: "队伍可研习【军阀】（斯特罗尔王家前置）", highlight: true },
        { name: "继承的精髓", effect: "指挥官系技能继承格增至 4 格" }
      ]}
    ]
  },
  {
    id: "fol-alonzo",
    name: "阿朗佐",
    en: "Alonzo",
    identity: "深谙黑市与情报的尼迪亚族青年",
    lineage: "小丑（Faker）",
    unlock: "第二章抵达马尔蒂拉后完成其支线委托解锁",
    virtueGate: "推进需高阶【创思/想象力】与【勇气】门槛",
    warning: "⭐【顶级功能型 COOP】Rank 7 解锁全城镇魔法店暗市稀有饰品 + 免查全敌弱点，强烈建议 8 月冲满！",
    perks: [
      "Rank 4 全城镇魔法店打折 + 委托赏金全面提高",
      "⭐ Rank 7「与魔法店的交涉·真」解锁神级暗市饰品 + 「奇策师的洞察力」全敌自动分析",
      "Rank 8 解锁【诡计师】（朱娜王家前置）与 4 格继承"
    ],
    ranks: [
      { rank: 1, unlockNote: "完成马尔蒂拉阿朗佐支线解锁", rewards: [
        { name: "小丑的原型", effect: "队伍可研习【小丑（骗子）】" }
      ]},
      { rank: 2, unlockNote: "对话推进", rewards: [
        { name: "小丑的风范", effect: "减少研习小丑系阿基态所需 MAG" }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "继承的艺术", effect: "小丑系技能继承格增至 2 格" }
      ]},
      { rank: 4, unlockNote: "需【创思】门槛对话", rewards: [
        { name: "与魔法店的交涉", effect: "在所有城镇的「魔法店」购物时享专属优惠", highlight: true },
        { name: "乖僻者的献身", effect: "完成各类委托时获得的金钱报酬大幅增加" }
      ]},
      { rank: 5, unlockNote: "对话推进", rewards: [
        { name: "继承的真谛", effect: "小丑系技能继承格增至 3 格" }
      ]},
      { rank: 6, unlockNote: "对话推进", rewards: [
        { name: "小丑的品格", effect: "大幅减少研习小丑系阿基态所需 MAG" }
      ]},
      { rank: 7, unlockNote: "高阶五维对话（必冲神级节点！）", rewards: [
        { name: "与魔法店的交涉·真", effect: "所有城镇魔法店上架顶级暗市饰品（减合题消耗/强力被动等）！", highlight: true },
        { name: "奇策师的洞察力", effect: "直接解锁除部分特殊强敌外的全部敌人弱点与分析情报！", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "小丑的原型·最高阶", effect: "队伍可研习【诡计师】（朱娜王家前置）", highlight: true },
        { name: "继承的精髓", effect: "小丑系技能继承格增至 4 格" }
      ]}
    ]
  },
  {
    id: "fol-neuras",
    name: "纽拉斯",
    en: "Neuras",
    identity: "铁甲战车专属天才工程师",
    lineage: "射手（Gunner）",
    unlock: "7月5日前后科美罗村支线解锁，随后通过收集各地迷宫「遗物」逐级推进",
    virtueGate: "无五维门槛（完全按交付遗物数量自动升 Rank）",
    warning: "不占用五维门槛，每次探索支线迷宫（如 8/5 叹息之墓底层）务必仔细开箱找齐遗物！",
    perks: [
      "Rank 2/5「轰炸 / 地毯式轰炸」战车甲板战开局自动轰炸敌军大伤",
      "Rank 7「改造培育器」战车植物培育器每次多收 1 份珍稀植物",
      "Rank 8 解锁【龙骑兵】（灰雨王家前置）与 4 格继承"
    ],
    ranks: [
      { rank: 1, unlockNote: "7月5日科美罗村支线解锁", rewards: [
        { name: "炮兵的原型", effect: "队伍可研习【射手】" }
      ]},
      { rank: 2, unlockNote: "交付遗物推进", rewards: [
        { name: "轰炸", effect: "铁甲战车甲板战斗开局时，自动炮击对敌人造成先手伤害", highlight: true },
        { name: "炮兵的风范", effect: "减少研习射手系阿基态所需 MAG" }
      ]},
      { rank: 3, unlockNote: "交付遗物推进", rewards: [
        { name: "炮兵的原型·高阶", effect: "队伍可研习【狙击手】" }
      ]},
      { rank: 4, unlockNote: "交付遗物推进", rewards: [
        { name: "继承的艺术", effect: "射手系技能继承格增至 2 格" }
      ]},
      { rank: 5, unlockNote: "交付遗物推进（如叹息之墓遗物）", rewards: [
        { name: "地毯式轰炸", effect: "战车甲板战斗开局炮击强化为造成大量先手伤害！", highlight: true },
        { name: "炮兵的品格", effect: "大幅减少研习射手系阿基态所需 MAG" }
      ]},
      { rank: 6, unlockNote: "交付遗物推进", rewards: [
        { name: "继承的真谛", effect: "射手系技能继承格增至 3 格" }
      ]},
      { rank: 7, unlockNote: "交付遗物推进", rewards: [
        { name: "改造培育器", effect: "铁甲战车植物培育器每次可收获的植物数量 +1", highlight: true }
      ]},
      { rank: 8, unlockNote: "交付全部遗物解锁", rewards: [
        { name: "炮兵的原型·最高阶", effect: "队伍可研习【龙骑兵】（灰雨王家前置）", highlight: true },
        { name: "继承的精髓", effect: "射手系技能继承格增至 4 格" }
      ]}
    ]
  },
  {
    id: "fol-junah",
    name: "朱娜",
    en: "Junah",
    identity: "帕里帕斯族传奇歌姬",
    lineage: "假面舞者（Masked Dancer）",
    unlock: "第三章布莱港相关主线与支线迷宫后加入解锁",
    virtueGate: "需【创思/想象力】与迷宫协助",
    warning: "Rank 2/8「治愈凯歌 / 献给英雄的凯歌」全队战后回蓝是中后期长迷宫续航神技！",
    perks: [
      "⭐ Rank 2/8「治愈凯歌 / 献给英雄的凯歌」战斗结束全队自动回 MP",
      "Rank 6 解锁【面具大师】；Rank 7「一心同体」待机 100% 经验",
      "Rank 8 4 格继承 + 觉醒【王家面具舞蹈家】资格"
    ],
    ranks: [
      { rank: 1, unlockNote: "完成布莱港朱娜入队支线解锁", rewards: [
        { name: "舞蹈家的原型", effect: "队伍可研习【假面舞者】（强行赋予弱点核心）", highlight: true }
      ]},
      { rank: 2, unlockNote: "对话推进", rewards: [
        { name: "舞蹈家的风范", effect: "减少研习假面舞者系阿基态所需 MAG" },
        { name: "治愈凯歌", effect: "战斗结束时，全队所有成员自动恢复少量 MP！", highlight: true }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "继承的艺术", effect: "假面舞者系技能继承格增至 2 格" },
        { name: "战斗的共鸣", effect: "朱娜待机时，战斗结束后获得的经验值增加" }
      ]},
      { rank: 4, unlockNote: "对话推进", rewards: [
        { name: "舞蹈家的品格", effect: "大幅减少研习假面舞者系阿基态所需 MAG" }
      ]},
      { rank: 5, unlockNote: "对话推进", rewards: [
        { name: "继承的真谛", effect: "假面舞者系技能继承格增至 3 格" }
      ]},
      { rank: 6, unlockNote: "对话推进", rewards: [
        { name: "舞蹈家的原型·最高阶", effect: "队伍可研习【面具大师】（王家前置）", highlight: true }
      ]},
      { rank: 7, unlockNote: "对话推进", rewards: [
        { name: "一心同体", effect: "即使朱娜处于待机状态，战斗结束也能获得 100% 全部经验值", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "献给英雄的凯歌", effect: "大幅强化「治愈凯歌」战后全队 MP 恢复量！", highlight: true },
        { name: "继承的精髓", effect: "假面舞者系技能继承格增至 4 格" },
        { name: "宏大的幻想", effect: "具备觉醒专属【王家面具舞蹈家】的觉悟", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-eupha",
    name: "尤法",
    en: "Eupha",
    identity: "维尔加岛穆斯塔里族巫女",
    lineage: "召唤师（Summoner）",
    unlock: "第四章攻克维尔加岛龙宫神殿后正式入队解锁",
    virtueGate: "需高阶【见识】与【口才】",
    warning: "入队已至 8 月底，请优先安排日程推至 Rank 8 开启全游最强魔法职业【王家召唤师】。",
    perks: [
      "Rank 2/8「异教的教义/秘密仪式」全队大幅降低中「不安」异常概率",
      "Rank 6 解锁【恶魔召唤师】；Rank 7「一心同体」待机 100% 经验",
      "Rank 8 4 格继承 + 觉醒【王家召唤师】资格"
    ],
    ranks: [
      { rank: 1, unlockNote: "龙宫神殿主线通关入队解锁", rewards: [
        { name: "召唤士的原型", effect: "队伍可研习【唤灵者】" }
      ]},
      { rank: 2, unlockNote: "对话推进", rewards: [
        { name: "异教的教义", effect: "降低队伍全员被施加异常状态「不安」的概率" },
        { name: "召唤士的风范", effect: "减少研习召唤师系阿基态所需 MAG" }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "战斗的共鸣", effect: "尤法待机时，战斗结束后获得的经验值增加" },
        { name: "继承的艺术", effect: "召唤师系技能继承格增至 2 格" }
      ]},
      { rank: 4, unlockNote: "对话推进", rewards: [
        { name: "召唤士的品格", effect: "大幅减少研习召唤师系阿基态所需 MAG" }
      ]},
      { rank: 5, unlockNote: "对话推进", rewards: [
        { name: "继承的真谛", effect: "召唤师系技能继承格增至 3 格" }
      ]},
      { rank: 6, unlockNote: "高阶五维对话", rewards: [
        { name: "召唤士的原型·最高阶", effect: "队伍可研习【恶魔召唤师】（王家前置）", highlight: true }
      ]},
      { rank: 7, unlockNote: "对话推进", rewards: [
        { name: "一心同体", effect: "即使尤法处于待机状态，战斗结束也能获得 100% 全部经验值", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "异教的秘密仪式", effect: "进一步大幅降低全队中「不安」异常状态的概率", highlight: true },
        { name: "继承的精髓", effect: "召唤师系技能继承格增至 4 格" },
        { name: "宏大的幻想", effect: "具备觉醒专属【王家召唤师】的觉悟", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-basilio",
    name: "巴西利奥",
    en: "Basilio",
    identity: "帕里帕斯族豪迈战士（菲德利奥的弟弟）",
    lineage: "狂战士（Berserker）",
    unlock: "9月中旬阿尔塔维利歌剧院重大剧情转折后入队解锁",
    virtueGate: "需【创思/想象力】与【口才】",
    warning: "⚠️ 最晚入队的队友！9月26日进入最终自由月后，只要看到他有握手标志一律排第一顺位推进。",
    perks: [
      "Rank 2/8「野兽的嗅觉/豁达」对野兽与人类怪闪避率大幅提升",
      "Rank 6 解锁【破坏者】（掌握降攻防神技「超绝嘶吼」）",
      "Rank 7 待机 100% 经验；Rank 8 觉醒【王家狂战士】资格"
    ],
    ranks: [
      { rank: 1, unlockNote: "9月中旬阿尔塔维利主线入队解锁", rewards: [
        { name: "狂战士的原型", effect: "队伍可研习【狂战士（战狂）】" }
      ]},
      { rank: 2, unlockNote: "对话推进", rewards: [
        { name: "狂战士的风范", effect: "减少研习狂战士系阿基态所需 MAG" },
        { name: "野兽的嗅觉", effect: "巴西利奥受野兽或人类怪物攻击时，闪避率提升" }
      ]},
      { rank: 3, unlockNote: "对话推进", rewards: [
        { name: "继承的艺术", effect: "狂战士系技能继承格增至 2 格" },
        { name: "战斗的共鸣", effect: "巴西利奥待机时，战斗结束后获得的经验值增加" }
      ]},
      { rank: 4, unlockNote: "对话推进", rewards: [
        { name: "狂战士的品格", effect: "大幅减少研习狂战士系阿基态所需 MAG" }
      ]},
      { rank: 5, unlockNote: "对话推进", rewards: [
        { name: "继承的真谛", effect: "狂战士系技能继承格增至 3 格" }
      ]},
      { rank: 6, unlockNote: "对话推进", rewards: [
        { name: "狂战士的原型·最高阶", effect: "队伍可研习【破坏者】（王家前置+超绝嘶吼）", highlight: true }
      ]},
      { rank: 7, unlockNote: "对话推进", rewards: [
        { name: "一心同体", effect: "即使巴西利奥处于待机状态，战斗结束也能获得 100% 全部经验值", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终自由月完成最终羁绊", rewards: [
        { name: "继承的精髓", effect: "狂战士系技能继承格增至 4 格" },
        { name: "野兽的豁达", effect: "巴西利奥受野兽或人类怪物攻击时，闪避率大幅提升", highlight: true },
        { name: "宏大的幻想", effect: "具备觉醒专属【王家狂战士】的觉悟", highlight: true }
      ]}
    ]
  },
  {
    id: "fol-catherina",
    name: "凯瑟琳娜",
    en: "Catherina",
    identity: "直爽热忱的帕里帕斯族赏金猎人",
    lineage: "格斗家（Brawler）",
    unlock: "第一章主线/地下纳骨堂结识，后续随旅途偶遇与城镇对话推进",
    virtueGate: "主要随主线章节与铁甲战车旅途遭遇自动推进",
    warning: "探索神级辅助 COOP：Rank 5 显发光点、Rank 7 显迷宫全部宝箱 + 迷宫场外强力助战！",
    perks: [
      "Rank 3「赏金追加」征兵所讨伐赏金全面上涨 + 解锁【功夫大师】",
      "Rank 5/6 显迷宫发光采集点 + 全城镇杂货铺购物打折",
      "⭐ Rank 7「寻宝」小地图显全部宝箱 + 特定迷宫助战；Rank 8 解锁【拳圣】"
    ],
    ranks: [
      { rank: 1, unlockNote: "第一章结识自动解锁", rewards: [
        { name: "格斗家的原型", effect: "队伍可研习【格斗家（武僧）】" }
      ]},
      { rank: 2, unlockNote: "旅途/城镇遭遇推进", rewards: [
        { name: "格斗家的风范", effect: "减少研习格斗家系阿基态所需 MAG" }
      ]},
      { rank: 3, unlockNote: "战车旅途偶遇推进", rewards: [
        { name: "格斗家的原型·高阶", effect: "队伍可研习【功夫大师】" },
        { name: "赏金追加", effect: "完成城镇征兵所讨伐委托时，获得额外赏金", highlight: true }
      ]},
      { rank: 4, unlockNote: "旅途遭遇推进", rewards: [
        { name: "继承的艺术", effect: "格斗家系技能继承格增至 2 格" }
      ]},
      { rank: 5, unlockNote: "旅途遭遇推进", rewards: [
        { name: "赏金猎人的嗅觉", effect: "在迷宫中自动标示未探索区域的发光采集点位置", highlight: true },
        { name: "格斗家的品格", effect: "大幅减少研习格斗家系阿基态所需 MAG" }
      ]},
      { rank: 6, unlockNote: "中后期城镇对话", rewards: [
        { name: "继承的真谛", effect: "格斗家系技能继承格增至 3 格" },
        { name: "打点行装的交涉", effect: "在各个城镇「杂货铺」购物时享全面折扣", highlight: true }
      ]},
      { rank: 7, unlockNote: "后期对话解锁", rewards: [
        { name: "寻宝", effect: "迷宫地图自动显示未探索区域的全部宝箱位置！", highlight: true },
        { name: "并肩作战的决心", effect: "凯瑟琳娜会在特定迷宫中现身，战斗开局施放强力助战攻击", highlight: true }
      ]},
      { rank: 8, unlockNote: "最终羁绊对话", rewards: [
        { name: "格斗家的原型·最高阶", effect: "队伍可研习【拳圣】（巴西利奥王家前置）", highlight: true },
        { name: "继承的精髓", effect: "格斗家系技能继承格增至 4 格" }
      ]}
    ]
  }
];
