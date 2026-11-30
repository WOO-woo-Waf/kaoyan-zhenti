/* ============================================================
   2020 英语（一）· 完形填空 + 阅读 Text 1 精讲 —— 数据层
   纯静态、file:// 友好；由 topics/2020-english1/app.js 渲染。
   原文与答案取自 subjects/english/data/paper/2020.json 与 wx/2020.js。
   ============================================================ */
window.__TOPIC__ = {
  meta: {
    id: '2020-english1',
    year: 2020,
    paper: '英语（一）',
    title: '2020 英语（一）· 完形 + Text 1 精讲',
    subtitle: '完形 20 空逐空 + 阅读 Text 1 逐句 · 错题 4/6/8/16/19 · 疑问 10/11/12/15/17',
    examDate: '2019-12-21',
    note: '错题与疑问均按本人自述标注；未标注的题视为已掌握，仅给「为什么不能换」的一句话。'
  },

  /* ==========================================================
     一、完形填空
     ========================================================== */
  cloze: {
    topic: '替「周日烤肉」辩护：反讽 FSA 用证据不足的健康警告吓唬公众',
    thread: '传统受威胁 → FSA 发警告 → 质疑证据不足 → 替美食辩护、批其过度',
    attitude: ['guilty pleasure', 'food police', 'alarmist advice', 'no hard proof', 'pushy / overprotective', 'no one listening'],

    paragraphs: [
      {
        n: 1,
        sents: [
          { id: 'c1', en: "Even if families don't sit down to eat together as frequently as before, millions of Britons will nonetheless have got a share this weekend of one of that nation's great traditions: the Sunday roast.", zh: '即便如今家人不像从前那样经常围坐吃饭，这个周末仍有数百万英国人分享到这个国家的伟大传统之一：周日烤肉。' },
          { id: 'c2', en: '[[1]] a cold winter\'s day, few culinary pleasures can [[2]] it.', zh: '在寒冷的冬日，几乎没有哪种饮食之乐能比得上它。' },
          { id: 'c3', en: 'Yet as we report now, the food police are determined that this [[3]] should be rendered yet another guilty pleasure [[4]] to damage our health.', zh: '然而正如我们现在所报道的，「食品警察」们认定，这一享受应被定为又一项「有罪的快感」——一项保准会损害健康的快感。' }
        ]
      },
      {
        n: 2,
        sents: [
          { id: 'c4', en: 'The Food Standards Authority (FSA) has [[5]] a public warning about the risks of a compound called acrylamide that forms in some foods cooked [[6]] high temperatures.', zh: '英国食品标准局（FSA）就一种名为丙烯酰胺的化合物的风险发布公开警告，该化合物会在某些高温烹制的食物中形成。' },
          { id: 'c5', en: 'This means that people should [[7]] crisping their roast potatoes, reject thin-crust pizzas and only [[8]] toast their bread.', zh: '这意味着人们应避免把烤土豆烤得焦脆、拒绝薄底披萨，面包也只烤到半焦。' },
          { id: 'c6', en: 'But where is the evidence to support such alarmist advice?', zh: '但支撑这种危言耸听之建议的证据在哪里？' },
          { id: 'c7', en: '[[9]] studies have shown that acrylamide can cause neurological damage in mice, there is no [[10]] evidence that it causes cancer in humans.', zh: '尽管研究显示丙烯酰胺可致老鼠神经损伤，但并无确凿证据表明它使人致癌。' }
        ]
      },
      {
        n: 3,
        sents: [
          { id: 'c8', en: 'Scientists say the compound is [[11]] to cause cancer but have no hard scientific proof.', zh: '科学家说该化合物很可能致癌，但没有确凿的科学证据。' },
          { id: 'c9', en: '[[12]] the precautionary principle, it could be argued that it is [[13]] to follow the FSA advice.', zh: '基于预防原则，可以说遵循 FSA 的建议是明智的。' },
          { id: 'c10', en: '[[14]], it was rumoured that smoking caused cancer for years before the evidence was found to prove a [[15]].', zh: '毕竟，吸烟致癌的传闻流传多年，之后才找到证据证明二者的关联。' }
        ]
      },
      {
        n: 4,
        sents: [
          { id: 'c11', en: 'Doubtless a piece of boiled beef can always be [[16]] up on Sunday alongside some steamed vegetables, without the Yorkshire pudding and no wine.', zh: '诚然，一块水煮牛肉总能在周日端上桌，配些蒸蔬菜——既没有约克郡布丁，也没有葡萄酒。' },
          { id: 'c12', en: 'But would life be worth living?', zh: '可这样的生活还值得过吗？' },
          { id: 'c13', en: '[[17]], the FSA says it is not telling people to cut out roast foods [[18]], but to reduce their lifetime intake.', zh: '平心而论，FSA 说它并非要人们彻底戒掉烤制食物，而是减少终身摄入量。' },
          { id: 'c14', en: 'However, their [[19]] risks coming across as being pushy and overprotective.', zh: '然而，他们这场宣传运动有可能让人觉出咄咄逼人、过度保护。' },
          { id: 'c15', en: 'Constant health scares just [[20]] with no one listening.', zh: '没完没了的健康恐慌，最终只会落得无人理会。' }
        ]
      }
    ],

    blanks: [
      {
        no: 1, answer: 'B', type: '固定搭配', mine: false,
        opts: { A: 'In', B: 'On', C: 'Till', D: 'Towards' },
        key: 'on + 具体某一天',
        sent: "[[1]] a cold winter's day, few culinary pleasures can match it.",
        why: "a cold winter's day 是「某个具体日子」，英语里「在某天」恒用 on（on a cold day / on that morning）。这条搭配规则直接给答案。",
        on: { A: 'In 接较大时段（in winter / in the morning），不接具体某天。', B: '✓ on + 具体某天。', C: 'Till「直到」是时间终点，与「某个冬日」不成框架。', D: 'Towards 表朝向，towards evening 才成立。' }
      },
      {
        no: 2, answer: 'A', type: '词义辨析', mine: false,
        opts: { A: 'match', B: 'express', C: 'satisfy', D: 'influence' },
        key: 'few + can = 几乎没有能比得上',
        sent: 'few culinary pleasures can [[2]] it.',
        why: '主语 few（几乎没有）+ 后文盛赞，要表达「没别的美食之乐能与之匹敌」。match = 与……相匹敌。',
        on: { A: '✓ match = 比得上、匹敌。', B: 'express 表达：乐趣不是表达的施动者。', C: 'satisfy 满足：主宾颠倒（是食物满足人，不是乐趣满足食物）。', D: 'influence 影响：与「盛赞」无关。' }
      },
      {
        no: 3, answer: 'D', type: '词义辨析', mine: false,
        opts: { A: 'patience', B: 'concern', C: 'surprise', D: 'enjoyment' },
        key: 'pleasure → enjoyment → guilty pleasure 同义复现',
        sent: 'the food police are determined that this [[3]] should be rendered yet another guilty pleasure...',
        why: 'this 回指前句 culinary pleasures，后文又是 guilty pleasure。两头的 pleasure 把空锁死在「享受」。',
        on: { A: 'patience 耐心：与吃烤肉的享受无关。', B: 'concern 担忧：负面词，与 guilty pleasure 里的 pleasure 对不上。', C: 'surprise 惊喜：前文没出现，无回指对象。', D: '✓ enjoyment 享受：回指 pleasure，并被后文 pleasure 复现。' }
      },
      {
        no: 4, answer: 'B', type: '词义辨析（分词定语）', mine: true,
        opts: { A: 'intensified', B: 'guaranteed', C: 'compelled', D: 'privileged' },
        key: 'guaranteed to damage 是后置定语，不是谓语',
        sent: 'this enjoyment should be rendered yet another guilty pleasure [[4]] to damage our health.',
        why: '先看句法：render + 宾语 + 名词（使……变成……）；guaranteed to damage our health 是过去分词短语作后置定语，修饰 another guilty pleasure，全块 = 一项保准会损害健康的快感。你把它当谓语读，句子就在 pleasure 后面多出第二个谓语，结构崩掉，只能去挑「看着像谓语」的词——这就是错因。',
        deep: 'be guaranteed to do = 必定、保准（同族：be bound / sure / certain to do 同强度；be likely / apt to do 弱一档）。注意这里不是被动语态，是「形容词性分词 + to do」的固定结构。',
        on: {
          A: 'intensified：intensify 及物/不及物都成立（intensify efforts），但不接 to do，intensified to damage 不成立。词族：intense 强烈的 / intensive 密集的 / intensity 强度。',
          B: '✓ guaranteed：be guaranteed to do，搭配对、成分对、语义对，还带反讽（食品警察「打包票」它有害）。',
          C: 'compelled：compel 只能 compel sb to do（强迫某人做），宾语必须是有意志的施事；「快感被强迫去损害健康」对象错位。词族：compulsion 强迫 / compulsory 必修的、强制的 / compelling 令人信服的、引人入胜的。',
          D: 'privileged：be privileged to do 语法成立，但意思是「有幸做」，褒义，与 damage our health 冲突。最阴的干扰项——搭配能过，语义反了。'
        }
      },
      {
        no: 5, answer: 'C', type: '词义辨析', mine: false,
        opts: { A: 'ignored', B: 'received', C: 'issued', D: 'cancelled' },
        key: 'issue a warning = 发布警告',
        sent: 'The FSA has [[5]] a public warning about the risks of a compound called acrylamide...',
        why: '后文全是 FSA 在劝公众，可见它是警告的发出方。issue a warning 是固定搭配。',
        on: { A: 'ignored 无视：与后文大力劝告矛盾。', B: 'received 收到：把 FSA 当成接收方，方向反了。', C: '✓ issued：issue a warning / issue a statement。', D: 'cancelled 取消：下文警告仍在执行。' }
      },
      {
        no: 6, answer: 'D', type: '固定搭配（介词）', mine: true,
        opts: { A: 'under', B: 'by', C: 'for', D: 'at' },
        key: 'at + 温度读数（中文「在……下」的陷阱）',
        sent: 'some foods cooked [[6]] high temperatures.',
        why: 'at 标记「某个量值点」：温度、速度、价格、比率、角度都用它。口诀：at 接表盘上的读数。中文「在高温下」直接搬成 under 是母语负迁移。',
        deep: '对照：at high temperatures（在高温下）、at high speed、at a low price、at a rate of 5%｜under pressure（在压力下）、under control（在控制下）。「在…下」不等于 under，要看后面是不是「读数」。',
        on: {
          A: 'under 接状态/条件/控制，不接具体量值：under pressure / under control / under construction。',
          B: 'by 表方式或增减幅度：by bus / rise by 5%。',
          C: 'for 表时长、目的、价钱：for two hours / for sale。',
          D: '✓ at：at high temperatures 是标准说法。'
        }
      },
      {
        no: 7, answer: 'B', type: '词义辨析（并列同向）', mine: true,
        opts: { A: 'forget', B: 'avoid', C: 'finish', D: 'regret' },
        key: '与 reject、only partially 三项并列，方向是「少做/别做」',
        sent: 'people should [[7]] crisping their roast potatoes, reject thin-crust pizzas and only partially toast their bread.',
        why: 'should 后挂三个动词原形：avoid crisping（avoid + doing）／(should) reject sth／(should) toast sth。and 一连，三项必须同向：避免、拒绝、只烤半焦。',
        deep: '整句意思（配合第 8 题一起看）：「这意味着人们应当避免把烤土豆烤得焦脆、拒绝薄脆底披萨，而且面包也只烤到半焦。」为什么这样劝？因为第 4 句说丙烯酰胺在「高温烹制」的食物里形成——把食物烤到焦脆、烤到深色，正是产生它的条件。所以三项并列其实是同一个减害动作的三种说法：别烤焦。',
        on: { A: 'forget + doing = 忘记做过某事，是记忆问题，不是劝诫。', B: '✓ avoid + doing = 避免做。', C: 'finish 完成：鼓励做，方向相反。', D: 'regret + doing = 后悔做过，是事后情绪。' }
      },
      {
        no: 8, answer: 'C', type: '词义辨析（程度副词）', mine: true,
        opts: { A: 'easily', B: 'regularly', C: 'partially', D: 'initially' },
        key: 'only + 副词修饰 toast，要「只烤到一部分」',
        sent: 'only [[8]] toast their bread.',
        why: 'only 强调「仅仅、有限度」。前半已经劝「别烤焦」，此处要「面包只烤到部分程度」= 别烤到焦脆。only partially = 仅部分地。',
        deep: '位置要看准：only partially 修饰的是动词 toast（烤的程度），不是修饰整句。整句三个动作的减害逻辑见第 7 题。',
        on: { A: 'easily 轻易地：与「烤的程度」无关。', B: 'regularly 经常：鼓励多做，与减害相反。', C: '✓ partially：部分地，与 only 呼应。', D: 'initially 起初：时间副词，变成「只一开始烤」，与减害无关。' }
      },
      {
        no: 9, answer: 'C', type: '逻辑关系（让步）', mine: false,
        opts: { A: 'If', B: 'Since', C: 'While', D: 'Unless' },
        key: '前「有害于鼠」、后「无证于人」，让步对比',
        sent: '[[9]] studies have shown that acrylamide can cause neurological damage in mice, there is no conclusive evidence that it causes cancer in humans.',
        why: '一「有」一「无」构成让步对照：尽管动物身上有害，人身上无确凿致癌证据。',
        on: { A: 'If 引假设条件，但前句是已证实事实（studies have shown）。', B: 'Since 强加因果：对鼠有害推不出对人无证据。', C: '✓ While = 尽管。', D: 'Unless 引否定条件，讲不通。' }
      },
      {
        no: 10, answer: 'A', type: '词义辨析', mine: false,
        opts: { A: 'conclusive', B: 'external', C: 'secondary', D: 'negative' },
        key: '与第 8 句 no hard scientific proof 同义复现',
        sent: 'there is no [[10]] evidence that it causes cancer in humans.',
        why: '作者要强调的是「缺的是**确凿、定论性**的证据」，不是缺「次要证据」或「外部证据」。conclusive evidence 是法律/学术高频搭配；conclude 结束、得出结论 → conclusive 结论性的、确凿的，反义 inconclusive 无定论的。',
        deep: '你记成「A 选项 secondary」——字母串了：A 是 conclusive，C 才是 secondary。secondary = 第二等的、从属的、次要的（second + -ary），也指中学的（secondary school）、继发的（secondary infection），搭配 be secondary to sth。temporary 是另一个词：tempor-（时间）→ 暂时的，同族 contemporary、tempo。三个词要分开记：conclusive 证据够定论／secondary 地位次要／temporary 时间暂时。',
        on: {
          A: '✓ conclusive：no conclusive evidence = 无确凿证据，与 no hard scientific proof 呼应。',
          B: 'external 外部的：讲证据的**来源**，本题讲**强度**，维度不对。对比 internal、exterior/interior、extreme。',
          C: 'secondary 次要的：no secondary evidence = 没有次要证据，语义空转。',
          D: 'negative 否定的/阴性的：没有「否定证据」反而说明有正面证据，与作者立场相反。'
        }
      },
      {
        no: 11, answer: 'A', type: '词义辨析（语气强度）', mine: false,
        opts: { A: 'likely', B: 'bound', C: 'insufficient', D: 'slow' },
        key: 'but no hard proof ⇒ 只能说「很可能」',
        sent: 'Scientists say the compound is [[11]] to cause cancer but have no hard scientific proof.',
        why: 'but 后是「没有确凿证据」，前面就只能弱断言「很可能」。证据强度必须与断言强度匹配。',
        deep: 'bound 的讲法：bind（捆绑）的过去分词 → 被绑住、受约束 → 引申出必然性，be bound to do = 必定。你原来说「沿着某个边界被限制所以一定会做」，方向摸到了，但核心义是「必然」不是「被限制在范围内」。同源另两支：bound 界限 → boundary / border；bound 跳跃 → bounce / rebound。搭配：be bound by law 受法律约束 / be bound for Shanghai 开往 / out of bounds 禁入。若填 bound，就成了「必定致癌」却又「没有确凿证据」，自相矛盾。',
        on: { A: '✓ likely：be likely to do，与 but 后半匹配。', B: 'bound：be bound to do = 必定，语气过强，与 no hard proof 冲突。', C: 'insufficient：insufficient 不接 to do，且「不足以致癌」偏离「科学家说它可能致癌」。', D: 'slow：与论点无关。' }
      },
      {
        no: 12, answer: 'C', type: '固定搭配（短语介词）', mine: false,
        opts: { A: 'In addition to', B: 'At the cost of', C: 'On the basis of', D: 'In contrast to' },
        key: '后半是从原则推出的结论 ⇒ 依据关系',
        sent: '[[12]] the precautionary principle, it could be argued that it is advisable to follow the FSA advice.',
        why: '「可以论证说遵循 FSA 建议是明智的」正是「以预防原则为依据」推出的结论，所以是 On the basis of（基于、根据）。',
        deep: '四短语判位：In addition to 除……之外（还），= besides / as well as，落点是**累加**（你说「额外」，方向对但落点要改成「除了这个还有」，且它是介词短语，不是形容词 extra/additional）。At the cost of 以……为代价。On the basis of 基于。In contrast to 与……形成对比（你说「和什么对比」理解对，但字母是 D；同族 in contrast with、by contrast）。依据类还要收：on the grounds of / in light of / by virtue of。',
        on: {
          A: 'In addition to：前面没有「另一个依据」可补充，逻辑悬空。',
          B: 'At the cost of：没有「牺牲原则换取什么」的意思。',
          C: '✓ On the basis of：原则是论证的依据。',
          D: 'In contrast to：后半顺着原则推，并非与之相反，方向反了。'
        }
      },
      {
        no: 13, answer: 'D', type: '词义辨析', mine: false,
        opts: { A: 'interesting', B: 'fortunate', C: 'urgent', D: 'advisable' },
        key: '预防原则推出「谨慎可取」',
        sent: 'it could be argued that it is [[13]] to follow the FSA advice.',
        why: 'it is advisable to do = 做某事是明智可取的，与 On the basis of the precautionary principle 顺承。',
        on: { A: 'interesting 有趣的：评价维度错。', B: 'fortunate 幸运的：语义不通。', C: 'urgent 紧急的：程度过强，作者并不认为刻不容缓。', D: '✓ advisable：明智可取的。' }
      },
      {
        no: 14, answer: 'B', type: '逻辑关系（补充论据）', mine: false,
        opts: { A: 'As usual', B: 'After all', C: 'By definition', D: 'In particular' },
        key: '举吸烟先例支撑上句论断',
        sent: '[[14]], it was rumoured that smoking caused cancer for years before the evidence was found to prove a connection.',
        why: '前句说「基于预防原则，谨慎听从是明智的」；后句用吸烟「先有传言、多年后才有证据」做先例，属于补充支撑理由，用 After all（毕竟）。',
        deep: 'rumour（英）/rumor（美）：n. 谣言、传闻；v. 传闻。本句句式：it was rumoured that... —— it 形式主语 + that 主语从句 + 被动，「据传／有传言说」，同类 it is said / reported / believed that...。派生 rumoured adj. 传闻中的，be rumoured to be。时态要注意：主句过去被动 + before 从句过去时 + for years 修饰「传言持续多年」。',
        on: { A: 'As usual 像往常一样：讲频率惯性，不举先例。', B: '✓ After all = 毕竟，引出支撑理由。', C: 'By definition 按定义：不涉及定义推演。', D: 'In particular 尤其：前句非泛述、后句非其中一项。' }
      },
      {
        no: 15, answer: 'A', type: '词义辨析', mine: false,
        opts: { A: 'connection', B: 'combination', C: 'resemblance', D: 'pattern' },
        key: '前文 smoking caused cancer ⇒ 要证两者的「关联」',
        sent: 'before the evidence was found to prove a [[15]].',
        why: '要证明的是吸烟与癌之间的关联，connection 正指两点之间的关系。搭配：a connection between A and B、in connection with sth（与……有关）。',
        deep: '一句记住差别：connection 是两点之间的线；combination 是几样东西合成一个整体（combine）；resemblance 是两边看起来像（resemble）；pattern 是重复出现的形状（规律、模式）。另外注意作者的分寸感：前文说 smoking caused cancer（因果），这里只降到 prove a connection（关联）——先证关联再谈因果，正是科学表述的严谨。',
        on: { A: '✓ connection。', B: 'combination：多物合为一体，不指因果/统计关联。', C: 'resemblance：指外观性质相像。', D: 'pattern：指反复出现的规律。' }
      },
      {
        no: 16, answer: 'D', type: '固定搭配（短语动词）', mine: true,
        opts: { A: 'made', B: 'used', C: 'saved', D: 'served' },
        key: '主语是食物 + 餐桌场景 ⇒ serve up 端上',
        sent: 'a piece of boiled beef can always be [[16]] up on Sunday alongside some steamed vegetables, without the Yorkshire pudding and no wine.',
        why: '情态 + be + 过去分词，主语 a piece of boiled beef 是受事（被端上来的东西）。on Sunday + alongside some steamed vegetables 是餐桌场景。serve up = 端上、供应（饭菜）。',
        deep: '四个 up 短语必须分清：make up 编造/组成/化妆/弥补；use up 用尽；save up 攒钱；serve up 端上（饭菜）、提供（借口）。up 的核心义之一是「完全、彻底」（eat up / use up / finish up / burn up），serve up 是「端齐、端上桌」。整句：「诚然，一块水煮牛肉总能在周日端上桌，配些蒸菜——既没有约克郡布丁，也没有葡萄酒。」接着 But would life be worth living? 作者的潜台词是：光「能吃饱」不叫生活。without...and no... 是口语化的并列否定，不是语法错。',
        on: {
          A: 'made up：编造、组成、化妆、弥补，不表端菜。',
          B: 'used up：用尽，「把牛肉用尽」与「端上桌享用」不符。',
          C: 'saved up：攒钱、储存。',
          D: '✓ served up：端上、供应（饭菜）。'
        }
      },
      {
        no: 17, answer: 'C', type: '逻辑关系（评注性状语）', mine: false,
        opts: { A: 'To be brief', B: 'For instance', C: 'To be fair', D: 'In general' },
        key: '通篇批 FSA，此处退一步替它说句公道话',
        sent: '[[17]], the FSA says it is not telling people to cut out roast foods entirely, but to reduce their lifetime intake.',
        why: '前文一路嘲讽（food police、alarmist advice），此处却转述 FSA 的自我澄清「不是全禁、只是减量」——这是让步性的公允评价，只能 To be fair（平心而论）。',
        deep: '这类空叫「评注性状语 / disjunct」：修饰的不是句子内容，而是说话人的态度。判法是把选项代进去问：作者此刻在**举例**、在**补充理由**、在**让步**，还是在**概括**？In general = 总的来说、一般说来（你说「通常」，意思对），但它是概括，会把「退一步讲公道」的态度转折抹平；且 In general 后接概括性判断，不接某机构的具体澄清。',
        on: { A: 'To be brief 简言之：用于概括收束。', B: 'For instance 例如：后句不是举例。', C: '✓ To be fair 平心而论。', D: 'In general 总的来说：丢掉了让步公允的态度。' }
      },
      {
        no: 18, answer: 'A', type: '词义辨析（对照）', mine: false,
        opts: { A: 'entirely', B: 'gradually', C: 'reluctantly', D: 'carefully' },
        key: 'not ... entirely but reduce：完全戒 vs 减量',
        sent: 'it is not telling people to cut out roast foods [[18]], but to reduce their lifetime intake.',
        why: 'not...but 对照：前半 cut out（戒掉）要与后半 reduce（减少）形成「全 vs 部分」的对照，故填 entirely（完全地）。',
        on: { A: '✓ entirely：完全地。', B: 'gradually 逐渐：与 reduce 同向，构不成对照。', C: 'reluctantly 不情愿：描述态度。', D: 'carefully 仔细：修饰方式。' }
      },
      {
        no: 19, answer: 'D', type: '词义辨析（名词回指）', mine: true,
        opts: { A: 'promise', B: 'competition', C: 'experience', D: 'campaign' },
        key: '回指 FSA「发警告→反复劝告→澄清减量」的整条动作链',
        sent: 'However, their [[19]] risks coming across as being pushy and overprotective.',
        why: '物主代词后必须是名词，且要能「显得 pushy（咄咄逼人）、overprotective（过度保护）」——能「显得」的只能是行为/活动。campaign = （宣传/推广/竞选/军事）运动，正概括 FSA 的整套行动。',
        deep: '句式：risk + doing（有……之虞，不能 risk to do）；come across as = 给人……印象；as being + adj. 中 being 是动名词，把形容词名词化。campaign 三义要一起记：军事战役、竞选运动、宣传/推广运动；派生 campaigner（活动人士）。名词空的动作：往上找动作链，不要在本题句子内部找。',
        on: {
          A: 'promise 承诺：FSA 没作过承诺，主语行为对不上。',
          B: 'competition 竞争：文中无竞争关系。',
          C: 'experience 经验/经历：是状态而非行动，不能「显得咄咄逼人」。',
          D: '✓ campaign。'
        }
      },
      {
        no: 20, answer: 'B', type: '固定搭配（短语动词）', mine: false,
        opts: { A: 'follow up', B: 'end up', C: 'open up', D: 'pick up' },
        key: '收尾句，落得「没人听」',
        sent: 'Constant health scares just [[20]] with no one listening.',
        why: 'end up with + 名词 = 以……告终、落得；此处「没完没了的健康恐慌最终落得无人理会」，是全文讽刺的收束。',
        deep: 'scare：n. 恐慌、惊吓（a health scare 健康恐慌事件 / a bomb scare / scare tactics）；v. 使害怕（scare sb off）；派生 scared（人感到害怕）、scary（事物吓人）。health scares 隐含「被夸大」，呼应 alarmist、pushy。just 在此是「只能、无非」，加重讽刺。',
        on: { A: 'follow up 跟进：无结果义。', B: '✓ end up with。', C: 'open up 打开/开放。', D: 'pick up 捡起、好转：方向相反。' }
      }
    ],

    diag: {
      errors: [
        { no: 4, sym: '把分词定语当谓语', fix: '先判成分：名词后面跟的 to do 短语，主干往往已经完整' },
        { no: 6, sym: '中文「在……下」直译成 under', fix: '看空后是不是「读数」：温度/速度/价格/比率一律 at' },
        { no: 8, sym: '并列项没摊开', fix: '把 and 连接的三项写成一行，同向同形两条约束一压' },
        { no: 16, sym: 'up 短语没按场景锁', fix: '先看主语能否当受事，再用场景（食物/钱/故事）配对' },
        { no: 19, sym: '名词空没回指', fix: '名词空七成是上文动作的概括名词，往上一段找' }
      ],
      actions: [
        '先判词性再判词义：名词后可能是分词定语；动词前是副词；should 后是动词原形；物主代词后是行为名词。',
        '找并列、摊成一行：and / or / but 两端同向同形，一压死两个选项。',
        '盯否定词与强度词：no / few / only / but 决定断言强度（likely vs bound、partially vs regularly）。',
        '名词空往上回指：上一段的动作链就是答案。',
        '介词按量纲记：at 读数、on 具体某天、in 年/月/季、by 幅度/方式、for 时长/目的/价钱、under 条件/控制/压力。'
      ]
    }
  },

  /* ==========================================================
     二、阅读 Text 1
     ========================================================== */
  reading: {
    title: 'Text 1 · 英国的「文化城镇」奖',
    gist: '一群工党议员提议设立英国「文化城镇」奖。作者先转述提案与理由，再摆出两种冷眼看法（安慰奖 / 自我庆祝狂热），接着提醒「称号不是万能药」、真正成功者要做长期改造，最后明确表态：该提案值得欢迎，文化大臣应把它变成行动。',
    stance: '总体赞成（Favourable）：对提案本身支持，对「怎么才算办成功」提出高要求。混淆点在于第二段的 cynic 是「别人」的视角，不是作者的态度。',

    paras: [
      {
        n: 1,
        sents: [
          { id: 'r1', en: 'A group of Labour MPs, among them Yvette Cooper, are bringing in the new year with a call to institute a UK "town of culture" award.', zh: '一群工党议员（其中包括伊薇特·库珀）在新年之际发出呼吁，要设立英国的「文化城镇」奖。' },
          { id: 'r2', en: 'The proposal is that it should sit alongside the existing city of culture title, which was held by Hull in 2017, and has been awarded to Coventry for 2021.', zh: '提案主张，该奖项应与现有的「文化之城」称号并列——后者 2017 年由赫尔持有，并已授予考文垂（2021 年）。' },
          { id: 'r3', en: 'Cooper and her colleagues argue that the success of the crown for Hull, where it brought in £220m of investment and an avalanche of arts, ought not to be confined to cities.', zh: '库珀及其同事认为，赫尔获得这一桂冠所取得的成功——它为当地带来 2.2 亿英镑投资和大量艺术活动——不应只局限于城市。' },
          { id: 'r4', en: "Britain's towns, it is true, are not prevented from applying, but they generally lack the resources to put together a bid to beat their bigger competitors.", zh: '诚然，英国的城镇并未被禁止申请，但它们通常缺乏资源去组织一份能与更大对手竞争的申办材料。' },
          { id: 'r5', en: 'A town of culture award could, it is argued, become an annual event, attracting funding and creating jobs.', zh: '有人主张，「文化城镇」奖可以成为年度活动，吸引资金、创造就业。' }
        ]
      },
      {
        n: 2,
        sents: [
          { id: 'r6', en: 'Some might see the proposal as a booby prize for the fact that Britain is no longer able to apply for the much more prestigious title of European capital of culture, a sought-after award bagged by Glasgow in 1990 and Liverpool in 2008.', zh: '有些人可能把这一提案看成「安慰奖」，因为英国已无法再申请声望高得多的「欧洲文化之都」称号——那是格拉斯哥 1990 年、利物浦 2008 年拿下的抢手奖项。' },
          { id: 'r7', en: 'A cynic might speculate that the UK is on the verge of disappearing into an endless fever of self-celebration in its desperation to reinvent itself for the post-Brexit world: after town of culture, who knows what will follow—village of culture? Suburb of culture? Hamlet of culture?', zh: '一位愤世嫉俗者也许会推测：英国正濒临陷入一场无休止的自我庆祝狂热，因为它急于为后脱欧时代重塑自身——「文化城镇」之后，谁知道还会有什么？「文化村庄」？「文化郊区」？「文化小村」？' }
        ]
      },
      {
        n: 3,
        sents: [
          { id: 'r8', en: 'It is also wise to recall that such titles are not a cure-all.', zh: '同样明智的是记住：这类称号并非万能药。' },
          { id: 'r9', en: 'A badly run "year of culture" washes in and washes out of a place like the tide, bringing prominence for a spell but leaving no lasting benefits to the community.', zh: '运作不善的「文化年」会像潮水一样涌入又退去，带来一时的知名度，却不给社区留下持久的益处。' },
          { id: 'r10', en: 'The really successful holders of such titles are those that do a great deal more than fill hotel bedrooms and bring in high-profile arts events and good press for a year.', zh: '真正成功的称号持有者，做的远不止于把酒店客房住满、办一年高调的艺术活动、博取一年的好评。' },
          { id: 'r11', en: 'They transform the aspirations of the people who live there; they nudge the self-image of the city into a bolder and more optimistic light.', zh: '它们改变当地居民的志向；它们把城市的自我形象推向更大胆、更乐观的一面。' },
          { id: 'r12', en: 'It is hard to get right, and requires a remarkable degree of vision, as well as cooperation between city authorities, the private sector, community groups and cultural organisations.', zh: '这很难做好，需要非凡的远见，也需要市政当局、私营部门、社区团体与文化组织之间的合作。' },
          { id: 'r13', en: "But it can be done: Glasgow's year as European capital of culture can certainly be seen as one of a complex series of factors that have turned the city into the powerhouse of art, music and theatre that it remains today.", zh: '但这是做得到的：格拉斯哥作为「欧洲文化之都」的那一年，完全可以被视为一系列复杂因素之一——正是这些因素把该市变成了今日依然是艺术、音乐和戏剧重镇的地方。' }
        ]
      },
      {
        n: 4,
        sents: [
          { id: 'r14', en: 'A "town of culture" could be not just about the arts but about honouring a town\'s peculiarities—helping sustain its high street, supporting local facilities and above all celebrating its people.', zh: '「文化城镇」不仅可以关乎艺术，还可以关乎尊重一个城镇的特色——帮助维持其商业大街、支持本地设施，最重要的是颂扬它的居民。' },
          { id: 'r15', en: 'Jeremy Wright, the culture secretary, should welcome this positive, hope-filled proposal, and turn it into action.', zh: '文化大臣杰里米·赖特应当欢迎这个积极、充满希望的提案，并把它付诸行动。' }
        ]
      }
    ],

    questions: [
      {
        no: 21, answer: 'C', type: '细节题', mine: false,
        stem: 'Cooper and her colleagues argue that a "town of culture" award could____',
        opts: { A: "consolidate the town-city ties in Britain.", B: "promote cooperation among Britain's towns.", C: "increase the economic strength of Britain's towns.", D: "focus Britain's limited resources on cultural events." },
        locate: 'A town of culture award could, it is argued, become an annual event, attracting funding and creating jobs.',
        why: '定位句说「吸引资金、创造就业」，C 把它抽象成 economic strength（经济实力），且 of Britain\'s towns 也精确对应。',
        on: { A: '无中生有：文中没谈城镇与城市之间的「纽带」。', B: '张冠李戴：第三段的 cooperation 是市政当局/私营部门/社区团体/文化组织之间，不是城镇之间。', C: '✓ 正确。', D: '偷换概念：原文讲小镇「缺乏申办资源」，不是国家要集中资源办文化活动。' }
      },
      {
        no: 22, answer: 'B', type: '细节题（段内观点）', mine: true,
        stem: 'According to Paragraph 2, the proposal might be regarded by some as____',
        opts: { A: 'a sensible compromise.', B: 'a self-deceiving attempt.', C: 'an eye-catching bonus.', D: 'an inaccessible target.' },
        locate: 'Some might see the proposal as a booby prize for the fact that Britain is no longer able to apply for... / A cynic might speculate that the UK is on the verge of disappearing into an endless fever of self-celebration in its desperation to reinvent itself...',
        why: '第二段给了两个「别人」的冷眼视角：①booby prize（安慰奖，因为拿不到欧洲文化之都）②cynic 觉得这是「急于重塑自我的自我庆祝狂热」。self-deceiving attempt（自欺欺人的尝试）正好把「拿不到大奖只好自设小奖＋自我庆祝」两层合成一句。',
        deep: '这题的关键是「限定主语 some / a cynic」——问的是第二段里某些人怎么看，不是作者怎么看。段落句首 Some might see、A cynic might speculate 这两个主语一出现，就该把「作者态度」暂时搁一边。四个选项的感情色彩也帮忙：sensible、eye-catching bonus 是正向词，与 booby prize / desperation / endless fever 的贬义场冲突；inaccessible target 说的是「难以达成的目标」，而这段话的重点是「自我安慰」，且 inaccessible 在原文描述的是 European capital of culture（脱欧后申不了），不是 town of culture 提案本身。',
        on: {
          A: '与原文相反：sensible 是正向评价，而 booby prize / desperation / self-celebration 全是贬义嘲讽。',
          B: '✓ 正确：self-deceiving 对应 desperation + self-celebration 的复合语义。',
          C: '与原文相反：bonus、eye-catching 都是正向，原文是「拿不到大奖只好自设小奖」。',
          D: '张冠李戴：难达成的是欧洲文化之都，且在原文里 inaccessible 指的是「申不了」，不是提案本身。'
        }
      },
      {
        no: 23, answer: 'D', type: '细节题（必要条件）', mine: false,
        stem: 'The author suggests that a title holder is successful only if it____',
        opts: { A: 'endeavours to maintain its image.', B: 'meets the aspiration of its people.', C: 'brings its local arts to prominence.', D: 'commits to its long-term growth.' },
        locate: 'The really successful holders of such titles are those that do a great deal more than fill hotel bedrooms and bring in high-profile arts events and good press for a year.',
        why: 'more than ... for a year（超越一年的短期效应）+ transform aspirations / nudge self-image（长期改造），对应 long-term growth。',
        on: { A: '与原文相反：原文是 nudge self-image into a bolder light（改变形象），不是 maintain（维持）。', B: '偷换概念：原文是 transform aspirations（改变志向），不是 meets（满足）。', C: '以偏概全：high-profile arts events 被作者列为「做得还不够」的短期活动。', D: '✓ 正确。' }
      },
      {
        no: 24, answer: 'B', type: '例证目的题', mine: false,
        stem: 'Glasgow is mentioned in Paragraph 3 to present____',
        opts: { A: 'a contrasting case.', B: 'a supporting example.', C: 'a background story.', D: 'a related topic.' },
        locate: 'But it can be done: Glasgow\'s year as European capital of culture can certainly be seen as one of a complex series of factors that have turned the city into the powerhouse of art, music and theatre that it remains today.',
        why: 'Glasgow 是为前一句 It can be done（难，但做得到）作佐证的，典型 supporting example。',
        on: { A: '偷换概念：前文没有失败案例与它对照。', B: '✓ 正确。', C: '偷换概念：它是核心证据，不是背景铺垫。', D: '偷换概念：related topic 把明确的支持关系模糊化。' }
      },
      {
        no: 25, answer: 'C', type: '态度题', mine: true,
        stem: "What is the author's attitude towards the proposal?",
        opts: { A: 'Skeptical.', B: 'Objective.', C: 'Favourable.', D: 'Critical.' },
        locate: 'Jeremy Wright, the culture secretary, should welcome this positive, hope-filled proposal, and turn it into action. / But it can be done.',
        why: '末段作者用 should welcome（应当欢迎）+ positive、hope-filled（积极、充满希望）直接表态，并呼吁「付诸行动」——Favourable。第三段 But it can be done 也在给可行性背书。',
        deep: '你说「全程没读出赞同」，难点在三处「看起来在批评」的地方，其实都不是在否定提案本身：①第二段的 booby prize / cynic / self-celebration 都有明确主语——Some might see、A cynic might speculate，是**转述别人**的冷眼，作者只是把反对声音摆出来；②第三段的 It is also wise to recall、It is hard to get right 是**提醒怎么才算办成功**（对执行提要求），不是否定提案；③a badly run "year of culture" 批评的是「运作不善」的那种，作者紧接着说 The really successful holders... 给出正面标准。判断作者态度的锚点是最后一句的 should welcome + turn it into action：祈使 + 正向定语，是全文唯一一次作者自己开口表态。',
        on: {
          A: '张冠李戴：Skeptical 是第二段 A cynic 的态度，作者用 might / Some 标明那是别人的视角。',
          B: '以偏概全：Objective 意味着只陈述不表态，但 should welcome ... and turn it into action 是明确表态且带情感倾向。',
          C: '✓ Favourable：末段祈使句 + positive / hope-filled，加上第三段 But it can be done。',
          D: '与原文相反：hard to get right 是提醒难度，不是否定提案。'
        }
      }
    ],

    difficult: [
      {
        id: 'd1', tag: 'P1 · 第 1 句', en: 'A group of Labour MPs, among them Yvette Cooper, are bringing in the new year with a call to institute a UK "town of culture" award.',
        zh: '一群工党议员（其中包括伊薇特·库珀）在新年之际发出呼吁，要设立英国的「文化城镇」奖。',
        layers: [
          { label: '主干', text: 'A group of Labour MPs ... are bringing in the new year', note: '现在进行时表「正在做／眼下就在做」，新闻体常用。' },
          { label: '插入语', text: 'among them Yvette Cooper', note: 'among them = among the MPs，倒装式插入语，先跳过不影响主干。' },
          { label: '方式状语', text: 'with a call to institute a UK "town of culture" award', note: 'with + 名词 + to do：带着一个「要设立……的呼吁」。' },
          { label: '不定式作定语', text: 'a call to institute ...', note: 'to institute 修饰 call（什么样的呼吁）。' }
        ],
        point: 'institute 这里不是名词「机构」，是动词「设立、创立」（institute a prize / a system）。名词义 research institute、institute of technology 也要会。bring in 除了「迎来（新年）」，还常考「引入（措施）」「带来（收入）」。'
      },
      {
        id: 'd2', tag: 'P1 · 第 3 句（你点名的句子）', en: 'Cooper and her colleagues argue that the success of the crown for Hull, where it brought in £220m of investment and an avalanche of arts, ought not to be confined to cities.',
        zh: '库珀及其同事认为，赫尔获得这一桂冠所取得的成功——它为当地带来 2.2 亿英镑投资和大量艺术活动——不应只局限于城市。',
        layers: [
          { label: '主句', text: 'Cooper and her colleagues argue that ...', note: 'that 引导宾语从句，argue that = 主张、认为（不是「争吵」）。' },
          { label: '从句主干', text: 'the success of the crown for Hull ... ought not to be confined to cities', note: 'ought not to be done = 不应该被……；情态 + 被动。' },
          { label: '非限制性定语从句', text: ', where it brought in £220m of investment and an avalanche of arts,', note: 'where 指代 in Hull；it 指 the crown / Hull 获奖这件事。插入成分，先划掉读主干。' },
          { label: '核心搭配', text: 'be confined to cities', note: 'confine A to B = 把 A 限制在 B 之内。' }
        ],
        point: 'be confined to = 局限于、被限制在……（你问的这点：对）。同族：confine oneself to 只谈/只做；be confined to bed 卧床不起；confines（n. 边界、范围）。crown 本义王冠，此处喻「桂冠、头衔」；avalanche 雪崩 → 大量（an avalanche of + 不可数/复数）。'
      },
      {
        id: 'd3', tag: 'P1 · 第 4 句', en: "Britain's towns, it is true, are not prevented from applying, but they generally lack the resources to put together a bid to beat their bigger competitors.",
        zh: '诚然，英国的城镇并未被禁止申请，但它们通常缺乏资源去组织一份能与更大对手竞争的申办材料。',
        layers: [
          { label: '让步插入', text: ', it is true,', note: '= 诚然、确实如此，插入语，删掉不影响结构。' },
          { label: '第一分句（被动）', text: "Britain's towns ... are not prevented from applying", note: 'prevent sb from doing 的被动：没有被阻止去申请。' },
          { label: '转折 + 第二分句', text: 'but they generally lack the resources to put together a bid to beat their bigger competitors', note: 'lack 及物动词直接接宾语（不接 in / of）；to put together a bid 是不定式作定语，修饰 resources；to beat ... 又是 bid 的定语。' }
        ],
        point: '这句是「先承认、再转折」的典型让步结构：not prevented（法律上允许）↔ lack the resources（事实上做不到）。考研细节题常在这里设「偷换」——把「缺乏资源」写成「被禁止」。'
      },
      {
        id: 'd4', tag: 'P2 · 第 1 句', en: 'Some might see the proposal as a booby prize for the fact that Britain is no longer able to apply for the much more prestigious title of European capital of culture, a sought-after award bagged by Glasgow in 1990 and Liverpool in 2008.',
        zh: '有些人可能把这一提案看成「安慰奖」，因为英国已无法再申请声望高得多的「欧洲文化之都」称号——那是格拉斯哥 1990 年、利物浦 2008 年拿下的抢手奖项。',
        layers: [
          { label: '主句', text: 'Some might see the proposal as a booby prize', note: 'see A as B = 把 A 看作 B；might 缓和语气。' },
          { label: '原因状语', text: 'for the fact that Britain is no longer able to apply for ...', note: 'for + 名词短语表原因；the fact that 后接同位语从句说明 fact 的内容。' },
          { label: '同位语', text: ', a sought-after award bagged by Glasgow in 1990 and Liverpool in 2008', note: 'a sought-after award 是 European capital of culture 的同位语；bagged 是过去分词作后置定语（被……拿下的）。' }
        ],
        point: 'booby prize = 安慰奖、愚人奖（原指给最后一名的搞笑奖品），此处指「拿不到大奖只好给的次等安慰」。sought-after = 抢手的（seek 的过去分词 sought + after）；bag（v.）猎获、拿下——两个都是考研熟词僻义的高发点。'
      },
      {
        id: 'd5', tag: 'P2 · 第 2 句（生词最密）', en: 'A cynic might speculate that the UK is on the verge of disappearing into an endless fever of self-celebration in its desperation to reinvent itself for the post-Brexit world: after town of culture, who knows what will follow—village of culture? Suburb of culture? Hamlet of culture?',
        zh: '一位愤世嫉俗者也许会推测：英国正濒临陷入一场无休止的自我庆祝狂热，因为它急于为后脱欧时代重塑自身——「文化城镇」之后，谁知道还会有什么？「文化村庄」？「文化郊区」？「文化小村」？',
        layers: [
          { label: '主句', text: 'A cynic might speculate that ...', note: 'speculate that = 推测说；that 引导宾语从句。' },
          { label: '从句主干', text: 'the UK is on the verge of disappearing into an endless fever of self-celebration', note: 'be on the verge of doing = 濒临、即将；disappear into = 陷入（消失进）。' },
          { label: '原因状语', text: 'in its desperation to reinvent itself for the post-Brexit world', note: 'in one\'s desperation to do = 在迫切想做某事的驱动下；for 表目的。' },
          { label: '冒号后', text: 'after town of culture, who knows what will follow—village of culture? ...', note: '冒号引出具体化，三个反问是嘲讽式列举。' }
        ],
        point: 'cynic = 愤世嫉俗者（大写 Cynic 是古希腊犬儒学派）；cynical 愤世嫉俗的。speculate 词根 spec-（看，拉丁 specere）→ 观望 → 推测；同族：spectacle、inspect、perspective、suspect、species。你记的「spec = 看」对，但 speculate 在此是「推测」，不是「投机」——投机要用 speculate in/on 加金融语境。on the verge of = 濒临（verge 边缘，= on the brink / edge of）。reinvent = 重新塑造（re- 再 + invent 创造）；reinvent the wheel 白费力气重复已有发明。post-Brexit：Brexit = Britain + exit，post- 之后。'
      },
      {
        id: 'd6', tag: 'P3 · 第 2 句', en: 'A badly run "year of culture" washes in and washes out of a place like the tide, bringing prominence for a spell but leaving no lasting benefits to the community.',
        zh: '运作不善的「文化年」会像潮水一样涌入又退去，带来一时的知名度，却不给社区留下持久的益处。',
        layers: [
          { label: '主语', text: 'A badly run "year of culture"', note: 'badly run 是「副词 + 过去分词」作前置定语 = 运作不善的。' },
          { label: '谓语', text: 'washes in and washes out of a place like the tide', note: 'wash in / wash out 对举（涌入／退去），like the tide 明喻。' },
          { label: '结果状语', text: 'bringing prominence for a spell but leaving no lasting benefits', note: '两个现在分词并列：带来……但不留下……；for a spell = 一段时间。' }
        ],
        point: 'prominence = 显要、突出、知名度；prominent 突出的、显眼的；rise to prominence 崭露头角；bring sth to prominence 使……受关注。spell（n.）一段（短）时间，与动词「拼写」同形不同义——熟词僻义考点。'
      },
      {
        id: 'd7', tag: 'P3 · 第 4 句（nudge / transform）', en: 'They transform the aspirations of the people who live there; they nudge the self-image of the city into a bolder and more optimistic light.',
        zh: '它们改变当地居民的志向；它们把城市的自我形象推向更大胆、更乐观的一面。',
        layers: [
          { label: '并列分句一', text: 'They transform the aspirations of the people who live there', note: 'transform + 宾语；who live there 是定语从句修饰 people。' },
          { label: '并列分句二', text: 'they nudge the self-image of the city into a bolder and more optimistic light', note: 'nudge A into B = 把 A 轻推入 B；into ... light 是「以……的面貌呈现」。' }
        ],
        point: 'transform = 使转变形态（trans- 横跨 + form 形状），不是「转移」——「转移」是 transfer / transport（运输）、transplant（移植）、transmit（传送）。nudge = 轻推、（以温和方式）推动，也可指「微调」（nudge the price up）。这句是全文的价值判断核心，也是第 23 题的定位句：transform ≠ meet（满足），nudge into a bolder light ≠ maintain（维持）。'
      },
      {
        id: 'd8', tag: 'P3 · 第 6 句（双层定语从句）', en: "But it can be done: Glasgow's year as European capital of culture can certainly be seen as one of a complex series of factors that have turned the city into the powerhouse of art, music and theatre that it remains today.",
        zh: '但这是做得到的：格拉斯哥作为「欧洲文化之都」的那一年，完全可以被视为一系列复杂因素之一——正是这些因素把该市变成了今日依然是艺术、音乐和戏剧重镇的地方。',
        layers: [
          { label: '前句', text: 'But it can be done', note: 'it 指「把文化年办好」这件事；can be done 被动。' },
          { label: '主句', text: "Glasgow's year ... can certainly be seen as one of a complex series of factors", note: 'be seen as = 被视为；one of + 复数名词。' },
          { label: '第一层定语从句', text: 'that have turned the city into the powerhouse of art, music and theatre', note: 'that 作主语，指 factors；turn A into B = 把 A 变成 B。' },
          { label: '第二层定语从句', text: 'that it remains today', note: 'that 指 powerhouse，在从句中作表语（it remains the powerhouse today）。' }
        ],
        point: '双层 that 从句是考研长难句的常客，判断靠「that 在从句里充当什么成分」：第一层作主语，第二层作表语。powerhouse = 重镇、动力源；remains today 的 remains 是系动词（保持、依然是），不是「剩下」。'
      },
      {
        id: 'd9', tag: 'P4 · 第 1 句（not just ... but）', en: 'A "town of culture" could be not just about the arts but about honouring a town\'s peculiarities—helping sustain its high street, supporting local facilities and above all celebrating its people.',
        zh: '「文化城镇」不仅可以关乎艺术，还可以关乎尊重一个城镇的特色——帮助维持其商业大街、支持本地设施，最重要的是颂扬它的居民。',
        layers: [
          { label: '主干', text: 'A "town of culture" could be not just about the arts but about honouring a town\'s peculiarities', note: 'not just ... but ...：不仅……而且……（并列介词短语）。' },
          { label: '破折号补充', text: '—helping sustain its high street, supporting local facilities and above all celebrating its people', note: '三个动名词短语并列，解释 honouring 的具体内容。' }
        ],
        point: 'peculiarity = 特色、独特性（也指怪癖）；peculiar 特有的、奇怪的。high street 是英式「商业大街、主街」（美式 main street）。above all = 最重要的是，写作高频。'
      }
    ],

    words: [
      { w: 'institute', pos: 'v.', zh: '设立、创立', note: 'n. 机构、学院（research institute）。此处「呼吁设立奖项」用动词。' },
      { w: 'title', pos: 'n.', zh: '称号、头衔', note: 'city of culture title 文化之城称号；另有「标题」「所有权」义。' },
      { w: 'crown', pos: 'n.', zh: '王冠 → 桂冠、头衔', note: 'the crown for Hull = 赫尔获得的这个桂冠。' },
      { w: 'avalanche', pos: 'n.', zh: '雪崩 → 大量', note: 'an avalanche of arts 大量艺术活动；an avalanche of enquiries 大量询问。' },
      { w: 'confine', pos: 'v.', zh: '限制、局限', note: 'be confined to = 局限于；be confined to bed 卧床；confines n. 范围。' },
      { w: 'bid', pos: 'n.', zh: '投标、申办', note: 'put together a bid 组织申办材料；bid for 竞标；bid 也指「出价」「努力」。' },
      { w: 'booby prize', pos: 'n.', zh: '安慰奖、愚人奖', note: '给最后一名的搞笑奖品，此处贬义「次等安慰」。' },
      { w: 'prestigious', pos: 'adj.', zh: '有声望的', note: 'prestige n. 声望；prestigiously adv.。' },
      { w: 'sought-after', pos: 'adj.', zh: '抢手的、备受追捧的', note: 'seek 的过去分词 sought + after。' },
      { w: 'bag', pos: 'v.', zh: '猎获、拿下', note: 'bagged by Glasgow = 被格拉斯哥拿下；熟词僻义。' },
      { w: 'cynic', pos: 'n.', zh: '愤世嫉俗者', note: 'cynical adj. 愤世嫉俗的；cynicism n. 犬儒主义；大写 Cynic 犬儒学派。' },
      { w: 'speculate', pos: 'v.', zh: '推测；投机', note: 'spec- 看（拉丁 specere）；speculate that 推测；speculate in/on 投机；speculation n.；speculative adj.。' },
      { w: 'verge', pos: 'n.', zh: '边缘', note: 'on the verge of doing = 濒临；= on the brink / edge of。' },
      { w: 'desperation', pos: 'n.', zh: '绝望；拼命、铤而走险', note: 'in one\'s desperation to do 迫切想做；desperate adj.；desperately adv.。' },
      { w: 'reinvent', pos: 'v.', zh: '重新塑造', note: 're- + invent；reinvent the wheel 白费力气重复发明。' },
      { w: 'hamlet', pos: 'n.', zh: '小村庄', note: '比 village 更小；village 村庄、suburb 郊区。' },
      { w: 'cure-all', pos: 'n.', zh: '万能药', note: '= panacea；此处 such titles are not a cure-all。' },
      { w: 'prominence', pos: 'n.', zh: '显要、知名度', note: 'prominent adj.；rise to prominence 崭露头角；bring sth to prominence 使受关注。' },
      { w: 'spell', pos: 'n.', zh: '一段时间', note: 'for a spell 一段时间；熟词僻义（与「拼写」同形）。' },
      { w: 'high-profile', pos: 'adj.', zh: '高调的、引人注目的', note: 'low-profile 低调的；good press 好评、正面报道。' },
      { w: 'aspiration', pos: 'n.', zh: '志向、抱负', note: 'aspire v. 渴望；aspire to do / to sth。' },
      { w: 'nudge', pos: 'v.', zh: '轻推、温和推动', note: 'nudge A into B；nudge the price up 微调；nudge n. 轻推。' },
      { w: 'transform', pos: 'v.', zh: '使转变形态', note: 'trans- + form；区别 transfer 转移、transport 运输、transmit 传送、transplant 移植。' },
      { w: 'powerhouse', pos: 'n.', zh: '重镇、动力源', note: 'the powerhouse of art, music and theatre 艺术音乐戏剧重镇。' },
      { w: 'peculiarity', pos: 'n.', zh: '特色、独特性', note: 'peculiar adj. 特有的、奇怪的；be peculiar to 为……所特有。' },
      { w: 'sustain', pos: 'v.', zh: '维持、支撑', note: 'sustain its high street 维持商业街；sustainable 可持续的。' },
      { w: 'above all', pos: 'phr.', zh: '最重要的是', note: '写作高频；区别于 after all 毕竟、in all 总共。' }
    ]
  },

  /* ==========================================================
     三、自测
     ========================================================== */
  quiz: [
    {
      q: '选出正确介词并说明理由：The biscuits should be baked ___ 180°C for about twelve minutes.',
      opts: ['under', 'by', 'at', 'on'],
      answer: 2,
      expl: 'at + 具体读数（温度/速度/价格/比率）。under 接状态与条件（under pressure / control），by 表方式或幅度，on 接具体某天。'
    },
    {
      q: '哪一句的 guaranteed to 与完形第 4 题（a guilty pleasure guaranteed to damage our health）用法相同？',
      opts: ['He guaranteed to pay me back by Friday.', 'Tickets for the final are guaranteed to sell out within an hour.', 'Every member is guaranteed a seat at the meeting.', 'The law guarantees workers the right to strike.'],
      answer: 1,
      expl: 'B 的 be guaranteed to do = 必定（主语是被断言的对象），与真题的分词定语同源。A 是「人保证去做」，C 是「被保证给予某物」，D 是「保证给某人某权利」——差别在主语是不是「被断言的对象」。'
    },
    {
      q: '第 19 空为什么只能是 campaign 而不能是 experience？',
      opts: ['因为 campaign 是唯一能与 pushy 搭配的词', '因为主语必须是能「显得咄咄逼人」的持续行为/活动，且要回指 FSA 的整条动作链', '因为 experience 是不可数名词', '因为 campaign 与 Constant health scares 押韵'],
      answer: 1,
      expl: 'experience 是「经历/经验」，是状态而非行动，不会去 push 别人；campaign 概括 FSA「发警告→反复劝告→澄清减量」的整条行动，才接得上 pushy and overprotective。'
    }
  ]
};
