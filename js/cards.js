// 文件路径相对于各模式的 root。卡片编号只需在同一模式、同一分类内唯一。
var GARDEN_MODES = {
    patrol: {
        name: '花园巡防官',
        root: 'data/garden/',
        starts: [
            'starts/s001-误入次领域.json',
            'starts/s002-彩花的午后巡逻.json',
            'starts/s003-地铁早高峰.json',
            'starts/s004-全民偶像的生日会.json',
            'starts/s005-千奈和桔梗的约会.json',
            'starts/s009-夜樱优香的暑假.json',
            'starts/s0010-继承了堕天使之体的她，会遇到自己的救赎吗.json',
            'starts/s0011-教主降临！身份暴露？身为主教的她将何去何从？.json',
            'starts/s0012-秋叶原的午后.json',
            'starts/s0013-星宫的三周年演出.json',
            'starts/s0014-星宫琉璃的南海度假之旅.json',
            'starts/s0016-巫依与噩恋的小日常.json',
            'starts/s0018-巡防长官醒来后.json',
            'starts/s0020-文京区的公寓.json',
            'starts/s0022-神崎澪的日常.json',
            'starts/s0023-曼哈顿上空的主教.json',
            'starts/s0044-夜央悠与巡防官.json',
            'starts/s0067-彩花和白雪的冰棒.json',
            'starts/s0068-游乐场偶遇.json'
        ],
        submissions: [
            'submissions/sub0013-焰的宅邸.json',
            'submissions/sub0014-捡到个小堕天使.json',
            'submissions/sub0022-邪恶记者.json',
            'submissions/sub0035-枯萎教会大侵攻！跟我一起守营！.json',
            'submissions/sub0036-枯萎教会大侵攻！是雏菊就防守一百天！.json',
            'submissions/sub0037-开局继承百亿和佣兵公司，登上影子帝王的宝座吧！.json',
            'submissions/sub0038-东京陷落！雏菊沉没之日！？.json',
            'submissions/sub0042-第一会议室的异动.json',
            'submissions/sub0043-影子的友谊.json',
            'submissions/sub0044-琉璃与前辈的重逢.json',
            'submissions/sub0050-比武大会.json'
        ],
        characters: [
            'characters/长风.json',
            'characters/爱尔温.json'
        ],
        mods: [
            'mods/mod0018-用户的设定1.json',
            'mods/mod0019-用户的设定2.json',
            'mods/mod0020-用户清单（占位）.json',
            'mods/mod0022-神崎澪补充设定（占位）.json',
            'mods/mod0044-星宫的南海小岛.json',
            'mods/mod0066-花园法案（占位）.json',
            'mods/mod0067-彩花的妈妈.json',
            'mods/mod0069-角色补充设定（占位）.json'
        ],
        startCollections: [
            'collections/collection-开局合集.json'
        ],
        submissionCollections: [],
        modCollections: []
    },
    academy: {
        name: '花园预备学院',
        root: 'data/academy/',
        starts: [
            'starts/s0001-新生报到日.json'
        ],
        submissions: [
            'submissions/sub0001-消失的社团招新牌.json'
        ],
        characters: [
            'characters/林芽.json'
        ],
        mods: [
            'mods/mod0001-温室观察课.json'
        ],
        startCollections: [],
        submissionCollections: [],
        modCollections: []
    }
};
